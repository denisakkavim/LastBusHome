// Compile a test-only subclass alongside a copy of the native app source.
// The ordinary player and its data store are never edited by this probe.
#import <QuartzCore/CADisplayLink.h>
#define main originalApplicationMain
#import "main.m"
#undef main

@interface TimingSession : Journey
@property BOOL running, visibleMode, waiting;
@property NSUInteger missed;
@property (strong) CADisplayLink *clock;
@end

@implementation TimingSession
- (void)applicationDidFinishLaunching:(NSNotification *)notice {
    NSArray *args = NSProcessInfo.processInfo.arguments;
    if (args.count != 4 || ![args[1] isEqual:@"--self-test"] || ![args[2] isEqual:@"live"]) exit(2);
    self.visibleMode = [args[3] isEqual:@"visible"];
    [super applicationDidFinishLaunching:notice];
    self.window.acceptsMouseMovedEvents = NO;
    [self.web.configuration.userContentController addScriptMessageHandler:self name:@"timing"];
    if (self.visibleMode) {
        [NSApp setActivationPolicy:NSApplicationActivationPolicyRegular];
        self.window.title = @"Timing test • click this title bar and keep the game visible";
        [self.window orderFront:nil];
    }
}

- (BOOL)foreground {
    return NSApp.active && self.window.keyWindow && (self.window.occlusionState & NSWindowOcclusionStateVisible);
}

- (void)beginRun {
    if (self.visibleMode && !self.foreground) {
        [self performSelector:@selector(beginRun) withObject:nil afterDelay:0.1];
        return;
    }
    self.running = YES;
    [self.web evaluateJavaScript:@"runTiming()" completionHandler:^(id result, NSError *error) {
        if (error) { [self fail:error.description]; return; }
        if (self.visibleMode) return;
        self.clock = [self.window.screen displayLinkWithTarget:self selector:@selector(tick:)];
        [self.clock addToRunLoop:NSRunLoop.mainRunLoop forMode:NSRunLoopCommonModes];
    }];
}

- (void)webView:(WKWebView *)view didFinishNavigation:(WKNavigation *)navigation {
    [self beginRun];
}

- (void)tick:(CADisplayLink *)link {
    if (self.waiting) { self.missed++; return; }
    self.waiting = YES;
    [self.web evaluateJavaScript:@"stepTiming()" completionHandler:^(id result, NSError *error) {
        self.waiting = NO;
        if (error) [self fail:error.description];
    }];
}

- (void)checkFocus {
    if (self.running && self.visibleMode && !self.foreground)
        [self fail:@"Timing cancelled because the window lost focus or became covered."];
}
- (void)windowDidChangeOcclusionState:(NSNotification *)note { [self checkFocus]; }
- (void)windowDidResignKey:(NSNotification *)note { [self checkFocus]; }
- (void)applicationDidResignActive:(NSNotification *)note {
    [super applicationDidResignActive:note];
    [self checkFocus];
}

- (void)userContentController:(WKUserContentController *)controller didReceiveScriptMessage:(WKScriptMessage *)message {
    if (![message.name isEqual:@"timing"]) {
        [super userContentController:controller didReceiveScriptMessage:message];
        return;
    }
    if (!message.frameInfo.isMainFrame || ![message.body isKindOfClass:NSDictionary.class]) return;
    [self checkFocus];
    [self.clock invalidate];
    NSMutableDictionary *data = [message.body mutableCopy];
    if (data[@"error"]) { [self fail:data[@"error"]]; return; }
    data[@"busyTicksIncludingWarmup"] = @(self.missed);
    data[@"foreground"] = @(self.foreground);
    NSData *raw = [NSJSONSerialization dataWithJSONObject:data options:0 error:nil];
    if (!raw) { [self fail:@"Invalid timing report"]; return; }
    fwrite(raw.bytes, 1, raw.length, stdout);
    putchar(10); fflush(stdout); exit(0);
}
@end

int main(void) {
    @autoreleasepool {
        NSApplication *app = NSApplication.sharedApplication;
        TimingSession *session = [TimingSession new];
        app.delegate = session;
        [app run];
    }
    return 0;
}

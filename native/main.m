// Mill Weir Studio • native macOS host for Last Bus Home
#import <AppKit/AppKit.h>
#import <WebKit/WebKit.h>
#import <UniformTypeIdentifiers/UniformTypeIdentifiers.h>

static NSString *const title = @"Last Bus Home";

// The desk emits one precise WAV layout, with no metadata or extra chunks.
// Read the little-endian words by value so the payload need not be aligned.
static uint16_t tape16(const uint8_t *p) {
    uint16_t word;
    memcpy(&word, p, sizeof(word));
    return CFSwapInt16LittleToHost(word);
}
static uint32_t tape32(const uint8_t *p) {
    uint32_t word;
    memcpy(&word, p, sizeof(word));
    return CFSwapInt32LittleToHost(word);
}
static NSData *tapeData(id encoded) {
    NSString *prefix = @"data:audio/wav;base64,";
    const NSUInteger bytesPerSecond = 24000 * 2;
    const NSUInteger maximum = 44 + 30 * bytesPerSecond;
    if (![encoded isKindOfClass:NSString.class] ||
        [encoded length] > prefix.length + 4 * ((maximum + 2) / 3) ||
        ![encoded hasPrefix:prefix]) return nil;
    NSString *body = [encoded substringFromIndex:prefix.length];
    NSData *data = [[NSData alloc] initWithBase64EncodedString:body options:0];
    if (data.length < 44 + bytesPerSecond || data.length > maximum || data.length % 2 ||
        ![body isEqualToString:[data base64EncodedStringWithOptions:0]]) return nil;
    const uint8_t *p = data.bytes;
    if (memcmp(p, "RIFF", 4) || tape32(p+4) != data.length - 8 ||
        memcmp(p+8, "WAVEfmt ", 8) || tape32(p+16) != 16 ||
        tape16(p+20) != 1 || tape16(p+22) != 1 || // PCM, mono
        tape32(p+24) != 24000 || tape32(p+28) != bytesPerSecond ||
        tape16(p+32) != 2 || tape16(p+34) != 16 ||
        memcmp(p+36, "data", 4) || tape32(p+40) != data.length - 44) return nil;
    return data;
}

// JPEGs come from the local canvas or its stored contact prints. Keep the
// cap, content type, suggested names and selected destination in the host.
static NSData *printData(id encoded) {
    if (![encoded isKindOfClass:NSString.class] || [encoded length] > 8 * 1024 * 1024) return nil;
    NSData *data = [[NSData alloc] initWithBase64EncodedString:encoded options:0];
    if (data.length < 5) return nil;
    const unsigned char *p = data.bytes;
    if (p[0] != 0xff || p[1] != 0xd8 || p[2] != 0xff ||
        p[data.length - 2] != 0xff || p[data.length - 1] != 0xd9) return nil;
    NSBitmapImageRep *photo = [NSBitmapImageRep imageRepWithData:data];
    if (!photo || photo.pixelsWide > 2400 || photo.pixelsHigh > 2600) return nil;
    return data;
}

static NSMenu *submenu(NSMenu *bar, NSString *name) {
    NSMenu *menu = [[NSMenu alloc] initWithTitle:name];
    [bar addItemWithTitle:name action:nil keyEquivalent:@""].submenu = menu;
    return menu;
}

@interface Journey : NSObject <NSApplicationDelegate, WKNavigationDelegate, NSWindowDelegate, WKScriptMessageHandler, WKScriptMessageHandlerWithReply>
@property (strong) NSWindow *window;
@property (strong) WKWebView *web;
@property (strong) NSURL *page;
@property (strong) NSString *test;
@property BOOL quitting, captured, pendingLook;
@property CGFloat dx, dy;
@property (strong) id localInput;
@end

@implementation Journey
- (void)menus {
    NSMenu *bar = [[NSMenu alloc] init];
    NSMenu *app = submenu(bar, title);
    [app addItemWithTitle:@"About Last Bus Home" action:@selector(orderFrontStandardAboutPanel:) keyEquivalent:@""];
    [app addItem:NSMenuItem.separatorItem];
    [app addItemWithTitle:@"Hide Last Bus Home" action:@selector(hide:) keyEquivalent:@"h"];
    [app addItemWithTitle:@"Hide Others" action:@selector(hideOtherApplications:) keyEquivalent:@"h"].keyEquivalentModifierMask = NSEventModifierFlagCommand | NSEventModifierFlagOption;
    [app addItemWithTitle:@"Show All" action:@selector(unhideAllApplications:) keyEquivalent:@""];
    [app addItem:NSMenuItem.separatorItem];
    [app addItemWithTitle:@"Quit Last Bus Home" action:@selector(terminate:) keyEquivalent:@"q"];

    NSMenu *journey = submenu(bar, @"Journey");
    [journey addItemWithTitle:@"Save Journey" action:@selector(saveJourney:) keyEquivalent:@"s"].target = self;
    [journey addItemWithTitle:@"Field Book" action:@selector(book:) keyEquivalent:@"j"].target = self;
    NSMenuItem *map = [journey addItemWithTitle:@"Open Map" action:@selector(map:) keyEquivalent:@"m"];
    map.keyEquivalentModifierMask = NSEventModifierFlagCommand | NSEventModifierFlagShift;
    map.target = self;
    [journey addItem:NSMenuItem.separatorItem];
    [journey addItemWithTitle:@"Controls and Settings" action:@selector(help:) keyEquivalent:@"/"].target = self;

    NSMenu *edit = submenu(bar, @"Edit");
    [edit addItemWithTitle:@"Cut" action:@selector(cut:) keyEquivalent:@"x"];
    [edit addItemWithTitle:@"Copy" action:@selector(copy:) keyEquivalent:@"c"];
    [edit addItemWithTitle:@"Paste" action:@selector(paste:) keyEquivalent:@"v"];
    [edit addItemWithTitle:@"Select All" action:@selector(selectAll:) keyEquivalent:@"a"];

    NSMenu *window = submenu(bar, @"Window");
    [window addItemWithTitle:@"Close" action:@selector(performClose:) keyEquivalent:@"w"];
    [window addItemWithTitle:@"Minimise" action:@selector(performMiniaturize:) keyEquivalent:@"m"];
    [window addItemWithTitle:@"Zoom" action:@selector(performZoom:) keyEquivalent:@""];
    [window addItemWithTitle:@"Enter Full Screen" action:@selector(toggleFullScreen:) keyEquivalent:@"f"].keyEquivalentModifierMask = NSEventModifierFlagControl | NSEventModifierFlagCommand;
    NSApp.mainMenu = bar;
    NSApp.windowsMenu = window;
}

- (void)saveJourney:(id)sender {
    [self.web evaluateJavaScript:@"if(window.game?.save?.())game.say('Journey saved')" completionHandler:nil];
}
- (void)book:(id)sender {
    [self.web evaluateJavaScript:@"if(window.game&&!game.panel)game.story.journal()" completionHandler:nil];
}
- (void)map:(id)sender {
    [self.web evaluateJavaScript:@"if(window.game&&!game.panel)game.ui.map()" completionHandler:nil];
}
- (void)help:(id)sender {
    [self.web evaluateJavaScript:@"if(window.game&&!game.panel)game.ui.help()" completionHandler:nil];
}

- (void)applicationDidFinishLaunching:(NSNotification *)notification {
    NSArray *args = NSProcessInfo.processInfo.arguments;
    if (args.count >= 2 && [args[1] isEqual:@"--self-test"]) self.test = args.count >= 3 ? args[2] : @"live";
    [NSApp setActivationPolicy:self.test ? NSApplicationActivationPolicyAccessory : NSApplicationActivationPolicyRegular];
    [self menus];

    NSRect desk = NSScreen.mainScreen.visibleFrame;
    NSRect rect = NSMakeRect(0, 0, MIN(1280, desk.size.width - 64), MIN(800, desk.size.height - 84));
    self.window = [[NSWindow alloc] initWithContentRect:rect
          styleMask:NSWindowStyleMaskTitled | NSWindowStyleMaskResizable | NSWindowStyleMaskClosable | NSWindowStyleMaskMiniaturizable
          backing:NSBackingStoreBuffered defer:NO];
    self.window.title = title;
    self.window.releasedWhenClosed = NO;
    self.window.restorable = NO;
    self.window.delegate = self;
    self.window.contentMinSize = NSMakeSize(800, 520);
    self.window.collectionBehavior = NSWindowCollectionBehaviorFullScreenPrimary;
    self.window.appearance = [NSAppearance appearanceNamed:NSAppearanceNameDarkAqua];
    self.window.backgroundColor = [NSColor colorWithSRGBRed:.063 green:.16 blue:.18 alpha:1];

    WKWebViewConfiguration *cfg = [[WKWebViewConfiguration alloc] init];
    if (self.test && ![self.test isEqual:@"seedJourney"] && ![self.test isEqual:@"resumeJourney"]) cfg.websiteDataStore = WKWebsiteDataStore.nonPersistentDataStore;
    cfg.mediaTypesRequiringUserActionForPlayback = WKAudiovisualMediaTypeNone;
    [cfg.userContentController addScriptMessageHandler:self name:@"capture"];
    [cfg.userContentController addScriptMessageHandlerWithReply:self contentWorld:WKContentWorld.pageWorld name:@"journeyFile"];
    if (self.test && ![self.test isEqual:@"live"]) {
        NSData *json = [NSJSONSerialization dataWithJSONObject:@[self.test] options:0 error:nil];
        NSString *arg = [[NSString alloc] initWithData:json encoding:NSUTF8StringEncoding];
        NSString *query = [NSString stringWithFormat:
            @"history.replaceState(null,'',location.href+'?test=1&'+%@ [0])",arg];
        [cfg.userContentController addUserScript:[[WKUserScript alloc] initWithSource:query
            injectionTime:WKUserScriptInjectionTimeAtDocumentStart forMainFrameOnly:YES]];
    }
    self.web = [[WKWebView alloc] initWithFrame:rect configuration:cfg];
    self.web.navigationDelegate = self;
    self.web.allowsBackForwardNavigationGestures = NO;
    self.web.allowsMagnification = NO;
    self.window.contentView = self.web;
    [self.window center];

    NSURL *root = NSBundle.mainBundle.resourceURL;
    NSURL *page = [root URLByAppendingPathComponent:@"Last Bus Home.html"];
    self.page = page;
    if (self.test) {
        [self performSelector:@selector(timeout) withObject:nil afterDelay:45];
        fprintf(stderr, "Testing %s\n", self.test.UTF8String);
        [self.window orderBack:nil];
    } else {
        [self.window makeKeyAndOrderFront:nil];
        [NSApp activateIgnoringOtherApps:YES];
    }
    self.window.acceptsMouseMovedEvents = YES;
    __weak Journey *weakSelf = self;
    self.localInput = [NSEvent addLocalMonitorForEventsMatchingMask:
        NSEventMaskMouseMoved | NSEventMaskLeftMouseDragged | NSEventMaskRightMouseDragged | NSEventMaskKeyDown
        handler:^NSEvent *(NSEvent *event) {
            Journey *host = weakSelf;
            if (!host.captured || event.window != host.window) return event;
            if (event.type == NSEventTypeKeyDown) {
                if (event.keyCode != 53) return event;
                [host releaseLook];
            } else {
                [host queueX:event.deltaX y:event.deltaY];
            }
            return nil;
        }];
    [self.window makeFirstResponder:self.web];
    [self.web loadFileRequest:[NSURLRequest requestWithURL:page] allowingReadAccessToURL:root];
}

// The page asks for a local panel. It can never supply a path. Keep the
// panel and the selected URL on the Cocoa side of the bridge.
- (void)userContentController:(WKUserContentController *)controller
      didReceiveScriptMessage:(WKScriptMessage *)message
                 replyHandler:(void (^)(id, NSString *))reply {
    const NSUInteger cap = 1024 * 1024;
    NSURL *url = self.web.URL;
    if (!message.frameInfo.isMainFrame || message.webView != self.web ||
        !url.isFileURL || ![url.path isEqual:self.page.path] ||
        ![message.name isEqual:@"journeyFile"] || ![message.body isKindOfClass:NSDictionary.class]) {
        reply(nil, @"Invalid request"); return;
    }
    NSDictionary *request = message.body;
    BOOL postcard = [request[@"operation"] isEqual:@"postcard"];
    BOOL photo = postcard || [request[@"operation"] isEqual:@"print"];
    BOOL tape = [request[@"operation"] isEqual:@"tape"];
    BOOL exporting = tape || photo || [request[@"operation"] isEqual:@"export"];
    if (!exporting && ![request[@"operation"] isEqual:@"import"]) {
        reply(nil, @"Invalid operation"); return;
    }
    NSData *data = nil;
    if (tape) {
        data = tapeData(request[@"data"]);
        if (!data) { reply(nil, @"Invalid WAV"); return; }
    } else if (photo) {
        data = printData(request[@"data"]);
        if (!data) { reply(nil, @"Invalid JPEG"); return; }
    } else if (exporting) {
        NSString *json = request[@"data"];
        if (![json isKindOfClass:NSString.class] || json.length > cap) {
            reply(nil, @"Invalid copy"); return;
        }
        data = [json dataUsingEncoding:NSUTF8StringEncoding];
        if (!data.length || data.length > cap) {
            reply(nil, @"Invalid size"); return;
        }
    }
    if (self.test || !NSApp.active || !self.window.keyWindow || self.quitting || self.window.attachedSheet) {
        reply(@{@"status":@"cancel"}, nil); return;
    }
    [self releaseLook];
    NSSavePanel *panel;
    if (exporting) {
        panel = NSSavePanel.savePanel;
        BOOL night = [request[@"night"] isEqual:@YES];
        panel.nameFieldStringValue = postcard ? (night ? @"Last Bus Home - Last bus.jpg" : @"Last Bus Home - Day return.jpg") :
            tape ? @"Last Bus Home - On air.wav" :
            photo ? @"Last Bus Home - Print.jpg" : @"Last Bus Home - Journey.json";
        panel.prompt = @"Export";
    } else {
        NSOpenPanel *picker = NSOpenPanel.openPanel;
        picker.allowsMultipleSelection = NO;
        picker.canChooseDirectories = NO;
        picker.prompt = @"Review";
        panel = picker;
    }
    panel.allowedContentTypes = tape ? @[UTTypeWAV] : photo ? @[UTTypeJPEG] : @[UTTypeJSON];
    panel.allowsOtherFileTypes = NO;
    panel.title = @"Last Bus Home";
    [panel beginSheetModalForWindow:self.window completionHandler:^(NSModalResponse response) {
        NSURL *file = panel.URL;
        if (response != NSModalResponseOK || !file.isFileURL || self.quitting) {
            reply(@{@"status":@"cancel"}, nil); return;
        }
        if (exporting) {
            if (![data writeToURL:file options:NSDataWritingAtomic error:nil]) {
                reply(nil, @"Export failed"); return;
            }
            reply(@{@"status":@"ok"},nil);
            return;
        }
        NSNumber *regular;
        if (![file getResourceValue:&regular forKey:NSURLIsRegularFileKey error:nil] || !regular.boolValue) {
            reply(nil, @"Choose a regular file"); return;
        }
        NSFileHandle *handle = [NSFileHandle fileHandleForReadingFromURL:file error:nil];
        NSData *input = [handle readDataUpToLength:cap+1 error:nil];
        [handle closeAndReturnError:nil];
        if (input.length > cap) { reply(@{@"status":@"large"}, nil); return; }
        NSString *text = input ? [[NSString alloc] initWithData:input encoding:NSUTF8StringEncoding] : nil;
        if (!text) { reply(nil, @"Import failed"); return; }
        reply(@{@"status":@"ok",@"data":text},nil);
    }];
}

// Relative mouse input is confined to our key window. Restore the cursor
// synchronously before losing the window or the app, including on a WebKit crash.
- (void)userContentController:(WKUserContentController *)controller didReceiveScriptMessage:(WKScriptMessage *)message {
    if (!message.frameInfo.isMainFrame || ![message.body isKindOfClass:NSNumber.class]) return;
    if (![message.body boolValue]) { [self releaseLook]; return; }
    if (self.captured) return;
    if ([self.test isEqual:@"look"]) {
        // Exercise the real bridge without hiding or moving the test machine's cursor.
        self.captured = YES;
        [self queueX:105 y:-50];
        return;
    }
    if (!self.test && NSApp.active && self.window.keyWindow &&
        CGAssociateMouseAndMouseCursorPosition(false) == kCGErrorSuccess) {
        self.captured = YES;
        [NSCursor hide];
    } else {
        [self.web evaluateJavaScript:@"window.nativeRelease?.()" completionHandler:nil];
    }
}
- (void)releaseLook {
    if (!self.captured) return;
    self.captured = NO;
    self.dx = self.dy = 0;
    if (!self.test) {
        CGAssociateMouseAndMouseCursorPosition(true);
        [NSCursor unhide];
    }
    [self.web evaluateJavaScript:@"window.nativeRelease?.()" completionHandler:nil];
}
- (void)queueX:(CGFloat)x y:(CGFloat)y {
    self.dx += x; self.dy += y;
    if (self.pendingLook) return;
    self.pendingLook = YES;
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, 4*NSEC_PER_MSEC), dispatch_get_main_queue(), ^{
        self.pendingLook = NO;
        if (!self.captured) return;
        NSString *js = [NSString stringWithFormat:@"window.nativeLook?.(%f,%f)", self.dx,self.dy];
        self.dx = self.dy = 0;
        [self.web evaluateJavaScript:js completionHandler:nil];
    });
}
- (void)windowDidResignKey:(NSNotification *)notification { [self releaseLook]; }
- (void)windowWillEnterFullScreen:(NSNotification *)notification { [self releaseLook]; }
- (void)windowWillExitFullScreen:(NSNotification *)notification { [self releaseLook]; }

- (void)webView:(WKWebView *)view decidePolicyForNavigationAction:(WKNavigationAction *)nav decisionHandler:(void (^)(WKNavigationActionPolicy))decision {
    NSURL *url = nav.request.URL;
    BOOL local = url.isFileURL && [url.path isEqual:self.page.path];
    if (self.test) fprintf(stderr, "Navigation %s\n",local ? "allowed" : "blocked");
    decision(local ? WKNavigationActionPolicyAllow : WKNavigationActionPolicyCancel);
}

- (void)webView:(WKWebView *)view didFinishNavigation:(WKNavigation *)nav {
    [self.window makeFirstResponder:view];
    if (self.test) {
        fprintf(stderr, "WebKit loaded local game\n");
        if ([self.test isEqual:@"look"]) {
            [self.web evaluateJavaScript:
                @"window.initial={yaw:game.yaw,pitch:game.pitch};game.test=false;"
                @"window.dispatchEvent(new Event('focus'));game.pointer.capture();game.test=true"
                completionHandler:^(id result, NSError *error) {
                    if (error) { [self fail:error.description]; return; }
                    [self performSelector:@selector(testLook) withObject:nil afterDelay:.35];
                }];
        } else {
            [self performSelector:@selector(check) withObject:nil afterDelay:0.65];
        }
    }
}
- (void)webView:(WKWebView *)view didFailNavigation:(WKNavigation *)nav withError:(NSError *)err {
    [self fail:err.localizedDescription];
}
- (void)webView:(WKWebView *)view didFailProvisionalNavigation:(WKNavigation *)nav withError:(NSError *)err {
    [self fail:err.localizedDescription];
}
- (void)webViewWebContentProcessDidTerminate:(WKWebView *)view {
    [self fail:@"WebKit stopped rendering. Reopen Last Bus Home to continue from your last save."];
}

- (void)windowWillClose:(NSNotification *)notification { [self releaseLook]; [NSApp terminate:nil]; }
- (void)applicationDidResignActive:(NSNotification *)notification {
    [self releaseLook];
    if (!self.test) [self.web evaluateJavaScript:@"if(window.game){game.keys?.clear();game.save?.();game.audio?.pause()}" completionHandler:nil];
}
- (NSApplicationTerminateReply)applicationShouldTerminate:(NSApplication *)app {
    [self releaseLook];
    if (self.test || !self.web) return NSTerminateNow;
    if (!self.quitting) {
        self.quitting = YES;
        [self.web evaluateJavaScript:@"window.game?.save?.()" completionHandler:^(id result, NSError *error) {
            [self finishSaving];
        }];
        [self performSelector:@selector(finishSaving) withObject:nil afterDelay:1.5];
    }
    return NSTerminateLater;
}
- (void)finishSaving {
    if (self.quitting) {
        self.quitting = NO;
        [NSApp replyToApplicationShouldTerminate:YES];
    }
}
- (void)fail:(NSString *)message {
    [self releaseLook];
    if (self.test) { fprintf(stderr, "FAIL %s\n", message.UTF8String); exit(1); }
    NSAlert *alert = [NSAlert new];
    alert.messageText = title;
    alert.informativeText = message;
    [alert runModal];
    [NSApp terminate:nil];
}

// Test mode has an ephemeral data store. No regular user's save is loaded or written.
- (void)timeout { [self fail:@"WebKit test timed out"]; }
- (void)testLook {
    if (!self.captured) { [self fail:@"No capture message"]; return; }
    [self.web evaluateJavaScript:
        @"if(!(game.yaw>initial.yaw&&game.pitch>initial.pitch))throw Error('Look failed');"
        @"game.ui.help();game.ui.close();game.render()"
        completionHandler:^(id result, NSError *error) {
            if (error) { [self fail:error.description]; return; }
            [self performSelector:@selector(check) withObject:nil afterDelay:.2];
        }];
}
- (void)check {
    if (self.captured) { [self fail:@"Menu did not release look"]; return; }
    [self.web evaluateJavaScript:
        @"(()=>{let problem=document.getElementById('fault');"
        @"if(!problem?.hidden)throw Error(problem?.textContent||'Launcher was not loaded');"
        @"if(!window.game?.frames)throw Error('No rendered frames');"
        @"const gl=game.renderer.gl,check=JSON.parse(document.body.dataset.check||'{}'),result=document.body.dataset.result||'';"
        @"if(game.query.has('postcard')&&!result.startsWith('postcard '))return 'wait';"
        @"if(game.query.has('tape')&&!result.startsWith('tape '))return 'wait';"
        @"if(game.query.has('audio')&&!result.startsWith('audio '))return 'wait';"
        @"if(['vault','pool','seedJourney','resumeJourney','smoke','impactWalker','story','save','bench','interiors','journey','dip','strip','bell','priors','aisle','theatres','concourse','unionWalk','northWalk','northShops','rootesWalk','unionSteps','grocerWalk','lakewalk','cabDesk','rail','houseCheck','orders','photo','after'].some(k=>game.query.has(k))&&!result&&!['view','lake'].includes(game.query.get('after')))throw Error('No test result');"
        @"if(game.test&&!check.frame)throw Error('No test frame');"
        @"if(game.query.has('look')){let yaw=game.yaw;nativeLook(100,100);if(game.yaw!==yaw)throw Error('Release failed')}"
        @"if(check.error||gl.getError()||gl.isContextLost())throw Error('WebGL error');"
        @"return JSON.stringify({query:location.search,frames:game.frames,stats:game.stats,result,gl:gl.getParameter(gl.VERSION),focus:document.hasFocus()})})()"
        completionHandler:^(NSString *info, NSError *err) {
            if (err) { [self fail:err.description]; return; }
            if ([info isEqual:@"wait"]) { [self performSelector:@selector(check) withObject:nil afterDelay:.2]; return; }
            if (![self.test isEqual:@"live"] && ![info containsString:@"test=1"]) {
                [self fail:@"Test query did not reach the game"]; return;
            }
            printf("%s\n",info.UTF8String); fflush(stdout);
            [self snapshot];
        }];
}

- (void)snapshot {
    WKSnapshotConfiguration *cfg = [[WKSnapshotConfiguration alloc] init];
    cfg.snapshotWidth = @(self.web.bounds.size.width / self.window.backingScaleFactor);
    [self.web takeSnapshotWithConfiguration:cfg completionHandler:^(NSImage *image, NSError *err) {
        if (!image) { [self fail:err.description]; return; }
        NSBitmapImageRep *bitmap = [NSBitmapImageRep imageRepWithData:image.TIFFRepresentation];
        NSData *data = [bitmap representationUsingType:NSBitmapImageFileTypePNG properties:@{}];
        if (![data writeToFile:@".work/mac/frame.png" options:NSDataWritingAtomic error:&err]) {
            [self fail:err.description]; return;
        }
        printf("Saved .work/mac/frame.png, %ld x %ld\n", (long)bitmap.pixelsWide, (long)bitmap.pixelsHigh);
        exit(0);
    }];
}
@end

int main(int argc, char **argv) {
    @autoreleasepool {
        NSApplication *app = NSApplication.sharedApplication;
        Journey *delegate = [Journey new];
        app.delegate = delegate;
        [app run];
    }
    return 0;
}

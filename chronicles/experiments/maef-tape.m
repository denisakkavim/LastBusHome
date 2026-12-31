// Mae F · the local recording desk, 31 December 2026
// From a Studio checkout on the build Mac:
// mkdir -p .work/tape-test
// TMPDIR="$PWD/.work/tape-test" CLANG_MODULE_CACHE_PATH="$PWD/.work/tape-test" clang -O2 -fobjc-arc -arch arm64 -mmacosx-version-min=13 -framework Cocoa -framework WebKit -framework UniformTypeIdentifiers chronicles/experiments/maef-tape.m -o .work/tape-test/check
// .work/tape-test/check
//
// Test the shipping decoder without starting the app or invoking a panel.
// All PCM bodies are synthetic. No recording, disk storage or playback.
#define main hostApplication
#import "../../native/main.m"
#undef main

static NSString *address(NSData *bytes) {
    return [@"data:audio/wav;base64," stringByAppendingString:[bytes base64EncodedStringWithOptions:0]];
}
static NSMutableData *specimen(NSUInteger payload) {
    static const uint8_t header[] = {
        'R','I','F','F',0,0,0,0,'W','A','V','E','f','m','t',' ',
        16,0,0,0,1,0,1,0,0xc0,0x5d,0,0,0x80,0xbb,0,0,
        2,0,16,0,'d','a','t','a',0,0,0,0
    };
    NSMutableData *data = [NSMutableData dataWithLength:sizeof(header)+payload];
    uint8_t *p=data.mutableBytes;
    memcpy(p, header, sizeof(header));
    for (int i=0;i<4;i++) {
        p[4+i]=(payload+36)>>(8*i);
        p[40+i]=payload>>(8*i);
    }
    if(payload) { p[44]=23; p[data.length-1]=211; }
    return data;
}
static int n=0;
static void require(BOOL pass) {
    n++;
    if (!pass) {
        fprintf(stderr,"Unexpected result at input %d\n",n);
        exit(1);
    }
}
int main(void) {
    @autoreleasepool {
        for (NSNumber *size in @[@48000,@48002,@48004,@720000,@1439998,@1440000]) {
            NSData *source=specimen(size.unsignedIntegerValue);
            require([source isEqualToData:tapeData(address(source))]);
        }
        for (NSNumber *size in @[@0,@47998,@48001,@1439999,@1440002])
            require(!tapeData(address(specimen(size.unsignedIntegerValue))));
        for (int i=0;i<44;i++) {
            NSMutableData *source=specimen(48000);
            ((uint8_t *)source.mutableBytes)[i]^=1;
            require(!tapeData(address(source)));
        }
        NSString *s=address(specimen(48000));
        for (id input in @[NSNull.null,@42,@[],@{},@"",[s substringFromIndex:22],
            [s stringByReplacingOccurrencesOfString:@"wav" withString:@"mp3"],
            [s stringByAppendingString:@"="],[s stringByAppendingString:@"\n"],
            [[s substringToIndex:s.length-2] stringByAppendingString:@"a?"]])
            require(!tapeData(input));
        printf("%d tests passed. Six exact round trips, 59 refusals.\n",n);
    }
}

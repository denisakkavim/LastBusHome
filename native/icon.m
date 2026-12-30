// U1. Original Dock artwork drawn with the same primitives at every scale.
#import <Foundation/Foundation.h>
#import <CoreGraphics/CoreGraphics.h>
#import <ImageIO/ImageIO.h>

static CGContextRef c;
static void ink(unsigned rgb) {
    CGContextSetRGBFillColor(c, ((rgb >> 16)&255)/255., ((rgb >> 8)&255)/255., (rgb&255)/255., 1);
}
static void patch(CGFloat x, CGFloat y, CGFloat w, CGFloat h, CGFloat r, unsigned rgb) {
    CGRect b = CGRectMake(x,y,w,h);
    ink(rgb);
    if (r>0) {
        CGPathRef shape = CGPathCreateWithRoundedRect(b,r,r,NULL);
        CGContextAddPath(c,shape); CGContextFillPath(c); CGPathRelease(shape);
    } else CGContextFillRect(c,b);
}
static void circle(CGFloat x,CGFloat y,CGFloat r,unsigned rgb) {
    ink(rgb);
    CGContextFillEllipseInRect(c,CGRectMake(x-r,y-r,2*r,2*r));
}
static void shape(unsigned rgb,CGPoint *points, int n) {
    ink(rgb); CGContextAddLines(c,points,n); CGContextClosePath(c); CGContextFillPath(c);
}
#define poly(col,...) shape((col),(CGPoint[]){__VA_ARGS__},sizeof((CGPoint[]){__VA_ARGS__})/sizeof(CGPoint))

static void paint(void) {
    const unsigned dark=0x10282F, glass=0x17444d, red=0xD84832, gold=0xFFCA5F, cream=0xFFF1C1;
    // Sky, sun and the skyline around the Parade.
    CGPathRef mask=CGPathCreateWithRoundedRect(CGRectMake(97,97,830,830),186,186,NULL);
    CGContextAddPath(c,mask); CGContextClip(c); CGPathRelease(mask);
    patch(0,0,1024,1024,0,0x10363E);
    circle(544,466,339,0x226269);
    circle(544,466,292,0xE99448);
    circle(544,466,253,gold);
    circle(544,466,196,cream);
    for(int side=-1;side<=1;side+=2) {
        CGContextSaveGState(c);
        if (side>0) {CGContextTranslateCTM(c,1024,0);CGContextScaleCTM(c,-1,1);}
        for(int i=3;i>=0;i--) {
            int x=i*61+95,y=i*50+332;
            patch(x,y,85,454,0,0x204754);
            patch(x+25,y-45,26,58,0,0x204754);
            patch(x,y,87,11,0,0xE1974D);
            for(int j=0;j<3;j++) {
                patch(x+14,y+36+j*88,19,46,2,(i+j)%3?0x357078:gold);
                patch(x+43,y+36+j*88,19,46,2,(i+j)%3?0x357078:gold);
            }
        }
        CGContextRestoreGState(c);
    }
    patch(0,701,1024,360,0,dark);
    poly(0x265563,{0,727},{450,703},{450,711},{0,816});
    poly(0x265563,{1024,727},{566,703},{566,711},{1024,816});
    // Bus shadow, tyres and cream roof.
    patch(261,705,502,66,33,0x061D24);
    patch(339,686,78,76,12,0x041D22); patch(607,686,78,76,12,0x041D22);
    patch(303,227,418,502,61,cream);
    patch(303,243,418,486,56,0xFF6E43);
    patch(303,266,418,464,56,red);
    patch(303,592,418,132,33,0xA2362B);
    patch(303,575,418,118,27,red);
    // Upper deck.
    patch(326,265,372,133,35,dark);
    patch(338,277,348,109,26,glass);
    poly(0x36808A,{404,277},{484,277},{407,386},{353,386},{344,375});
    poly(0x36808A,{528,277},{554,277},{477,386},{451,386});
    patch(503,270,18,126,0,dark);
    // Route display.
    patch(326,411,372,91,12,dark);
    patch(411,446,71,10,5,0xA15C34); patch(411,463,52,9,4,0xA15C34);
    patch(535,446,79,10,5,0xA15C34); patch(548,463,66,9,4,0xA15C34);
    patch(464,422,94,68,0,dark);
    patch(474,426,14,50,0,gold); patch(505,426,14,50,0,gold);
    patch(475,463,43,22,9,gold); patch(488,450,17,21,3,dark);
    patch(536,426,14,59,0,gold); patch(528,432,14,11,0,gold);
    // Cab, mirrors, side lights and headlights.
    patch(326,516,372,111,16,dark); patch(338,527,348,89,9,glass);
    poly(0x36808A,{399,527},{469,527},{403,616},{340,616});
    patch(497,521,16,97,0,dark);
    patch(263,511,49,14,5,dark); patch(255,507,24,68,9,dark);
    patch(712,511,49,14,5,dark); patch(745,507,24,68,9,dark);
    patch(325,638,85,48,18,0x7F3128); patch(614,638,85,48,18,0x7F3128);
    circle(370,662,31,gold); circle(654,662,31,gold);
    circle(370,662,22,0xFFFFDC); circle(654,662,22,0xFFFFDC);
    patch(456,647,112,10,5,0x812F28);patch(456,665,112,10,5,0x812F28);
    patch(463,696,98,17,4,gold);
    // Reflections in the tarmac.
    for(int side=-1;side<=1;side+=2) {
        CGFloat x = 512+side*154;
        patch(x-44,780,88,13,6,gold);
        patch(x-31,805,77,9,5,0xB77640);
        patch(x-55,828,83,9,5,0x945035);
        patch(x-34,851,64,8,4,0x844636);
    }
    patch(424,756,176,10,5,0xB53127); patch(447,777,130,8,4,0x8D3727);
}

int main(int argc, char **argv) {
    @autoreleasepool {
        if(argc!=2) return 2;
        NSString *dir = [NSString stringWithUTF8String:argv[1]];
        for (int base=16;base<=512;base*=2) {
            if(base==64) continue;
            for (int retina=0;retina<=1;retina++) {
                int size=base<<retina;
                CGColorSpaceRef space=CGColorSpaceCreateWithName(kCGColorSpaceSRGB);
                c=CGBitmapContextCreate(NULL,size,size,8,size*4,space,(CGBitmapInfo)kCGImageAlphaPremultipliedLast);
                CGColorSpaceRelease(space);
                if(!c) return 1;
                CGContextTranslateCTM(c,0,size);
                CGContextScaleCTM(c,size/1024.,-size/1024.);
                paint();
                CGImageRef img=CGBitmapContextCreateImage(c);
                NSString *path=[dir stringByAppendingPathComponent:[NSString stringWithFormat:@"icon_%dx%d%@.png",base,base,retina?@"@2x":@""]];
                CGImageDestinationRef out=CGImageDestinationCreateWithURL((__bridge CFURLRef)[NSURL fileURLWithPath:path],CFSTR("public.png"),1,NULL);
                if(!out) return 1;
                CGImageDestinationAddImage(out,img,NULL);
                BOOL saved=CGImageDestinationFinalize(out);
                CFRelease(out);CGImageRelease(img);CGContextRelease(c);
                if(!saved) return 1;
            }
        }
    }
    return 0;
}

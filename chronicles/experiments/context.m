#define GL_SILENCE_DEPRECATION
#import <Foundation/Foundation.h>
#import <OpenGL/OpenGL.h>
#import <OpenGL/gl3.h>
#import <Metal/Metal.h>
int main(){
 @autoreleasepool{
 NSLog(@"metal %@",MTLCreateSystemDefaultDevice());
 CGLPixelFormatAttribute attrs[]={kCGLPFAOpenGLProfile,(CGLPixelFormatAttribute)kCGLOGLPVersion_3_2_Core,kCGLPFAAllowOfflineRenderers,(CGLPixelFormatAttribute)0};
 CGLPixelFormatObj pf;GLint n; CGLContextObj c;
 NSLog(@"pf %d",CGLChoosePixelFormat(attrs,&pf,&n));
 NSLog(@"create %d",CGLCreateContext(pf,0,&c)); CGLSetCurrentContext(c); NSLog(@"renderer %s %s",glGetString(GL_RENDERER),glGetString(GL_VERSION));
 }
}

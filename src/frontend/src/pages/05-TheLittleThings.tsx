import { PageFadeIn } from '@/components/animations/PageFadeIn';
import { HeartAccents } from '@/components/animations/HeartAccents';

export default function TheLittleThings() {
  return (
    <div className="min-h-[calc(100vh-8rem)] py-12 px-4">
      <PageFadeIn className="max-w-3xl mx-auto">
        <div className="text-center mb-12 relative inline-block w-full">
          <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-romantic-lavender relative inline-block">
            Hal-hal kecil yang bikin betah 
            <HeartAccents count={8} />
          </h1>
        </div>
        
        <div className="space-y-6 font-rounded text-lg text-romantic-lavender/90 leading-relaxed">
          <p>
            Bukan momen gede yang paling nempel. Justru hal receh—cara kamu, ngomelnya kamu, cerita jomok kamu, dan tetap hadir pas hari lagi sedihnya.
          </p>
          
          <p className="text-romantic-peach font-medium text-xl">
            Dari situ aku sadar, nyamannya bukan kebetulan 💕
          </p>
        </div>
      </PageFadeIn>
    </div>
  );
}

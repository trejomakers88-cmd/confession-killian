import { PageFadeIn } from '@/components/animations/PageFadeIn';
import { SparklesOverlay } from '@/components/animations/SparklesOverlay';

export default function TheFirstMoment() {
  return (
    <>
      <SparklesOverlay />
      <div className="min-h-[calc(100vh-8rem)] py-12 px-4">
        <PageFadeIn className="max-w-3xl mx-auto">
          <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-romantic-lavender text-center mb-12">
            How it started 💖
          </h1>
          
          <div className="space-y-6 font-rounded text-lg text-romantic-lavender/90 leading-relaxed">
            <p>
               makasih sudah mau terima aku lagi dan percaya sama aku lagi buat nemenin kamu sekarang, yang awalnya kita gak ada status apa-apa, tapi untuk sekarang kayaknya kita gak bisa jalan kayak dulu lagi.
            </p>
            
            <p className="text-romantic-peach font-medium text-xl">
              Nothing dramatic—it just stuck.
            </p>
          </div>
        </PageFadeIn>
      </div>
    </>
  );
}

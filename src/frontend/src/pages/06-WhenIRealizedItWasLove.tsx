import { PageFadeIn } from '@/components/animations/PageFadeIn';

export default function WhenIRealizedItWasLove() {
  return (
    <div className="min-h-[calc(100vh-8rem)] py-12 px-4 bg-gradient-to-b from-romantic-white via-romantic-lavender/10 to-romantic-white">
      <PageFadeIn className="max-w-3xl mx-auto">
        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-romantic-lavender text-center mb-12">
          Titik sadarnya
        </h1>
        
        <div className="space-y-6 font-rounded text-lg text-romantic-lavender/90 leading-relaxed">
          <p>
            Sampai di satu titik aku sadar: kalau terus begini tanpa kejelasan, yang capek bukan cuma nunggunya—tapi nahan rasa yang udah terlanjur serius.
          </p>
          
          <p className="text-romantic-peach font-medium text-xl">
            Aku nggak mau nebak-nebak lagi kita ini apa.
          </p>
        </div>
      </PageFadeIn>
    </div>
  );
}

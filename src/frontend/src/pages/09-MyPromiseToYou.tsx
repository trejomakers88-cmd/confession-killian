import { PageFadeIn } from '@/components/animations/PageFadeIn';

export default function MyPromiseToYou() {
  return (
    <div className="min-h-[calc(100vh-8rem)] py-12 px-4 bg-gradient-to-b from-romantic-lavender/10 via-romantic-white to-romantic-peach/10">
      <PageFadeIn className="max-w-3xl mx-auto">
        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-romantic-lavender text-center mb-12">
          My Promise to You ✨
        </h1>
        
        <div className="space-y-6 font-rounded text-lg text-romantic-lavender/90 leading-relaxed">
          <p>
            Aku nggak mau janji muluk-muluk kayak bakal mulus terus pasti ada nantinya bakal berantem atau permasalahan sepeleh. Yang realistis aja: kalau lagi salah paham, diomongin aja, tolong jangan pendam sendiri, aku juga bakal berusaha buat lebih terbuka lagi sama kamu dan bakal cerita kalau aku butuh. Kalau ada hal yg kurang nyaman sama aku tolong bilang juga sayang, aku juga akan bilang kalau ada hal ganjal.
          </p>
          
          <p className="text-romantic-peach font-medium text-xl">
            Belajar dari yang kemarin, bukan ngulang pola yang sama.
          </p>
        </div>
      </PageFadeIn>
    </div>
  );
}

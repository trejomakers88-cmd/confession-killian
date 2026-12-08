import { PageFadeIn } from '@/components/animations/PageFadeIn';

export default function YourKindness() {
  return (
    <div className="min-h-[calc(100vh-8rem)] py-12 px-4 bg-gradient-to-b from-romantic-lavender/10 via-romantic-white to-romantic-peach/10">
      <PageFadeIn className="max-w-3xl mx-auto">
        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-romantic-lavender text-center mb-12">
          Yang aku suka dari kamu 💕
        </h1>
        
        <div className="space-y-6 font-rounded text-lg text-romantic-lavender/90 leading-relaxed">
          <p>
            Nggak semua orang mau buka pintu lagi setelah sempat jalan tanpa arah. Kamu tetap kasih ruang, tetap dengerin, tanpa bikin aku ngerasa harus pura-pura sempurna.
          </p>
          
          <p className="text-romantic-peach font-medium text-xl">
            Diterima lagi itu bukan hal kecil buat aku 💕
          </p>
        </div>
      </PageFadeIn>
    </div>
  );
}

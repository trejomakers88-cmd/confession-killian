import { PageFadeIn } from '@/components/animations/PageFadeIn';

export default function WhatYouMeanToMe() {
  return (
    <div className="min-h-[calc(100vh-8rem)] py-12 px-4 bg-gradient-to-b from-romantic-peach/10 via-romantic-white to-romantic-pink/20">
      <PageFadeIn className="max-w-3xl mx-auto">
        <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-romantic-lavender text-center mb-12">
          What You Mean to Me 💌
        </h1>
        
        <div className="space-y-6 font-rounded text-lg text-romantic-lavender/90 leading-relaxed">
          <p>
            Bukan berarti hidupku berhenti kalau nggak ada kamu. Cuma jujur aja, sempat beberapa hari gak ada kamu aku ngerasa sepi dan intgat yang udah kita jalanin dan keseuruan sebelumnya.
          </p>
          
          <p className="text-romantic-peach font-medium text-xl">
            Makanya aku nggak mau blunder lagi kek pemerintah.
          </p>
        </div>
      </PageFadeIn>
    </div>
  );
}

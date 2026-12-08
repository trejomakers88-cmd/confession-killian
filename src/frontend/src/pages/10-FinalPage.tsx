import { useState } from 'react';
import { PageFadeIn } from '@/components/animations/PageFadeIn';
import { CelebrationHeartsOverlay } from '@/components/animations/CelebrationHeartsOverlay';
import { RomanticButton } from '@/components/RomanticButton';
import { Heart, Sparkles } from 'lucide-react';

export default function FinalPage() {
  const [response, setResponse] = useState<'yes' | 'thinking' | null>(null);
  const [noHidden, setNoHidden] = useState(false);

  return (
    <>
      <CelebrationHeartsOverlay show={response === 'yes'} />
      
      <div className="min-h-[calc(100vh-8rem)] py-12 px-4 bg-gradient-to-b from-romantic-pink/30 via-romantic-lavender/20 to-romantic-peach/20">
        <PageFadeIn className="max-w-3xl mx-auto">
          {response === null && (
            <>
              <div className="text-center mb-12">
                <div className="inline-block mb-6">
                  <Heart className="h-24 w-24 text-romantic-peach fill-romantic-peach animate-pulse-slow" />
                </div>
                
                <h1 className="font-cursive text-4xl sm:text-5xl md:text-7xl text-romantic-lavender mb-8">
                  Will You Be Mine? 💍💌
                </h1>
                
                <p className="font-rounded text-xl text-romantic-lavender/90 leading-relaxed max-w-2xl mx-auto mb-12">
                  Tau gak aku buat ini sendiri loh, yang tadinya mau aku simpan buat akhir tahun hehehe. ini aku maksa! terinma aku!𓍢ִ໋❀˚⋆
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
                <RomanticButton
                  size="lg"
                  onClick={() => setResponse('yes')}
                  className="text-2xl px-12 py-8 min-w-[200px]"
                >
                  MAU BANGET (つ｡˃ ᵕ ˂)つ ⸝♡
                </RomanticButton>
                
                <RomanticButton
                  size="lg"
                  variant="outline"
                  onClick={() => setResponse('thinking')}
                  className="text-2xl px-12 py-8 min-w-[200px]"
                >
                  GAK MAU! HMPH (｡•̀ ⤙ •́ ｡ꐦ) !!!
                </RomanticButton>
              </div>

              {/* Clickable "No" button that disappears after one click */}
              {!noHidden && (
                <div className="flex justify-center">
                  <RomanticButton
                    size="lg"
                    variant="outline"
                    onClick={() => setNoHidden(true)}
                    className="text-2xl px-12 py-8 min-w-[200px]"
                  >
                    GAK MAU! HMPH (｡•̀ ⤙ •́ ｡ꐦ) !!!
                  </RomanticButton>
                </div>
              )}
            </>
          )}
          
          {response === 'yes' && (
            <div className="text-center animate-fade-in">
              <div className="inline-block mb-8">
                <Sparkles className="h-32 w-32 text-romantic-peach animate-pulse-slow" />
              </div>
              
              <h2 className="font-cursive text-5xl sm:text-6xl md:text-7xl text-romantic-peach mb-8">
                Asekkk mau nih cie ¬‿¬
              </h2>
              
              <p className="font-rounded text-2xl text-romantic-lavender/90 leading-relaxed max-w-2xl mx-auto mb-8">
                 Jangan lupa Screenshot ini terus kirim ke aku—biar ada bukti hitam di atas pink 🩷
              </p>
              
              <div className="bg-romantic-white/80 rounded-3xl p-8 max-w-xl mx-auto border-2 border-romantic-peach/30 shadow-romantic-glow">
                <p className="font-cursive text-3xl text-romantic-lavender mb-4">
                  Kali ini beneran gak akan main-main lagi
                </p>
                <p className="font-rounded text-lg text-romantic-lavender/80">
                  Yuk, kita jalanin barengan ya 💕
                </p>
              </div>
            </div>
          )}
          
          {response === 'thinking' && (
            <div className="text-center animate-fade-in">
              <div className="inline-block mb-8">
                <Heart className="h-24 w-24 text-romantic-lavender fill-romantic-lavender/20 animate-pulse-slow" />
              </div>
              
              <h2 className="font-cursive text-4xl sm:text-5xl md:text-6xl text-romantic-lavender mb-8">
                Halah, kepencet kan? (ㆆࡇㆆ")
              </h2>
              
              <p className="font-rounded text-xl text-romantic-lavender/90 leading-relaxed max-w-2xl mx-auto mb-8">
                Kalau beneran belum mau ya nggak apa-apa, aku hargain. Tapi kalau cuma ngetes tombol, balik lagi sana (ㆆ_ㆆ)
              </p>
              
              <div className="bg-romantic-lavender/10 rounded-3xl p-8 max-w-xl mx-auto border-2 border-romantic-lavender/20">
                <p className="font-rounded text-lg text-romantic-lavender/80">
                  GAK MAU ANJIR BALIK GAK?! ( •̀⤙•́ ) 
                </p>
              </div>
              
              <RomanticButton
                size="lg"
                variant="ghost"
                onClick={() => setResponse(null)}
                className="mt-8"
              >
                Balik anjir pilih yang bener!( •̀ - •́ )
              </RomanticButton>
            </div>
          )}
        </PageFadeIn>
      </div>
    </>
  );
}

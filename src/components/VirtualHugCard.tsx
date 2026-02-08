import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function VirtualHugCard() {
  const [isHugging, setIsHugging] = useState(false);

  const handleHug = () => {
    setIsHugging(true);

    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200]);
    }

    setTimeout(() => setIsHugging(false), 4000);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-2xl mx-auto">
        <button
          onClick={handleHug}
          disabled={isHugging}
          className={`w-full group relative overflow-hidden transition-all duration-500 ${
            isHugging ? 'scale-105' : 'hover:scale-102'
          }`}
        >
          <div className={`relative bg-gradient-to-br from-rose-100 via-pink-50 to-peach-100 rounded-3xl p-12 shadow-2xl transition-all duration-500 ${
            isHugging ? 'shadow-rose-300/50' : 'shadow-rose-200/30'
          }`}>
            <div className={`absolute inset-0 bg-gradient-to-br from-rose-300/20 to-pink-300/20 rounded-3xl transition-opacity duration-500 ${
              isHugging ? 'opacity-100' : 'opacity-0'
            }`}></div>

            <div className="relative z-10 text-center">
              {!isHugging ? (
                <>
                  <div className="mb-6 flex justify-center">
                    <div className="relative">
                      <Heart
                        className="text-rose-400 group-hover:scale-110 transition-transform"
                        size={80}
                        fill="currentColor"
                      />
                      <div className="absolute inset-0 animate-ping">
                        <Heart className="text-rose-300" size={80} fill="currentColor" />
                      </div>
                    </div>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-rose-600 mb-4">
                    Tap to receive a warm hug
                  </h3>
                  <p className="text-lg text-rose-500/80">
                    Let me hold you close, even from afar
                  </p>
                </>
              ) : (
                <div className="animate-fadeIn">
                  <div className="mb-6 relative">
                    <div className="flex justify-center items-center gap-2">
                      <div className="w-32 h-32 bg-gradient-to-br from-rose-300 to-pink-300 rounded-full flex items-center justify-center animate-hugWrap shadow-2xl">
                        <span className="text-6xl">🤗</span>
                      </div>
                    </div>
                    <div className="absolute inset-0 flex justify-center items-center">
                      {[...Array(12)].map((_, i) => (
                        <Heart
                          key={i}
                          className="absolute text-rose-400 animate-heartBurst"
                          size={24}
                          fill="currentColor"
                          style={{
                            animationDelay: `${i * 0.1}s`,
                            transform: `rotate(${i * 30}deg) translateY(-60px)`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-rose-600 mb-4 animate-pulse">
                    Close your eyes and feel this hug ❤️
                  </h3>
                  <p className="text-lg text-rose-500/80">
                    You're wrapped in all my love
                  </p>
                </div>
              )}
            </div>
          </div>
        </button>
      </div>
    </section>
  );
}

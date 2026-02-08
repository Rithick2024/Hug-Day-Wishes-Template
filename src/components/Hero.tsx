import { Heart } from 'lucide-react';
import { useState } from 'react';

interface HeroProps {
  onSendHug: (message: string) => void;
}

export default function Hero({ onSendHug }: HeroProps) {
  const [isHugging, setIsHugging] = useState(false);

  const handleSendHug = () => {
    setIsHugging(true);
    onSendHug("Hug delivered with all my love ❤️");
    setTimeout(() => setIsHugging(false), 3000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-rose-200/40 via-pink-200/40 to-peach-200/40 animate-pulse" style={{ animationDuration: '4s' }}></div>

      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${5 + Math.random() * 5}s`,
            }}
          >
            <Heart
              className="text-rose-300/30"
              size={Math.random() * 20 + 10}
              fill="currentColor"
            />
          </div>
        ))}
      </div>

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div className="mb-8 animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-bold text-rose-600 mb-4 drop-shadow-lg">
            Happy Hug Day,
          </h1>
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 bg-clip-text text-transparent">
            My Favorite Person 🤗❤️
          </h2>
        </div>

        <p className="text-xl md:text-2xl text-rose-700/80 mb-12 font-medium">
          If you were here, I'd never let go.
        </p>

        <button
          onClick={handleSendHug}
          disabled={isHugging}
          className="group relative px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white text-xl font-semibold rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 disabled:opacity-50"
        >
          <span className="relative z-10 flex items-center gap-2">
            {isHugging ? (
              <>
                <span className="animate-pulse">Sending...</span>
                <Heart className="animate-ping" fill="currentColor" />
              </>
            ) : (
              <>
                Send a Hug
                <Heart className="group-hover:scale-110 transition-transform" />
              </>
            )}
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-rose-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
        </button>

        {isHugging && (
          <div className="mt-12 animate-fadeIn">
            <div className="flex justify-center items-center gap-4">
              <div className="w-20 h-20 bg-rose-300 rounded-full animate-hugLeft flex items-center justify-center">
                <span className="text-3xl">🧸</span>
              </div>
              <Heart className="text-rose-500 animate-pulse" size={40} fill="currentColor" />
              <div className="w-20 h-20 bg-pink-300 rounded-full animate-hugRight flex items-center justify-center">
                <span className="text-3xl">🧸</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

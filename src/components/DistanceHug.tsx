import { useState } from 'react';
import { Heart } from 'lucide-react';

export default function DistanceHug() {
  const [isHugging, setIsHugging] = useState(false);

  const handleDistanceHug = () => {
    setIsHugging(true);
    setTimeout(() => setIsHugging(false), 4000);
  };

  return (
    <section className="py-20 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-gradient-to-br from-peach-100 via-rose-50 to-pink-100 rounded-3xl p-12 shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-rose-600 mb-6">
            Even if we're miles apart…
          </h2>

          <div className="relative h-32 mb-8 flex items-center justify-center">
            {!isHugging ? (
              <div className="flex items-center gap-8">
                <Heart className="text-rose-400" size={48} fill="currentColor" />
                <div className="text-2xl text-rose-400">- - - - - - -</div>
                <Heart className="text-pink-400" size={48} fill="currentColor" />
              </div>
            ) : (
              <div className="relative">
                <Heart
                  className="text-rose-400 absolute animate-heartTravelLeft"
                  size={48}
                  fill="currentColor"
                  style={{ left: '-100px' }}
                />
                <Heart
                  className="text-pink-400 absolute animate-heartTravelRight"
                  size={48}
                  fill="currentColor"
                  style={{ right: '-100px' }}
                />
                <Heart
                  className="text-rose-500 animate-heartGlow"
                  size={64}
                  fill="currentColor"
                />
              </div>
            )}
          </div>

          {isHugging && (
            <p className="text-2xl font-semibold text-rose-600 mb-6 animate-fadeIn">
              Distance can't stop this hug ❤️
            </p>
          )}

          <button
            onClick={handleDistanceHug}
            disabled={isHugging}
            className="px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white text-lg font-semibold rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 disabled:opacity-50"
          >
            {isHugging ? 'Hugging...' : 'Hug Me Anyway'}
          </button>
        </div>
      </div>
    </section>
  );
}

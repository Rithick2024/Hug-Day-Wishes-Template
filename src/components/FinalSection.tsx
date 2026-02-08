import { useState } from 'react';
import { Heart, RotateCcw } from 'lucide-react';

export default function FinalSection() {
  const [isSaved, setIsSaved] = useState(false);
  const [replayCount, setReplayCount] = useState(0);

  const handleSave = () => {
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleReplay = () => {
    setReplayCount(prev => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="py-20 px-4 min-h-screen flex items-center justify-center">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-rose-600 mb-12 leading-tight">
          A hug from you fixes everything.
        </h2>

        <div className="relative mb-12">
          <div className="relative inline-block">
            <Heart
              className="text-rose-500 animate-heartbeat"
              size={120}
              fill="currentColor"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <Heart
                className="text-rose-400 animate-ping"
                size={120}
                fill="currentColor"
              />
            </div>
          </div>
        </div>

        <div className="mb-12">
          <button
            onClick={handleSave}
            className={`px-8 py-4 text-xl font-semibold rounded-full shadow-2xl transition-all duration-500 ${
              isSaved
                ? 'bg-green-400 text-white scale-110'
                : 'bg-gradient-to-r from-rose-400 to-pink-400 text-white hover:scale-105'
            }`}
          >
            {isSaved ? (
              <span className="flex items-center gap-2">
                ✓ Saved Forever
              </span>
            ) : (
              <span className="flex items-center gap-2">
                Saving this hug for lifetime access ❤️
              </span>
            )}
          </button>
        </div>

        {isSaved && (
          <div className="mb-8 animate-fadeIn">
            <div className="bg-gradient-to-r from-rose-100 to-pink-100 rounded-2xl p-6 inline-block">
              <p className="text-xl font-bold text-rose-700">
                🎉 Unlimited hugs subscription activated! 🎉
              </p>
              <p className="text-sm text-rose-600 mt-2">
                Valid forever · No expiration · Infinite love included
              </p>
            </div>
          </div>
        )}

        <button
          onClick={handleReplay}
          className="group inline-flex items-center gap-3 px-8 py-4 bg-white/80 backdrop-blur-sm text-rose-600 text-lg font-semibold rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
        >
          <RotateCcw className="group-hover:rotate-180 transition-transform duration-500" size={24} />
          Replay Hug
        </button>

        {replayCount > 0 && (
          <p className="mt-6 text-rose-500 animate-fadeIn">
            You've replayed this {replayCount} time{replayCount > 1 ? 's' : ''}
            {replayCount >= 5 && ' - Someone loves their hugs! 💕'}
          </p>
        )}

        <div className="mt-16 text-rose-400/60 text-sm">
          <p>Made with endless love ❤️</p>
        </div>
      </div>
    </section>
  );
}

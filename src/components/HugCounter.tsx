import { useState } from 'react';
import { Heart } from 'lucide-react';

const messages = [
  "That felt nice",
  "One more please",
  "This is perfect",
  "Don't stop",
  "I could stay here forever",
  "You give the best hugs",
  "More hugs please",
  "This feels like home",
  "Never let go",
  "Warning: You are now permanently hugged ❤️",
];

export default function HugCounter() {
  const [hugCount, setHugCount] = useState(0);
  const [currentMessage, setCurrentMessage] = useState('');
  const [showMessage, setShowMessage] = useState(false);

  const handleHug = () => {
    const newCount = hugCount + 1;
    setHugCount(newCount);

    const messageIndex = Math.min(newCount - 1, messages.length - 1);
    setCurrentMessage(messages[messageIndex]);
    setShowMessage(true);

    setTimeout(() => setShowMessage(false), 2000);
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-pink-50/50 to-transparent">
      <div className="max-w-3xl mx-auto text-center">
        <div className="bg-white/50 backdrop-blur-sm rounded-3xl p-12 shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-rose-600 mb-8">
            Hug Meter
          </h2>

          <div className="mb-8">
            <div className="relative inline-block">
              <div className="text-8xl font-bold bg-gradient-to-r from-rose-500 to-pink-500 bg-clip-text text-transparent">
                {hugCount}
              </div>
              <div className="absolute -top-4 -right-4">
                <Heart className="text-rose-400 animate-pulse" size={32} fill="currentColor" />
              </div>
            </div>
            <p className="text-xl text-rose-500 mt-4">
              Hugs received today
            </p>
          </div>

          {showMessage && (
            <div className="mb-6 animate-fadeIn">
              <p className="text-2xl font-semibold text-rose-600 bg-rose-100 rounded-full py-3 px-6 inline-block">
                {currentMessage}
              </p>
            </div>
          )}

          <button
            onClick={handleHug}
            className="group relative px-8 py-4 bg-gradient-to-r from-rose-400 to-pink-400 text-white text-xl font-semibold rounded-full shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              Give Me Another Hug
              <Heart className="group-hover:scale-125 transition-transform" size={24} />
            </span>
          </button>

          {hugCount >= 10 && (
            <div className="mt-8 animate-fadeIn">
              <div className="bg-gradient-to-r from-rose-200 to-pink-200 rounded-2xl p-6">
                <p className="text-xl font-bold text-rose-700">
                  🎉 Achievement Unlocked: Hug Master! 🎉
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

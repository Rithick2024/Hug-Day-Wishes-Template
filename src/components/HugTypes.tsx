import { useState } from 'react';

interface HugType {
  emoji: string;
  name: string;
  message: string;
  color: string;
}

const hugTypes: HugType[] = [
  {
    emoji: '🤍',
    name: 'Comfort Hug',
    message: 'This hug removes all your stress',
    color: 'from-gray-200 to-gray-100',
  },
  {
    emoji: '🧸',
    name: 'Tight Hug',
    message: 'Stay here… a little longer',
    color: 'from-amber-200 to-orange-100',
  },
  {
    emoji: '❤️',
    name: 'Long Hug',
    message: "You're safe in my arms",
    color: 'from-rose-300 to-pink-200',
  },
  {
    emoji: '🥰',
    name: 'Cute Hug',
    message: 'My favorite place is with you',
    color: 'from-pink-300 to-rose-200',
  },
  {
    emoji: '🤗',
    name: 'Bear Hug',
    message: 'Sending unlimited hugs',
    color: 'from-yellow-200 to-amber-100',
  },
];

export default function HugTypes() {
  const [selectedHug, setSelectedHug] = useState<number | null>(null);

  const handleHugClick = (index: number) => {
    setSelectedHug(index);
    setTimeout(() => setSelectedHug(null), 3000);
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-transparent via-rose-50/50 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-rose-600 mb-4">
            Choose Your Hug
          </h2>
          <p className="text-lg text-rose-500/80">
            Each one made with love, just for you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {hugTypes.map((hug, index) => (
            <button
              key={index}
              onClick={() => handleHugClick(index)}
              className={`group relative overflow-hidden transition-all duration-300 ${
                selectedHug === index ? 'scale-105' : 'hover:scale-105'
              }`}
            >
              <div className={`bg-gradient-to-br ${hug.color} rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300`}>
                <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
                  {hug.emoji}
                </div>
                <h3 className="text-xl font-semibold text-rose-700 mb-2">
                  {hug.name}
                </h3>
                {selectedHug === index && (
                  <p className="text-sm text-rose-600 animate-fadeIn font-medium">
                    {hug.message}
                  </p>
                )}
              </div>

              {selectedHug === index && (
                <div className="absolute inset-0 pointer-events-none">
                  <div className="absolute inset-0 bg-white/30 rounded-2xl animate-ping"></div>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

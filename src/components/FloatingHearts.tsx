import { Heart } from 'lucide-react';

interface FloatingHeartsProps {
  active: boolean;
}

export default function FloatingHearts({ active }: FloatingHeartsProps) {
  if (!active) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      {[...Array(30)].map((_, i) => (
        <Heart
          key={i}
          className="absolute text-rose-400 animate-floatUp"
          size={Math.random() * 30 + 20}
          fill="currentColor"
          style={{
            left: `${Math.random() * 100}%`,
            bottom: '-50px',
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${3 + Math.random() * 2}s`,
          }}
        />
      ))}
    </div>
  );
}

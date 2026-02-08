import { useEffect, useState } from 'react';
import { Heart } from 'lucide-react';

interface TrailHeart {
  id: number;
  x: number;
  y: number;
}

export default function CursorTrail() {
  const [hearts, setHearts] = useState<TrailHeart[]>([]);

  useEffect(() => {
    let heartId = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.7) {
        const newHeart: TrailHeart = {
          id: heartId++,
          x: e.clientX,
          y: e.clientY,
        };

        setHearts(prev => [...prev, newHeart]);

        setTimeout(() => {
          setHearts(prev => prev.filter(h => h.id !== newHeart.id));
        }, 1000);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {hearts.map(heart => (
        <div
          key={heart.id}
          className="absolute animate-fadeOut"
          style={{
            left: heart.x,
            top: heart.y,
            transform: 'translate(-50%, -50%)',
          }}
        >
          <Heart className="text-rose-400/60" size={16} fill="currentColor" />
        </div>
      ))}
    </div>
  );
}

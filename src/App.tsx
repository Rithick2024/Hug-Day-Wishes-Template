import { useState, useEffect } from 'react';
import Hero from './components/Hero';
import VirtualHugCard from './components/VirtualHugCard';
import HugTypes from './components/HugTypes';
import DistanceHug from './components/DistanceHug';
import HugCounter from './components/HugCounter';
import LoveNote from './components/LoveNote';
import FinalSection from './components/FinalSection';
import FloatingHearts from './components/FloatingHearts';
import CursorTrail from './components/CursorTrail';

function App() {
  const [showHearts, setShowHearts] = useState(false);
  const [hugMessage, setHugMessage] = useState('');

  useEffect(() => {
    document.title = "Happy Hug Day ❤️";
  }, []);

  const triggerHugAnimation = (message: string) => {
    setShowHearts(true);
    setHugMessage(message);
    setTimeout(() => {
      setShowHearts(false);
      setHugMessage('');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-peach-50 overflow-x-hidden">
      <CursorTrail />
      <FloatingHearts active={showHearts} />

      {hugMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
          <div className="bg-white/90 backdrop-blur-lg px-8 py-6 rounded-3xl shadow-2xl animate-bounce">
            <p className="text-2xl font-semibold text-rose-600">{hugMessage}</p>
          </div>
        </div>
      )}

      <div className="relative z-10">
        <Hero onSendHug={triggerHugAnimation} />
        <VirtualHugCard />
        <HugTypes />
        <DistanceHug />
        <HugCounter />
        <LoveNote />
        <FinalSection />
      </div>
    </div>
  );
}

export default App;

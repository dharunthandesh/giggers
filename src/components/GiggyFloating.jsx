import React, { useState, useEffect } from 'react';
import { SpeechBubble } from './SpeechBubble';

export function GiggyFloating({ hint = 'Need help? Ask Giggy!', onClick }) {
  const [visible, setVisible] = useState(true);
  const [popKey, setPopKey] = useState(0);

  useEffect(() => {
    setVisible(true);
    setPopKey((k) => k + 1);
    const t = setTimeout(() => setVisible(false), 5500);
    return () => clearTimeout(t);
  }, [hint]);

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => {
        setVisible(true);
        setPopKey((k) => k + 1);
      }}
      title="Ask Giggy — Help & Support"
      className="fixed bottom-20 right-3 md:bottom-8 md:right-6 z-40 group cursor-pointer focus:outline-none flex flex-col items-end"
    >
      {visible && hint && (
        <div key={popKey} className="mb-1 mr-3 pointer-events-none">
          <SpeechBubble text={hint} speed={34} startDelay={160} tailClassName="right-5" />
        </div>
      )}

      <div className="relative flex flex-col items-center">
        <span className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-[#4F46E5] text-white text-xs font-bold flex items-center justify-center shadow-md ring-2 ring-white z-10 group-hover:scale-110 transition-transform">
          ?
        </span>
        <div className="w-16 h-20 flex items-end justify-center drop-shadow-lg group-hover:-translate-y-1 transition-transform animate-float-slow">
          <img
            src="/assets/giggy-standing.png"
            alt="Giggy Helper"
            className="h-20 w-auto object-contain select-none"
          />
        </div>
      </div>
    </button>
  );
}

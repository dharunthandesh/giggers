import React, { useState, useEffect } from 'react';

export function TypewriterText({
  text,
  speed = 36,
  startDelay = 160,
  showCursor = true,
  className = '',
}) {
  const chars = Array.from(text || '');
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(0);
    if (!chars.length) return;

    let intervalId;
    const delayTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        setCount((c) => {
          if (c >= chars.length) {
            clearInterval(intervalId);
            return c;
          }
          return c + 1;
        });
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(delayTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [text, speed, startDelay, chars.length]);

  const visible = chars.slice(0, count).join('');
  const isTyping = count < chars.length;

  return (
    <span className={`relative inline-block ${className}`}>
      {/* Ghost span preserves exact final bubble dimensions so tail never shifts */}
      <span aria-hidden="true" className="invisible whitespace-pre-line">
        {text}
      </span>
      <span className="absolute inset-0 whitespace-pre-line">
        {visible}
        {showCursor && isTyping && (
          <span className="inline-block w-[2px] h-[1em] bg-[#1D4ED8] align-middle ml-0.5 animate-caret-blink" />
        )}
      </span>
    </span>
  );
}

export function SpeechBubble({
  text,
  speed = 36,
  startDelay = 180,
  tailClassName = 'right-6',
  className = '',
}) {
  return (
    <div
      key={text}
      className={`animate-bubble-pop px-3.5 py-1.5 rounded-full bg-white shadow-lg border-2 border-[#38BDF8] text-[11.5px] font-bold text-[#01133B] whitespace-nowrap relative ${className}`}
    >
      <TypewriterText text={text} speed={speed} startDelay={startDelay} />
      <span
        className={`absolute -bottom-1.5 ${tailClassName} w-2.5 h-2.5 bg-white border-r-2 border-b-2 border-[#38BDF8] rotate-45`}
      />
    </div>
  );
}

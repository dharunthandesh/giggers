import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Check,
  User,
  Zap,
  MessagesSquare,
  MapPin,
} from 'lucide-react';
import { TRUST_CARDS } from '../data/mockData';
import { SpeechBubble } from '../components/SpeechBubble';

export function WorkerLoginScreen({ phone, setPhone, onBack, onSendOtp }) {
  const [activeCard, setActiveCard] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showCreateInfo, setShowCreateInfo] = useState(false);
  const touchStartX = useRef(null);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % TRUST_CARDS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [isPaused]);

  const cleanDigits = phone.replace(/\D/g, '');
  const isReady = cleanDigits.length >= 10;

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (diff > 36) {
        setActiveCard((prev) => (prev + 1) % TRUST_CARDS.length);
      } else if (diff < -36) {
        setActiveCard((prev) => (prev - 1 + TRUST_CARDS.length) % TRUST_CARDS.length);
      }
      touchStartX.current = null;
    }
    setIsPaused(false);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#DCE8FC] flex flex-col items-center justify-center md:py-8 md:px-4">
      <div className="w-full md:max-w-[420px] min-h-screen md:min-h-[780px] md:rounded-[32px] md:shadow-[0_24px_70px_-15px_rgba(1,19,59,0.16)] bg-gradient-to-b from-[#EDF3FF] via-[#E8F1FF] to-[#DFECFF] md:border md:border-[#C7DBFF] overflow-hidden flex flex-col relative">
        {/* Top-right Organic Sky-Blue Blob (matches Page 1) */}
        <svg
          viewBox="0 0 320 420"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-16 w-[240px] h-[310px] text-[#BBD5FF]/90"
        >
          <path
            d="M210.5 18.2C258.4 31.5 294.7 84.1 304.2 141.6C313.8 199.1 296.6 261.4 259.1 304.2C221.6 347.1 163.8 370.5 117.6 351.2C71.5 331.9 37 269.9 43.2 216.1C49.5 162.3 96.4 116.8 119.3 66.2C142.3 15.6 162.5 4.9 210.5 18.2Z"
            fill="currentColor"
          />
        </svg>

        {/* Top Light-Blue Header */}
        <div className="relative z-10 px-6 pt-5 pb-7">
          {/* Top Bar: Back + Worker Portal */}
          <div className="flex items-center justify-between gap-2 mb-5">
            <button
              onClick={onBack}
              className="w-9 h-9 -ml-1 rounded-full hover:bg-white/60 text-[#01133B] flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 border border-[#C7DBFF] text-[#01133B] text-[10.5px] font-bold tracking-wider uppercase shadow-2xs">
              <span className="w-4 h-4 rounded-full bg-[#16A34A] text-white flex items-center justify-center">
                <User className="w-2.5 h-2.5" />
              </span>
              <span>WORKER PORTAL</span>
            </div>

            <div className="w-9" />
          </div>

          <h1 className="text-[29px] font-extrabold text-[#01133B] leading-tight tracking-tight">
            Sign In
          </h1>
          <p className="text-[13px] text-slate-600 mt-1 mb-5 leading-relaxed">
            Sign in with your phone number to find verified shifts near you.
          </p>

          {/* 3D Coverflow Peeking Trust Card Carousel */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="-mx-6 select-none"
          >
            <div
              className="relative h-[112px] flex items-center justify-center overflow-hidden"
              style={{ perspective: '900px' }}
            >
              {/* Soft radial glow behind center card */}
              <div className="pointer-events-none absolute w-64 h-20 rounded-full bg-[#3B82F6]/20 blur-xl" />

              {TRUST_CARDS.map((item, idx) => {
                const n = TRUST_CARDS.length;
                const rawOffset = (idx - activeCard + n) % n;
                const pos = rawOffset === n - 1 ? -1 : rawOffset;

                let transform = 'translateX(0%) scale(0.72) translateZ(-90px)';
                let opacity = 0;
                let zIndex = 10;
                let pointerEvents = 'none';

                if (pos === 0) {
                  transform = 'translateX(0%) scale(1) rotateY(0deg)';
                  opacity = 1;
                  zIndex = 30;
                  pointerEvents = 'auto';
                } else if (pos === 1) {
                  transform = 'translateX(80%) scale(0.82) rotateY(-15deg)';
                  opacity = 0.5;
                  zIndex = 20;
                  pointerEvents = 'auto';
                } else if (pos === -1) {
                  transform = 'translateX(-80%) scale(0.82) rotateY(15deg)';
                  opacity = 0.5;
                  zIndex = 20;
                  pointerEvents = 'auto';
                }

                const isCenter = pos === 0;

                return (
                  <div
                    key={item.id}
                    onClick={() =>
                      isCenter
                        ? setActiveCard((prev) => (prev + 1) % n)
                        : setActiveCard(idx)
                    }
                    style={{
                      transform,
                      opacity,
                      zIndex,
                      pointerEvents,
                      transition:
                        'transform 380ms cubic-bezier(0.2, 0.95, 0.3, 1.04), opacity 300ms ease',
                    }}
                    className={`absolute w-[calc(100%-64px)] rounded-2xl p-3 cursor-pointer overflow-hidden ${
                      isCenter
                        ? 'bg-white border border-[#93C5FD] shadow-[0_14px_30px_-8px_rgba(29,78,216,0.22)] ring-1 ring-[#DBEAFE]'
                        : 'bg-white/75 border border-[#D4E4FF] shadow-sm blur-[0.5px]'
                    }`}
                  >
                    {/* Quick glossy sheen sweep when card lands in center */}
                    {isCenter && (
                      <div
                        key={`sheen-${activeCard}`}
                        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#DBEAFE]/70 to-transparent animate-card-sheen"
                      />
                    )}
                    <div className="flex items-center gap-3">
                      {idx === 0 ? (
                        <div className="w-13 h-13 rounded-xl overflow-hidden shrink-0 bg-[#0A1D54] ring-1 ring-slate-200/70">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover object-top scale-125"
                          />
                        </div>
                      ) : idx === 1 ? (
                        <div className="w-13 h-13 rounded-xl shrink-0 bg-gradient-to-br from-[#01133B] to-[#1D4ED8] text-white flex flex-col items-center justify-center shadow-xs">
                          <Zap className="w-4 h-4 text-[#FACC15]" strokeWidth={2.4} />
                          <span className="text-[8.5px] font-extrabold tracking-wide mt-0.5">
                            48H PAY
                          </span>
                        </div>
                      ) : idx === 2 ? (
                        <div className="w-13 h-13 rounded-xl shrink-0 bg-gradient-to-br from-[#16A34A] to-[#059669] text-white flex flex-col items-center justify-center shadow-xs">
                          <MessagesSquare className="w-4 h-4 text-white" strokeWidth={2.2} />
                          <span className="text-[8.5px] font-extrabold tracking-wide mt-0.5">
                            DIRECT
                          </span>
                        </div>
                      ) : (
                        <div className="w-13 h-13 rounded-xl shrink-0 bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-white flex flex-col items-center justify-center shadow-xs">
                          <MapPin className="w-4 h-4 text-white" strokeWidth={2.3} />
                          <span className="text-[8.5px] font-extrabold tracking-wide mt-0.5">
                            5 KM
                          </span>
                        </div>
                      )}

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-[9.5px] font-extrabold tracking-wider uppercase text-[#1D4ED8]">
                            {item.badge}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#15803D] text-[9px] font-bold">
                            {item.pillTag}
                          </span>
                        </div>
                        <div className="text-[13px] font-extrabold text-[#01133B] leading-snug truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate mt-0.5">
                          {item.steps.map((s) => s.label).join(' · ')} · {item.checkText}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Animated Progress Dots */}
            <div className="flex items-center justify-center gap-1.5 mt-2">
              {TRUST_CARDS.map((t, idx) => {
                const isCurrent = idx === activeCard;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveCard(idx)}
                    aria-label={`Trust card ${idx + 1}`}
                    className={`h-1.5 rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                      isCurrent ? 'w-7 bg-[#DBEAFE]' : 'w-1.5 bg-[#BFDBFE] hover:bg-[#93C5FD]'
                    }`}
                  >
                    {isCurrent && (
                      <span
                        key={`${activeCard}-${isPaused ? 'p' : 'r'}`}
                        className={`block h-full w-full rounded-full bg-[#1D4ED8] ${
                          isPaused ? '' : 'animate-pill-progress'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Peeking Giggy with popping typewriter bubble */}
          <div className="mt-3 flex items-end justify-end -mb-10 pr-1 pointer-events-none relative z-20">
            <div className="mb-10 mr-1">
              <SpeechBubble
                text="Enter your number 👇"
                speed={36}
                startDelay={220}
                tailClassName="right-4"
              />
            </div>
            <img
              src="/assets/giggy-standing.png"
              alt="Giggy"
              className="h-20 w-auto object-contain drop-shadow-md animate-float-slow"
            />
          </div>
        </div>

        {/* Bottom White Rounded Sheet */}
        <div className="relative z-10 flex-1 bg-white rounded-t-[34px] px-6 pt-8 pb-6 flex flex-col justify-between shadow-[0_-10px_35px_-10px_rgba(1,19,59,0.1)]">
          <div>
            {/* Pill Phone Input */}
            <div className="relative flex items-center">
              <Phone className="w-4 h-4 text-slate-400 absolute left-5 pointer-events-none" />
              <input
                type="tel"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                placeholder="Phone Number (e.g. 9876543210)"
                className={`w-full pl-12 pr-5 py-4 rounded-full bg-[#F1F5F9] border-2 text-[14.5px] font-semibold text-[#01133B] placeholder-slate-400 focus:outline-none transition-colors ${
                  isReady
                    ? 'border-[#22C55E] bg-[#F8FAFC]'
                    : 'border-transparent focus:border-[#1D4ED8] focus:bg-white'
                }`}
              />
            </div>

            {isReady && (
              <div className="mt-3 px-4 py-2.5 rounded-full bg-[#ECFDF5] border border-[#BBF7D0] text-[#15803D] text-[12.5px] font-bold flex items-center gap-2">
                <Check className="w-4 h-4 shrink-0" />
                <span>Worker account found — ready for OTP</span>
              </div>
            )}

            <div className="mt-3 px-4 py-2.5 rounded-full bg-[#EFF6FF] text-[#1E40AF] text-[12px] font-medium flex items-center gap-2">
              <MessageCircle className="w-4 h-4 shrink-0 text-[#1D4ED8]" />
              <span>We&apos;ll send a 4-digit verification code to WhatsApp</span>
            </div>

            {/* Navy Pill CTA Button */}
            <button
              onClick={() => isReady && onSendOtp()}
              disabled={!isReady}
              className={`mt-5 w-full py-4 rounded-full font-extrabold text-[15px] flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer ${
                isReady
                  ? 'bg-[#01133B] hover:bg-[#0B2259] text-white'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none'
              }`}
            >
              <span>Send OTP</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Bottom Pill Options (matching reference layout) */}
          <div className="mt-6 pt-5 border-t border-slate-100 space-y-2.5">
            {showCreateInfo && (
              <div className="text-xs text-slate-600 bg-[#EFF6FF] rounded-2xl px-4 py-2.5 border border-[#DBEAFE] text-center">
                Sample demo mode: enter any 10-digit number and any 4-digit OTP to continue.
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowCreateInfo((v) => !v)}
              className="w-full px-5 py-3.5 rounded-full bg-white border border-slate-200/90 shadow-[0_4px_14px_-4px_rgba(1,19,59,0.08)] hover:bg-[#F8FAFF] flex items-center justify-between text-[13px] font-bold text-[#01133B] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center">
                  <User className="w-3.5 h-3.5" />
                </span>
                <span>
                  Don&apos;t have an account?{' '}
                  <span className="text-[#1D4ED8]">Create Account</span>
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-slate-500" />
            </button>

            <div className="w-full px-5 py-3 rounded-full bg-[#F8FAFF] border border-[#E2ECFF] flex items-center justify-center gap-2 text-[12px] font-semibold text-[#15803D]">
              <ShieldCheck className="w-4 h-4 text-[#16A34A]" />
              <span>Safe. Secure. Always with you.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, MessageCircle, ClipboardPaste } from 'lucide-react';

export function OtpVerifyScreen({ phone, onBack, onVerified }) {
  const [digits, setDigits] = useState(['', '', '', '']);
  const [secondsLeft, setSecondsLeft] = useState(28);
  const [whatsappHint, setWhatsappHint] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  const otpValue = digits.join('');
  const isComplete = otpValue.length === 4 && digits.every((d) => d !== '');

  const handleChange = (index, val) => {
    const num = val.replace(/\D/g, '');
    if (!num) {
      const next = [...digits];
      next[index] = '';
      setDigits(next);
      return;
    }
    if (num.length > 1) {
      const chars = num.slice(0, 4).split('');
      const next = ['', '', '', ''];
      chars.forEach((c, i) => {
        next[i] = c;
      });
      setDigits(next);
      const focusIdx = Math.min(chars.length, 3);
      inputRefs.current[focusIdx]?.focus();
      return;
    }
    const next = [...digits];
    next[index] = num;
    setDigits(next);
    if (index < 3) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === 'Enter' && isComplete) {
      onVerified();
    }
  };

  const handlePasteCode = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      const nums = clip.replace(/\D/g, '').slice(0, 4);
      if (nums.length === 4) {
        setDigits(nums.split(''));
        return;
      }
    } catch {
      // Clipboard API may be restricted; fill demo code 4821
    }
    setDigits(['4', '8', '2', '1']);
  };

  const handleOpenWhatsApp = () => {
    setWhatsappHint(true);
  };

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#DCE8FC] flex flex-col items-center justify-center md:py-8 md:px-4">
      <div className="w-full md:max-w-[420px] min-h-screen md:min-h-[780px] md:rounded-[32px] md:shadow-[0_24px_70px_-15px_rgba(1,19,59,0.16)] overflow-hidden flex flex-col bg-gradient-to-b from-[#EDF3FF] via-[#E8F1FF] to-[#DFECFF] md:border md:border-[#C7DBFF] relative">
        {/* Top-right Organic Sky-Blue Blob (matches Page 1 & 2) */}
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
        <div className="relative z-10 px-6 pt-5 pb-12">
          <button
            onClick={onBack}
            className="w-9 h-9 -ml-1 rounded-full hover:bg-white/60 text-[#01133B] flex items-center justify-center mb-5 transition-colors cursor-pointer"
            aria-label="Back"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <h1 className="text-[28px] font-extrabold text-[#01133B] tracking-tight">Enter OTP</h1>
          <p className="text-[14px] text-slate-600 mt-1">Sent to {phone || '9876543210'}</p>

          {/* Giggy peeking */}
          <div className="absolute right-4 -bottom-2 z-20 flex flex-col items-end pointer-events-none">
            <div className="mb-0.5 mr-6 px-3.5 py-1.5 rounded-full bg-white shadow-lg border-2 border-[#38BDF8] text-[11.5px] font-bold text-[#01133B] whitespace-nowrap relative">
              Enter your code here 👇
              <span className="absolute -bottom-1.5 right-6 w-2.5 h-2.5 bg-white border-r-2 border-b-2 border-[#38BDF8] rotate-45" />
            </div>
            <img
              src="/assets/giggy-standing.png"
              alt="Giggy"
              className="h-24 w-auto object-contain drop-shadow-md"
            />
          </div>
        </div>

        {/* Bottom White Sheet */}
        <div className="flex-1 bg-white rounded-t-[34px] px-6 pt-10 pb-8 flex flex-col items-center relative z-10 shadow-[0_-10px_35px_-10px_rgba(1,19,59,0.1)]">
          <p className="text-[13.5px] text-slate-500 font-medium">We sent a 4-digit code to</p>
          <p className="text-[16px] font-extrabold text-[#01133B] mt-1">{phone || '9876543210'}</p>

          {/* 4 OTP Inputs */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3.5 mt-7 mb-6">
            {digits.map((digit, i) => (
              <input
                key={i}
                ref={(el) => (inputRefs.current[i] = el)}
                type="text"
                inputMode="numeric"
                maxLength={4}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className={`w-12 h-14 sm:w-14 sm:h-16 rounded-2xl text-center text-xl sm:text-2xl font-extrabold text-[#01133B] border-2 transition-all focus:outline-none ${
                  digit
                    ? 'border-[#01133B] bg-slate-50'
                    : 'border-slate-200 focus:border-[#01133B]'
                }`}
              />
            ))}
          </div>

          {/* Open WhatsApp + Paste code */}
          <div className="w-full grid grid-cols-2 gap-2.5 sm:gap-3 mb-4">
            <button
              onClick={handleOpenWhatsApp}
              className="py-3 px-2 sm:px-3 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white font-bold text-[12.5px] sm:text-[13.5px] flex items-center justify-center gap-1.5 sm:gap-2 shadow-sm cursor-pointer transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span className="truncate">Open WhatsApp</span>
            </button>
            <button
              onClick={handlePasteCode}
              className="py-3 px-2 sm:px-3 rounded-full bg-white hover:bg-slate-50 border border-slate-200 text-[#01133B] font-bold text-[12.5px] sm:text-[13.5px] flex items-center justify-center gap-1.5 sm:gap-2 shadow-xs cursor-pointer transition-colors"
            >
              <ClipboardPaste className="w-4 h-4 shrink-0" />
              <span className="truncate">Paste code</span>
            </button>
          </div>

          {whatsappHint && (
            <div className="w-full mb-3 px-3.5 py-2.5 rounded-2xl bg-[#ECFDF5] border border-[#BBF7D0] text-[12px] text-[#15803D] text-center font-medium">
              Demo WhatsApp OTP: <span className="font-extrabold">4821</span> — click{' '}
              <button onClick={handlePasteCode} className="underline font-bold cursor-pointer">
                Paste code
              </button>{' '}
              or enter any 4 digits.
            </div>
          )}

          <p className="text-[12px] text-slate-500 text-center leading-relaxed max-w-[300px] mb-6">
            In WhatsApp, tap <span className="font-bold text-[#01133B]">Copy code</span>, then come
            back here. We check the code as soon as all 4 digits are in.
          </p>

          <button
            onClick={() => isComplete && onVerified()}
            disabled={!isComplete}
            className={`w-full py-4 rounded-full font-extrabold text-[15px] transition-all cursor-pointer ${
              isComplete
                ? 'bg-[#01133B] hover:bg-[#0B2259] text-white shadow-lg'
                : 'bg-[#8D99AE] text-white cursor-not-allowed'
            }`}
          >
            Verify OTP
          </button>

          <div className="mt-5 text-[13px] text-slate-500">
            {secondsLeft > 0 ? (
              <span>
                Resend in <span className="font-bold text-[#01133B]">{secondsLeft}s</span>
              </span>
            ) : (
              <button
                onClick={() => setSecondsLeft(30)}
                className="text-[#16A34A] font-bold hover:underline cursor-pointer"
              >
                Resend OTP
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { ChevronLeft, MapPin, Bell, Share2, Check, Clock } from 'lucide-react';

export function WorkStepsScreen({ job, onBack, onCompleteStep }) {
  const [toast, setToast] = useState('');

  if (!job) return null;

  const playMarioCoin = () => {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const now = ctx.currentTime;
      const playTone = (freq, start, dur) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.08, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + dur);
      };
      playTone(987.77, now, 0.1);
      playTone(1318.51, now + 0.1, 0.25);
    } catch {
      // Ignore if AudioContext blocked
    }
    setToast('Coin sound played!');
    setTimeout(() => setToast(''), 2200);
  };

  const handleShare = () => {
    setToast('Job pipeline link copied!');
    setTimeout(() => setToast(''), 2200);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC]">
      {/* Dark Navy Top Header */}
      <div className="bg-[#01133B] text-white px-5 pt-5 pb-12">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-slate-300 hover:text-white mb-3 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Active Job</span>
        </button>

        <h1 className="text-[22px] font-extrabold tracking-tight">{job.title}</h1>
        <div className="flex items-center gap-1.5 text-[12px] text-slate-300 mt-1">
          <MapPin className="w-3.5 h-3.5 text-slate-400" />
          <span>{job.city}</span>
        </div>
      </div>

      {/* Floating White Pipeline Tasks Card */}
      <div className="px-4 sm:px-6 -mt-7 pb-8 flex-1">
        <div className="bg-white surface-card rounded-[24px] shadow-[0_10px_30px_rgba(1,19,59,0.08)] border border-slate-100 p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
            <h2 className="text-[12.5px] sm:text-[13px] font-extrabold tracking-wide uppercase text-[#01133B] text-navy leading-tight">
              YOUR PIPELINE TASKS
            </h2>

            <div className="flex items-center gap-3 shrink-0">
              <button
                onClick={playMarioCoin}
                className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#D97706] hover:text-[#B45309] cursor-pointer"
              >
                <Bell className="w-3.5 h-3.5" />
                <span>Test Mario Sound</span>
              </button>
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1 text-[11.5px] font-bold text-[#01133B] text-navy hover:opacity-75 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
            </div>
          </div>

          {toast && (
            <div className="mb-4 px-3.5 py-2 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] text-[#15803D] text-xs font-bold text-center">
              {toast}
            </div>
          )}

          {/* Vertical Stepper */}
          <div className="relative space-y-5">
            {job.tasks.map((task, idx) => {
              const isLast = idx === job.tasks.length - 1;
              const isVerified = task.status === 'verified';
              const isActive = task.status === 'active';

              return (
                <div key={task.id} className="relative flex items-start gap-4">
                  {/* Connector line */}
                  {!isLast && (
                    <div className="absolute left-[17px] top-9 bottom-[-24px] w-[2px] bg-slate-200" />
                  )}

                  {/* Step Indicator */}
                  <div className="relative z-10 mt-3 shrink-0">
                    {isVerified ? (
                      <div className="w-9 h-9 rounded-full bg-[#22C55E] text-white flex items-center justify-center ring-4 ring-[#DCFCE7]">
                        <Check className="w-4 h-4" strokeWidth={3} />
                      </div>
                    ) : isActive ? (
                      <div className="w-9 h-9 rounded-full bg-[#F59E0B] text-white flex items-center justify-center ring-4 ring-[#FEF3C7]">
                        <Clock className="w-4 h-4" strokeWidth={2.5} />
                      </div>
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-white border-2 border-slate-300 flex items-center justify-center">
                        <span className="w-3.5 h-3.5 rounded-full border-2 border-slate-300" />
                      </div>
                    )}
                  </div>

                  {/* Step Card */}
                  <div className="flex-1 min-w-0 rounded-2xl border border-slate-200/80 bg-white surface-muted p-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                    <h3
                      className={`text-[14.5px] font-extrabold ${
                        isVerified ? 'text-[#16A34A]' : 'text-[#01133B] text-navy'
                      }`}
                    >
                      {task.title}
                    </h3>
                    <p className="text-[12.5px] text-slate-500 mt-0.5">{task.desc}</p>

                    <div className="mt-3">
                      {isVerified ? (
                        <span className="inline-block px-2.5 py-1 rounded-md bg-[#ECFDF5] text-[#15803D] text-[11px] font-bold">
                          Verified
                        </span>
                      ) : isActive ? (
                        <button
                          onClick={() => onCompleteStep(job.id, task.id)}
                          className="w-full py-2.5 rounded-full bg-[#01133B] hover:bg-[#0B2259] text-white text-[13px] font-bold shadow-sm transition-colors cursor-pointer"
                        >
                          Mark Complete
                        </button>
                      ) : (
                        <span className="inline-block px-2.5 py-1 rounded-md bg-slate-100 text-slate-500 text-[11px] font-semibold">
                          Not open yet
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

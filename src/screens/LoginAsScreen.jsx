import React, { useState } from 'react';
import { User, Briefcase, ArrowRight, X, ShieldCheck } from 'lucide-react';
import { BrandMark } from '../components/BrandMark';

export function LoginAsScreen({ onSelectWorker, onOpenSupport }) {
  const [clientModal, setClientModal] = useState(false);

  return (
    <div className="min-h-screen w-full max-w-full overflow-x-hidden bg-[#DCE8FC] flex flex-col items-center justify-center md:py-8 md:px-4">
      <div className="w-full md:max-w-[420px] min-h-screen md:min-h-[780px] md:rounded-[32px] md:shadow-[0_24px_70px_-15px_rgba(1,19,59,0.16)] bg-gradient-to-b from-[#EDF3FF] via-[#F2F7FF] to-[#E5EFFE] md:border md:border-[#C7DBFF] px-6 py-7 flex flex-col justify-between relative overflow-hidden">
        {/* Top-right Organic Soft Blue Blob (inspired by reference) */}
        <svg
          viewBox="0 0 320 420"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-14 w-[250px] h-[330px] text-[#BBD5FF]/85"
        >
          <path
            d="M210.5 18.2C258.4 31.5 294.7 84.1 304.2 141.6C313.8 199.1 296.6 261.4 259.1 304.2C221.6 347.1 163.8 370.5 117.6 351.2C71.5 331.9 37 269.9 43.2 216.1C49.5 162.3 96.4 116.8 119.3 66.2C142.3 15.6 162.5 4.9 210.5 18.2Z"
            fill="currentColor"
          />
        </svg>

        {/* Bottom-left Organic Soft Blue Blob */}
        <svg
          viewBox="0 0 300 300"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-16 -left-16 w-[240px] h-[240px] text-[#C8DEFF]/80"
        >
          <path
            d="M178.4 32.6C228.5 54.8 272.1 103.5 274.8 156.4C277.6 209.3 239.4 266.4 187.2 280.1C135.1 293.8 69 264.1 38.4 214.8C7.8 165.4 12.6 96.3 51.3 56.2C90 16 128.3 10.4 178.4 32.6Z"
            fill="currentColor"
          />
        </svg>

        {/* Subtle Secondary Accent Dot */}
        <div className="pointer-events-none absolute top-[46%] -left-10 w-28 h-28 rounded-full bg-[#93C5FD]/25 blur-xl" />

        {/* TOP: Strong Giggers Logo + Small Memorable Mascot */}
        <header className="relative z-10 flex items-center justify-between pt-1">
          <div className="flex items-center gap-3">
            <BrandMark size={44} rounded="rounded-2xl" className="shadow-md" />
            <div>
              <span className="text-[22px] font-extrabold tracking-tight text-[#01133B] leading-none block">
                Giggers
              </span>
              <span className="text-[11px] font-bold tracking-wide text-[#1D4ED8] mt-1 block">
                Work. Earn. Grow.
              </span>
            </div>
          </div>

          <button
            onClick={onOpenSupport}
            title="Ask Giggy"
            className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full bg-white/85 hover:bg-white border border-[#C7DBFF] shadow-xs backdrop-blur-xs transition-colors cursor-pointer group"
          >
            <img
              src="/assets/giggy-avatar.png"
              alt="Giggy mascot"
              className="w-7 h-7 rounded-full object-cover ring-1 ring-[#1D4ED8]/25"
            />
            <span className="text-[11px] font-bold text-[#01133B] group-hover:text-[#1D4ED8]">
              Giggy
            </span>
          </button>
        </header>

        {/* MIDDLE: Compelling Headline + Role Cards */}
        <main className="relative z-10 my-auto py-8">
          <div className="mb-7">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-[#C7DBFF] text-[#1D4ED8] text-[11px] font-bold tracking-wide mb-4 shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E]" />
              <span>Welcome to Giggers</span>
            </div>

            <h1 className="text-[29px] sm:text-[31px] font-extrabold tracking-tight text-[#01133B] leading-[1.18]">
              Work when you want.{' '}
              <span className="text-[#1D4ED8] block sm:inline">Hire when you need.</span>
            </h1>
            <p className="text-[13.5px] text-slate-600 mt-2.5 leading-relaxed">
              Choose your role to get started in under a minute.
            </p>
          </div>

          {/* BELOW: Two Crisp Elevated Role Cards */}
          <div className="space-y-3.5">
            {/* Worker Card */}
            <button
              onClick={onSelectWorker}
              className="w-full p-4 rounded-2xl bg-white/95 hover:bg-white border border-[#D4E4FF] hover:border-[#16A34A]/60 shadow-[0_8px_24px_-8px_rgba(1,19,59,0.1)] hover:shadow-lg transition-all text-left flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#ECFDF5] border border-[#BBF7D0] text-[#16A34A] flex items-center justify-center shrink-0">
                <User className="w-6 h-6" strokeWidth={2.1} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[16px] font-extrabold text-[#01133B]">Worker</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#15803D] text-[10px] font-bold">
                    0% Fee
                  </span>
                </div>
                <p className="text-[12.5px] text-slate-500 mt-0.5 leading-snug">
                  Find shifts. Earn. Grow.
                </p>
              </div>

              <div className="w-9 h-9 rounded-full bg-[#01133B] group-hover:bg-[#16A34A] text-white flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>

            {/* Client Card */}
            <button
              onClick={() => setClientModal(true)}
              className="w-full p-4 rounded-2xl bg-white/95 hover:bg-white border border-[#D4E4FF] hover:border-[#2563EB]/60 shadow-[0_8px_24px_-8px_rgba(1,19,59,0.1)] hover:shadow-lg transition-all text-left flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] flex items-center justify-center shrink-0">
                <Briefcase className="w-5 h-5" strokeWidth={2.1} />
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[16px] font-extrabold text-[#01133B] block">Client</span>
                <p className="text-[12.5px] text-slate-500 mt-0.5 leading-snug">
                  Find people. Manage teams. Get things done.
                </p>
              </div>

              <div className="w-9 h-9 rounded-full bg-[#EFF6FF] group-hover:bg-[#1D4ED8] text-[#1D4ED8] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          </div>
        </main>

        {/* BOTTOM: Subtle Trust Statement */}
        <footer className="relative z-10 pt-4 border-t border-[#C7DBFF]/70 text-center">
          <div className="inline-flex items-center justify-center gap-1.5 text-[11.5px] text-slate-600 font-medium leading-relaxed">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
            <span>
              Verified workers · Fast matching · Zero platform fees for workers.
            </span>
          </div>
        </footer>
      </div>

      {/* Client Portal Notice Modal */}
      {clientModal && (
        <div className="fixed inset-0 z-50 bg-[#01133B]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center">
                  <Briefcase className="w-4 h-4" />
                </div>
                <span className="font-bold text-[#01133B]">Client Portal</span>
              </div>
              <button
                onClick={() => setClientModal(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">
              This interactive prototype showcases the complete 18-screen{' '}
              <span className="font-semibold text-[#01133B]">Worker App</span> flow. Tap below to
              continue as a Worker.
            </p>
            <div className="flex gap-2.5">
              <button
                onClick={() => setClientModal(false)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setClientModal(false);
                  onSelectWorker();
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#01133B] text-white text-sm font-bold cursor-pointer"
              >
                Open Worker App
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

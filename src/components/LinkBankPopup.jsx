import React, { useState } from 'react';
import { X, Zap, Shield, Clock, ArrowRight, Landmark, CheckCircle2 } from 'lucide-react';

export function LinkBankPopup({ isOpen, onClose, onLinked }) {
  const [step, setStep] = useState('promo'); // 'promo' | 'form'
  const [method, setMethod] = useState('upi'); // 'upi' | 'bank'
  const [upiId, setUpiId] = useState('ravikumar@okaxis');
  const [accountNumber, setAccountNumber] = useState('918273644821');
  const [ifsc, setIfsc] = useState('HDFC0001245');

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    if (method === 'upi') {
      onLinked({ type: 'UPI', label: upiId || 'ravikumar@okaxis' });
    } else {
      const last4 = (accountNumber || '4821').slice(-4);
      onLinked({ type: 'Bank', label: `•••• ${last4}` });
    }
    setStep('promo');
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#01133B]/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-[380px] rounded-[28px] bg-gradient-to-b from-[#132A6B] via-[#0B1E54] to-[#061235] text-white p-6 shadow-2xl border border-white/10 relative">
        {/* Close X */}
        <button
          onClick={() => {
            setStep('promo');
            onClose();
          }}
          className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center absolute top-5 right-5 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X className="w-4 h-4 text-white" />
        </button>

        {step === 'promo' ? (
          <>
            {/* Pill Badge */}
            <div className="inline-block px-3 py-1 rounded-full bg-[#E9B949]/15 border border-[#E9B949]/40 text-[#FACC15] text-[10px] font-extrabold tracking-wider uppercase mb-4">
              INSTANT PAYOUT
            </div>

            <h2 className="text-[24px] font-extrabold leading-tight tracking-tight">
              Link your bank account
              <span className="block text-[#F2C94C]">for instant payments</span>
            </h2>

            {/* Dual Card Visual */}
            <div className="mt-5 mb-6 flex items-stretch gap-2.5">
              <div className="flex-1 rounded-2xl bg-gradient-to-br from-[#2B82F6] to-[#1D65D8] p-4 flex flex-col justify-between shadow-lg">
                <Landmark className="w-6 h-6 text-white/90 mb-4" />
                <div>
                  <div className="text-[13px] font-bold tracking-widest text-white/95">
                    •••• •••• 4821
                  </div>
                  <div className="text-[9px] font-semibold tracking-wider text-white/75 uppercase mt-1">
                    YOUR BANK ACCOUNT
                  </div>
                </div>
              </div>

              <div className="w-[116px] rounded-2xl bg-white text-[#01133B] p-3.5 flex flex-col justify-between shadow-lg">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[#16A34A] text-white text-[11px] font-bold flex items-center justify-center">
                    ₹
                  </span>
                  <span className="text-[11px] font-bold text-[#16A34A]">Credited</span>
                </div>
                <div className="mt-2">
                  <div className="text-[19px] font-extrabold text-[#01133B] leading-tight">
                    ₹1,200
                  </div>
                  <div className="text-[10px] text-slate-400 font-medium mt-0.5">
                    Giggers payout
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Feature Rows */}
            <div className="space-y-3.5 mb-6">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-[#F2C94C]">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[13.5px] font-bold text-white">Instant transfers</div>
                  <div className="text-[11.5px] text-slate-300">
                    Your pay goes straight to your account
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-[#F2C94C]">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[13.5px] font-bold text-white">100% safe</div>
                  <div className="text-[11.5px] text-slate-300">
                    Bank-grade security, only you can see it
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center shrink-0 text-[#F2C94C]">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[13.5px] font-bold text-white">Takes 1 minute</div>
                  <div className="text-[11.5px] text-slate-300">
                    Add your UPI ID or account number
                  </div>
                </div>
              </div>
            </div>

            {/* Gold CTA */}
            <button
              onClick={() => setStep('form')}
              className="w-full py-3.5 rounded-2xl bg-[#F2C94C] hover:bg-[#E9B949] text-[#01133B] font-extrabold text-[15px] flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <span>Link Bank Account</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </button>

            <button
              onClick={onClose}
              className="w-full mt-3.5 py-1.5 text-center text-[13px] font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              Maybe later
            </button>
          </>
        ) : (
          <form onSubmit={handleSave} className="pt-1">
            <div className="inline-block px-3 py-1 rounded-full bg-[#22C55E]/20 border border-[#22C55E]/40 text-[#4ADE80] text-[10px] font-extrabold tracking-wider uppercase mb-3">
              PAYOUT SETUP
            </div>
            <h2 className="text-[20px] font-extrabold mb-4">Add UPI or Bank Account</h2>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-white/10 mb-4">
              <button
                type="button"
                onClick={() => setMethod('upi')}
                className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  method === 'upi' ? 'bg-white text-[#01133B]' : 'text-slate-200'
                }`}
              >
                UPI ID
              </button>
              <button
                type="button"
                onClick={() => setMethod('bank')}
                className={`py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  method === 'bank' ? 'bg-white text-[#01133B]' : 'text-slate-200'
                }`}
              >
                Bank Account
              </button>
            </div>

            {method === 'upi' ? (
              <div className="mb-5">
                <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                  Your UPI ID
                </label>
                <input
                  type="text"
                  required
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="name@okaxis"
                  className="w-full px-3.5 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm font-semibold focus:outline-none focus:border-[#F2C94C]"
                />
              </div>
            ) : (
              <div className="space-y-3 mb-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Account Number
                  </label>
                  <input
                    type="text"
                    required
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-semibold focus:outline-none focus:border-[#F2C94C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    IFSC Code
                  </label>
                  <input
                    type="text"
                    required
                    value={ifsc}
                    onChange={(e) => setIfsc(e.target.value.toUpperCase())}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-semibold focus:outline-none focus:border-[#F2C94C]"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-[#22C55E] hover:bg-[#16A34A] text-white font-extrabold text-[14.5px] flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Save & Link Account</span>
            </button>
            <button
              type="button"
              onClick={() => setStep('promo')}
              className="w-full mt-3 py-1.5 text-center text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
            >
              Back
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

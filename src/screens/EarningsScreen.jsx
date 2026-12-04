import React, { useState } from 'react';
import {
  ChevronLeft,
  User,
  ArrowUpRight,
  ArrowDownLeft,
  Landmark,
  History,
  X,
  CheckCircle2,
} from 'lucide-react';

export function EarningsScreen({
  balance,
  transactions,
  linkedAccount,
  onBack,
  onOpenProfile,
  onOpenLinkBank,
  onWithdraw,
}) {
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [amount, setAmount] = useState('1000');
  const [error, setError] = useState('');

  const handleWithdrawSubmit = (e) => {
    e.preventDefault();
    const num = Number(amount);
    if (!num || num <= 0) {
      setError('Enter a valid amount');
      return;
    }
    if (num > balance) {
      setError('Amount exceeds available balance');
      return;
    }
    onWithdraw(num);
    setShowWithdraw(false);
    setError('');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC] min-w-0 max-w-full">
      {/* Header */}
      <header className="bg-white surface-card px-5 py-4 flex items-center justify-between border-b border-slate-100">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#01133B] cursor-pointer"
            aria-label="Back"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[17px] font-extrabold text-[#01133B] text-navy">
            Wallet &amp; Payments
          </h1>
        </div>
        <button
          onClick={onOpenProfile}
          className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#01133B] cursor-pointer"
          aria-label="Profile"
        >
          <User className="w-4 h-4" />
        </button>
      </header>

      <div className="p-4 sm:p-5 space-y-4">
        {/* Available Balance Card */}
        <div className="rounded-[24px] bg-gradient-to-br from-[#02123A] via-[#0B1E54] to-[#26269E] text-white p-6 shadow-xl relative overflow-hidden">
          <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-white/5 pointer-events-none" />
          <div className="text-[13px] text-slate-300 font-semibold">Available Balance</div>
          <div className="text-[38px] font-extrabold tracking-tight mt-1 leading-tight">
            ₹{balance.toLocaleString('en-IN')}
          </div>

          <button
            onClick={() => {
              setError('');
              setShowWithdraw(true);
            }}
            className="mt-5 w-full py-3.5 rounded-2xl bg-[#010C28]/80 hover:bg-[#010C28] border border-white/10 text-white font-bold text-[14.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ArrowUpRight className="w-4 h-4" />
            <span>Withdraw</span>
          </button>
        </div>

        {/* Linked Bank Account Row */}
        <div className="bg-white surface-card rounded-2xl border border-slate-200/80 p-4 flex items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
              <Landmark className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[14px] font-extrabold text-[#01133B] text-navy">
                Linked Bank Account
              </div>
              <div className="text-[12px] text-slate-500 truncate">
                {linkedAccount
                  ? `${linkedAccount.type}: ${linkedAccount.label}`
                  : 'Add your account for withdrawals'}
              </div>
            </div>
          </div>

          <button
            onClick={onOpenLinkBank}
            className={`px-3.5 py-1.5 rounded-xl text-[12.5px] font-extrabold cursor-pointer ${
              linkedAccount
                ? 'bg-[#ECFDF5] text-[#16A34A]'
                : 'text-[#01133B] hover:bg-slate-100'
            }`}
          >
            {linkedAccount ? 'Linked ✓' : 'Setup'}
          </button>
        </div>

        {/* Recent Transactions */}
        <div>
          <div className="flex items-center gap-2 mb-3 px-0.5">
            <History className="w-4 h-4 text-slate-400" />
            <h2 className="text-[15px] font-extrabold text-[#01133B] text-navy">
              Recent Transactions
            </h2>
          </div>

          <div className="space-y-2.5">
            {transactions.map((tx) => {
              const isCredit = tx.type === 'credit';
              return (
                <div
                  key={tx.id}
                  className="bg-white surface-card rounded-2xl border border-slate-200/80 p-4 flex items-center justify-between gap-3 shadow-[0_1px_4px_rgba(0,0,0,0.02)]"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        isCredit ? 'bg-[#ECFDF5] text-[#16A34A]' : 'bg-[#FEF2F2] text-[#EF4444]'
                      }`}
                    >
                      {isCredit ? (
                        <ArrowDownLeft className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="text-[13.5px] font-bold text-[#01133B] text-navy leading-snug">
                        {tx.title}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{tx.date}</div>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div
                      className={`text-[14px] font-extrabold ${
                        isCredit ? 'text-[#16A34A]' : 'text-[#01133B] text-navy'
                      }`}
                    >
                      {tx.amount}
                    </div>
                    <span
                      className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                        tx.status === 'success'
                          ? 'bg-[#ECFDF5] text-[#16A34A]'
                          : 'bg-[#FEF3C7] text-[#D97706]'
                      }`}
                    >
                      {tx.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Withdraw Modal */}
      {showWithdraw && (
        <div className="fixed inset-0 z-50 bg-[#01133B]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleWithdrawSubmit}
            className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border border-slate-100"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold text-[#01133B]">Withdraw Funds</h3>
              <button
                type="button"
                onClick={() => setShowWithdraw(false)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-3.5 rounded-2xl bg-[#F8FAFC] mb-4 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-medium">Available Balance</span>
              <span className="text-base font-extrabold text-[#01133B]">
                ₹{balance.toLocaleString('en-IN')}
              </span>
            </div>

            <label className="block text-xs font-bold text-[#01133B] mb-1.5">
              Amount to Withdraw (₹)
            </label>
            <input
              type="number"
              min="100"
              max={balance}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-[#01133B] text-base font-extrabold text-[#01133B] focus:outline-none mb-2"
            />
            {error && <p className="text-xs text-red-600 font-semibold mb-2">{error}</p>}

            <div className="text-[11.5px] text-slate-500 mb-5">
              Destination:{' '}
              <span className="font-bold text-[#01133B]">
                {linkedAccount ? `${linkedAccount.type} (${linkedAccount.label})` : 'UPI (Default)'}
              </span>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-[#22C55E] hover:bg-[#16A34A] text-white font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Confirm Withdrawal</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

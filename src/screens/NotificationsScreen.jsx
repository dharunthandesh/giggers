import React, { useState } from 'react';
import { ChevronLeft, User, Bell, Briefcase, Trash2, Check } from 'lucide-react';

export function NotificationsScreen({
  notifications,
  city,
  onBack,
  onMarkAllRead,
  onClearAll,
  onDeleteOne,
  onOpenProfile,
}) {
  const [pushEnabled, setPushEnabled] = useState(false);

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC] min-w-0 max-w-full">
      {/* Header */}
      <header className="bg-white surface-card px-3 sm:px-5 py-3.5 sm:py-4 flex items-center justify-between gap-2 border-b border-slate-100 min-w-0">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#01133B] shrink-0 cursor-pointer"
            aria-label="Back"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[15px] sm:text-[17px] font-extrabold text-[#01133B] text-navy truncate">
            Notifications
          </h1>
        </div>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={onMarkAllRead}
            className="text-[11px] sm:text-[12px] font-bold text-[#01133B] text-navy hover:underline whitespace-nowrap cursor-pointer"
          >
            Mark all read
          </button>
          <button
            onClick={onClearAll}
            className="text-[11px] sm:text-[12px] font-bold text-[#EF4444] hover:underline whitespace-nowrap cursor-pointer"
          >
            Clear all
          </button>
          <button
            onClick={onOpenProfile}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#01133B] shrink-0 cursor-pointer"
            aria-label="Profile"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </header>

      <div className="p-4 sm:p-5 space-y-3.5">
        {/* Push Alert Promo Banner */}
        <div className="rounded-[22px] bg-gradient-to-r from-[#0A1847] via-[#1C2A8A] to-[#3B30B8] text-white p-5 shadow-lg relative overflow-hidden">
          <div className="absolute -right-6 -bottom-6 opacity-15 pointer-events-none">
            <Bell className="w-32 h-32" />
          </div>

          <div className="flex items-start gap-4 relative z-10">
            <div className="w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center shrink-0">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-[16px] font-extrabold leading-snug">
                Get Live Job &amp; Payment Alerts
              </h2>
              <p className="text-[12px] text-white/80 mt-1 leading-relaxed max-w-[440px]">
                Turn on browser notifications so you never miss a new gig in {city} or an instant
                payout.
              </p>

              <button
                onClick={() => setPushEnabled(true)}
                className="mt-3.5 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#01133B] text-[12.5px] font-extrabold shadow-sm hover:bg-slate-100 transition-colors cursor-pointer"
              >
                {pushEnabled ? (
                  <>
                    <Check className="w-4 h-4 text-[#16A34A]" />
                    <span>Push Alerts Enabled</span>
                  </>
                ) : (
                  <>
                    <Bell className="w-4 h-4" />
                    <span>Enable Push Alerts</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n.id}
              className="bg-white surface-card rounded-2xl border border-slate-200/80 p-4 flex items-start justify-between gap-3 shadow-xs"
            >
              <div className="flex items-start gap-3.5 min-w-0">
                <div className="w-10 h-10 rounded-full bg-slate-100 text-[#01133B] flex items-center justify-center shrink-0">
                  {n.icon === 'bell' ? (
                    <Bell className="w-4 h-4" />
                  ) : (
                    <Briefcase className="w-4 h-4" />
                  )}
                </div>
                <div className="min-w-0">
                  <h3 className="text-[14px] font-extrabold text-[#01133B] text-navy">{n.title}</h3>
                  <p className="text-[12.5px] text-slate-600 mt-0.5 leading-relaxed">{n.body}</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <span className="text-[11px] text-slate-400 font-medium">{n.date}</span>
                {n.unread && <span className="w-2 h-2 rounded-full bg-[#01133B]" />}
                <button
                  onClick={() => onDeleteOne(n.id)}
                  className="text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                  aria-label="Delete notification"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {notifications.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 text-sm text-slate-500">
              You&apos;re all caught up! No notifications.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

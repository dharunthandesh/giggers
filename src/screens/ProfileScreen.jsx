import React, { useState } from 'react';
import {
  Shield,
  X,
  Pencil,
  MapPin,
  Star,
  Award,
  ChevronDown,
  ChevronUp,
  ChevronRight,
  Settings,
  FileSignature,
  PlayCircle,
  Sparkles,
  HelpCircle,
  LogOut,
  Check,
} from 'lucide-react';

export function ProfileScreen({
  user,
  onUpdateUser,
  darkMode,
  onToggleDarkMode,
  onOpenEarnings,
  onOpenSupport,
  onLogout,
}) {
  const [showKycBanner, setShowKycBanner] = useState(true);
  const [pointsExpanded, setPointsExpanded] = useState(false);
  const [activeModal, setActiveModal] = useState(null); // 'edit' | 'settings' | 'terms' | 'videos' | 'tutorial'
  const [editName, setEditName] = useState(user.name);
  const [editCity, setEditCity] = useState(user.city);
  const [editBio, setEditBio] = useState(user.bio);

  const progressPct = Math.min(
    100,
    Math.round((user.creditPoints / (user.creditPoints + user.pointsToNextTier)) * 100)
  );

  const handleSaveEdit = (e) => {
    e.preventDefault();
    onUpdateUser({
      name: editName.trim() || user.name,
      initials: (editName.trim() || user.name).charAt(0).toUpperCase(),
      city: editCity.trim() || user.city,
      bio: editBio.trim() || user.bio,
    });
    setActiveModal(null);
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC] min-w-0 max-w-full">
      {/* Top Indigo-Navy Header */}
      <div className="bg-gradient-to-r from-[#02123A] via-[#0F1E5A] to-[#26269E] text-white px-6 pt-6 pb-16 relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-44 h-44 rounded-full bg-white/5 pointer-events-none" />
        <h1 className="text-[20px] font-extrabold tracking-tight relative z-10">Profile</h1>
      </div>

      <div className="px-4 sm:px-6 -mt-10 pb-8 space-y-4 relative z-10">
        {/* Identity Verified Banner */}
        {showKycBanner && (
          <div className="rounded-2xl bg-[#ECFDF5] border border-[#BBF7D0] px-4 py-3.5 flex items-center justify-between gap-3 shadow-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#D1FAE5] text-[#15803D] flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[13.5px] font-extrabold text-[#01133B]">
                  Identity Verified
                </div>
                <div className="text-[11.5px] text-[#15803D] font-medium">
                  Aadhaar &amp; selfie approved — unlimited access unlocked
                </div>
              </div>
            </div>
            <button
              onClick={() => setShowKycBanner(false)}
              className="text-[#15803D] hover:bg-[#D1FAE5] p-1 rounded-lg cursor-pointer"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Main Profile Summary Card */}
        <div className="bg-white surface-card rounded-[24px] border border-slate-200/80 p-5 shadow-sm">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-[#0A2558] text-white text-2xl font-extrabold flex items-center justify-center">
                  {user.initials}
                </div>
                <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#01133B] text-white ring-2 ring-white flex items-center justify-center">
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
              </div>

              <div>
                <h2 className="text-[18px] font-extrabold text-[#01133B] text-navy">
                  {user.name}
                </h2>
                <div className="text-[13px] text-slate-600 font-medium">{user.category}</div>
                <div className="text-[10.5px] font-bold text-slate-400 tracking-wide uppercase mt-0.5">
                  {user.workerId}
                </div>
                <div className="flex items-center gap-2.5 text-[12px] text-slate-600 mt-1.5">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {user.city}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#D97706] font-bold">
                    <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                    {user.rating}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setEditName(user.name);
                setEditCity(user.city);
                setEditBio(user.bio);
                setActiveModal('edit');
              }}
              className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer"
              aria-label="Edit profile"
            >
              <Pencil className="w-4 h-4" />
            </button>
          </div>

          <p className="mt-4 pt-4 border-t border-slate-100 text-[12.5px] text-slate-600 leading-relaxed">
            {user.bio}
          </p>

          {/* 4-column Stats */}
          <div className="mt-5 grid grid-cols-4 gap-1.5 sm:gap-2 text-center">
            <div className="min-w-0">
              <div className="text-[15px] sm:text-[17px] font-extrabold text-[#01133B] text-navy">
                {user.gigsDone}
              </div>
              <div className="text-[9px] sm:text-[9.5px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                GIGS DONE
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-[15px] sm:text-[17px] font-extrabold text-[#01133B] text-navy">
                ★ {user.rating}
              </div>
              <div className="text-[9px] sm:text-[9.5px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                RATING
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-[15px] sm:text-[17px] font-extrabold text-[#16A34A]">{user.earnedTotal}</div>
              <div className="text-[9px] sm:text-[9.5px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                EARNED
              </div>
            </div>
            <div className="min-w-0">
              <div className="text-[15px] sm:text-[17px] font-extrabold text-[#01133B] text-navy">
                {user.creditPoints}
              </div>
              <div className="text-[9px] sm:text-[9.5px] font-bold uppercase tracking-wider text-slate-400 mt-0.5">
                CREDIT POINTS
              </div>
            </div>
          </div>
        </div>

        {/* Silver Member Card */}
        <div className="rounded-[22px] overflow-hidden border border-slate-200/80 shadow-xs bg-white surface-card">
          <div className="bg-gradient-to-r from-[#5D6B82] to-[#7D8A9E] text-white p-5 relative">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="text-[10.5px] font-bold uppercase tracking-wider text-white/80">
                  {user.tier}
                </div>
                <div className="text-[24px] font-extrabold leading-tight">
                  {user.creditPoints}{' '}
                  <span className="text-[13px] font-medium text-white/90">credit points</span>
                </div>
              </div>
            </div>

            <div className="mt-4 h-2 rounded-full bg-white/25 overflow-hidden">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full rounded-full bg-white transition-all"
              />
            </div>
            <div className="text-[11px] font-semibold text-white/90 mt-2">
              {user.pointsToNextTier} more points to Gold
            </div>
          </div>

          <button
            onClick={() => setPointsExpanded((p) => !p)}
            className="w-full px-5 py-3.5 flex items-center justify-between text-[13px] font-bold text-[#01133B] text-navy hover:bg-slate-50 cursor-pointer"
          >
            <span>How you earn points</span>
            {pointsExpanded ? (
              <ChevronUp className="w-4 h-4 text-slate-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-slate-400" />
            )}
          </button>

          {pointsExpanded && (
            <div className="px-5 pb-4 text-[12px] text-slate-600 space-y-1.5 border-t border-slate-100 pt-3">
              <div>• +15 points for completing a shift on time</div>
              <div>• +10 points for every 5-star client rating</div>
              <div>• +20 bonus points for zero cancellations in a month</div>
            </div>
          )}
        </div>

        {/* Settings / Menu Rows */}
        <div className="space-y-2.5">
          {[
            {
              id: 'wallet',
              title: 'Wallet & Bank Details',
              sub: 'View balance & transactions',
              icon: Shield,
              iconBg: 'bg-[#ECFDF5] text-[#16A34A]',
              action: onOpenEarnings,
            },
            {
              id: 'settings',
              title: 'App Settings',
              sub: 'Dark mode, notifications',
              icon: Settings,
              iconBg: 'bg-slate-100 text-slate-600',
              action: () => setActiveModal('settings'),
            },
            {
              id: 'terms',
              title: 'Terms & Conditions',
              sub: 'Your accepted agreement & signature',
              icon: FileSignature,
              iconBg: 'bg-[#F5F3FF] text-[#7C3AED]',
              action: () => setActiveModal('terms'),
            },
            {
              id: 'videos',
              title: 'Demo Videos',
              sub: 'How-to videos & walkthroughs',
              icon: PlayCircle,
              iconBg: 'bg-[#FEF2F2] text-[#EF4444]',
              action: () => setActiveModal('videos'),
            },
            {
              id: 'tutorial',
              title: 'App Tutorial',
              sub: 'Replay the guided tour',
              icon: Sparkles,
              iconBg: 'bg-[#FFFBEB] text-[#D97706]',
              action: () => setActiveModal('tutorial'),
            },
            {
              id: 'support',
              title: 'Help & Support',
              sub: 'Chat with Giggy · raise a ticket · call us',
              icon: HelpCircle,
              iconBg: 'bg-[#EFF6FF] text-[#2563EB]',
              action: onOpenSupport,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={item.action}
                className="w-full bg-white surface-card rounded-2xl border border-slate-200/80 px-4 py-3.5 flex items-center justify-between hover:border-slate-300 transition-colors cursor-pointer text-left"
              >
                <div className="flex items-center gap-3.5">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${item.iconBg}`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[14px] font-bold text-[#01133B] text-navy">
                      {item.title}
                    </div>
                    <div className="text-[11.5px] text-slate-400">{item.sub}</div>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            );
          })}
        </div>

        {/* Logout */}
        <button
          onClick={onLogout}
          className="w-full py-3.5 rounded-2xl bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] text-[#DC2626] font-extrabold text-[14.5px] flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </button>
      </div>

      {/* Modals for Edit / Settings / Terms / Videos / Tutorial */}
      {activeModal && (
        <div className="fixed inset-0 z-50 bg-[#01133B]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-extrabold text-[#01133B]">
                {activeModal === 'edit' && 'Edit Profile'}
                {activeModal === 'settings' && 'App Settings'}
                {activeModal === 'terms' && 'Terms & Conditions'}
                {activeModal === 'videos' && 'Demo Videos'}
                {activeModal === 'tutorial' && 'App Tutorial'}
              </h3>
              <button
                onClick={() => setActiveModal(null)}
                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activeModal === 'edit' && (
              <form onSubmit={handleSaveEdit} className="space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
                  <input
                    type="text"
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#01133B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">City</label>
                  <input
                    type="text"
                    value={editCity}
                    onChange={(e) => setEditCity(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-[#01133B]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">Bio</label>
                  <textarea
                    rows={3}
                    value={editBio}
                    onChange={(e) => setEditBio(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm text-[#01133B]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#01133B] text-white font-bold text-sm cursor-pointer"
                >
                  Save Changes
                </button>
              </form>
            )}

            {activeModal === 'settings' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50">
                  <div>
                    <div className="text-sm font-bold text-[#01133B]">Dark Mode</div>
                    <div className="text-xs text-slate-500">Easier on eyes at night</div>
                  </div>
                  <button
                    onClick={onToggleDarkMode}
                    className={`w-12 h-7 rounded-full transition-colors p-1 cursor-pointer ${
                      darkMode ? 'bg-[#22C55E]' : 'bg-slate-300'
                    }`}
                  >
                    <div
                      className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        darkMode ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-full py-3 rounded-xl bg-[#01133B] text-white font-bold text-sm cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}

            {activeModal === 'terms' && (
              <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                <p>
                  Accepted on Nov 12, 2026 by <strong>{user.name}</strong> ({user.workerId}).
                </p>
                <p>
                  Giggers guarantees zero platform commission on agreed worker shift wages. Payouts
                  are credited after client verification of pipeline steps.
                </p>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-full py-2.5 rounded-xl bg-[#01133B] text-white font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            )}

            {activeModal === 'videos' && (
              <div className="space-y-2.5 text-xs">
                {[
                  '1. How to apply & negotiate extra pay',
                  '2. Completing your reporting selfie',
                  '3. Instant UPI / Bank withdrawals',
                ].map((v) => (
                  <div
                    key={v}
                    className="p-3 rounded-xl bg-slate-50 flex items-center gap-2.5 font-semibold text-[#01133B]"
                  >
                    <PlayCircle className="w-4 h-4 text-[#EF4444]" />
                    <span>{v}</span>
                  </div>
                ))}
              </div>
            )}

            {activeModal === 'tutorial' && (
              <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                <p>
                  <strong>Step 1:</strong> Browse nearby jobs on Home and tap Apply.
                </p>
                <p>
                  <strong>Step 2:</strong> Track approved gigs under My Jobs → Confirmed.
                </p>
                <p>
                  <strong>Step 3:</strong> Complete pipeline tasks on shift day to unlock instant
                  wallet payouts!
                </p>
                <button
                  onClick={() => setActiveModal(null)}
                  className="w-full py-2.5 rounded-xl bg-[#22C55E] text-white font-bold cursor-pointer"
                >
                  Got it!
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

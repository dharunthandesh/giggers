import React from 'react';
import { Home, Briefcase, Wallet, MessageSquare, User } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { GiggyFloating } from './GiggyFloating';

export function AppShell({
  activeNav,
  onNavigate,
  unreadMessagesCount,
  user,
  darkMode,
  giggyHint,
  hideBottomNav = false,
  hideGiggy = false,
  children,
}) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'my-jobs', label: 'My Jobs', icon: Briefcase },
    { id: 'earnings', label: 'Earnings', icon: Wallet },
    { id: 'messages', label: 'Messages', icon: MessageSquare, badge: unreadMessagesCount },
    { id: 'profile', label: 'Profile', icon: User, desktopOnly: true },
  ];

  return (
    <div
      className={`min-h-screen w-full max-w-full overflow-x-hidden flex ${darkMode ? 'theme-dark bg-[#070F24]' : 'bg-[#F8FAFC]'
        }`}
    >
      {/* Desktop Left Sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-[235px] md:fixed md:inset-y-0 md:left-0 bg-white surface-card border-r border-slate-200/80 z-30 justify-between">
        <div>
          {/* Brand */}
          <button
            onClick={() => onNavigate('home')}
            className="w-full px-5 pt-6 pb-5 flex items-center gap-2.5 text-left cursor-pointer"
          >
            <BrandMark size={36} rounded="rounded-xl" />
            <div>
              <div className="text-[18px] font-extrabold text-[#01133B] text-navy leading-tight">
                Giggers
              </div>
              <div className="text-[8.5px] font-bold tracking-wider text-slate-400 uppercase">
                FIND WORKERS INSTANTLY
              </div>
            </div>
          </button>

          <nav className="px-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13.5px] font-semibold transition-colors cursor-pointer ${isActive
                    ? 'bg-[#ECFDF5] text-[#16A34A]'
                    : 'text-slate-600 hover:bg-slate-50 text-muted'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.3 : 1.9} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge > 0 && (
                    <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-[#EF4444] text-white text-[11px] font-bold flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 border-t border-slate-100">
          <button
            onClick={() => onNavigate('profile')}
            className="w-full flex items-center gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors text-left cursor-pointer"
          >
            <div className="w-9 h-9 rounded-full bg-[#F1F5F9] text-[#01133B] font-extrabold text-sm flex items-center justify-center shrink-0">
              {user.initials}
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-[#01133B] text-navy truncate">
                {user.name}
              </div>
              <div className="text-[11px] text-slate-400 truncate">Worker Account</div>
            </div>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 w-full md:pl-[235px] flex justify-center overflow-x-hidden">
        <div
          className={`w-full min-w-0 max-w-full md:max-w-[820px] md:my-5 md:mx-6 md:rounded-[28px] md:shadow-[0_12px_40px_-12px_rgba(1,19,59,0.08)] md:border md:border-slate-200/70 bg-white surface-card min-h-screen md:min-h-[calc(100vh-40px)] flex flex-col overflow-x-hidden relative ${hideBottomNav ? '' : 'pb-20 md:pb-6'
            }`}
        >
          {children}
        </div>
      </main>

      {/* Mobile Bottom Nav */}
      {!hideBottomNav && (
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-white surface-card border-t border-slate-200/80 px-1 py-2 flex items-center justify-around shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
          {navItems
            .filter((i) => !i.desktopOnly)
            .map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`relative flex-1 min-w-0 flex flex-col items-center gap-0.5 px-1 py-1 rounded-xl transition-colors cursor-pointer ${isActive ? 'text-[#16A34A]' : 'text-slate-400'
                    }`}
                >
                  <div className="relative">
                    <Icon className="w-[21px] h-[21px]" strokeWidth={isActive ? 2.3 : 1.9} />
                    {item.badge > 0 && (
                      <span className="absolute -top-1.5 -right-2 min-w-[17px] h-[17px] px-1 rounded-full bg-[#22C55E] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <span className={`text-[10.5px] ${isActive ? 'font-bold' : 'font-medium'}`}>
                    {item.label}
                  </span>
                </button>
              );
            })}
        </nav>
      )}

      {/* Floating Giggy Support Helper */}
      {!hideGiggy && <GiggyFloating hint={giggyHint} onClick={() => onNavigate('support')} />}
    </div>
  );
}

import React, { useState, useMemo } from 'react';
import { User, Search, Users, Briefcase, MapPin, Trash2 } from 'lucide-react';

export function MessagesScreen({
  chats,
  onOpenChat,
  onDeleteChat,
  onOpenProfile,
}) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'unread' | 'groups'
  const [statusTab, setStatusTab] = useState('ongoing'); // 'ongoing' | 'completed'

  const unreadCount = chats.filter((c) => c.unread > 0).length;
  const groupsCount = chats.filter((c) => c.type === 'team').length;
  const ongoingCount = chats.filter((c) => c.status === 'ongoing').length;
  const completedCount = chats.filter((c) => c.status === 'completed').length;

  const filtered = useMemo(() => {
    return chats.filter((c) => {
      if (c.status !== statusTab) return false;
      if (filter === 'unread' && c.unread === 0) return false;
      if (filter === 'groups' && c.type !== 'team') return false;
      const q = search.trim().toLowerCase();
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        (c.jobTitle && c.jobTitle.toLowerCase().includes(q)) ||
        (c.venue && c.venue.toLowerCase().includes(q))
      );
    });
  }, [chats, search, filter, statusTab]);

  return (
    <div className="flex-1 flex flex-col min-w-0 max-w-full">
      {/* Header */}
      <header className="px-4 sm:px-5 pt-5 pb-3 flex items-center justify-between">
        <h1 className="text-[20px] font-extrabold text-[#01133B] text-navy">Messages</h1>
        <button
          onClick={onOpenProfile}
          className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#01133B] shadow-xs cursor-pointer"
          aria-label="Profile"
        >
          <User className="w-4 h-4" />
        </button>
      </header>

      <div className="px-4 sm:px-5 pb-6 space-y-3.5 min-w-0">
        {/* Search */}
        <div className="relative flex items-center min-w-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search chats or gigs..."
            className="w-full min-w-0 pl-10 pr-4 py-2.5 rounded-2xl bg-white surface-muted border border-slate-200 text-[13px] text-[#01133B] text-navy placeholder-slate-400 focus:outline-none focus:border-[#01133B]"
          />
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => setFilter('all')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-bold transition-colors cursor-pointer ${
              filter === 'all'
                ? 'bg-[#01133B] text-white'
                : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            <span>All</span>
            <span
              className={`min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-extrabold flex items-center justify-center ${
                filter === 'all' ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-700'
              }`}
            >
              {chats.length}
            </span>
          </button>

          <button
            onClick={() => setFilter('unread')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-bold border transition-colors cursor-pointer ${
              filter === 'unread'
                ? 'bg-[#01133B] text-white border-[#01133B]'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            <span>Unread</span>
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#22C55E] text-white text-[10px] font-extrabold flex items-center justify-center">
              {unreadCount}
            </span>
          </button>

          <button
            onClick={() => setFilter('groups')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[12px] font-bold border transition-colors cursor-pointer ${
              filter === 'groups'
                ? 'bg-[#01133B] text-white border-[#01133B]'
                : 'bg-white border-slate-200 text-slate-700'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Groups</span>
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-extrabold flex items-center justify-center">
              {groupsCount}
            </span>
          </button>
        </div>

        {/* Ongoing / Completed Segmented Control */}
        <div className="inline-flex p-1 rounded-xl bg-[#F1F5F9] surface-muted">
          <button
            onClick={() => setStatusTab('ongoing')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer ${
              statusTab === 'ongoing'
                ? 'bg-white text-[#01133B] shadow-xs'
                : 'text-slate-500'
            }`}
          >
            <span>Ongoing</span>
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-slate-100 text-[#01133B] text-[10px] font-extrabold flex items-center justify-center">
              {ongoingCount}
            </span>
          </button>
          <button
            onClick={() => setStatusTab('completed')}
            className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-[12px] font-bold transition-all cursor-pointer ${
              statusTab === 'completed'
                ? 'bg-white text-[#01133B] shadow-xs'
                : 'text-slate-500'
            }`}
          >
            <span>Completed</span>
            <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-slate-200/70 text-slate-600 text-[10px] font-extrabold flex items-center justify-center">
              {completedCount}
            </span>
          </button>
        </div>

        {/* Chat Threads List */}
        <div className="space-y-3 pt-1">
          {filtered.map((chat) => {
            const lastMsg = chat.messages[chat.messages.length - 1];
            const preview =
              chat.type === 'team' && lastMsg?.senderName
                ? `${lastMsg.senderName}: ${lastMsg.text}`
                : lastMsg?.text || '';
            const hasUnread = chat.unread > 0;

            return (
              <div
                key={chat.id}
                onClick={() => onOpenChat(chat.id)}
                className={`rounded-2xl border p-4 transition-all cursor-pointer flex items-center justify-between gap-3 ${
                  hasUnread
                    ? 'bg-[#ECFDF5]/60 border-[#BBF7D0] hover:bg-[#ECFDF5]'
                    : 'bg-white surface-card border-slate-200/80 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0 flex-1">
                  {/* Avatar */}
                  <div className="relative shrink-0">
                    {chat.type === 'team' ? (
                      <div className="w-12 h-12 rounded-2xl bg-[#E0E7FF] text-[#4F46E5] flex items-center justify-center">
                        <Users className="w-5 h-5" />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-[#01133B] text-white font-extrabold text-base flex items-center justify-center">
                        {chat.avatarText}
                      </div>
                    )}
                    {chat.online && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[#22C55E] ring-2 ring-white" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[14.5px] font-extrabold text-[#01133B] text-navy truncate">
                        {chat.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#F1F5F9] text-slate-600 text-[10px] font-bold shrink-0">
                        {chat.badge}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-[11.5px] text-slate-600 font-medium mt-0.5">
                      {chat.type === 'team' ? (
                        <>
                          <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{chat.venue}</span>
                        </>
                      ) : (
                        <>
                          <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">{chat.jobTitle}</span>
                        </>
                      )}
                    </div>

                    <p
                      className={`text-[12.5px] truncate mt-1 ${
                        hasUnread ? 'font-bold text-[#01133B] text-navy' : 'text-slate-500'
                      }`}
                    >
                      {preview}
                    </p>
                  </div>
                </div>

                {/* Right Timestamp, Unread Pill & Trash */}
                <div className="flex items-center gap-3 shrink-0">
                  <div className="flex flex-col items-end gap-1.5">
                    <span
                      className={`text-[11px] font-bold ${
                        hasUnread ? 'text-[#16A34A]' : 'text-slate-400'
                      }`}
                    >
                      {chat.lastTime}
                    </span>
                    {hasUnread && (
                      <span className="w-5 h-5 rounded-full bg-[#22C55E] text-white text-[11px] font-extrabold flex items-center justify-center">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteChat(chat.id);
                    }}
                    className="p-1.5 text-slate-300 hover:text-red-500 transition-colors cursor-pointer"
                    aria-label="Delete conversation"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-200 text-sm text-slate-500">
              No {statusTab} conversations found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronLeft,
  MoreVertical,
  User,
  Image as ImageIcon,
  Send,
  Clock,
  CheckCheck,
  CheckSquare,
  Users,
  Check,
} from 'lucide-react';
import { JobEmojiIcon } from '../components/CategoryIcon';

export function ChatScreen({
  chat,
  onBack,
  onSendMessage,
  onOpenProfile,
}) {
  const [tab, setTab] = useState('message'); // 'message' | 'pipeline'
  const [text, setText] = useState('');
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat?.messages?.length]);

  if (!chat) return null;

  const isTeam = chat.type === 'team';

  const handleSend = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onSendMessage(chat.id, text.trim());
    setText('');
  };

  const toggleSelect = (id) => {
    if (!selectMode) return;
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[#F8FAFC] min-w-0 max-w-full">
      {/* Header */}
      <header className="bg-white surface-card px-3 sm:px-4 py-3.5 border-b border-slate-200/80 flex items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#01133B] shrink-0 cursor-pointer"
            aria-label="Back"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {isTeam ? (
            <JobEmojiIcon category="Marketing" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-[#01133B] text-white font-extrabold text-sm flex items-center justify-center shrink-0">
              {chat.avatarText}
            </div>
          )}

          <div className="min-w-0">
            <h1 className="text-[15px] font-extrabold text-[#01133B] text-navy truncate leading-tight">
              {isTeam ? chat.shortTitle || chat.name : chat.name}
            </h1>
            <div className="text-[11.5px] text-slate-500 flex items-center gap-1 truncate mt-0.5">
              {isTeam ? (
                <>
                  <Users className="w-3 h-3" />
                  <span>{chat.membersCount} members</span>
                </>
              ) : (
                <span>{chat.jobTitle}</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {isTeam ? (
            <button
              onClick={() => {
                setSelectMode((s) => !s);
                setSelectedIds([]);
              }}
              className={`px-3 py-1.5 rounded-xl border text-[12px] font-bold flex items-center gap-1.5 cursor-pointer ${
                selectMode
                  ? 'bg-[#01133B] text-white border-[#01133B]'
                  : 'bg-slate-50 border-slate-200 text-[#01133B]'
              }`}
            >
              <CheckSquare className="w-3.5 h-3.5" />
              <span>{selectMode ? `${selectedIds.length} Selected` : 'Select'}</span>
            </button>
          ) : (
            <button
              className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500 cursor-pointer"
              aria-label="More options"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={onOpenProfile}
            className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#01133B] cursor-pointer"
            aria-label="Profile"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Client Agreed Pay Bar + Message/Pipeline Tabs */}
      {!isTeam && (
        <>
          <div className="bg-[#ECFDF5] border-b border-[#DCFCE7] px-5 py-2.5 flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-[#D1FAE5] text-[#15803D] text-xs font-extrabold flex items-center justify-center">
              ₹
            </span>
            <span className="text-[12.5px] font-bold text-[#01133B]">
              Agreed Pay:{' '}
              <span className="text-[#16A34A] font-extrabold">₹{chat.agreedPay}</span>{' '}
              <span className="text-slate-500 font-medium">({chat.rateLabel})</span>
            </span>
          </div>

          <div className="bg-white surface-card grid grid-cols-2 border-b border-slate-200">
            <button
              onClick={() => setTab('message')}
              className={`py-3 text-[13.5px] font-extrabold border-b-2 transition-colors cursor-pointer ${
                tab === 'message'
                  ? 'border-[#01133B] text-[#01133B] text-navy'
                  : 'border-transparent text-slate-400'
              }`}
            >
              Message
            </button>
            <button
              onClick={() => setTab('pipeline')}
              className={`py-3 text-[13.5px] font-extrabold border-b-2 transition-colors cursor-pointer ${
                tab === 'pipeline'
                  ? 'border-[#01133B] text-[#01133B] text-navy'
                  : 'border-transparent text-slate-400'
              }`}
            >
              Pipeline
            </button>
          </div>
        </>
      )}

      {/* Body */}
      {tab === 'message' ? (
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {/* 30-day disappearance notice */}
          <div className="max-w-[420px] mx-auto rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] px-4 py-2.5 flex items-center gap-2.5 text-[11.5px] text-[#92400E] font-medium">
            <Clock className="w-4 h-4 text-[#D97706] shrink-0" />
            <span className="text-center flex-1">
              Chats and messages will disappear 30 days after work completion.
            </span>
          </div>

          <div className="flex justify-center">
            <span className="px-3 py-1 rounded-full bg-slate-200/70 text-slate-600 text-[11px] font-bold">
              Today
            </span>
          </div>

          {/* Messages */}
          <div className="space-y-3.5">
            {chat.messages.map((msg) => {
              const isMe = msg.sender === 'me';
              const selected = selectedIds.includes(msg.id);

              return (
                <div
                  key={msg.id}
                  onClick={() => toggleSelect(msg.id)}
                  className={`flex flex-col animate-chat-pop ${isMe ? 'items-end' : 'items-start'} ${
                    selectMode ? 'cursor-pointer' : ''
                  }`}
                >
                  {isTeam && !isMe && msg.senderName && (
                    <div className="flex items-center gap-1.5 ml-10 mb-1">
                      <span className="text-[11px] font-semibold text-slate-500">
                        {msg.senderName}
                      </span>
                      {msg.senderRole && (
                        <span className="px-1.5 py-0.5 rounded bg-slate-200/80 text-slate-600 text-[9px] font-extrabold uppercase">
                          {msg.senderRole}
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-end gap-2 max-w-[85%] sm:max-w-[70%]">
                    {isTeam && !isMe && (
                      <div className="w-7 h-7 rounded-full bg-[#01133B] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                        {msg.avatarText || 'S'}
                      </div>
                    )}

                    <div
                      className={`px-4 py-3 rounded-2xl shadow-xs transition-all ${
                        selected ? 'ring-2 ring-[#22C55E]' : ''
                      } ${
                        isMe
                          ? 'bg-[#01133B] text-white rounded-br-sm'
                          : 'bg-white surface-card text-[#01133B] text-navy border border-slate-100 rounded-bl-sm'
                      }`}
                    >
                      <p className="text-[13.5px] leading-relaxed">{msg.text}</p>
                      <div
                        className={`mt-1 flex items-center justify-end gap-1 text-[10px] ${
                          isMe ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        <span>{msg.time}</span>
                        {isMe && <CheckCheck className="w-3.5 h-3.5 text-[#38BDF8]" />}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
            <div ref={endRef} />
          </div>
        </div>
      ) : (
        <div className="flex-1 p-5 space-y-3">
          <div className="bg-white surface-card rounded-2xl border border-slate-200 p-4">
            <h3 className="text-sm font-extrabold text-[#01133B] mb-3">
              Job Pipeline · {chat.jobTitle}
            </h3>
            <div className="space-y-3">
              {[
                { title: 'Reporting selfie', desc: 'Take a selfie at the venue entrance.', done: false },
                { title: 'Service & setup check', desc: 'Confirm shift duties with client.', done: false },
                { title: 'End-of-day checkout', desc: 'Mark shift complete for instant payout.', done: false },
              ].map((step, i) => (
                <div key={step.title} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50">
                  <div className="w-6 h-6 rounded-full bg-[#01133B] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {step.done ? <Check className="w-3.5 h-3.5" /> : i + 1}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#01133B]">{step.title}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5">{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Message Input Bar */}
      {tab === 'message' && (
        <form
          onSubmit={handleSend}
          className="bg-white surface-card border-t border-slate-200/80 px-3 sm:px-4 py-3 flex items-center gap-2 min-w-0"
        >
          <button
            type="button"
            onClick={() => onSendMessage(chat.id, '📷 Shared check-in photo')}
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center shrink-0 cursor-pointer"
            title="Send photo"
          >
            <ImageIcon className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 min-w-0 px-3.5 sm:px-4 py-2.5 rounded-2xl bg-[#F8FAFC] surface-muted border border-slate-200 text-[13.5px] text-[#01133B] text-navy placeholder-slate-400 focus:outline-none focus:border-[#01133B]"
          />

          <button
            type="submit"
            disabled={!text.trim()}
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              text.trim()
                ? 'bg-[#01133B] text-white hover:bg-[#0B2259]'
                : 'bg-[#8D99AE] text-white cursor-not-allowed'
            }`}
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      )}
    </div>
  );
}

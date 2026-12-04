import React, { useState, useRef, useEffect } from 'react';
import { ArrowLeft, Send, Sparkles } from 'lucide-react';
import { TypewriterText } from '../components/SpeechBubble';

const QUICK_TOPICS = [
  { id: 'payments', label: '💰 Payments & Wallet', reply: 'Your available balance is ₹4,200. Withdrawals to a linked UPI ID usually settle within minutes, and bank transfers within 48 hours.' },
  { id: 'jobs', label: '💼 Jobs & Shifts', reply: 'You currently have 3 pending applications, 2 confirmed upcoming shifts, and 1 ongoing shift today (Mall Branding Activity).' },
  { id: 'otp', label: '🔐 Login & OTP', reply: 'We send a 4-digit verification code to your registered WhatsApp number. You can tap "Paste code" on the OTP screen for one-tap login.' },
  { id: 'kyc', label: '🪪 Account & KYC', reply: 'Your Identity Verification (Aadhaar & selfie) is already approved! Unlimited gig applications and instant payouts are unlocked.' },
  { id: 'app', label: '📱 App help', reply: 'Use the bottom tabs (or left sidebar on desktop) to switch between Home, My Jobs, Earnings, and Messages anytime.' },
  { id: 'report', label: '🚨 Report a problem', highlight: true, reply: 'I can raise a priority support ticket for you right away. Tell me briefly what happened with your shift or payment.' },
  { id: 'call', label: '📞 Call / WhatsApp us', reply: 'Our Chennai Worker Support Desk is available 7 am – 11 pm daily at +91 800-444-3210 or WhatsApp Support.' },
  { id: 'team', label: '💬 Messages from our team', reply: 'No open support escalations from our team right now. Everything on your account looks great!' },
];

export function SupportScreen({ userName, onBack }) {
  const firstName = (userName || 'Ravi').split(' ')[0];
  const [messages, setMessages] = useState([
    { id: 's1', sender: 'me', text: 'Hi' },
    {
      id: 's2',
      sender: 'giggy',
      text: `Hello, ${firstName}! 👋 Welcome to GIGGERS.\nWhat do you need help with?`,
      showChips: true,
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const sendUserMessage = (text, customReply) => {
    const clean = text.trim();
    if (!clean) return;
    const reply =
      customReply ||
      `Thanks ${firstName}! I've noted "${clean}". A Giggers support specialist can also follow up if needed — or pick any topic above.`;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'me', text: clean },
      { id: `g-${Date.now() + 1}`, sender: 'giggy', text: reply },
    ]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    sendUserMessage(input);
    setInput('');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC] h-full min-w-0 max-w-full">
      {/* Top Purple/Indigo Banner */}
      <header className="bg-gradient-to-r from-[#0A1D4E] via-[#1C3285] to-[#4C32B8] text-white px-4 sm:px-5 pt-4 pb-5 relative overflow-hidden">
        <div className="flex items-center justify-between gap-2 relative z-10 min-w-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={onBack}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              aria-label="Back"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] sm:text-[10.5px] font-extrabold uppercase tracking-wider text-[#6EE7B7] truncate">
                <Sparkles className="w-3 h-3 shrink-0" />
                <span className="truncate">HELP &amp; SUPPORT · GIGGY</span>
              </div>
              <h1 className="text-[17px] sm:text-[20px] font-extrabold leading-tight mt-0.5 truncate">
                Welcome to GIGGERS
              </h1>
              <div className="flex items-center gap-1.5 text-[11px] sm:text-[11.5px] text-white/85 mt-1">
                <span className="w-2 h-2 rounded-full bg-[#22C55E] shrink-0" />
                <span className="truncate">Online · replies instantly</span>
              </div>
            </div>
          </div>

          <div className="flex items-end shrink-0 -mb-5 animate-mascot-wave">
            <img
              src="/assets/giggy-waving.png"
              alt="Giggy"
              className="h-20 sm:h-24 w-auto object-contain"
            />
          </div>
        </div>
      </header>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
        {messages.map((msg) => {
          if (msg.sender === 'me') {
            return (
              <div key={msg.id} className="flex justify-end animate-chat-pop">
                <div className="px-4 py-2.5 rounded-2xl rounded-br-sm bg-gradient-to-r from-[#3B5BDB] to-[#4F46E5] text-white text-[13.5px] font-semibold shadow-sm max-w-[75%]">
                  {msg.text}
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex items-end gap-2.5 animate-chat-pop">
              <img
                src="/assets/giggy-avatar.png"
                alt="Giggy"
                className="w-8 h-8 rounded-full object-cover border border-slate-200 shrink-0"
              />
              <div className="space-y-3 max-w-[85%]">
                <div className="bg-white surface-card rounded-2xl rounded-bl-sm border border-slate-200/70 px-4 py-3 text-[13.5px] text-[#01133B] text-navy shadow-xs leading-relaxed">
                  <TypewriterText text={msg.text} speed={16} startDelay={120} />
                </div>

                {msg.showChips && (
                  <div className="flex flex-wrap gap-2">
                    {QUICK_TOPICS.map((topic) => (
                      <button
                        key={topic.id}
                        onClick={() => sendUserMessage(topic.label, topic.reply)}
                        className={`px-3.5 py-2 rounded-full text-[12px] font-bold transition-all cursor-pointer shadow-xs ${
                          topic.highlight
                            ? 'bg-gradient-to-r from-[#2563EB] to-[#6D28D9] text-white border border-transparent hover:opacity-95'
                            : 'bg-white surface-card border border-slate-200 text-[#2563EB] hover:bg-slate-50'
                        }`}
                      >
                        {topic.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
        <div ref={endRef} />
      </div>

      {/* Bottom Input */}
      <form
        onSubmit={handleSubmit}
        className="bg-white surface-card border-t border-slate-200/80 px-3 sm:px-4 py-3 flex items-center gap-2 min-w-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='Ask Giggy anything... (try "hi")'
          className="flex-1 min-w-0 px-4 py-3 rounded-full bg-[#F1F5F9] surface-muted text-[13.5px] text-[#01133B] text-navy placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/30"
        />
        <button
          type="submit"
          className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
            input.trim()
              ? 'bg-[#4F46E5] text-white hover:bg-[#4338CA]'
              : 'bg-[#C7D2FE] text-white'
          }`}
          aria-label="Send"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
}

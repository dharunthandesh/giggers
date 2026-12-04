import React, { useState } from 'react';
import {
  User,
  FileText,
  CheckCircle2,
  Activity,
  Calendar,
  Clock,
  MapPin,
  MessageSquare,
  Users,
  X,
  Star,
} from 'lucide-react';
import { JobEmojiIcon } from '../components/CategoryIcon';

export function MyJobsScreen({
  initialTab = 'application',
  appliedJobs,
  confirmedJobs,
  completedJobs,
  ongoingJobs,
  onCancelApplication,
  onOpenPipeline,
  onOpenJobDetails,
  onOpenClientChat,
  onOpenTeamChat,
  onRateClient,
  onOpenProfile,
}) {
  const [tab, setTab] = useState(initialTab);
  const [ratingTarget, setRatingTarget] = useState(null);
  const [stars, setStars] = useState(5);

  const pendingCount = Math.min(appliedJobs.length, 5);

  return (
    <div className="flex-1 flex flex-col min-w-0 max-w-full">
      {/* Header */}
      <header className="px-4 sm:px-5 pt-5 pb-3 flex items-center justify-between">
        <h1 className="text-[20px] font-extrabold text-[#01133B] text-navy">My Jobs</h1>
        <button
          onClick={onOpenProfile}
          className="w-10 h-10 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#01133B] shadow-xs cursor-pointer"
          aria-label="Profile"
        >
          <User className="w-4 h-4" />
        </button>
      </header>

      {/* Tabs */}
      <div className="grid grid-cols-3 border-b border-slate-200 min-w-0">
        {[
          { id: 'application', label: 'Application', count: appliedJobs.length, icon: FileText },
          {
            id: 'confirmed',
            label: 'Confirmed Job',
            count: confirmedJobs.length,
            icon: CheckCircle2,
          },
          { id: 'ongoing', label: 'Ongoing', count: ongoingJobs.length, icon: Activity },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`py-3 px-1 sm:px-2 min-w-0 flex flex-col items-center gap-1 border-b-2 transition-colors cursor-pointer ${active
                ? 'border-[#01133B] text-[#01133B] text-navy'
                : 'border-transparent text-slate-500 hover:text-slate-700'
                }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <div className="flex items-center justify-center gap-1 text-[10.5px] sm:text-[12px] font-bold max-w-full">
                <span className="truncate">{t.label}</span>
                <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#01133B] text-white text-[10px] font-extrabold flex items-center justify-center shrink-0">
                  {t.count}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tab Body */}
      <div className="p-4 sm:p-5 flex-1 bg-[#F8FAFC]/60">
        {tab === 'application' && (
          <div className="space-y-4">
            {/* 3 of 5 pending bar */}
            <div className="bg-white surface-card rounded-2xl border border-slate-200/80 p-4 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="text-[14px] sm:text-[14.5px] font-extrabold text-[#01133B] text-navy">
                  {pendingCount} of 5 pending applications
                </div>
                <div className="text-[12px] text-slate-500 mt-0.5">
                  You can apply to 5 gigs at a time.
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <span
                    key={idx}
                    className={`w-2.5 h-6 rounded-full ${idx < pendingCount ? 'bg-[#01133B]' : 'bg-slate-200'
                      }`}
                  />
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {appliedJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white surface-card rounded-2xl border border-slate-200/80 p-4 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <JobEmojiIcon category={job.category} />
                      <span className="px-2.5 py-1 rounded-full bg-[#FEF3C7] text-[#B45309] text-[10px] font-extrabold uppercase tracking-wide">
                        APPLIED (IN REVIEW)
                      </span>
                    </div>
                    <h3 className="text-[15.5px] font-extrabold text-[#01133B] text-navy">
                      {job.title}
                    </h3>
                    <p className="text-[12.5px] text-slate-500 mt-0.5">{job.company}</p>

                    <div className="mt-3 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] surface-muted flex items-center justify-between text-[13px]">
                      <span className="inline-flex items-center gap-2 text-slate-600 font-medium">
                        <Calendar className="w-4 h-4 text-slate-400" />
                        {job.date}
                      </span>
                      <span className="font-extrabold text-[#01133B] text-navy">₹{job.pay}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onCancelApplication(job.id)}
                    className="mt-3 w-full py-2.5 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] text-[#DC2626] text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Cancel Application</span>
                  </button>
                </div>
              ))}
            </div>

            {appliedJobs.length === 0 && (
              <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 text-sm text-slate-500">
                No pending applications. Explore Available Jobs on Home!
              </div>
            )}
          </div>
        )}

        {tab === 'confirmed' && (
          <div className="space-y-4">
            {/* Green Banner */}
            <div className="rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] px-4 py-3 text-[12.5px] text-[#15803D] font-semibold flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-[#22C55E] text-white flex items-center justify-center text-xs shrink-0">
                ✓
              </span>
              <span>
                The client approved you. These move to Ongoing on the event day.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {confirmedJobs.map((job) => (
                <div
                  key={job.id}
                  className="bg-white surface-card rounded-2xl border border-slate-200/80 p-4 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <JobEmojiIcon category={job.category} />
                      <div className="min-w-0">
                        <h3 className="text-[15px] font-extrabold text-[#01133B] text-navy truncate">
                          {job.title}
                        </h3>
                        <p className="text-[12px] text-slate-500 truncate">{job.company}</p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[10px] font-extrabold uppercase shrink-0">
                      ✓ CONFIRMED
                    </span>
                  </div>

                  <div className="mt-3 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] surface-muted flex items-center justify-between text-[13px]">
                    <span className="inline-flex items-center gap-2 text-slate-600 font-medium">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {job.date}
                    </span>
                    <span className="font-extrabold text-[#01133B] text-navy">₹{job.pay}</span>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      onClick={() => onOpenPipeline(job.id)}
                      className="flex-1 py-2.5 px-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-[12.5px] font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Go to Job Pipeline</span>
                    </button>
                    <button
                      onClick={() => onOpenClientChat(job.chatId)}
                      className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#01133B] flex items-center justify-center cursor-pointer"
                      aria-label="Chat with client"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onOpenTeamChat(job.teamChatId)}
                      className="w-10 h-10 rounded-xl bg-[#ECFDF5] hover:bg-[#DCFCE7] text-[#059669] flex items-center justify-center cursor-pointer"
                      aria-label="Team group chat"
                    >
                      <Users className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Completed Job Card at bottom */}
              {completedJobs.map((comp) => (
                <div
                  key={comp.id}
                  className="bg-white surface-card rounded-2xl border border-slate-200/80 p-4 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <JobEmojiIcon category={comp.category} />
                      <div>
                        <h3 className="text-[15px] font-extrabold text-[#01133B] text-navy">
                          {comp.title}
                        </h3>
                        <p className="text-[12px] text-slate-500">{comp.company}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#F3E8FF] text-[#7E22CE] text-[10px] font-extrabold uppercase">
                        COMPLETED
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-[#FEF3C7] text-[#D97706] text-[10.5px] font-extrabold inline-flex items-center gap-0.5">
                        ★ {comp.rating}
                      </span>
                    </div>
                  </div>

                  <div className="mt-3 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] surface-muted flex items-center justify-between text-[13px]">
                    <span className="inline-flex items-center gap-2 text-slate-600 font-medium">
                      <Calendar className="w-4 h-4 text-slate-400" />
                      {comp.date}
                    </span>
                    <span className="font-extrabold text-[#01133B] text-navy">₹{comp.pay}</span>
                  </div>

                  <div className="mt-3 pt-3 border-t border-slate-100 space-y-2 text-[12px]">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">Job Rating Received:</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#FEF3C7] text-[#D97706] font-bold">
                        ★ {comp.jobRatingReceived}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-600 font-medium">Your Client Rating:</span>
                      {comp.clientRating ? (
                        <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#16A34A] font-bold">
                          ★ {comp.clientRating}/5 Rated
                        </span>
                      ) : (
                        <button
                          onClick={() => {
                            setStars(5);
                            setRatingTarget(comp);
                          }}
                          className="px-3 py-1 rounded-lg bg-[#F59E0B] hover:bg-[#D97706] text-white font-bold text-[11.5px] cursor-pointer"
                        >
                          ★ Rate Client
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'ongoing' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ongoingJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white surface-card rounded-2xl border-2 border-[#BBF7D0] p-4 shadow-xs"
              >
                <div className="flex items-start justify-between mb-2">
                  <JobEmojiIcon category={job.category} />
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[10px] font-extrabold uppercase">
                    <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                    ACTIVE TODAY
                  </span>
                </div>

                <h3 className="text-[16px] font-extrabold text-[#01133B] text-navy">{job.title}</h3>
                <p className="text-[12.5px] text-slate-500 mt-0.5">{job.company}</p>

                <div className="mt-3 px-3.5 py-2.5 rounded-xl bg-[#F8FAFC] surface-muted flex flex-wrap items-center justify-between gap-1.5 text-[12px] sm:text-[12.5px]">
                  <span className="inline-flex items-center gap-1.5 text-slate-700 font-medium min-w-0">
                    <Clock className="w-4 h-4 text-[#16A34A] shrink-0" />
                    <span>{job.timeRange}</span>
                    <span className="text-slate-400">({job.duration})</span>
                  </span>
                  <span className="font-extrabold text-[#01133B] text-navy shrink-0">₹{job.pay}</span>
                </div>

                <div className="mt-2.5 flex items-center gap-1.5 text-[12px] text-slate-500 pb-3 border-b border-slate-100">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{job.city}</span>
                </div>

                <div className="mt-3 space-y-2.5">
                  <button
                    onClick={() => onOpenPipeline(job.id)}
                    className="w-full py-3 rounded-xl bg-[#059669] hover:bg-[#047857] text-white text-[13.5px] font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Go to Job Pipeline</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onOpenJobDetails(job.linkedJobId || 'job-2')}
                      className="flex-1 py-2.5 rounded-xl bg-[#F1F5F9] hover:bg-slate-200 text-[#01133B] text-[12.5px] font-bold cursor-pointer transition-colors"
                    >
                      View Job Details
                    </button>
                    <button
                      onClick={() => onOpenClientChat(job.chatId)}
                      className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#01133B] flex items-center justify-center cursor-pointer"
                      aria-label="Chat with client"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onOpenTeamChat(job.teamChatId)}
                      className="w-10 h-10 rounded-xl bg-[#ECFDF5] hover:bg-[#DCFCE7] text-[#059669] flex items-center justify-center cursor-pointer"
                      aria-label="Team group chat"
                    >
                      <Users className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Client Rating Modal */}
      {ratingTarget && (
        <div className="fixed inset-0 z-50 bg-[#01133B]/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-xs bg-white rounded-3xl p-6 text-center shadow-2xl">
            <h3 className="text-lg font-extrabold text-[#01133B]">Rate {ratingTarget.company}</h3>
            <p className="text-xs text-slate-500 mt-1">{ratingTarget.title}</p>
            <div className="flex justify-center gap-2 my-5">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} onClick={() => setStars(s)} className="cursor-pointer">
                  <Star
                    className={`w-8 h-8 ${s <= stars ? 'text-[#F59E0B] fill-[#F59E0B]' : 'text-slate-200'
                      }`}
                  />
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setRatingTarget(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onRateClient(ratingTarget.id, stars);
                  setRatingTarget(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#01133B] text-white text-xs font-bold cursor-pointer"
              >
                Submit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

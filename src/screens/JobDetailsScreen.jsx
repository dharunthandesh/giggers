import React, { useState } from 'react';
import {
  ChevronLeft,
  Bookmark,
  User,
  ShieldCheck,
  Star,
  Calendar,
  MapPin,
  Navigation,
  Utensils,
  Camera,
  CheckSquare,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import { JobEmojiIcon } from '../components/CategoryIcon';

const EXTRA_AMOUNTS = [20, 40, 60, 100];

export function JobDetailsScreen({
  job,
  initialShowApply = false,
  onBack,
  onOpenProfile,
  onApplyJob,
  onGoToMyJobs,
}) {
  const [saved, setSaved] = useState(false);
  const [showApplySheet, setShowApplySheet] = useState(initialShowApply);
  const [extraAmount, setExtraAmount] = useState(0);
  const [extraReason, setExtraReason] = useState('');
  const [mapsOpened, setMapsOpened] = useState(false);

  if (!job) return null;

  const totalApplyPay = job.pay + extraAmount;

  const handleSubmitApply = () => {
    onApplyJob(job.id, extraAmount, extraReason);
    setShowApplySheet(false);
    setExtraAmount(0);
    setExtraReason('');
  };

  return (
    <div className="flex-1 flex flex-col bg-[#F8FAFC] relative">
      {/* Top Bar */}
      <header className="bg-white surface-card px-5 py-4 flex items-center justify-between border-b border-slate-100 sticky top-0 z-20">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#01133B] cursor-pointer"
            aria-label="Back"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h1 className="text-[16px] font-extrabold text-[#01133B] text-navy">Job Details</h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setSaved((s) => !s)}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              saved ? 'bg-[#ECFDF5] text-[#16A34A]' : 'text-slate-400 hover:bg-slate-100'
            }`}
            aria-label="Bookmark job"
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={onOpenProfile}
            className="w-9 h-9 rounded-full border border-slate-200 bg-white flex items-center justify-center text-[#01133B] cursor-pointer"
            aria-label="Profile"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Scrollable Body */}
      <div className="p-4 sm:p-5 space-y-4 pb-24">
        {/* Hero Card */}
        <section className="bg-white surface-card rounded-2xl border border-slate-200/80 p-5 shadow-xs">
          <JobEmojiIcon category={job.category} size="lg" />
          <h2 className="text-[20px] font-extrabold text-[#01133B] text-navy mt-3.5">
            {job.title}
          </h2>
          <div className="flex items-center gap-2 text-[13px] text-slate-600 mt-1">
            <ShieldCheck className="w-4 h-4 text-slate-400" />
            <span className="font-medium">{job.company}</span>
            <span className="text-slate-300">•</span>
            <span className="inline-flex items-center gap-1 text-[#D97706] font-bold">
              <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
              {job.rating}
            </span>
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-[#F1F5F9] surface-muted flex items-center justify-between">
            <div>
              <div className="text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
                TOTAL PAY
              </div>
              <div className="text-[26px] font-extrabold text-[#01133B] text-navy leading-tight mt-0.5">
                ₹{job.pay}
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#DCFCE7] text-[#15803D] text-[11px] font-extrabold uppercase">
              {job.applied ? 'APPLIED' : 'HIRING'}
            </span>
          </div>
        </section>

        {/* Time & Location */}
        <section className="bg-white surface-card rounded-2xl border border-slate-200/80 p-5 shadow-xs">
          <h3 className="text-[14.5px] font-extrabold text-[#01133B] text-navy mb-4">
            Time &amp; Location
          </h3>

          <div className="space-y-3 mb-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[13.5px] font-bold text-[#01133B] text-navy">
                    {job.date} → {job.endDate}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-slate-100 text-[#01133B] text-[10px] font-extrabold uppercase">
                    {job.daysLabel}
                  </span>
                </div>
                <div className="text-[12px] text-slate-500 mt-0.5">{job.shiftRange}</div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 shrink-0">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[13.5px] font-bold text-[#01133B] text-navy">{job.city}</div>
                <div className="text-[11.5px] text-slate-500">{job.venue}</div>
              </div>
            </div>
          </div>

          {/* Embedded Map Preview matching screenshot */}
          <div className="rounded-2xl overflow-hidden border border-slate-200">
            <div className="relative h-44 bg-[#E5E7EB] overflow-hidden">
              {/* Stylized Chennai road map SVG */}
              <svg viewBox="0 0 600 220" className="w-full h-full object-cover">
                <rect width="600" height="220" fill="#ECEAE4" />
                <path d="M0 70 Q180 50 320 95 T600 80" stroke="#FFFFFF" strokeWidth="14" fill="none" />
                <path d="M120 0 L150 220" stroke="#FFFFFF" strokeWidth="12" fill="none" />
                <path d="M360 0 Q380 120 340 220" stroke="#FCD34D" strokeWidth="10" fill="none" />
                <path d="M0 165 L600 135" stroke="#FFFFFF" strokeWidth="9" fill="none" />
                <rect x="40" y="90" width="90" height="55" rx="8" fill="#D1FAE5" opacity="0.7" />
                <rect x="420" y="25" width="120" height="65" rx="10" fill="#DBEAFE" opacity="0.7" />
                <text x="58" y="122" fill="#4B5563" fontSize="12" fontWeight="600">
                  Shenoy Nagar
                </text>
                <text x="435" y="128" fill="#4B5563" fontSize="12" fontWeight="600">
                  Chetpet
                </text>
              </svg>
              {/* Red Location Pin */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="flex flex-col items-center -mt-4">
                  <div className="w-8 h-8 rounded-full bg-[#DC2626] border-2 border-white shadow-lg flex items-center justify-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-white" />
                  </div>
                  <div className="w-2 h-2 bg-[#DC2626] rotate-45 -mt-1.5" />
                </div>
              </div>
            </div>
            <button
              onClick={() => setMapsOpened(true)}
              className="w-full py-3 bg-white hover:bg-slate-50 text-[12.5px] font-bold text-[#01133B] flex items-center justify-center gap-2 border-t border-slate-200 cursor-pointer"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>
                {mapsOpened
                  ? `Directions opened for ${job.venue}`
                  : 'Open in Google Maps (Directions)'}
              </span>
            </button>
          </div>
        </section>

        {/* Requirements & Details */}
        <section className="bg-white surface-card rounded-2xl border border-slate-200/80 p-5 shadow-xs">
          <h3 className="text-[14.5px] font-extrabold text-[#01133B] text-navy mb-2">
            Requirements &amp; Details
          </h3>
          <p className="text-[13px] text-slate-600 leading-relaxed mb-4">{job.description}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] surface-muted">
              <div className="text-[11px] text-slate-500 font-medium">Dress Code</div>
              <div className="text-[13px] font-bold text-[#01133B] text-navy mt-1">
                {job.dressCode}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] surface-muted">
              <div className="text-[11px] text-slate-500 font-medium">Languages</div>
              <div className="text-[13px] font-bold text-[#01133B] text-navy mt-1">
                {job.languages}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] surface-muted">
              <div className="text-[11px] text-slate-500 font-medium">Gender</div>
              <div className="text-[13px] font-bold text-[#01133B] text-navy mt-1">
                {job.gender}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8FAFC] surface-muted">
              <div className="text-[11px] text-slate-500 font-medium">Facilities</div>
              <div className="text-[13px] font-bold text-[#16A34A] mt-1 inline-flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5" />
                <span>{job.facilities}</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 text-[12.5px]">
            <div>
              <div className="text-slate-400 font-semibold mb-1">Do&apos;s</div>
              <ul className="space-y-0.5 text-[#01133B] text-navy font-medium">
                {job.dos.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-slate-400 font-semibold mb-1">Don&apos;ts</div>
              <ul className="space-y-0.5 text-[#01133B] text-navy font-medium">
                {job.donts.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-slate-400 font-semibold mb-0.5">Client / Brand</div>
              <div className="font-bold text-[#01133B] text-navy">{job.company}</div>
            </div>
          </div>
        </section>

        {/* Job Pipeline */}
        <section className="bg-white surface-card rounded-2xl border border-slate-200/80 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-[14.5px] font-extrabold text-[#01133B] text-navy">Job Pipeline</h3>
            <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-[#01133B] text-[10.5px] font-extrabold uppercase">
              {job.pipeline.length} TASKS
            </span>
          </div>
          <p className="text-[12px] text-slate-500 mb-4">
            Steps you&apos;ll need to complete on the job (shown for the whole job). Payment is
            released after they&apos;re verified.
          </p>

          <div className="space-y-2.5">
            {job.pipeline.map((step, idx) => (
              <div
                key={step.id}
                className="p-3.5 rounded-xl bg-[#F8FAFC] surface-muted border border-slate-100 flex items-start gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-[#E2E8F0] text-[#01133B] text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[13.5px] font-bold text-[#01133B] text-navy">
                      {step.title}
                    </span>
                    {step.tag && (
                      <span className="text-[10px] font-extrabold uppercase tracking-wide text-slate-500">
                        {step.tag}
                      </span>
                    )}
                  </div>
                  <p className="text-[12px] text-slate-500 mt-0.5">{step.desc}</p>
                  <div className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-600">
                    {step.proofType === 'photo' ? (
                      <Camera className="w-3.5 h-3.5 text-slate-500" />
                    ) : (
                      <CheckSquare className="w-3.5 h-3.5 text-[#16A34A]" />
                    )}
                    <span>{step.proofLabel}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Commitment Notice */}
        <div className="rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
          <p className="text-[12px] text-[#92400E] leading-relaxed font-medium">
            By applying, you commit to arriving on time. Cancellations within 12 hours of reporting
            time may negatively impact your rating.
          </p>
        </div>
      </div>

      {/* Sticky Bottom Apply CTA */}
      <div className="sticky bottom-0 left-0 right-0 bg-white surface-card border-t border-slate-200 px-5 py-3.5 flex justify-center z-20">
        {job.applied ? (
          <button
            onClick={onGoToMyJobs}
            className="w-full max-w-[440px] py-3.5 rounded-2xl bg-[#ECFDF5] border border-[#BBF7D0] text-[#15803D] font-extrabold text-[15px] flex items-center justify-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>Applied (In Review) — View in My Jobs</span>
          </button>
        ) : (
          <button
            onClick={() => setShowApplySheet(true)}
            className="w-full max-w-[440px] py-3.5 rounded-2xl bg-[#01133B] hover:bg-[#0B2259] text-white font-extrabold text-[15px] shadow-lg transition-colors cursor-pointer"
          >
            Apply for ₹{job.pay}
          </button>
        )}
      </div>

      {/* Screen 06: Apply Confirm Sheet */}
      {showApplySheet && (
        <div className="fixed inset-0 z-50 bg-[#01133B]/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center">
          <div className="w-full max-w-[440px] bg-white rounded-t-[28px] sm:rounded-[28px] p-6 shadow-2xl animate-in slide-in-from-bottom duration-200">
            <div className="w-10 h-1 rounded-full bg-slate-200 mx-auto mb-5" />
            <h2 className="text-[19px] font-extrabold text-[#01133B] mb-4">Apply for this Job</h2>

            <div className="p-4 rounded-2xl bg-[#F1F5F9] mb-5">
              <div className="text-[13.5px] font-extrabold text-[#01133B]">
                Standard Pay: ₹{job.pay}
              </div>
              <p className="text-[12px] text-slate-600 mt-1 leading-relaxed">
                Want to request more? Add an extra amount below with your reason — it&apos;s
                optional.
              </p>
            </div>

            <div className="text-[12.5px] font-bold text-[#01133B] mb-2.5">
              Extra Amount (optional)
            </div>
            <div className="grid grid-cols-4 gap-2.5 mb-4">
              {EXTRA_AMOUNTS.map((amt) => {
                const selected = extraAmount === amt;
                return (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setExtraAmount(selected ? 0 : amt)}
                    className={`py-2.5 rounded-xl border text-[13px] font-bold transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#01133B] text-white border-[#01133B]'
                        : 'bg-white text-[#01133B] border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    +₹{amt}
                  </button>
                );
              })}
            </div>

            {extraAmount > 0 && (
              <div className="mb-4">
                <input
                  type="text"
                  value={extraReason}
                  onChange={(e) => setExtraReason(e.target.value)}
                  placeholder="Reason for extra pay (e.g., late night travel)"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-[#01133B] focus:outline-none focus:border-[#01133B]"
                />
              </div>
            )}

            <div className="grid grid-cols-2 gap-3 mt-2">
              <button
                onClick={() => setShowApplySheet(false)}
                className="py-3.5 rounded-2xl border-2 border-[#01133B] text-[#01133B] font-extrabold text-[14.5px] hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitApply}
                className="py-3.5 rounded-2xl bg-[#01133B] hover:bg-[#0B2259] text-white font-extrabold text-[14.5px] shadow-md cursor-pointer"
              >
                Apply for ₹{totalApplyPay}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

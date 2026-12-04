import React, { useState, useMemo } from 'react';
import {
  Bell,
  User,
  Search,
  SlidersHorizontal,
  MapPin,
  Clock,
  Users,
  ChevronRight,
  Star,
  Check,
  ArrowRight,
} from 'lucide-react';
import { BrandMark } from '../components/BrandMark';
import { CategoryIcon } from '../components/CategoryIcon';

const CATEGORIES = ['All', 'Urgent', 'Catering', 'Marketing', 'Events', 'Staffing', 'Other'];

export function HomeScreen({
  jobs,
  user,
  unreadNotificationsCount,
  onOpenJob,
  onOpenNotifications,
  onOpenProfile,
}) {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortHighestPay, setSortHighestPay] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = useMemo(() => {
    let list = jobs.filter((job) => {
      const q = search.trim().toLowerCase();
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.city.toLowerCase().includes(q);

      let matchesCat = true;
      if (activeCategory === 'Urgent') matchesCat = job.urgent;
      else if (activeCategory === 'Other')
        matchesCat = !['Catering', 'Marketing', 'Events', 'Staffing'].includes(job.category);
      else if (activeCategory !== 'All') matchesCat = job.category === activeCategory;

      return matchesSearch && matchesCat;
    });

    if (sortHighestPay) {
      list = [...list].sort((a, b) => b.pay - a.pay);
    }
    return list;
  }, [jobs, search, activeCategory, sortHighestPay]);

  const featuredJob = jobs.find((j) => j.featured) || jobs[2];

  return (
    <div className="flex-1 flex flex-col min-w-0 max-w-full">
      {/* Top Dark Navy Rounded Banner */}
      <header className="bg-[#01133B] text-white px-4 sm:px-5 pt-5 pb-6 rounded-b-[28px] md:rounded-t-[26px] md:rounded-b-[26px] flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <BrandMark size={38} rounded="rounded-xl" className="border border-white/15" />
          <div>
            <div className="text-[19px] font-extrabold leading-tight tracking-tight">Giggers</div>
            <div className="flex items-center gap-1 text-[11.5px] text-slate-300 font-medium mt-0.5">
              <MapPin className="w-3 h-3 text-[#EC4899]" />
              <span>{user.city}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative w-10 h-10 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Bell className="w-[18px] h-[18px] text-white" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-[#22C55E] ring-2 ring-[#01133B]" />
            )}
          </button>
          <button
            onClick={onOpenProfile}
            aria-label="Profile"
            className="w-10 h-10 rounded-full bg-white text-[#01133B] flex items-center justify-center shadow-sm hover:scale-105 transition-transform cursor-pointer"
          >
            <User className="w-[18px] h-[18px]" strokeWidth={2.2} />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="px-4 sm:px-5 pt-5 pb-8 flex-1 min-w-0 max-w-full">
        {/* Heading */}
        <div className="mb-3.5">
          <h1 className="text-[20px] font-extrabold text-[#01133B] text-navy tracking-tight">
            Available Jobs
          </h1>
          <p className="text-[12.5px] text-slate-500 mt-0.5">
            {filteredJobs.length} open near you ·{' '}
            <span className="text-[#16A34A] font-semibold">
              {jobs.filter((j) => j.isNew).length} new today
            </span>
          </p>
        </div>

        {/* Search + Filter */}
        <div className="flex items-center gap-2.5 mb-3.5 relative min-w-0">
          <div className="flex-1 min-w-0 relative flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search jobs, area or company"
              className="w-full min-w-0 pl-10 pr-4 py-2.5 rounded-2xl bg-white surface-muted border border-slate-200 text-[13px] text-[#01133B] text-navy placeholder-slate-400 focus:outline-none focus:border-[#01133B]"
            />
          </div>
          <button
            onClick={() => setShowFilters((s) => !s)}
            className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              sortHighestPay || showFilters
                ? 'bg-[#01133B] text-white border-[#01133B]'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
            aria-label="Filter options"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          {showFilters && (
            <div className="absolute right-0 top-12 z-20 w-56 bg-white surface-card rounded-2xl shadow-xl border border-slate-100 p-3">
              <div className="text-[11px] font-bold uppercase text-slate-400 mb-2">Sort & Filter</div>
              <button
                onClick={() => {
                  setSortHighestPay((v) => !v);
                  setShowFilters(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between cursor-pointer ${
                  sortHighestPay ? 'bg-[#ECFDF5] text-[#16A34A]' : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span>Highest Pay First</span>
                {sortHighestPay && <Check className="w-3.5 h-3.5" />}
              </button>
              <button
                onClick={() => {
                  setSearch('');
                  setActiveCategory('All');
                  setSortHighestPay(false);
                  setShowFilters(false);
                }}
                className="w-full text-left px-3 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-50 mt-1 cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 mb-4">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[12px] font-bold whitespace-nowrap border transition-all shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#01133B] text-white border-[#01133B] shadow-sm'
                    : 'bg-white surface-card text-[#01133B] text-navy border-slate-200 hover:border-slate-300'
                }`}
              >
                <CategoryIcon category={cat} variant="inline" />
                <span>{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Job Cards */}
        <div className="space-y-3">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              onClick={() => onOpenJob(job.id)}
              className="bg-white surface-card rounded-2xl border border-slate-200/80 hover:border-slate-300 p-4 shadow-[0_2px_10px_rgba(1,19,59,0.03)] hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <CategoryIcon category={job.category} size="md" />
                  <div className="min-w-0">
                    {/* Badges */}
                    <div className="flex flex-wrap items-center gap-1.5 mb-1">
                      {job.isNew && (
                        <span className="px-2 py-0.5 rounded-md bg-[#16A34A] text-white text-[9.5px] font-extrabold uppercase tracking-wide">
                          NEW
                        </span>
                      )}
                      {job.urgent && (
                        <span className="px-2 py-0.5 rounded-md bg-[#EF4444] text-white text-[9.5px] font-extrabold uppercase tracking-wide">
                          URGENT
                        </span>
                      )}
                      {job.applied && (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] text-[9.5px] font-extrabold uppercase tracking-wide">
                          <Check className="w-2.5 h-2.5" strokeWidth={3} />
                          APPLIED
                        </span>
                      )}
                    </div>

                    <h3 className="text-[14.5px] font-extrabold text-[#01133B] text-navy truncate">
                      {job.title}
                    </h3>
                    <p className="text-[12px] text-slate-500 truncate">{job.company}</p>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <div className="text-[16px] font-extrabold text-[#16A34A]">₹{job.pay}</div>
                  <div className="text-[10.5px] text-slate-400 font-medium">{job.payUnit}</div>
                </div>
              </div>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11.5px] text-slate-500">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {job.city}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    {job.date} · {job.time}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    {job.spotsLeft} spots left
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-500 shrink-0" />
              </div>
            </div>
          ))}

          {filteredJobs.length === 0 && (
            <div className="text-center py-10 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
              <p className="text-sm font-bold text-slate-600">No matching gigs found</p>
              <button
                onClick={() => {
                  setSearch('');
                  setActiveCategory('All');
                }}
                className="mt-2 text-xs font-bold text-[#16A34A] hover:underline cursor-pointer"
              >
                Show all available jobs
              </button>
            </div>
          )}
        </div>

        {/* Featured Jobs */}
        {featuredJob && (
          <div className="mt-7">
            <div className="flex items-center gap-1.5 mb-3">
              <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
              <h2 className="text-[15.5px] font-extrabold text-[#01133B] text-navy">
                Featured Jobs
              </h2>
            </div>

            <div
              onClick={() => onOpenJob(featuredJob.id)}
              className="w-full max-w-[330px] rounded-[24px] bg-gradient-to-br from-[#4F46E5] via-[#5B52F0] to-[#7C3AED] text-white p-5 shadow-lg relative overflow-hidden cursor-pointer hover:scale-[1.01] transition-transform"
            >
              {/* Soft decorative circle */}
              <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />

              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center text-xl mb-3">
                🎪
              </div>

              <h3 className="text-[16px] font-extrabold leading-snug">{featuredJob.title}</h3>
              <p className="text-[12px] text-white/80 mt-0.5">{featuredJob.company}</p>

              <div className="flex items-center gap-3 text-[11.5px] text-white/90 mt-3">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {featuredJob.city}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredJob.featuredTime || '08:00 am - 05:00 pm'}
                </span>
              </div>

              <div className="mt-4 flex items-end justify-between">
                <div>
                  <div className="text-[9.5px] font-bold uppercase tracking-wider text-white/75">
                    PAY
                  </div>
                  <div className="text-[20px] font-extrabold leading-none mt-0.5">
                    ₹{featuredJob.pay}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#01133B] text-[12.5px] font-extrabold shadow-sm">
                  <span>Apply Now</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

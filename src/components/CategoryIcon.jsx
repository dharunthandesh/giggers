import React from 'react';
import { Utensils, Megaphone, Ticket, Users, Zap, Sparkles, LayoutGrid } from 'lucide-react';

export function CategoryIcon({ category, variant = 'square', size = 'md' }) {
  const styles = {
    Catering: {
      bg: 'bg-[#FFF3E6]',
      text: 'text-[#EA580C]',
      icon: Utensils,
    },
    Marketing: {
      bg: 'bg-[#EFF6FF]',
      text: 'text-[#2563EB]',
      icon: Megaphone,
    },
    Events: {
      bg: 'bg-[#FDF2F8]',
      text: 'text-[#DB2777]',
      icon: Ticket,
    },
    Staffing: {
      bg: 'bg-[#ECFEFF]',
      text: 'text-[#0891B2]',
      icon: Users,
    },
    Urgent: {
      bg: 'bg-[#FEF2F2]',
      text: 'text-[#DC2626]',
      icon: Zap,
    },
    Other: {
      bg: 'bg-[#F5F3FF]',
      text: 'text-[#7C3AED]',
      icon: Sparkles,
    },
    All: {
      bg: 'bg-white/15',
      text: 'text-white',
      icon: LayoutGrid,
    },
  };

  const cfg = styles[category] || styles.Other;
  const Icon = cfg.icon;

  if (variant === 'inline') {
    return <Icon className={`w-4 h-4 ${cfg.text}`} strokeWidth={2.2} />;
  }

  const boxSize =
    size === 'sm' ? 'w-8 h-8 rounded-lg' : size === 'lg' ? 'w-12 h-12 rounded-2xl' : 'w-11 h-11 rounded-xl';
  const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-6 h-6' : 'w-5 h-5';

  return (
    <div className={`${boxSize} ${cfg.bg} flex items-center justify-center shrink-0`}>
      <Icon className={`${iconSize} ${cfg.text}`} strokeWidth={2.1} />
    </div>
  );
}

export function JobEmojiIcon({ category, size = 'md' }) {
  const box =
    size === 'lg'
      ? 'w-12 h-12 rounded-2xl bg-[#F3F4F6] text-2xl'
      : 'w-8 h-8 rounded-xl bg-[#F3F4F6] text-base';
  const emoji =
    category === 'Events' ? '🎪' : category === 'Catering' ? '🍽️' : category === 'Marketing' ? '📣' : '📦';
  return <div className={`${box} flex items-center justify-center shrink-0`}>{emoji}</div>;
}

import React from 'react';
import { Star } from 'lucide-react';

interface BadgeProps {
  tier: string;
}

export const Badge: React.FC<BadgeProps> = ({ tier }) => {
  const isPremium = tier.toLowerCase() === 'premium';
  return (
    <span className={`text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 w-fit ${isPremium ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-600'}`}>
      {isPremium ? <Star size={10} fill="currentColor" /> : null}
      {isPremium ? 'PREMIUM' : 'FREE'}
    </span>
  );
};
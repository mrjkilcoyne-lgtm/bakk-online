'use client';

import { Check, X } from 'lucide-react';

interface PricingCardProps {
  tier: 'free' | 'premium';
  recommended?: boolean;
}

interface Feature {
  name: string;
  included: boolean;
}

const tiers: Record<
  'free' | 'premium',
  {
    name: string;
    price: string;
    period: string;
    features: Feature[];
    cta: string;
    disabled: boolean;
  }
> = {
  free: {
    name: 'BACKer',
    price: '£0',
    period: '/month',
    features: [
      { name: 'Community access', included: true },
      { name: '3 settlement guides', included: true },
      { name: 'Find Your Rep', included: true },
      { name: 'Basic profile', included: true },
      { name: 'All 14 guide categories', included: false },
      { name: 'Verified profile badge', included: false },
      { name: 'Priority buddy matching', included: false },
      { name: 'Job board access', included: false },
    ],
    cta: 'Current Plan',
    disabled: true,
  },
  premium: {
    name: 'BACKer Pro',
    price: '£10',
    period: '/month',
    features: [
      { name: 'Everything in Free', included: true },
      { name: 'All 14 guide categories', included: true },
      { name: 'Verified profile badge', included: true },
      { name: 'Priority buddy matching', included: true },
      { name: 'Job board access', included: true },
      { name: 'Video consultations', included: true },
    ],
    cta: 'Upgrade to Pro',
    disabled: false,
  },
};

export default function PricingCard({ tier, recommended = false }: PricingCardProps) {
  const data = tiers[tier];

  return (
    <div
      className={`rounded-2xl border bg-white/60 backdrop-blur-md p-8 transition-all duration-200 relative ${
        recommended
          ? 'border-2 border-gold shadow-lg'
          : 'border border-white/20 hover:border-gold/20 hover:shadow-md'
      }`}
    >
      {/* Recommended badge */}
      {recommended && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-gold text-navy text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">
            Recommended
          </span>
        </div>
      )}

      {/* Tier name */}
      <h3 className="font-display text-xl font-semibold text-navy mb-1">{data.name}</h3>

      {/* Price */}
      <div className="flex items-baseline gap-1 mb-6">
        <span className="text-4xl font-bold text-navy">{data.price}</span>
        <span className="text-gray-500 text-sm">{data.period}</span>
      </div>

      {/* Features */}
      <ul className="space-y-3 mb-8">
        {data.features.map((feature) => (
          <li key={feature.name} className="flex items-center gap-2.5">
            {feature.included ? (
              <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
            ) : (
              <X className="w-5 h-5 text-gray-300 flex-shrink-0" />
            )}
            <span className={feature.included ? 'text-navy text-sm' : 'text-gray-400 text-sm'}>
              {feature.name}
            </span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        disabled={data.disabled}
        className={`w-full rounded-lg px-5 py-3 font-semibold transition-colors ${
          data.disabled
            ? 'border-2 border-gray-300 text-gray-400 cursor-not-allowed'
            : 'bg-gold text-navy hover:bg-gold-light'
        }`}
      >
        {data.cta}
      </button>
    </div>
  );
}

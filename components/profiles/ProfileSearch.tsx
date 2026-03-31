'use client';

import { Search } from 'lucide-react';
import type { CountryCode, SettlerStatus } from '@/types/database';

interface ProfileSearchProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  countryFilter: CountryCode | 'ALL';
  onCountryChange: (country: CountryCode | 'ALL') => void;
  statusFilter: SettlerStatus | 'ALL';
  onStatusChange: (status: SettlerStatus | 'ALL') => void;
}

const countries: Array<{ value: CountryCode | 'ALL'; label: string }> = [
  { value: 'ALL', label: 'All' },
  { value: 'UK', label: 'UK' },
  { value: 'CA', label: 'CA' },
  { value: 'AU', label: 'AU' },
  { value: 'NZ', label: 'NZ' },
];

const statuses: Array<{ value: SettlerStatus | 'ALL'; label: string }> = [
  { value: 'ALL', label: 'All' },
  { value: 'pre-mover', label: 'Pre-Mover' },
  { value: 'new-arrival', label: 'New Arrival' },
  { value: 'settled-veteran', label: 'Settled' },
  { value: 'returning', label: 'Returning' },
];

export default function ProfileSearch({
  searchTerm,
  onSearchChange,
  countryFilter,
  onCountryChange,
  statusFilter,
  onStatusChange,
}: ProfileSearchProps) {
  return (
    <div className="space-y-4">
      {/* Search input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by name, city, or sector..."
          className="w-full border border-stone-dark rounded-lg pl-10 pr-4 py-3 bg-white text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors"
        />
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-4">
        {/* Country filter */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide mr-1">
            Country
          </span>
          {countries.map((c) => (
            <button
              key={c.value}
              onClick={() => onCountryChange(c.value)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                countryFilter === c.value
                  ? 'bg-navy text-stone'
                  : 'bg-stone-dark text-navy hover:bg-navy/10'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Status filter */}
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide mr-1">
            Status
          </span>
          {statuses.map((s) => (
            <button
              key={s.value}
              onClick={() => onStatusChange(s.value)}
              className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                statusFilter === s.value
                  ? 'bg-navy text-stone'
                  : 'bg-stone-dark text-navy hover:bg-navy/10'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

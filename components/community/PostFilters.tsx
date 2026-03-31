'use client';

import { useState } from 'react';
import type { CountryCode, Post } from '@/types/database';

export interface FilterState {
  country: CountryCode | 'all';
  type: Post['type'] | 'all';
  sort: 'latest' | 'popular';
}

interface PostFiltersProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
}

const countries: { value: CountryCode | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'UK', label: 'UK' },
  { value: 'CA', label: 'CA' },
  { value: 'AU', label: 'AU' },
  { value: 'NZ', label: 'NZ' },
];

const types: { value: Post['type'] | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'question', label: 'Questions' },
  { value: 'review', label: 'Reviews' },
  { value: 'story', label: 'Stories' },
  { value: 'tip', label: 'Tips' },
];

export default function PostFilters({ filters, onChange }: PostFiltersProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Country filters */}
      <div className="flex items-center gap-1">
        {countries.map((c) => (
          <button
            key={c.value}
            onClick={() => onChange({ ...filters, country: c.value })}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
              filters.country === c.value
                ? 'bg-gold text-white'
                : 'bg-stone text-navy/70 hover:bg-stone-dark'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="w-px h-5 bg-stone-dark mx-1 hidden sm:block" />

      {/* Type filters */}
      <div className="flex items-center gap-1">
        {types.map((t) => (
          <button
            key={t.value}
            onClick={() => onChange({ ...filters, type: t.value })}
            className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
              filters.type === t.value
                ? 'bg-gold text-white'
                : 'bg-stone text-navy/70 hover:bg-stone-dark'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="w-px h-5 bg-stone-dark mx-1 hidden sm:block" />

      {/* Sort toggle */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => onChange({ ...filters, sort: 'latest' })}
          className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
            filters.sort === 'latest'
              ? 'bg-gold text-white'
              : 'bg-stone text-navy/70 hover:bg-stone-dark'
          }`}
        >
          Latest
        </button>
        <button
          onClick={() => onChange({ ...filters, sort: 'popular' })}
          className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
            filters.sort === 'popular'
              ? 'bg-gold text-white'
              : 'bg-stone text-navy/70 hover:bg-stone-dark'
          }`}
        >
          Popular
        </button>
      </div>
    </div>
  );
}

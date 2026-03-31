'use client';

import { useState, useMemo } from 'react';
import ProfileCard from '@/components/profiles/ProfileCard';
import ProfileSearch from '@/components/profiles/ProfileSearch';
import { SAMPLE_PROFILES } from '@/lib/guides/sample-profiles';
import type { CountryCode, SettlerStatus } from '@/types/database';

export default function ProfilesPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [countryFilter, setCountryFilter] = useState<CountryCode | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<SettlerStatus | 'ALL'>('ALL');

  const filteredProfiles = useMemo(() => {
    return SAMPLE_PROFILES.filter((p) => {
      // Text search
      if (searchTerm) {
        const q = searchTerm.toLowerCase();
        const matches =
          p.display_name.toLowerCase().includes(q) ||
          (p.city?.toLowerCase().includes(q) ?? false) ||
          (p.bio?.toLowerCase().includes(q) ?? false) ||
          p.sectors.some((s) => s.toLowerCase().includes(q));
        if (!matches) return false;
      }

      // Country filter: match either from or to
      if (countryFilter !== 'ALL') {
        if (p.country_from !== countryFilter && p.country_to !== countryFilter) {
          return false;
        }
      }

      // Status filter
      if (statusFilter !== 'ALL' && p.settler_status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [searchTerm, countryFilter, statusFilter]);

  return (
    <section className="min-h-screen bg-stone pt-24 px-6 pb-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <span className="inline-block text-xs font-semibold tracking-widest text-gold uppercase mb-3">
            Member Directory
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-navy mb-3">
            Find Your People
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl">
            Connect with fellow CANZUK movers who understand the journey. Filter by country, status, or search for someone specific.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <ProfileSearch
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            countryFilter={countryFilter}
            onCountryChange={setCountryFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />
        </div>

        {/* Results */}
        {filteredProfiles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProfiles.map((profile) => (
              <ProfileCard key={profile.id} profile={profile} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No members found matching your search.</p>
            <p className="text-gray-400 text-sm mt-1">Try adjusting your filters or search term.</p>
          </div>
        )}
      </div>
    </section>
  );
}

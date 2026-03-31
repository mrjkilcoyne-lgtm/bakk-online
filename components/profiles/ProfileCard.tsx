'use client';

import Link from 'next/link';
import { MapPin } from 'lucide-react';
import CountryBadge from '@/components/ui/CountryBadge';
import type { Profile } from '@/types/database';

interface ProfileCardProps {
  profile: Profile;
}

const statusConfig: Record<
  Profile['settler_status'],
  { label: string; className: string }
> = {
  'pre-mover': { label: 'Pre-Mover', className: 'bg-blue-100 text-blue-700' },
  'new-arrival': { label: 'New Arrival', className: 'bg-green-100 text-green-700' },
  'settled-veteran': { label: 'Settled', className: 'bg-amber-100 text-amber-700' },
  returning: { label: 'Returning', className: 'bg-purple-100 text-purple-700' },
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  const status = statusConfig[profile.settler_status];

  return (
    <Link href={`/profiles/${profile.id}`} className="block group">
      <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-5 transition-all duration-200 hover:border-gold/20 hover:shadow-md hover:-translate-y-0.5 h-full">
        {/* Top: Avatar + Name */}
        <div className="flex items-start gap-3 mb-3">
          {profile.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={profile.display_name}
              className="w-16 h-16 rounded-full object-cover flex-shrink-0"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-navy text-stone flex items-center justify-center text-xl font-semibold flex-shrink-0">
              {getInitials(profile.display_name)}
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-navy text-lg truncate group-hover:text-navy-light transition-colors">
              {profile.display_name}
            </h3>
            {/* Country route */}
            <div className="flex items-center gap-1.5 mt-1">
              <CountryBadge country={profile.country_from} size="sm" />
              <span className="text-gray-400 text-xs">&rarr;</span>
              <CountryBadge country={profile.country_to} size="sm" />
            </div>
          </div>
        </div>

        {/* Status + City */}
        <div className="flex items-center gap-2 mb-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${status.className}`}>
            {status.label}
          </span>
          {profile.city && (
            <span className="flex items-center gap-1 text-sm text-gray-500">
              <MapPin className="w-3.5 h-3.5" />
              {profile.city}
            </span>
          )}
        </div>

        {/* Bio */}
        {profile.bio && (
          <p className="text-sm text-gray-600 line-clamp-2 mb-3">{profile.bio}</p>
        )}

        {/* Sectors */}
        {profile.sectors.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {profile.sectors.map((sector) => (
              <span
                key={sector}
                className="bg-stone-dark text-navy text-xs rounded-full px-2 py-0.5"
              >
                {sector}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}

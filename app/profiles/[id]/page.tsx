import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MapPin, ArrowLeft } from 'lucide-react';
import CountryBadge from '@/components/ui/CountryBadge';
import { SAMPLE_PROFILES } from '@/lib/guides/sample-profiles';

const statusConfig: Record<string, { label: string; className: string }> = {
  'pre-mover': { label: 'Pre-Mover', className: 'bg-blue-100 text-blue-700' },
  'new-arrival': { label: 'New Arrival', className: 'bg-green-100 text-green-700' },
  'settled-veteran': { label: 'Settled Veteran', className: 'bg-amber-100 text-amber-700' },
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

export default async function ProfileDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = SAMPLE_PROFILES.find((p) => p.id === id);

  if (!profile) {
    notFound();
  }

  const status = statusConfig[profile.settler_status];

  return (
    <section className="min-h-screen bg-stone pt-24 px-6 pb-16">
      <div className="max-w-3xl mx-auto">
        {/* Back link */}
        <Link
          href="/profiles"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-navy transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Directory
        </Link>

        {/* Profile header */}
        <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Avatar */}
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={profile.display_name}
                className="w-24 h-24 rounded-full object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-24 h-24 rounded-full bg-navy text-stone flex items-center justify-center text-3xl font-semibold flex-shrink-0">
                {getInitials(profile.display_name)}
              </div>
            )}

            <div className="flex-1">
              <h1 className="font-display text-3xl font-bold text-navy mb-2">
                {profile.display_name}
              </h1>

              {/* Country route */}
              <div className="flex items-center gap-2 mb-3">
                <CountryBadge country={profile.country_from} size="md" />
                <span className="text-gray-400">&rarr;</span>
                <CountryBadge country={profile.country_to} size="md" />
              </div>

              {/* Status + City */}
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className={`rounded-full px-3 py-1 text-sm font-medium ${status.className}`}>
                  {status.label}
                </span>
                {profile.city && (
                  <span className="flex items-center gap-1.5 text-gray-500">
                    <MapPin className="w-4 h-4" />
                    {profile.city}
                  </span>
                )}
              </div>

              {/* Bio */}
              {profile.bio && (
                <p className="text-gray-700 leading-relaxed">{profile.bio}</p>
              )}

              {/* Sectors */}
              {profile.sectors.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {profile.sectors.map((sector) => (
                    <span
                      key={sector}
                      className="bg-stone-dark text-navy text-sm rounded-full px-3 py-1 font-medium"
                    >
                      {sector}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Community Posts placeholder */}
        <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-8">
          <h2 className="font-display text-xl font-semibold text-navy mb-4">
            Their Community Posts
          </h2>
          <div className="text-center py-8">
            <p className="text-gray-400">
              No posts yet. Community posts by {profile.display_name} will appear here.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

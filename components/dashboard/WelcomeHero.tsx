'use client';

import Link from 'next/link';
import { MessageCircle, BookOpen, Landmark, Users } from 'lucide-react';
import CountryBadge from '@/components/ui/CountryBadge';
import type { Profile } from '@/types/database';

interface WelcomeHeroProps {
  profile?: Profile | null;
}

const statusMessages: Record<string, string> = {
  'pre-mover': 'Planning your move? Let\'s get you ready.',
  'new-arrival': 'Just landed? Here are your first steps.',
  'settled-veteran': 'You know the ropes. Help a newcomer today.',
  returning: 'Welcome home. Things might have changed.',
};

const quickActions = [
  {
    label: 'Ask a Question',
    icon: MessageCircle,
    href: '/community',
  },
  {
    label: 'Browse Guides',
    icon: BookOpen,
    href: '/guides',
  },
  {
    label: 'Find Your Rep',
    icon: Landmark,
    href: '/civic',
  },
  {
    label: 'Browse Members',
    icon: Users,
    href: '/profiles',
  },
];

export default function WelcomeHero({ profile }: WelcomeHeroProps) {
  const greeting = profile
    ? `Welcome back, ${profile.display_name.split(' ')[0]}`
    : 'Welcome to BAKK';

  const contextMessage = profile
    ? statusMessages[profile.settler_status] || ''
    : 'Your home for moving between the UK, Canada, Australia, and New Zealand.';

  return (
    <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-8 mb-8">
      {/* Greeting */}
      <h1 className="font-display text-3xl font-bold text-navy mb-1">{greeting}</h1>
      <p className="text-gray-600 mb-4">{contextMessage}</p>

      {/* Country route */}
      {profile && (
        <div className="flex items-center gap-2 mb-6">
          <CountryBadge country={profile.country_from} size="md" />
          <span className="text-gray-400">&rarr;</span>
          <CountryBadge country={profile.country_to} size="md" />
          {profile.city && (
            <span className="text-sm text-gray-500 ml-2">{profile.city}</span>
          )}
        </div>
      )}

      {/* Quick actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {quickActions.map((action) => {
          const Icon = action.icon;
          return (
            <Link
              key={action.label}
              href={action.href}
              className="flex flex-col items-center gap-2 rounded-xl bg-stone/60 p-4 text-center hover:bg-stone transition-colors group"
            >
              <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center group-hover:bg-navy/20 transition-colors">
                <Icon className="w-5 h-5 text-navy" />
              </div>
              <span className="text-xs font-medium text-navy">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

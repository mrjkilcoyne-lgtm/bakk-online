export const dynamic = 'force-dynamic';

import WelcomeHero from '@/components/dashboard/WelcomeHero';
import BuddyGate from '@/components/buddy/BuddyGate';
import { SAMPLE_PROFILES } from '@/lib/guides/sample-profiles';
import { GUIDE_CATEGORIES } from '@/lib/guides/categories';
import type { Profile, Post } from '@/types/database';

export const metadata = {
  title: 'Dashboard | BAKK Online',
  description: 'Your BAKK dashboard. Track your settlement progress, community activity, and buddy matching status.',
};

// Placeholder profile for demo
const demoProfile: Profile = SAMPLE_PROFILES[1]; // James W. — CA→UK, new-arrival

// Placeholder recent posts
const recentPosts: (Post & { author: Profile })[] = [
  {
    id: 'post-dash-1',
    author_id: SAMPLE_PROFILES[0].id,
    author: SAMPLE_PROFILES[0],
    type: 'tip',
    title: 'How I opened a UK bank account without proof of address',
    body: 'Monzo and Starling both let you open accounts with just a passport. Here is exactly what I did on day one...',
    country_tag: 'UK',
    category_tag: 'Banking & Credit',
    upvotes: 24,
    created_at: '2026-03-28T14:00:00Z',
  },
  {
    id: 'post-dash-2',
    author_id: SAMPLE_PROFILES[4].id,
    author: SAMPLE_PROFILES[4],
    type: 'question',
    title: 'Best areas to rent in Auckland on a budget?',
    body: 'Just arrived and looking for a flat. Budget is around $350 per week. Any suggestions for safe areas with good transport links?',
    country_tag: 'NZ',
    category_tag: 'Housing',
    upvotes: 12,
    created_at: '2026-03-29T09:30:00Z',
  },
  {
    id: 'post-dash-3',
    author_id: SAMPLE_PROFILES[3].id,
    author: SAMPLE_PROFILES[3],
    type: 'story',
    title: 'Eight years in Toronto: what I wish I had known',
    body: 'When I moved from Brisbane in 2018, nobody told me about the credit history trap. Here is my story and what I learned...',
    country_tag: 'CA',
    category_tag: 'Culture & Social',
    upvotes: 38,
    created_at: '2026-03-27T16:00:00Z',
  },
];

const typeBadgeStyles: Record<Post['type'], string> = {
  question: 'bg-blue-100 text-blue-700',
  review: 'bg-green-100 text-green-700',
  story: 'bg-amber-100 text-amber-700',
  tip: 'bg-purple-100 text-purple-700',
};

const typeLabels: Record<Post['type'], string> = {
  question: 'Question',
  review: 'Review',
  story: 'Story',
  tip: 'Tip',
};

export default function DashboardPage() {
  return (
    <section className="min-h-screen bg-stone pt-24 px-6 pb-16">
      <div className="max-w-5xl mx-auto">
        {/* Welcome hero */}
        <WelcomeHero profile={demoProfile} />

        {/* Recent in Community */}
        <div className="mb-8">
          <h2 className="font-display text-xl font-semibold text-navy mb-4">
            Recent in Community
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recentPosts.map((post) => (
              <div
                key={post.id}
                className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-5 transition-all duration-200 hover:border-gold/20 hover:shadow-md"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400">{post.author.display_name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-medium ${typeBadgeStyles[post.type]}`}
                  >
                    {typeLabels[post.type]}
                  </span>
                </div>
                <h3 className="font-semibold text-navy text-sm mb-1 line-clamp-2">
                  {post.title}
                </h3>
                <p className="text-gray-500 text-xs line-clamp-2">{post.body}</p>
                <div className="flex items-center justify-between mt-3 text-xs text-gray-400">
                  <span>{post.upvotes} upvotes</span>
                  <span>{post.country_tag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Guide Progress */}
        <div className="mb-8">
          <h2 className="font-display text-xl font-semibold text-navy mb-4">
            Your Guide Progress
          </h2>
          <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {GUIDE_CATEGORIES.slice(0, 4).map((cat) => (
                <div
                  key={cat.name}
                  className="rounded-xl bg-stone/60 p-4 text-center"
                >
                  <p className="text-sm font-medium text-navy mb-1">{cat.name}</p>
                  <div className="w-full bg-stone-dark rounded-full h-2 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light"
                      style={{ width: `${Math.floor(Math.random() * 60) + 10}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">In progress</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-4 text-center">
              {GUIDE_CATEGORIES.length} guide categories available
            </p>
          </div>
        </div>

        {/* Buddy Status (compact) */}
        <div>
          <h2 className="font-display text-xl font-semibold text-navy mb-4">
            Buddy Status
          </h2>
          <div className="max-w-md">
            <BuddyGate />
          </div>
        </div>
      </div>
    </section>
  );
}

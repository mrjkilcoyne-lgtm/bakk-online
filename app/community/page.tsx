'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import PostCard from '@/components/community/PostCard';
import PostFilters, { type FilterState } from '@/components/community/PostFilters';
import { samplePosts } from '@/lib/guides/sample-posts';

export default function CommunityPage() {
  const [filters, setFilters] = useState<FilterState>({
    country: 'all',
    type: 'all',
    sort: 'latest',
  });

  const filteredPosts = useMemo(() => {
    let posts = [...samplePosts];

    // Country filter
    if (filters.country !== 'all') {
      posts = posts.filter((p) => p.country_tag === filters.country);
    }

    // Type filter
    if (filters.type !== 'all') {
      posts = posts.filter((p) => p.type === filters.type);
    }

    // Sort
    if (filters.sort === 'latest') {
      posts.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );
    } else {
      posts.sort((a, b) => b.upvotes - a.upvotes);
    }

    return posts;
  }, [filters]);

  return (
    <main className="max-w-3xl mx-auto pt-24 px-6 pb-16">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <span className="inline-block text-xs font-semibold tracking-widest text-gold uppercase mb-2">
            Peer Support
          </span>
          <h1 className="font-display text-4xl text-navy font-bold">
            Community
          </h1>
          <p className="text-gray-500 mt-1">
            Real advice from real people who&apos;ve been there
          </p>
        </div>
        <Link
          href="/community/new"
          className="flex-shrink-0 rounded-xl bg-gold text-white font-semibold px-5 py-2.5 text-sm hover:bg-gold-light hover:text-navy transition-colors"
        >
          Start a Discussion
        </Link>
      </div>

      {/* Filters */}
      <div className="mb-6">
        <PostFilters filters={filters} onChange={setFilters} />
      </div>

      {/* Post list */}
      <div className="space-y-4">
        {filteredPosts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">
              No posts match your filters. Try broadening your search.
            </p>
          </div>
        )}
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </main>
  );
}

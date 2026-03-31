'use client';

import Link from 'next/link';
import CountryBadge from '@/components/ui/CountryBadge';
import type { Post, Profile } from '@/types/database';

interface PostCardProps {
  post: Post & { author: Profile };
}

function timeAgo(dateString: string): string {
  const now = Date.now();
  const then = new Date(dateString).getTime();
  const seconds = Math.floor((now - then) / 1000);

  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  if (weeks < 4) return `${weeks}w ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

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

export default function PostCard({ post }: PostCardProps) {
  const author = post.author;
  const initial = author.display_name.charAt(0).toUpperCase();

  return (
    <Link href={`/community/${post.id}`} className="block group">
      <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-5 shadow-sm transition-all duration-200 hover:border-gold/20 hover:shadow-md">
        {/* Top row: author + time + type badge */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Avatar */}
            {author.avatar_url ? (
              <img
                src={author.avatar_url}
                alt={author.display_name}
                className="w-10 h-10 rounded-full object-cover"
              />
            ) : (
              <div className="w-10 h-10 rounded-full bg-navy text-stone flex items-center justify-center text-sm font-semibold">
                {initial}
              </div>
            )}
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-navy">
                  {author.display_name}
                </span>
                <CountryBadge country={author.country_to} size="sm" />
              </div>
              <span className="text-xs text-gray-400">
                {timeAgo(post.created_at)}
              </span>
            </div>
          </div>
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-medium ${typeBadgeStyles[post.type]}`}
          >
            {typeLabels[post.type]}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-semibold text-navy text-lg mt-2 group-hover:text-navy-light transition-colors">
          {post.title}
        </h3>

        {/* Body preview */}
        <p className="text-gray-600 text-sm mt-1 line-clamp-3">{post.body}</p>

        {/* Bottom row */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-4">
            {/* Upvote */}
            <button
              onClick={(e) => e.preventDefault()}
              className="flex items-center gap-1 text-sm text-gray-400 hover:text-gold transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 15l7-7 7 7"
                />
              </svg>
              <span>{post.upvotes}</span>
            </button>

            {/* Comment count placeholder */}
            <span className="flex items-center gap-1 text-sm text-gray-400">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                />
              </svg>
              <span>0</span>
            </span>
          </div>

          <CountryBadge country={post.country_tag} size="sm" />
        </div>
      </div>
    </Link>
  );
}

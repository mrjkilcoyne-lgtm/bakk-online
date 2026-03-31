import Link from 'next/link';
import { notFound } from 'next/navigation';
import CountryBadge from '@/components/ui/CountryBadge';
import CommentSection from '@/components/community/CommentSection';
import { samplePosts, sampleComments } from '@/lib/guides/sample-posts';
import type { Post } from '@/types/database';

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

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function PostDetailPage({ params }: PageProps) {
  const { id } = await params;
  const post = samplePosts.find((p) => p.id === id);

  if (!post) {
    notFound();
  }

  const author = post.author;
  const initial = author.display_name.charAt(0).toUpperCase();
  const comments = sampleComments[id] ?? [];

  return (
    <main className="max-w-3xl mx-auto pt-24 px-6 pb-16">
      {/* Back link */}
      <Link
        href="/community"
        className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-navy transition-colors mb-6"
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
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to Community
      </Link>

      {/* Post */}
      <article className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-6 shadow-sm">
        {/* Type badge */}
        <span
          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${typeBadgeStyles[post.type]}`}
        >
          {typeLabels[post.type]}
        </span>

        {/* Title */}
        <h1 className="font-display text-3xl text-navy font-bold mt-3">
          {post.title}
        </h1>

        {/* Author row */}
        <div className="flex items-center gap-3 mt-4 mb-6">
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
          <div>
            <span className="text-sm font-medium text-navy">
              {author.display_name}
            </span>
            <div className="flex items-center gap-2 mt-0.5">
              <CountryBadge country={author.country_to} size="sm" />
              <span className="text-xs text-gray-400">
                {timeAgo(post.created_at)}
              </span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="text-gray-700 leading-relaxed whitespace-pre-line">
          {post.body}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-stone-dark">
          {/* Upvote */}
          <button className="flex items-center gap-1 text-sm text-gray-400 hover:text-gold transition-colors">
            <svg
              className="w-5 h-5"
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
            <span className="font-medium">{post.upvotes}</span>
          </button>

          <CountryBadge country={post.country_tag} size="sm" />
        </div>
      </article>

      {/* Comments */}
      <CommentSection postId={id} initialComments={comments} />
    </main>
  );
}

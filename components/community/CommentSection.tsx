'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Comment, Profile } from '@/types/database';

interface CommentSectionProps {
  postId: string;
  initialComments: (Comment & { author: Profile })[];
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
  return `${weeks}w ago`;
}

export default function CommentSection({
  postId,
  initialComments,
}: CommentSectionProps) {
  const [comments, setComments] =
    useState<(Comment & { author: Profile })[]>(initialComments);
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Sort newest first
  const sorted = [...comments].sort(
    (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError('You need to be signed in to comment.');
        setLoading(false);
        return;
      }

      const { data, error: insertError } = await supabase
        .from('comments')
        .insert({
          post_id: postId,
          author_id: user.id,
          body: body.trim(),
        })
        .select('*, author:profiles(*)')
        .single();

      if (insertError) {
        setError(insertError.message);
        setLoading(false);
        return;
      }

      if (data) {
        setComments((prev) => [data as Comment & { author: Profile }, ...prev]);
      }
      setBody('');
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-8">
      <h3 className="font-display text-xl text-navy font-semibold mb-4">
        Comments ({comments.length})
      </h3>

      {/* Comment list */}
      <div className="space-y-4 mb-6">
        {sorted.length === 0 && (
          <p className="text-gray-400 text-sm">
            No comments yet. Be the first to share your thoughts.
          </p>
        )}
        {sorted.map((comment) => {
          const initial = comment.author.display_name.charAt(0).toUpperCase();
          return (
            <div
              key={comment.id}
              className="flex gap-3 rounded-xl bg-white/40 backdrop-blur-sm p-4"
            >
              {/* Avatar */}
              {comment.author.avatar_url ? (
                <img
                  src={comment.author.avatar_url}
                  alt={comment.author.display_name}
                  className="w-8 h-8 rounded-full object-cover flex-shrink-0"
                />
              ) : (
                <div className="w-8 h-8 rounded-full bg-navy text-stone flex items-center justify-center text-xs font-semibold flex-shrink-0">
                  {initial}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-medium text-navy">
                    {comment.author.display_name}
                  </span>
                  <span className="text-xs text-gray-400">
                    {timeAgo(comment.created_at)}
                  </span>
                </div>
                <p className="text-sm text-gray-700 whitespace-pre-line">
                  {comment.body}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add comment form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write a reply..."
          rows={3}
          className="w-full border border-stone-dark rounded-lg p-3 text-sm text-navy bg-white/60 placeholder:text-gray-400 focus:outline-none focus:border-gold transition-colors resize-y"
        />
        {error && (
          <p className="text-red-600 text-sm">{error}</p>
        )}
        <button
          type="submit"
          disabled={loading || !body.trim()}
          className="rounded-lg bg-gold text-white font-medium px-5 py-2 text-sm hover:bg-gold-light hover:text-navy transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Posting...' : 'Reply'}
        </button>
      </form>
    </div>
  );
}

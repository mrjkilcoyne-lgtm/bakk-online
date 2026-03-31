'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { CountryCode, Post } from '@/types/database';

const postTypes: { value: Post['type']; label: string }[] = [
  { value: 'question', label: 'Question' },
  { value: 'review', label: 'Review' },
  { value: 'story', label: 'Story' },
  { value: 'tip', label: 'Tip' },
];

const countryCodes: CountryCode[] = ['UK', 'CA', 'AU', 'NZ'];

export default function CreatePostForm() {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [type, setType] = useState<Post['type']>('question');
  const [countryTag, setCountryTag] = useState<CountryCode>('UK');
  const [categoryTag, setCategoryTag] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!title.trim()) {
      setError('Please add a title.');
      return;
    }
    if (!body.trim()) {
      setError('Please write something in the body.');
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        setError('You need to be signed in to post.');
        setLoading(false);
        return;
      }

      const { error: insertError } = await supabase.from('posts').insert({
        author_id: user.id,
        type,
        title: title.trim(),
        body: body.trim(),
        country_tag: countryTag,
        category_tag: categoryTag.trim() || 'general',
        upvotes: 0,
      });

      if (insertError) {
        setError(insertError.message);
        setLoading(false);
        return;
      }

      // Redirect on success
      window.location.href = '/community';
    } catch {
      setError('Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      {/* Title */}
      <div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What's on your mind?"
          className="w-full border-b border-stone-dark bg-transparent text-xl font-semibold text-navy placeholder:text-gray-400 py-3 focus:outline-none focus:border-gold transition-colors"
        />
      </div>

      {/* Body */}
      <div>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Share your experience, question, or advice..."
          className="w-full min-h-[200px] resize-y border border-stone-dark rounded-lg p-4 text-navy bg-white/60 placeholder:text-gray-400 focus:outline-none focus:border-gold transition-colors"
        />
      </div>

      {/* Type selector */}
      <div>
        <label className="block text-sm font-medium text-navy mb-2">
          Post type
        </label>
        <div className="flex flex-wrap gap-2">
          {postTypes.map((pt) => (
            <button
              key={pt.value}
              type="button"
              onClick={() => setType(pt.value)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                type === pt.value
                  ? 'bg-gold text-white'
                  : 'bg-stone text-navy/70 hover:bg-stone-dark'
              }`}
            >
              {pt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Country tag */}
      <div>
        <label className="block text-sm font-medium text-navy mb-2">
          Which country is this about?
        </label>
        <div className="flex flex-wrap gap-2">
          {countryCodes.map((cc) => (
            <button
              key={cc}
              type="button"
              onClick={() => setCountryTag(cc)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                countryTag === cc
                  ? 'bg-gold text-white'
                  : 'bg-stone text-navy/70 hover:bg-stone-dark'
              }`}
            >
              {cc}
            </button>
          ))}
        </div>
      </div>

      {/* Category tag */}
      <div>
        <label className="block text-sm font-medium text-navy mb-2">
          Category (optional)
        </label>
        <input
          type="text"
          value={categoryTag}
          onChange={(e) => setCategoryTag(e.target.value)}
          placeholder="e.g. banking, housing, healthcare, visas"
          className="w-full border border-stone-dark rounded-lg px-4 py-2 text-navy bg-white/60 placeholder:text-gray-400 focus:outline-none focus:border-gold transition-colors"
        />
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-600 text-sm bg-red-50 rounded-lg px-4 py-2">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-xl bg-gold text-white font-semibold py-3 text-lg hover:bg-gold-light hover:text-navy transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Posting...' : 'Post to Community'}
      </button>
    </form>
  );
}

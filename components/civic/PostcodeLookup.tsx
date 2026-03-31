'use client';

import { useState } from 'react';
import { Search, Loader2 } from 'lucide-react';
import RepCard from './RepCard';

interface MemberResult {
  name: string;
  party: string;
  constituency: string;
  thumbnailUrl?: string;
}

export default function PostcodeLookup() {
  const [postcode, setPostcode] = useState('');
  const [results, setResults] = useState<MemberResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searched, setSearched] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = postcode.trim().replace(/\s+/g, '+');

    if (!cleaned) {
      setError('Please enter a postcode.');
      return;
    }

    setLoading(true);
    setError(null);
    setResults([]);
    setSearched(true);

    try {
      const res = await fetch(
        `https://members-api.parliament.uk/api/Members/Search?PostcodeSearch=${encodeURIComponent(cleaned)}&House=1`
      );

      if (!res.ok) {
        if (res.status === 400 || res.status === 404) {
          setError('No results found. Please check the postcode and try again.');
        } else {
          setError('Something went wrong. Please try again later.');
        }
        setLoading(false);
        return;
      }

      const data = await res.json();
      const items = data?.items || [];

      if (items.length === 0) {
        setError('No MPs found for this postcode. Please check and try again.');
        setLoading(false);
        return;
      }

      const mapped: MemberResult[] = items.map((item: any) => ({
        name: item.value?.nameDisplayAs || 'Unknown',
        party: item.value?.latestParty?.name || 'Unknown',
        constituency: item.value?.latestHouseMembership?.membershipFrom || 'Unknown',
        thumbnailUrl: item.value?.thumbnailUrl || undefined,
      }));

      setResults(mapped);
    } catch {
      setError('Could not connect to the Parliament API. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={postcode}
            onChange={(e) => setPostcode(e.target.value)}
            placeholder="Enter your UK postcode (e.g., SW1A 1AA)"
            className="w-full border border-stone-dark rounded-lg pl-10 pr-4 py-3 bg-white text-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition-colors"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="bg-gold text-navy font-semibold rounded-lg px-5 py-3 hover:bg-gold-light transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Searching...
            </>
          ) : (
            'Find My Representatives'
          )}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div className="mt-4 rounded-lg bg-red-50 border border-red-200 p-3 text-red-700 text-sm">
          {error}
        </div>
      )}

      {/* Results */}
      {results.length > 0 && (
        <div className="mt-6 space-y-3">
          <h3 className="font-display text-lg font-semibold text-navy">
            Your Representatives
          </h3>
          {results.map((rep, i) => (
            <RepCard key={i} {...rep} />
          ))}
        </div>
      )}

      {/* Empty state after search */}
      {searched && !loading && results.length === 0 && !error && (
        <div className="mt-4 text-center text-gray-500 text-sm py-6">
          No representatives found. Try a different postcode.
        </div>
      )}
    </div>
  );
}

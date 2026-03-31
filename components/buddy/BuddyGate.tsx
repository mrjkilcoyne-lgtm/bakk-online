'use client';

import { motion } from 'framer-motion';
import { Lock, ExternalLink, MessageCircle, Copy } from 'lucide-react';
import { useState } from 'react';
import Image from 'next/image';

interface CountryProgress {
  code: string;
  name: string;
  flag: string;
  count: number;
  target: number;
}

const countryData: CountryProgress[] = [
  { code: 'UK', name: 'United Kingdom', flag: 'gb', count: 247, target: 1000 },
  { code: 'CA', name: 'Canada', flag: 'ca', count: 89, target: 1000 },
  { code: 'AU', name: 'Australia', flag: 'au', count: 134, target: 1000 },
  { code: 'NZ', name: 'New Zealand', flag: 'nz', count: 52, target: 1000 },
];

const SHARE_URL = 'https://back.online';
const SHARE_TEXT = 'Join BACK — the community for people moving between the UK, Canada, Australia, and New Zealand. No one moves alone.';

export default function BuddyGate() {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(SHARE_URL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-8 relative overflow-hidden">
      {/* Header */}
      <h2 className="font-display text-2xl font-bold text-gold mb-1">
        Buddy Matching
      </h2>
      <p className="text-navy font-medium mb-6">
        No BACKer spends their first weekend alone
      </p>

      {/* Progress bars */}
      <div className="space-y-4 mb-8">
        {countryData.map((country, i) => {
          const pct = Math.min((country.count / country.target) * 100, 100);

          return (
            <div key={country.code}>
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-2">
                  <Image
                    src={`https://flagcdn.com/w40/${country.flag}.png`}
                    alt={`${country.name} flag`}
                    width={20}
                    height={15}
                    className="rounded-sm object-cover"
                    unoptimized
                  />
                  <span className="text-sm font-medium text-navy">{country.name}</span>
                </div>
                <span className="text-sm text-gray-500 tabular-nums">
                  {country.count.toLocaleString()} / {country.target.toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-stone-dark rounded-full h-3 overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-gold to-gold-light"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1.2, delay: i * 0.15, ease: 'easeOut' }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Lock overlay message */}
      <div className="rounded-xl bg-navy/5 border border-navy/10 p-5 text-center mb-6">
        <Lock className="w-8 h-8 text-navy/40 mx-auto mb-2" />
        <p className="text-sm text-navy font-medium">
          Buddy matching activates when your country reaches 1,000 members
        </p>
      </div>

      {/* Join waiting list */}
      <button className="w-full bg-gold text-navy font-semibold rounded-lg px-5 py-3 hover:bg-gold-light transition-colors mb-6">
        Join the Waiting List
      </button>

      {/* Share section */}
      <div className="border-t border-stone-dark pt-5">
        <p className="text-sm font-semibold text-navy mb-3 text-center">
          Share BACK to unlock faster
        </p>
        <div className="flex items-center justify-center gap-3">
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodeURIComponent(SHARE_URL)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg border border-stone-dark px-3 py-2 text-sm text-navy hover:bg-stone-dark transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Twitter
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(SHARE_URL)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg border border-stone-dark px-3 py-2 text-sm text-navy hover:bg-stone-dark transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Facebook
          </a>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(SHARE_TEXT + ' ' + SHARE_URL)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-lg border border-stone-dark px-3 py-2 text-sm text-navy hover:bg-stone-dark transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </a>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 rounded-lg border border-stone-dark px-3 py-2 text-sm text-navy hover:bg-stone-dark transition-colors"
          >
            <Copy className="w-4 h-4" />
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </div>
    </div>
  );
}

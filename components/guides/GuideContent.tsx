'use client'

import { useState } from 'react'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import { Guide } from '@/types/database'
import { ArrowLeft, ThumbsUp, ThumbsDown } from 'lucide-react'

const DIFFICULTY_STYLES: Record<string, string> = {
  essential: 'bg-green-100 text-green-800',
  intermediate: 'bg-amber-100 text-amber-800',
  advanced: 'bg-red-100 text-red-800',
}

const COUNTRY_LABELS: Record<string, string> = {
  UK: 'United Kingdom',
  CA: 'Canada',
  AU: 'Australia',
  NZ: 'New Zealand',
}

interface GuideContentProps {
  guide: Guide
}

export default function GuideContent({ guide }: GuideContentProps) {
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null)

  return (
    <div>
      <Link
        href="/guides"
        className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1B2A4A] transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to guides
      </Link>

      <div className="flex items-center gap-3 mb-6">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
            DIFFICULTY_STYLES[guide.difficulty] || DIFFICULTY_STYLES.essential
          }`}
        >
          {guide.difficulty}
        </span>
        <span className="rounded-full px-3 py-1 text-xs font-semibold bg-[#1B2A4A]/10 text-[#1B2A4A]">
          {COUNTRY_LABELS[guide.country] || guide.country}
        </span>
      </div>

      <h1
        className="text-3xl font-bold text-[#1B2A4A] mb-8 leading-tight"
        style={{ fontFamily: 'Georgia, serif' }}
      >
        {guide.title}
      </h1>

      <div className="prose prose-lg max-w-none prose-headings:text-[#1B2A4A] prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-gray-700 prose-p:leading-relaxed prose-li:text-gray-700 prose-strong:text-[#1B2A4A] prose-a:text-[#C8A951] prose-a:underline hover:prose-a:text-[#1B2A4A]">
        <ReactMarkdown>{guide.content}</ReactMarkdown>
      </div>

      <div className="mt-16 pt-8 border-t border-gray-200">
        <p className="text-sm text-gray-500 mb-4">Was this guide helpful?</p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFeedback('up')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              feedback === 'up'
                ? 'bg-green-100 text-green-800'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <ThumbsUp className="w-4 h-4" />
            Yes, helpful
          </button>
          <button
            onClick={() => setFeedback('down')}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              feedback === 'down'
                ? 'bg-red-100 text-red-800'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <ThumbsDown className="w-4 h-4" />
            Not really
          </button>
        </div>
        {feedback && (
          <p className="text-sm text-gray-400 mt-3">
            {feedback === 'up'
              ? 'Thanks! Glad it helped.'
              : 'Thanks for the feedback. We will work to improve this guide.'}
          </p>
        )}
      </div>
    </div>
  )
}

import { SEED_GUIDES } from '@/lib/guides/seed-data'
import { GUIDE_CATEGORIES } from '@/lib/guides/categories'
import GuideContent from '@/components/guides/GuideContent'
import Link from 'next/link'
import { ArrowLeft, Clock } from 'lucide-react'

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

interface PageProps {
  params: Promise<{ country: string; category: string }>
}

export default async function GuideCategoryPage({ params }: PageProps) {
  const { country, category: categorySlug } = await params
  const countryUpper = country.toUpperCase()

  // Find the matching category by slug
  const matchedCategory = GUIDE_CATEGORIES.find(
    (cat) => slugify(cat.name) === categorySlug
  )

  // Find matching guide from seed data
  const guide = SEED_GUIDES.find(
    (g) =>
      g.country === countryUpper &&
      matchedCategory &&
      g.category === matchedCategory.name
  )

  return (
    <div className="min-h-screen bg-[#F5F2ED]">
      <div className="max-w-3xl mx-auto pt-24 px-6 pb-20">
        {guide ? (
          <GuideContent guide={guide} />
        ) : (
          <div className="text-center py-20">
            <Link
              href="/guides"
              className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-[#1B2A4A] transition-colors mb-12"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to guides
            </Link>

            <div className="w-16 h-16 rounded-full bg-[#C8A951]/10 flex items-center justify-center mx-auto mb-6">
              <Clock className="w-8 h-8 text-[#C8A951]" />
            </div>

            <h1
              className="text-3xl font-bold text-[#1B2A4A] mb-4"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Guide Coming Soon
            </h1>

            <p className="text-gray-500 text-lg max-w-md mx-auto mb-8">
              {matchedCategory
                ? `We are working on the ${matchedCategory.name} guide for ${countryUpper}. Check back soon.`
                : `This guide is not available yet. Check back soon.`}
            </p>

            <Link
              href="/guides"
              className="inline-flex items-center gap-2 rounded-full bg-[#1B2A4A] px-6 py-3 text-sm font-medium text-white hover:bg-[#1B2A4A]/90 transition-colors"
            >
              Browse all guides
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

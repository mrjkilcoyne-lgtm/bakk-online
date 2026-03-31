import { GUIDE_CATEGORIES } from '@/lib/guides/categories'
import CategoryCard from '@/components/guides/CategoryCard'

const COUNTRIES = [
  { code: 'UK' as const, label: 'United Kingdom', active: true },
  { code: 'CA' as const, label: 'Canada', active: false },
  { code: 'AU' as const, label: 'Australia', active: false },
  { code: 'NZ' as const, label: 'New Zealand', active: false },
]

const UNLOCKED_COUNT = 5

export default function GuidesPage() {
  return (
    <div className="min-h-screen bg-[#F5F2ED]">
      <div className="max-w-6xl mx-auto pt-24 px-6 pb-20">
        {/* Header */}
        <div className="mb-12">
          <span className="inline-block rounded-full bg-[#C8A951]/10 px-4 py-1.5 text-xs font-semibold tracking-widest text-[#C8A951] uppercase mb-4">
            Settlement Guides
          </span>
          <h1
            className="text-4xl font-bold text-[#1B2A4A] mb-3"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            BACKer OS
          </h1>
          <p className="text-gray-500 text-lg">
            Your complete settlement operating system
          </p>
        </div>

        {/* Country Tabs */}
        <div className="flex items-center gap-1 mb-10 bg-white/60 backdrop-blur-md rounded-full p-1.5 w-fit border border-white/20">
          {COUNTRIES.map((country) => (
            <button
              key={country.code}
              className={`relative rounded-full px-5 py-2 text-sm font-medium transition-all duration-200 ${
                country.active
                  ? 'bg-[#1B2A4A] text-white shadow-sm'
                  : 'text-gray-400 hover:text-gray-500 cursor-not-allowed'
              }`}
              disabled={!country.active}
            >
              {country.code}
              {!country.active && (
                <span className="absolute -top-2 -right-2 rounded-full bg-[#C8A951]/20 px-1.5 py-0.5 text-[9px] font-semibold text-[#C8A951]">
                  Soon
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GUIDE_CATEGORIES.map((category, index) => (
            <CategoryCard
              key={category.name}
              category={category}
              country="UK"
              locked={index >= UNLOCKED_COUNT}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

'use client'

import Link from 'next/link'
import { CountryCode, GuideCategory } from '@/types/database'
import {
  Banknote,
  Heart,
  Home,
  Car,
  Briefcase,
  GraduationCap,
  Receipt,
  Stamp,
  Zap,
  Smartphone,
  Music,
  Shield,
  Award,
  Siren,
  Lock,
  LucideIcon,
} from 'lucide-react'

const ICON_MAP: Record<string, LucideIcon> = {
  Banknote,
  Heart,
  Home,
  Car,
  Briefcase,
  GraduationCap,
  Receipt,
  Stamp,
  Zap,
  Smartphone,
  Music,
  Shield,
  Award,
  Siren,
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

interface CategoryCardProps {
  category: GuideCategory
  country: CountryCode
  locked: boolean
}

export default function CategoryCard({ category, country, locked }: CategoryCardProps) {
  const Icon = ICON_MAP[category.icon] || Briefcase
  const slug = slugify(category.name)
  const href = `/guides/${country.toLowerCase()}/${slug}`

  const card = (
    <div className="relative group rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-6 transition-all duration-200 hover:border-[#C8A951]/30 hover:shadow-lg hover:shadow-[#C8A951]/5">
      {locked && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center rounded-2xl bg-white/70 backdrop-blur-sm">
          <Lock className="w-6 h-6 text-[#1B2A4A]/40 mb-2" />
          <span className="inline-flex items-center rounded-full bg-[#C8A951]/10 px-3 py-1 text-xs font-semibold text-[#C8A951]">
            Premium
          </span>
        </div>
      )}

      <div className="w-12 h-12 rounded-full bg-[#C8A951]/10 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-[#C8A951]" />
      </div>

      <h3 className="font-semibold text-[#1B2A4A] text-lg mb-1">
        {category.name}
      </h3>

      <p className="text-sm text-gray-500 leading-relaxed">
        {category.description}
      </p>
    </div>
  )

  if (locked) {
    return card
  }

  return (
    <Link href={href} className="block">
      {card}
    </Link>
  )
}

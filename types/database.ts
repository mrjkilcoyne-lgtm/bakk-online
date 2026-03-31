export type CountryCode = 'UK' | 'CA' | 'AU' | 'NZ'

export type SettlerStatus = 'pre-mover' | 'new-arrival' | 'settled-veteran' | 'returning'

export interface Profile {
  id: string
  display_name: string
  avatar_url: string | null
  country_from: CountryCode
  country_to: CountryCode
  city: string | null
  bio: string | null
  settler_status: SettlerStatus
  sectors: string[]
  is_premium: boolean
  created_at: string
}

export interface Guide {
  id: string
  country: CountryCode
  category: string
  title: string
  content: string
  difficulty: 'essential' | 'intermediate' | 'advanced'
  sort_order: number
  created_at: string
}

export interface Post {
  id: string
  author_id: string
  author?: Profile
  type: 'question' | 'review' | 'story' | 'tip'
  title: string
  body: string
  country_tag: CountryCode
  category_tag: string
  upvotes: number
  created_at: string
}

export interface Comment {
  id: string
  post_id: string
  author_id: string
  author?: Profile
  body: string
  created_at: string
}

export interface SignupCounter {
  country: CountryCode
  count: number
  updated_at: string
}

export interface BuddyQueueEntry {
  id: string
  user_id: string
  country: CountryCode
  city: string
  interests: string[]
  matched_with: string | null
  status: string
  created_at: string
}

export interface GuideCategory {
  name: string
  icon: string
  description: string
}

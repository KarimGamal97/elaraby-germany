/**
 * OORO Home Page — TypeScript Interfaces
 */

import type { SeoData } from '~/types/layout.types'

// ─── Shared ───────────────────────────────────────────────────────────────────

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline'

export interface CTAButton {
  text: string
  href: string
  variant: ButtonVariant
  external?: boolean
}

export interface SectionHeader {
  title?: string
  description?: string
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

export interface HeroResponse {
  title: string
  subtitle?: string
  subTitle?: string
  description?: string
  buttonTextOne?: string
  buttonTextTwo?: string
  buttons?: readonly CTAButton[]
  backgroundImage?: string
  videoSrc?: string
  img?: string
  altImage?: string
}

// ─── Clients / Partners Strip ────────────────────────────────────────────────

export interface PartnerLogo {
  id: number | string
  displayOrder?: number
  title?: string
  img: string
  altImage?: string
}

export interface ClientsResponse {
  title?: string
  headline?: string
  description?: string
  partners: readonly PartnerLogo[]
}

// ─── About ────────────────────────────────────────────────────────────────────

export interface ValueCard {
  id: number | string
  displayOrder?: number
  slug?: string
  icon?: string
  altImage?: string
  title: string
  description: string
  buttonText?: string
  size?: 'default' | 'large'
}

export interface AboutResponse {
  title?: string
  description: string
  cards: readonly ValueCard[]
  buttonText?: string
}

// ─── Features ─────────────────────────────────────────────────────────────────

export interface FeatureItem {
  id: number | string
  displayOrder?: number
  title: string
  description: string
  icon?: string
}

export interface FeaturesResponse {
  badge?: any
  title?: string
  description?: string
  items: readonly FeatureItem[]
}

// ─── Products / Services ──────────────────────────────────────────────────────

export interface ProductCard {
  id: number | string
  displayOrder?: number
  slug: string
  img: string
  altImage?: string
  title: string
  description?: string
  buttonText?: string
  badge?: string
}

export interface ProductsResponse {
  title?: string
  description?: string
  products: readonly ProductCard[]
  buttonText?: string
}

// ─── EPG (Electronic Program Guide) ──────────────────────────────────────────

export interface EPGCard {
  id: number | string
  displayOrder?: number
  slug: string
  title: string
  description?: string
  buttonText?: string
  img?: string
  altImage?: string
}

export interface EPGResponse {
  title?: string
  description: string
  cards: readonly EPGCard[]
  buttonText?: string
}

// ─── Partners Section ─────────────────────────────────────────────────────────

export interface PartnerCategoryCard {
  id: number | string
  displayOrder?: number
  slug: string
  title: string
  description: string
  buttonText?: string
  img?: string
  altImage?: string
}

export interface PartnerSectionResponse {
  title?: string
  description: string
  cards: readonly PartnerCategoryCard[]
  buttonText?: string
}

// ─── News Section ─────────────────────────────────────────────────────────────

export interface NewsArticle {
  id: number | string
  displayOrder?: number
  slug: string
  title: string
  description: string
  buttonText?: string
  img: string
  altImage?: string
  featured?: boolean
  date?: string
}

export interface NewsResponse {
  title?: string
  description: string
  featuredArticle: NewsArticle | readonly NewsArticle[]
  articles: readonly NewsArticle[]
  buttonText?: string
}

// ─── Blogs Section ────────────────────────────────────────────────────────────

export interface BlogPost {
  id: number | string
  displayOrder?: number
  slug: string
  title: string
  description: string
  buttonText?: string
  img: string
  altImage?: string
}

export interface BlogsResponse {
  title?: string
  description: string
  posts: readonly BlogPost[]
  buttonText?: string
}

// ─── App Section ──────────────────────────────────────────────────────────────

export interface AppSectionResponse {
  title?: string
  subTitle?: string
  description?: string
  buttonText?: string | null
  buttonLink?: string
  img?: string
  altImage?: string
}

// ─── FAQ ──────────────────────────────────────────────────────────────────────

export interface FAQItem {
  id: number | string
  slug?: string
  question: string
  answer: string
}

export interface FAQResponse {
  title?: string
  subtitle?: string
  subTitle?: string
  description?: string
  buttonText?: string
  items: readonly FAQItem[]
}

// ─── Activate Banner ──────────────────────────────────────────────────────────

export interface ActivateBannerResponse {
  text?: string
  title: string
  subTitle?: string
  description: string
  buttonText?: string
  buttonHref?: string
}

// ─── Unified Home Page Response ───────────────────────────────────────────────

export interface HomePageResponse {
  home?: any
  hero?: any
  aboutUs?: any
  about?: any
  'Values&Mission&Vision'?: any
  values?: any
  brands?: any
  ourBrands?: any
  news?: any
  blogs?: any
  ElarabySales?: any
  sales?: any
  seo?: SeoData | any
}

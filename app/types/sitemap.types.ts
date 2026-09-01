import type { SeoData } from '~/types/layout.types'

export interface SitemapSubLink {
  text: string
  slug: string
}

export interface SitemapLink {
  text: string
  slug: string
  list: SitemapSubLink[] | null
}

export interface SitemapResponse {
  title: string
  links: SitemapLink[]
  seo?: SeoData | null
}

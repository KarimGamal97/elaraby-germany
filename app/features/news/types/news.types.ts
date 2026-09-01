export interface NewsArticleItem {
  id?: number | string
  displayOrder?: number
  title?: string
  description?: string
  buttonText?: string
  image?: string
  altImage?: string | null
  slug?: string
  category?: string | null
  categorySlug?: string | null
  date?: string | null
}

export interface NewsListHeader {
  title?: string
  subTitle?: string
  description?: string
  totalCount?: number
  body?: NewsArticleItem[]
}

export interface NewsPagination {
  page?: number
  pageSize?: number
  totalCount?: number
  totalPages?: number
}

export interface NewsSeoData {
  metaTitle?: string | null
  metaDescription?: string | null
  metaKeywords?: string | null
  breadcrumbJsonLd?: string | null
  faqJsonLd?: string | null
  articleJsonLd?: string | null
}

export interface NewsCategoryItem {
  id?: number | string
  title?: string
  slug?: string
}

export interface NewsListParams {
  page?: number
  page_size?: number
  category?: string
  date?: string
}

export interface NewsListResponse {
  news?: NewsListHeader
  featured?: NewsArticleItem[]
  mostRecent?: NewsArticleItem[]
  categories?: NewsCategoryItem[]
  dates?: string[]
  seo?: NewsSeoData
  pagination?: NewsPagination
}

export interface NewsDetailSection {
  id?: number | string
  displayOrder?: number
  title?: string
  body?: string
  image?: string | null
  altImage?: string | null
  anchor?: string | null
}

export interface NewsTableOfContentItem {
  title?: string
  anchor?: string
}

export interface NewsDetailResponse {
  title?: string
  description?: string
  image?: string
  altImage?: string | null
  date?: string | null
  category?: string | null
  categorySlug?: string | null
  sections?: NewsDetailSection[]
  tableOfContent?: NewsTableOfContentItem[]
  relatedNews?: NewsArticleItem[]
  seo?: NewsSeoData
}

export interface BlogItem {
  displayOrder?: number
  id?: number | string
  title?: string
  description?: string
  buttonText?: string
  image?: string
  altImage?: string | null
  slug?: string
  category?: string
  categorySlug?: string
  date?: string
}

export interface BlogHeader {
  title?: string
  subTitle?: string
  description?: string
  totalCount?: number
  blogs?: BlogItem[]
}

export interface BlogSeoData {
  metaTitle?: string | null
  metaDescription?: string | null
  metaKeywords?: string | null
  breadcrumbJsonLd?: string | Record<string, any> | null
  faqJsonLd?: string | Record<string, any> | null
  articleJsonLd?: string | Record<string, any> | null
}

export interface BlogPagination {
  page?: number
  pageSize?: number
  totalCount?: number
  totalPages?: number
}

export interface BlogCategoryItem {
  id?: number | string
  title?: string
  slug?: string
}

export interface BlogListParams {
  page?: number
  page_size?: number
  category?: string
  date?: string
}

export interface BlogListResponse {
  blog?: BlogHeader
  featured?: BlogItem[]
  mostRecent?: BlogItem[]
  categories?: BlogCategoryItem[]
  dates?: string[]
  seo?: BlogSeoData
  pagination?: BlogPagination
}

export interface BlogSectionItem {
  displayOrder?: number
  id?: number | string
  title?: string
  body?: string
  image?: string
  altImage?: string | null
  anchor?: string
}

export interface BlogTableOfContentItem {
  title?: string
  anchor?: string
}

export interface BlogDetailResponse {
  title?: string
  description?: string
  image?: string
  altImage?: string | null
  date?: string
  category?: string
  categorySlug?: string
  sections?: BlogSectionItem[]
  tableOfContent?: BlogTableOfContentItem[]
  relatedBlogs?: BlogItem[]
  seo?: BlogSeoData
}

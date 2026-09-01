export interface StaticPageSeo {
  metaTitle?: string | null
  metaDescription?: string | null
  metaKeywords?: string | null
  breadcrumbJsonLd?: string | Record<string, any> | null
  faqJsonLd?: string | Record<string, any> | null
  articleJsonLd?: string | Record<string, any> | null
}

export interface StaticPageDetailsResponse {
  name?: string | null
  title?: string | null
  description?: string | null
  content?: string | null
  image?: string | null
  seo?: StaticPageSeo
}

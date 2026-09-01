export interface B2bSeoData {
  metaTitle?: string | null
  metaDescription?: string | null
  metaKeywords?: string | null
  breadcrumbJsonLd?: string | object | null
  faqJsonLd?: string | object | null
  articleJsonLd?: string | object | null
}

export interface B2bProductListItem {
  id: number
  displayOrder?: number
  slug: string
  title: string
  productName?: string
  productCode?: string
  description?: string
  image?: string
  altImage?: string | null
  brand?: string
  brandId?: number
}

export interface B2bFilterItem {
  id: number
  title: string
  slug: string
}

export interface B2bFilters {
  brands?: B2bFilterItem[]
  productTypes?: B2bFilterItem[]
  constructionTypes?: B2bFilterItem[]
}

export interface B2bPagination {
  page: number
  pageSize: number
  totalCount: number
  totalPages: number
}

export interface B2bProductListParams {
  page?: number
  page_size?: number
  search?: string
  brandId?: number | string
  productTypeId?: number | string
  constructionTypeId?: number | string
}

export interface B2bProductListResponse {
  products: B2bProductListItem[]
  filters: B2bFilters
  seo?: B2bSeoData
  pagination: B2bPagination
}

export interface B2bProductImage {
  id: number
  displayOrder?: number
  image: string
  altImage?: string | null
}

export interface B2bProductFile {
  id: number
  displayOrder?: number
  title: string
  fileUrl: string
  fileType?: string
  fileSize?: string
}

export interface B2bProductVideo {
  id: number
  displayOrder?: number
  videoUrl: string
  thumbnail?: string | null
  description?: string | null
}

export interface B2bProductDetail {
  id: number
  slug: string
  title: string
  productName?: string
  productCode?: string
  gtin?: string
  externalId?: string
  productViews?: number
  brand?: string
  category?: string
  productType?: string
  constructionType?: string
  dataSheetQuality?: string
  warranty?: string
  bulletPoints?: string[]
  shortDescription?: string
  description?: string
  mainImage?: string
  altImage?: string | null
  images?: B2bProductImage[]
  files?: B2bProductFile[]
  videos?: B2bProductVideo[]
  seo?: B2bSeoData
}

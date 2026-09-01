import type { 
  B2bProductListParams, 
  B2bProductListResponse, 
  B2bProductDetail 
} from '~/features/b2b/types/product.types'

export const useProductsRepository = () => {
  const api = useApi()

  return {
    getProducts: (params?: B2bProductListParams): Promise<B2bProductListResponse> => {
      const queryParams: Record<string, any> = {}
      
      if (params?.page != null) queryParams.page = params.page
      if (params?.page_size != null) queryParams.page_size = params.page_size
      if (params?.search) queryParams.search = params.search
      if (params?.brandId != null && params.brandId !== '') queryParams.brandId = params.brandId
      if (params?.productTypeId != null && params.productTypeId !== '') queryParams.productTypeId = params.productTypeId
      if (params?.constructionTypeId != null && params.constructionTypeId !== '') queryParams.constructionTypeId = params.constructionTypeId

      return api<B2bProductListResponse>('/Products', {
        params: queryParams,
      })
    },

    getProductBySlug: (slug: string): Promise<B2bProductDetail> => {
      return api<B2bProductDetail>(`/Products/${slug}`)
    },
  }
}

import { useProductsRepository } from '~/repositories/products.repository'
import type { B2bProductDetail } from '~/features/b2b/types/product.types'

export function useB2bProductDetail() {
  const productDetailData = useState<B2bProductDetail | null>('b2b_product_detail_data', () => null)
  const currentSlug = useState<string>('b2b_product_detail_current_slug', () => '')
  const isLoading = useState<boolean>('b2b_product_detail_loading', () => false)
  const error = useState<Error | null>('b2b_product_detail_error', () => null)

  const { getProductBySlug } = useProductsRepository()

  async function fetchProductDetail(slug: string, force = false): Promise<void> {
    if (!slug) return
    if (productDetailData.value && currentSlug.value === slug && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getProductBySlug(slug)
      productDetailData.value = data
      currentSlug.value = slug
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load Product details')
    } finally {
      isLoading.value = false
    }
  }

  return {
    productDetailData: readonly(productDetailData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchProductDetail,
  }
}

import { useProductsRepository } from '~/repositories/products.repository'
import type { B2bProductListResponse, B2bProductListParams } from '~/features/b2b/types/product.types'

export function useB2bProducts() {
  const productsData = useState<B2bProductListResponse | null>('b2b_products_data', () => null)
  const isLoading = useState<boolean>('b2b_products_loading', () => false)
  const error = useState<Error | null>('b2b_products_error', () => null)
  const currentParams = useState<string>('b2b_products_current_params', () => '')

  const { getProducts } = useProductsRepository()

  async function fetchProducts(params?: B2bProductListParams, force = false): Promise<void> {
    const paramsKey = JSON.stringify(params || {})
    if (productsData.value && currentParams.value === paramsKey && !force) return

    isLoading.value = true
    error.value = null

    try {
      const data = await getProducts(params)
      productsData.value = data
      currentParams.value = paramsKey
    } catch (err) {
      error.value = err instanceof Error ? err : new Error('Failed to load B2B Products')
    } finally {
      isLoading.value = false
    }
  }

  return {
    productsData: readonly(productsData),
    isLoading: readonly(isLoading),
    error: readonly(error),
    fetchProducts,
  }
}

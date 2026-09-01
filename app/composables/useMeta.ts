import { unref, type MaybeRefOrGetter } from 'vue'
import type { SeoData } from '~/types/layout.types'

export interface MetaOptions extends SeoData {
  title?: string | null
  description?: string | null
  keywords?: string | null
  image?: string | null
  twitterSite?: string | null
}

export function useMeta(
  options?: MaybeRefOrGetter<MetaOptions | SeoData | null | undefined>,
  defaultTitle?: string | MaybeRefOrGetter<string | null | undefined>,
) {
  useHead(() => {
    const data = typeof options === 'function' ? options() : unref(options)
    const fallbackTitle = typeof defaultTitle === 'function' ? defaultTitle() : unref(defaultTitle)

    const title = data?.metaTitle || (data as any)?.title || fallbackTitle || 'ElAraby Germany'
    const description = data?.metaDescription || (data as any)?.description || ''
    const keywords = data?.metaKeywords || (data as any)?.keywords || ''

    const metaList: Array<{ name?: string; property?: string; content: string }> = []
    if (description) {
      metaList.push({ name: 'description', content: description })
      metaList.push({ property: 'og:description', content: description })
    }
    if (keywords) {
      metaList.push({ name: 'keywords', content: keywords })
    }

    const scripts: Array<{ type: string; children: string }> = []
    if (data?.breadcrumbJsonLd) {
      scripts.push({
        type: 'application/ld+json',
        children: typeof data.breadcrumbJsonLd === 'string'
          ? data.breadcrumbJsonLd
          : JSON.stringify(data.breadcrumbJsonLd),
      })
    }
    if (data?.faqJsonLd) {
      scripts.push({
        type: 'application/ld+json',
        children: typeof data.faqJsonLd === 'string'
          ? data.faqJsonLd
          : JSON.stringify(data.faqJsonLd),
      })
    }
    if (data?.articleJsonLd) {
      scripts.push({
        type: 'application/ld+json',
        children: typeof data.articleJsonLd === 'string'
          ? data.articleJsonLd
          : JSON.stringify(data.articleJsonLd),
      })
    }

    return {
      title,
      meta: metaList as any,
      script: scripts,
    }
  })
}

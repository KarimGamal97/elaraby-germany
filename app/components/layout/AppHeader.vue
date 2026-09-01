<template>
  <header class="w-full bg-white border-b border-slate-100 sticky top-0 z-50 shadow-sm">
    <UIContainer class="h-20 flex items-center justify-between relative">
      <!-- Logo -->
      <div class="flex items-center">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-2">
          <img src="@/assets/logo.svg" alt="ElAraby Germany Logo" class="h-12 w-auto object-contain" />
        </NuxtLink>
      </div>

      <!-- Center: Dynamic Navigation Links (Desktop) -->
      <nav class="hidden xl:flex items-center gap-3 2xl:gap-4 absolute left-1/2 -translate-x-1/2">
        <NuxtLink 
          v-for="item in navMenuItems" 
          :key="item.slug || item.title"
          :to="resolveLink(item.slug)" 
          class="inline-flex items-center justify-center px-4 2xl:px-5 py-2.5 rounded-xl text-sm font-medium transition-all"
          :class="isItemActive(item.slug) ? 'bg-primary text-white shadow-sm' : 'text-slate-600 hover:text-primary'"
        >
          {{ item.title }}
        </NuxtLink>
      </nav>

      <!-- Right Actions (Desktop) -->
      <div class="hidden xl:flex items-center gap-3 2xl:gap-4">
        <!-- Language Switcher -->
        <div class="relative" ref="langDropdownRef">
          <button 
            @click="toggleLangDropdown"
            class="px-4 py-2.5 border border-slate-200 hover:border-[#0056b3] hover:text-[#0056b3] text-slate-700 text-sm font-medium rounded-xl flex items-center gap-2 transition-all"
            :class="{ 'border-[#0056b3] text-[#0056b3]': isLangOpen }"
          >
            <!-- Flag Image -->
            <img 
              v-if="currentLanguage?.flag" 
              :src="currentLanguage.flag" 
              :alt="currentLanguage.altImage || currentLanguage.name" 
              class="w-5 h-3.5 object-cover rounded-sm"
            />
            <span>{{ currentLanguage?.name || locale.toUpperCase() }}</span>
            <!-- Down Chevron Icon -->
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke-width="2" 
              stroke="currentColor" 
              class="w-3.5 h-3.5 text-slate-400 transition-all duration-200"
              :class="{ 'rotate-180 text-[#0056b3]': isLangOpen }"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </button>

          <!-- Dropdown Menu -->
          <div 
            v-if="isLangOpen"
            class="absolute right-0 mt-3 w-48 bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-slate-100/80 p-2 flex flex-col gap-1 z-50"
          >
            <button 
              v-for="lang in availableLanguages" 
              :key="lang.code"
              @click="changeLanguage(lang)" 
              class="w-full text-left px-3.5 py-2 rounded-xl text-sm font-medium transition-all flex items-center justify-between"
              :class="locale.toLowerCase() === lang.code?.toLowerCase() ? 'bg-[#0056b3] text-white' : 'text-slate-800 hover:bg-slate-50 hover:text-[#0056b3]'"
            >
              <div class="flex items-center gap-2">
                <img 
                  v-if="lang.flag" 
                  :src="lang.flag" 
                  :alt="lang.altImage || lang.name" 
                  class="w-5 h-3.5 object-cover rounded-sm"
                />
                <span>{{ lang.name }}</span>
              </div>
              <span class="text-xs uppercase opacity-75">{{ lang.code }}</span>
            </button>
          </div>
        </div>

        <!-- Dynamic Header Action Buttons from headerLinks -->
        <template v-if="headerLinks.length">
          <template v-for="(link, idx) in headerLinks" :key="idx">
            <!-- Dropdown Button if it has sub-items -->
            <div 
              v-if="(link.items && link.items.length) || (link.subLinks && link.subLinks.length)" 
              class="relative"
            >
              <button 
                @click="toggleHeaderDropdown(idx, $event)"
                class="h-[44px] px-5 border border-slate-200 hover:border-[#0056b3] hover:text-[#0056b3] text-slate-700 text-sm font-medium rounded-xl flex items-center gap-2 transition-all cursor-pointer"
                :class="{ 'border-[#0056b3] text-[#0056b3]': activeHeaderDropdown === idx }"
              >
                <span>{{ link.text || link.title }}</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke-width="2" 
                  stroke="currentColor" 
                  class="w-3.5 h-3.5 text-slate-400 transition-all duration-200"
                  :class="{ 'rotate-180 text-[#0056b3]': activeHeaderDropdown === idx }"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </button>

              <!-- Dropdown Menu -->
              <div 
                v-if="activeHeaderDropdown === idx"
                class="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-slate-100/80 p-2 flex flex-col gap-1 z-50"
              >
                <NuxtLink 
                  v-for="sub in (link.items || link.subLinks)"
                  :key="(sub as any).url || (sub as any).slug || (sub as any).text || (sub as any).title"
                  :to="getLinkDestination((sub as any).url || (sub as any).slug)" 
                  class="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0056b3] transition-colors"
                  @click="activeHeaderDropdown = null"
                >
                  {{ (sub as any).text || (sub as any).title }}
                </NuxtLink>
              </div>
            </div>

            <!-- Normal Link Button -->
            <UIButton 
              v-else
              :to="getLinkDestination(link.url || link.slug)" 
              variant="secondary" 
              size="md"
              class="h-[44px] !font-medium"
            >
              {{ link.text || link.title }}
            </UIButton>
          </template>
        </template>

        <!-- Fallback to b2bPortal / afterSale if headerLinks is not returned -->
        <template v-else>
          <!-- B2B Portal Button (v-if) -->
          <UIButton 
            v-if="b2bPortalData"
            :to="getLinkDestination(b2bPortalData.slug || 'b2b-portal')" 
            variant="secondary" 
            size="md"
            class="h-[44px] !font-medium"
          >
            {{ b2bPortalData.title || 'B2B Portal' }}
          </UIButton>

          <!-- After Sale Dropdown Button (v-if) -->
          <div v-if="afterSaleData" class="relative" ref="dropdownRef">
            <button 
              @click="toggleAfterSaleDropdown"
              class="h-[44px] px-5 border border-slate-200 hover:border-[#0056b3] hover:text-[#0056b3] text-slate-700 text-sm font-medium rounded-xl flex items-center gap-2 transition-all"
              :class="{ 'border-[#0056b3] text-[#0056b3]': isAfterSaleOpen }"
            >
              <span>{{ afterSaleTitle }}</span>
              <!-- Down Chevron Icon -->
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke-width="2" 
                stroke="currentColor" 
                class="w-3.5 h-3.5 text-slate-400 transition-all duration-200"
                :class="{ 'rotate-180 text-[#0056b3]': isAfterSaleOpen }"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>

            <!-- Dropdown Menu -->
            <div 
              v-if="isAfterSaleOpen"
              class="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-slate-100/80 p-2 flex flex-col gap-1 z-50"
            >
              <NuxtLink 
                v-for="sub in afterSaleItems"
                :key="sub.slug || sub.title"
                :to="resolveLink(sub.slug)" 
                class="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0056b3] transition-colors"
                @click="isAfterSaleOpen = false"
              >
                {{ sub.title }}
              </NuxtLink>
            </div>
          </div>
        </template>
      </div>

      <!-- Hamburger Button (Mobile / Tablet) -->
      <div class="flex items-center xl:hidden">
        <button 
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          class="p-2.5 text-slate-600 hover:text-[#0056b3] transition-colors rounded-xl hover:bg-slate-50 focus:outline-none"
        >
          <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </UIContainer>

    <!-- Mobile Menu Drawer (Slide Down) -->
    <transition
      enter-active-class="transition duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div 
        v-if="isMobileMenuOpen" 
        class="xl:hidden bg-white border-b border-slate-100 shadow-xl px-6 py-6 flex flex-col gap-6 max-h-[calc(100vh-80px)] overflow-y-auto"
      >
        <!-- Mobile Nav Items -->
        <nav class="flex flex-col gap-2">
          <NuxtLink 
            v-for="item in navMenuItems" 
            :key="item.slug || item.title"
            :to="resolveLink(item.slug)" 
            class="px-4 py-3 rounded-xl text-base font-medium transition-all"
            :class="isItemActive(item.slug) ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-50 hover:text-primary'"
            @click="isMobileMenuOpen = false"
          >
            {{ item.title }}
          </NuxtLink>
        </nav>
        
        <hr v-if="headerLinks.length || b2bPortalData || afterSaleData" class="border-slate-100" />

        <!-- Actions from headerLinks (Mobile) -->
        <div v-if="headerLinks.length" class="flex flex-col sm:flex-row items-stretch gap-3">
          <template v-for="(link, idx) in headerLinks" :key="idx">
            <!-- Mobile Dropdown -->
            <div 
              v-if="(link.items && link.items.length) || (link.subLinks && link.subLinks.length)" 
              class="relative flex-1"
            >
              <button 
                @click="toggleMobileHeaderDropdown(idx, $event)"
                class="w-full h-[44px] px-4 border border-slate-200 hover:border-[#0056b3] hover:text-[#0056b3] text-slate-700 text-sm font-medium rounded-xl flex items-center justify-center gap-2 transition-all"
                :class="{ 'border-[#0056b3] text-[#0056b3]': activeMobileHeaderDropdown === idx }"
              >
                <span>{{ link.text || link.title }}</span>
                <svg 
                  xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" 
                  stroke-width="2" stroke="currentColor" 
                  class="w-3.5 h-3.5 text-slate-400 transition-all duration-200"
                  :class="{ 'rotate-180 text-[#0056b3]': activeMobileHeaderDropdown === idx }"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg>
              </button>
              <!-- Mobile Dropdown Menu -->
              <div 
                v-if="activeMobileHeaderDropdown === idx"
                class="mt-2 bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-slate-100/80 p-2 flex flex-col gap-1"
              >
                <NuxtLink 
                  v-for="sub in (link.items || link.subLinks)"
                  :key="(sub as any).url || (sub as any).slug || (sub as any).text || (sub as any).title"
                  :to="getLinkDestination((sub as any).url || (sub as any).slug)" 
                  class="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0056b3] transition-colors" 
                  @click="isMobileMenuOpen = false; activeMobileHeaderDropdown = null"
                >
                  {{ (sub as any).text || (sub as any).title }}
                </NuxtLink>
              </div>
            </div>

            <!-- Mobile Simple Button -->
            <UIButton 
              v-else
              :to="getLinkDestination(link.url || link.slug)" 
              variant="secondary" 
              class="flex-1 h-[44px] !flex !items-center !justify-center"
              @click="isMobileMenuOpen = false"
            >
              {{ link.text || link.title }}
            </UIButton>
          </template>
        </div>

        <!-- Fallback Actions: B2B Portal + After Sale (Mobile) -->
        <div v-else-if="b2bPortalData || afterSaleData" class="flex items-stretch gap-3">
          <UIButton 
            v-if="b2bPortalData"
            :to="getLinkDestination(b2bPortalData.slug || 'b2b-portal')" 
            variant="secondary" 
            class="flex-1 h-[44px] !flex !items-center !justify-center"
            @click="isMobileMenuOpen = false"
          >
            {{ b2bPortalData.title || 'B2B Portal' }}
          </UIButton>

          <!-- After Sale Dropdown Mobile -->
          <div v-if="afterSaleData" class="relative flex-1" ref="mobileDropdownRef">
            <button 
              @click="toggleAfterSaleDropdown"
              class="w-full h-[44px] px-4 border border-slate-200 hover:border-[#0056b3] hover:text-[#0056b3] text-slate-700 text-sm font-medium rounded-xl flex items-center justify-center gap-2 transition-all"
              :class="{ 'border-[#0056b3] text-[#0056b3]': isAfterSaleOpen }"
            >
              <span>{{ afterSaleTitle }}</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" 
                stroke-width="2" stroke="currentColor" 
                class="w-3.5 h-3.5 text-slate-400 transition-all duration-200"
                :class="{ 'rotate-180 text-[#0056b3]': isAfterSaleOpen }"
              >
                <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            <div 
              v-if="isAfterSaleOpen"
              class="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-slate-100/80 p-2 flex flex-col gap-1 z-50"
            >
              <NuxtLink 
                v-for="sub in afterSaleItems"
                :key="sub.slug || sub.title"
                :to="resolveLink(sub.slug)" 
                class="px-3.5 py-2 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0056b3] transition-colors" 
                @click="isMobileMenuOpen = false; isAfterSaleOpen = false"
              >
                {{ sub.title }}
              </NuxtLink>
            </div>
          </div>
        </div>

        <hr class="border-slate-100" />

        <!-- Dynamic Language Switcher in Mobile Menu -->
        <div class="relative w-full" ref="mobileLangDropdownRef">
          <div class="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Language</div>
          <button 
            @click="toggleMobileLangDropdown"
            class="w-full px-5 py-3 border border-slate-200 text-slate-700 text-sm font-medium rounded-xl flex items-center justify-between transition-all"
            :class="{ 'border-[#0056b3] text-[#0056b3]': isMobileLangOpen }"
          >
            <div class="flex items-center gap-2">
              <img 
                v-if="currentLanguage?.flag" 
                :src="currentLanguage.flag" 
                :alt="currentLanguage.altImage || currentLanguage.name" 
                class="w-5 h-3.5 object-cover rounded-sm"
              />
              <span>{{ currentLanguage?.name || locale.toUpperCase() }}</span>
            </div>
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke-width="2" 
              stroke="currentColor" 
              class="w-3.5 h-3.5 text-slate-400 transition-all duration-200"
              :class="{ 'rotate-180 text-[#0056b3]': isMobileLangOpen }"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
            </svg>
          </button>

          <div 
            v-if="isMobileLangOpen"
            class="mt-2 bg-white rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-slate-100/80 p-2 flex flex-col gap-1 z-50"
          >
            <button 
              v-for="lang in availableLanguages" 
              :key="lang.code"
              @click="changeLanguage(lang)" 
              class="w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all flex items-center justify-between"
              :class="locale.toLowerCase() === lang.code?.toLowerCase() ? 'bg-[#0056b3] text-white' : 'text-slate-800 hover:bg-slate-50 hover:text-[#0056b3]'"
            >
              <div class="flex items-center gap-2.5">
                <img 
                  v-if="lang.flag" 
                  :src="lang.flag" 
                  :alt="lang.altImage || lang.name" 
                  class="w-5 h-3.5 object-cover rounded-sm"
                />
                <span>{{ lang.name }}</span>
              </div>
              <span class="text-xs uppercase opacity-75">{{ lang.code }}</span>
            </button>
          </div>
        </div>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import type { LanguageItem, HeaderActionItem, HeaderLinkItem } from '~/types/layout.types'
import { useB2bAuth } from '~/composables/useB2bAuth'

const { locale, setLocale } = useI18n()
const switchLocalePath = useSwitchLocalePath()
const localePath = useLocalePath()
const route = useRoute()
const router = useRouter()
const { layout } = useLayoutData()
const { isAuthenticated } = useB2bAuth()

// Helper to determine if a URL is a B2B Portal route
const isB2bUrl = (urlOrSlug?: string | null) => {
  if (!urlOrSlug) return false
  const clean = urlOrSlug.replace(/^\//, '').toLowerCase()
  return clean === 'b2b' || clean === 'b2b-portal' || clean.startsWith('b2b')
}

// Destination helper that redirects unauthenticated users to /login when clicking B2B
const getLinkDestination = (slug?: string | null) => {
  if (!slug || slug.toLowerCase() === 'home') return localePath('/')
  if (slug.startsWith('http://') || slug.startsWith('https://')) return slug

  if (isB2bUrl(slug) && !isAuthenticated.value) {
    return localePath('/login')
  }

  return resolveLink(slug)
}

// Helper to determine if a menu item is active (including nested/detail pages)
const isItemActive = (slug?: string) => {
  const currentPath = route.path.replace(/\/$/, '')
  const targetPath = resolveLink(slug).replace(/\/$/, '')

  // If home link
  if (!slug || slug === '/' || slug.toLowerCase() === 'home') {
    return currentPath === targetPath || currentPath === `/${locale.value}` || currentPath === ''
  }

  // Exact match
  if (currentPath === targetPath) return true

  // Nested routes check (e.g. currentPath is /en/news/some-article, slug is 'news')
  const cleanSlug = slug.replace(/^\//, '').toLowerCase()
  if (!cleanSlug) return false
  
  const segments = currentPath.split('/').filter(Boolean)
  if (segments.includes(cleanSlug)) return true
  
  // Handle blog / blogs alias
  if (cleanSlug === 'blog' && segments.includes('blogs')) return true
  if (cleanSlug === 'blogs' && segments.includes('blog')) return true

  return false
}

// Dynamic Navigation Menu Items from API only
const navMenuItems = computed(() => {
  return layout.value?.menuItems || []
})

// Dynamic Languages directly from API
const availableLanguages = computed<LanguageItem[]>(() => {
  return (layout.value?.languages as LanguageItem[]) || []
})

// Current selected language object
const currentLanguage = computed(() => {
  return availableLanguages.value.find(
    (l) => l.code?.toLowerCase() === locale.value.toLowerCase()
  )
})

// Dynamic header action links
const headerLinks = computed<HeaderLinkItem[]>(() => {
  const result: HeaderLinkItem[] = []

  const isValidActionItem = (item: any) => {
    if (!item || (!item.text && !item.title)) return false
    const hasUrl = Boolean(item.url || item.slug)
    const hasItems = (Array.isArray(item.items) && item.items.length > 0) || 
                     (Array.isArray(item.subLinks) && item.subLinks.length > 0)
    return hasUrl || hasItems
  }

  // 1. If backend returns "header" object with b2BPortal and afterSale
  const headerObj = (layout.value as any)?.header
  if (headerObj && typeof headerObj === 'object') {
    const b2b = headerObj.b2BPortal || headerObj.b2bPortal || headerObj.b2b
    if (isValidActionItem(b2b)) {
      result.push({
        text: b2b.text || b2b.title,
        url: b2b.url || b2b.slug || '/b2b',
        slug: b2b.slug || b2b.url || '/b2b',
        items: Array.isArray(b2b.items) ? b2b.items : (b2b.subLinks || []),
      })
    }

    const afterSale = headerObj.afterSale || headerObj.afterSales
    if (isValidActionItem(afterSale)) {
      result.push({
        text: afterSale.text || afterSale.title,
        url: afterSale.url || afterSale.slug,
        slug: afterSale.slug || afterSale.url,
        items: Array.isArray(afterSale.items) ? afterSale.items : (afterSale.subLinks || []),
      })
    }
  }

  // 2. If backend returns "headerLinks" array
  if (!result.length && Array.isArray(layout.value?.headerLinks)) {
    for (const link of layout.value.headerLinks) {
      if (isValidActionItem(link)) {
        result.push(link)
      }
    }
  }

  return result
})

const activeHeaderDropdown = ref<number | null>(null)
const activeMobileHeaderDropdown = ref<number | null>(null)

const toggleHeaderDropdown = (idx: number, event: Event) => {
  event.stopPropagation()
  isLangOpen.value = false
  isAfterSaleOpen.value = false
  activeHeaderDropdown.value = activeHeaderDropdown.value === idx ? null : idx
}

const toggleMobileHeaderDropdown = (idx: number, event: Event) => {
  event.stopPropagation()
  isMobileLangOpen.value = false
  isAfterSaleOpen.value = false
  activeMobileHeaderDropdown.value = activeMobileHeaderDropdown.value === idx ? null : idx
}

// B2B Portal item from API (v-if)
const b2bPortalData = computed<HeaderActionItem | null>(() => {
  const item = (layout.value as any)?.header?.b2BPortal ?? (layout.value as any)?.header?.b2bPortal ?? (layout.value as any)?.b2bPortal ?? (layout.value as any)?.b2b
  if (!item) return null
  if (typeof item === 'boolean') {
    return item ? { title: 'B2B Portal', slug: 'b2b' } : null
  }
  if (typeof item === 'string') {
    return { title: item, slug: 'b2b' }
  }
  return {
    title: item.text || item.title || 'B2B Portal',
    slug: item.url || item.slug || 'b2b',
  }
})

// After Sale data from API (v-if) - only show if it has items or a url
const afterSaleData = computed<HeaderActionItem | any[] | null>(() => {
  const data = (layout.value as any)?.header?.afterSale ?? (layout.value as any)?.afterSale ?? (layout.value as any)?.afterSales ?? null
  if (!data) return null
  const hasUrl = Boolean(data.url || data.slug)
  const hasItems = (Array.isArray(data) && data.length > 0) || 
                   (Array.isArray(data.items) && data.items.length > 0)
  return (hasUrl || hasItems) ? data : null
})

// After Sale main button title
const afterSaleTitle = computed(() => {
  if (afterSaleData.value && typeof afterSaleData.value === 'object' && !Array.isArray(afterSaleData.value)) {
    return (afterSaleData.value as any).text || (afterSaleData.value as any).title || 'After Sale'
  }
  return 'After Sale'
})

// After Sale dropdown items
const afterSaleItems = computed<any[]>(() => {
  const data = afterSaleData.value
  if (!data) return []
  if (Array.isArray(data)) return data
  if (Array.isArray((data as any).items)) return (data as any).items
  return []
})

// Change Language Handler
const changeLanguage = async (lang: LanguageItem) => {
  const targetCode = (lang.code || 'en').toLowerCase()

  if (import.meta.client) {
    localStorage.setItem('locale', targetCode)
  }

  isLangOpen.value = false
  isMobileLangOpen.value = false
  isMobileMenuOpen.value = false

  const targetPath = switchLocalePath(targetCode)
  if (targetPath) {
    await router.push(targetPath)
  }
  await setLocale(targetCode)
}

// Helper to normalize route links from API slugs with current locale
const resolveLink = (slug?: string) => {
  if (!slug || slug.toLowerCase() === 'home') return localePath('/')
  if (slug.startsWith('http://') || slug.startsWith('https://')) return slug
  return localePath(slug.startsWith('/') ? slug : `/${slug}`)
}

const isLangOpen = ref(false)
const isMobileLangOpen = ref(false)
const isAfterSaleOpen = ref(false)
const isMobileMenuOpen = ref(false)

const langDropdownRef = ref<HTMLElement | null>(null)
const mobileLangDropdownRef = ref<HTMLElement | null>(null)
const dropdownRef = ref<HTMLElement | null>(null)
const mobileDropdownRef = ref<HTMLElement | null>(null)

const toggleLangDropdown = (event: Event) => {
  event.stopPropagation()
  isAfterSaleOpen.value = false
  isMobileLangOpen.value = false
  activeHeaderDropdown.value = null
  isLangOpen.value = !isLangOpen.value
}

const toggleAfterSaleDropdown = (event: Event) => {
  event.stopPropagation()
  isLangOpen.value = false
  isMobileLangOpen.value = false
  activeHeaderDropdown.value = null
  isAfterSaleOpen.value = !isAfterSaleOpen.value
}

const toggleMobileLangDropdown = (event: Event) => {
  event.stopPropagation()
  isAfterSaleOpen.value = false
  isLangOpen.value = false
  activeMobileHeaderDropdown.value = null
  isMobileLangOpen.value = !isMobileLangOpen.value
}

const closeDropdowns = (event: MouseEvent) => {
  const target = event.target as Node
  if (langDropdownRef.value && !langDropdownRef.value.contains(target)) {
    isLangOpen.value = false
  }
  if (mobileLangDropdownRef.value && !mobileLangDropdownRef.value.contains(target)) {
    isMobileLangOpen.value = false
  }
  if (dropdownRef.value && !dropdownRef.value.contains(target)) {
    isAfterSaleOpen.value = false
  }
  if (mobileDropdownRef.value && !mobileDropdownRef.value.contains(target)) {
    isAfterSaleOpen.value = false
  }
  activeHeaderDropdown.value = null
  activeMobileHeaderDropdown.value = null
}

onMounted(() => {
  window.addEventListener('click', closeDropdowns)
})

onUnmounted(() => {
  window.removeEventListener('click', closeDropdowns)
})
</script>

<script setup lang="ts">
import { computed } from 'vue'
import { useLayoutData } from '~/composables/useLayoutData'
import { ICONS, SOCIAL } from '~/constants/assets'

const { layout } = useLayoutData()
const localePath = useLocalePath()

const footerData = computed(() => layout.value?.footer)

const description = computed(() => footerData.value?.footer_Description || '')
const copyright = computed(() => footerData.value?.footer_CopyWright || '')

const getContactIcon = (info: { href?: string | null; label?: string }) => {
  if (info.href?.startsWith('mailto:') || info.label?.includes('@')) return ICONS.mail
  if (info.href?.startsWith('tel:') || /^[+\d\s()-]+$/.test((info.label || '').trim())) return ICONS.phone
  return ICONS.location
}

const getSocialIcon = (name?: string) => {
  if (!name) return null
  const key = name.toLowerCase() === 'x' ? 'twitter' : name.toLowerCase()
  return (SOCIAL as Record<string, string>)[key] || null
}

const quickLinks = computed(() => {
  if (footerData.value?.quickLinks?.length) {
    return footerData.value.quickLinks.map(l => ({
      label: l.title,
      href: '/' + (l.slug === 'home' ? '' : l.slug),
    }))
  }
  return []
})

const legalLinks = computed(() => {
  const list = footerData.value?.Legal || footerData.value?.legalLinks || []
  if (list.length) {
    return list.map(l => ({
      label: l.title,
      href: '/' + l.slug,
    }))
  }
  return []
})

const resourceLinks = computed(() => {
  const list = footerData.value?.['Resource&Support'] || footerData.value?.resourceAndSupport || []
  if (list.length) {
    return list.map(l => ({
      label: l.title,
      href: '/' + l.slug,
    }))
  }
  return []
})

const contactInfo = computed(() => {
  if (footerData.value?.Contact?.length) {
    return footerData.value.Contact
  }
  return []
})

const socialLinks = computed(() => {
  if (footerData.value?.socialMediaLinks?.length) {
    return footerData.value.socialMediaLinks
  }
  return []
})
</script>

<template>
  <footer class="bg-primary w-full text-white pt-16 pb-8 border-t border-white/10 text-start">
    <UIContainer class="flex flex-col gap-12">
      
      <!-- Top Part: Logo, Links & Subscription -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start w-full">
        
        <!-- Left Side: Logo & Columns (lg:col-span-8) -->
        <div class="lg:col-span-8 flex flex-col gap-12 w-full">
          
          <!-- Logo & Description -->
          <div class="flex flex-col gap-4 text-start">
            <NuxtLink :to="localePath('/')">
              <img 
                src="@/assets/logo.svg" 
                alt="ElAraby Logo" 
                class="h-10 w-auto object-contain brightness-0 invert self-start"
              />
            </NuxtLink>
            <p v-if="description" class="text-white/80 text-sm leading-relaxed max-w-[280px]">
              {{ description }}
            </p>
          </div>

          <!-- Link Columns -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full">
            
            <!-- Quick Links -->
            <div v-if="quickLinks.length" class="flex flex-col gap-4">
              <h4 class="text-white font-semibold text-sm tracking-wide">
                {{ $t('footer.quickLinks') }}
              </h4>
              <ul class="flex flex-col gap-2.5 text-[13px] text-white/70">
                <li v-for="link in quickLinks" :key="link.href">
                  <NuxtLink 
                    :to="localePath(link.href)" 
                    class="hover:text-white transition-colors duration-150"
                  >
                    {{ link.label }}
                  </NuxtLink>
                </li>
              </ul>
            </div>

            <!-- Legal Links -->
            <div v-if="legalLinks.length" class="flex flex-col gap-4">
              <h4 class="text-white font-semibold text-sm tracking-wide">
                {{ $t('footer.legal') }}
              </h4>
              <ul class="flex flex-col gap-2.5 text-[13px] text-white/70">
                <li v-for="link in legalLinks" :key="link.href">
                  <NuxtLink 
                    :to="localePath(link.href)" 
                    class="hover:text-white transition-colors duration-150"
                  >
                    {{ link.label }}
                  </NuxtLink>
                </li>
              </ul>
            </div>

            <!-- Resources & Support -->
            <div v-if="resourceLinks.length" class="flex flex-col gap-4">
              <h4 class="text-white font-semibold text-sm tracking-wide">
                {{ $t('footer.resourcesSupport') }}
              </h4>
              <ul class="flex flex-col gap-2.5 text-[13px] text-white/70">
                <li v-for="link in resourceLinks" :key="link.href">
                  <NuxtLink 
                    :to="localePath(link.href)" 
                    class="hover:text-white transition-colors duration-150"
                  >
                    {{ link.label }}
                  </NuxtLink>
                </li>
              </ul>
            </div>

            <!-- Contact info -->
            <div v-if="contactInfo.length" class="flex flex-col gap-4">
              <h4 class="text-white font-semibold text-sm tracking-wide">
                {{ $t('footer.contact') }}
              </h4>
              <ul class="flex flex-col gap-3 text-[13px] text-white/70">
                <li v-for="(info, idx) in contactInfo" :key="idx" class="flex items-center gap-2.5">
                  <img 
                    :src="getContactIcon(info)" 
                    alt="" 
                    class="w-4 h-4 object-contain shrink-0 brightness-0 invert" 
                  />
                  <a v-if="info.href" :href="info.href" class="hover:text-white transition-colors duration-150 break-all">
                    {{ info.label }}
                  </a>
                  <span v-else class="break-all">{{ info.label }}</span>
                </li>
              </ul>
            </div>

          </div>
        </div>

        <!-- Right Side: Subscription Form -->
        <div class="lg:col-span-4 w-full">
          <AppFooterNewsletter />
        </div>

      </div>

      <!-- Divider -->
      <hr class="border-white/10 my-2" />

      <!-- Copyright & Socials -->
      <div class="flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-white/60">
        <p v-if="copyright">{{ copyright }}</p>
        <span v-else>{{ $t('footer.copyrightGroup') }} | {{ new Date().getFullYear() }} © {{ $t('footer.allRightsReserved') }}</span>
        
        <!-- Dynamic Social Icons -->
        <div v-if="socialLinks.length" class="flex items-center gap-4">
          <a 
            v-for="social in socialLinks" 
            :key="social.name"
            :href="social.url || '#'" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="hover:opacity-80 transition-opacity duration-150 flex items-center justify-center" 
            :aria-label="social.name"
          >
            <img 
              v-if="getSocialIcon(social.name)" 
              :src="getSocialIcon(social.name)"
              :alt="social.name" 
              class="w-8 h-8 object-contain" 
            />
            <span v-else class="text-xs uppercase">{{ social.name?.charAt(0) }}</span>
          </a>
        </div>
      </div>

    </UIContainer>
  </footer>
</template>

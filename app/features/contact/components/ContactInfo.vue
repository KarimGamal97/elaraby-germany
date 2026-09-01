<script setup lang="ts">
import { computed } from 'vue'
import type { ContactPhoneItem, ContactEmailItem } from '~/features/contact/types/contact.types'
import emailIcon from '~/assets/email.svg'
import phoneIcon from '~/assets/phone.svg'

interface Props {
  phone?: string | ContactPhoneItem | null
  email?: string | ContactEmailItem | null
}

const props = defineProps<Props>()
const { t } = useI18n()

const contacts = computed(() => {
  const list: Array<{ title: string; value: string; description?: string; link: string; icon: string; buttonText: string }> = []

  // Phone
  if (props.phone) {
    if (typeof props.phone === 'string') {
      list.push({
        title: t('contact.callUs') || 'Phone number',
        value: props.phone,
        description: '',
        link: `tel:${props.phone}`,
        icon: phoneIcon,
        buttonText: t('contact.callNow') || 'Call Now',
      })
    } else if (typeof props.phone === 'object') {
      const phoneVal = props.phone.phone_Number || props.phone.value || ''
      if (phoneVal) {
        list.push({
          title: props.phone.title || t('contact.callUs') || 'Phone number',
          value: phoneVal,
          description: props.phone.description || '',
          link: props.phone.link || `tel:${phoneVal}`,
          icon: props.phone.icon || phoneIcon,
          buttonText: t('contact.callNow') || 'Call Now',
        })
      }
    }
  }

  // Email
  if (props.email) {
    if (typeof props.email === 'string') {
      list.push({
        title: t('contact.emailUs') || 'Email',
        value: props.email,
        description: '',
        link: `mailto:${props.email}`,
        icon: emailIcon,
        buttonText: t('contact.emailNow') || 'Email Us',
      })
    } else if (typeof props.email === 'object') {
      const emailVal = props.email.email || props.email.value || ''
      if (emailVal) {
        // Correct title if backend sent "Phone number" by mistake in email object
        const displayTitle = (props.email.title && !props.email.title.toLowerCase().includes('phone'))
          ? props.email.title
          : (t('contact.emailUs') || 'E-Mail')

        list.push({
          title: displayTitle,
          value: emailVal,
          description: props.email.description || '',
          link: props.email.link || `mailto:${emailVal}`,
          icon: props.email.icon || emailIcon,
          buttonText: t('contact.emailNow') || 'Email Us',
        })
      }
    }
  }

  return list
})
</script>

<template>
  <div v-if="contacts.length" class="flex flex-col gap-6 text-start">
    <div
      v-for="(contact, index) in contacts"
      :key="index"
      class="flex flex-col gap-4 p-6 rounded-2xl bg-[#f8fafc] border border-slate-100/80 shadow-[0_2px_12px_rgba(0,0,0,0.03)]"
    >
      <!-- Title & Icon -->
      <div class="flex items-center gap-2.5">
        <div class="w-8 h-8 rounded-lg bg-white shadow-xs flex items-center justify-center border border-slate-100">
          <img
            :src="contact.icon"
            class="w-4 h-4 object-contain"
            alt=""
          />
        </div>
        <span class="text-sm font-semibold tracking-wide text-slate-700">
          {{ contact.title }}
        </span>
      </div>

      <!-- Value -->
      <div class="text-[#081628] text-2xl font-bold tracking-tight" dir="ltr">
        {{ contact.value }}
      </div>

      <!-- Description if provided from API -->
      <p v-if="contact.description" class="text-xs text-slate-500 leading-relaxed">
        {{ contact.description }}
      </p>

      <!-- Action Button -->
      <UIButton
        :href="contact.link"
        external
        variant="outline"
        class="w-full text-center border-primary text-primary hover:bg-primary hover:text-white rounded-xl h-[44px] text-sm font-semibold transition-all duration-200"
      >
        {{ contact.buttonText }}
      </UIButton>
    </div>
  </div>
</template>

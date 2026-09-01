<script setup lang="ts">
import { ref, onMounted } from 'vue'

// Set SEO Meta
useHead({
  title: 'ElAraby Germany - Privacy Policy',
  meta: [
    {
      name: 'description',
      content: 'Read the ElAraby Germany Privacy Policy. Learn how we collect, use, and protect your personal data.',
    },
  ],
})

const isLoading = ref(true)
const privacyContent = ref('')

// Mocking fetching the HTML data from an API
onMounted(() => {
  setTimeout(() => {
    privacyContent.value = `
      <h2>Information We Collect</h2>
      <p>We collect information to provide better services and enhance user experience. This includes both personal information (like name, email, job title, and billing details) and usage data (such as how you interact with our platform, your device type, and IP address).</p>
      <p>We may collect data in the following ways:</p>
      <ul>
        <li>Information you provide when signing up or filling forms</li>
        <li>Data generated while using our services, such as content created via ElAraby</li>
        <li>Cookies and analytics tools that help us understand usage patterns</li>
      </ul>
      <p>All information collected is necessary to ensure a smooth, personalized, and secure experience with our platform.</p>

      <h2>How We Use Your Information</h2>
      <p>Your data is used to operate and improve ElAraby's tools and services. Specifically, we may use your information to:</p>
      <ul>
        <li>Provide customer support and respond to your inquiries</li>
        <li>Improve product functionality, personalization, and content generation accuracy</li>
        <li>Send service-related communications, updates, or promotional content (you can opt-out anytime)</li>
        <li>Monitor usage trends and detect suspicious activity for security purposes</li>
      </ul>
      <p>We do not engage in selling or renting your data to advertisers or third parties. Every piece of data is processed with your experience and safety in mind.</p>

      <h2>Data Sharing and Third Parties</h2>
      <p>We may share your information only in the following cases:</p>
      <ul>
        <li>With service providers or business partners who help us deliver our services (e.g., payment processors, cloud hosting)</li>
        <li>When required by law, such as in response to legal processes or law enforcement requests</li>
        <li>In the event of a business transfer (merger, acquisition, or asset sale), we may transfer your information accordingly</li>
      </ul>
      <p>All partners and vendors we work with must adhere to strict confidentiality and data protection standards.</p>

      <h2>Data Security and Protection</h2>
      <p>At ElAraby, security is built into everything we do. We implement industry-standard measures including:</p>
      <ul>
        <li>Encryption of sensitive data both in transit and at rest</li>
        <li>Two-factor authentication and secure access protocols</li>
        <li>Regular audits and vulnerability assessments to ensure data integrity</li>
      </ul>
      <p>Despite our best efforts, no system is ever completely secure. That's why we encourage users to protect their accounts with strong passwords and keep login credentials confidential.</p>

      <h2>Your Rights and Choices</h2>
      <p>You have full control over your personal data. You can:</p>
      <ul>
        <li>Access and update your profile information anytime</li>
        <li>Request deletion of your account and personal data</li>
        <li>Opt-out from marketing communications</li>
        <li>Request a copy of the data we've collected about you</li>
      </ul>
      <p>We are committed to making these options simple and accessible in your account settings or by contacting our support team.</p>

      <h2>Changes to This Policy</h2>
      <p>We may update this Privacy Policy from time to time to reflect changes in our practices, technologies, or legal obligations. When we do, we'll revise the "last updated" date at the top of this page and may notify you by email or through the platform.</p>
      <p>We encourage you to review this policy periodically to stay informed about how we're protecting your data.</p>

      <h2>Have Questions? We're Here to Help!</h2>
      <p>If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact our Data Protection Officer:</p>
      
      <div class="contact-details-grid">
        <div class="contact-detail-item">
          <span class="icon">✉</span>
          <span class="label">Email:</span>
          <a href="mailto:privacy@elarabygroup.com">privacy@elarabygroup.com</a>
        </div>
        <div class="contact-detail-item">
          <span class="icon">🌐</span>
          <span class="label">Visit:</span>
          <a href="https://www.elarabygroup.com/privacy" target="_blank" rel="noopener noreferrer">www.elarabygroup.com/privacy</a>
        </div>
        <div class="contact-detail-item">
          <span class="icon">📍</span>
          <span class="label">Address:</span>
          <span>Cairo, Egypt</span>
        </div>
      </div>
      
      <p class="footer-note">We're here to help and are committed to resolving any issues promptly and transparently.</p>
    `
    isLoading.value = false
  }, 500)
})
</script>

<template>
  <div class="bg-white min-h-screen">
    <!-- Header -->
    <header class="w-full px-4 md:px-8 pt-16 pb-8 bg-white text-center border-b border-slate-100">
      <div class="max-w-3xl mx-auto flex flex-col items-center gap-4">
        <h1 class="text-slate-900 text-4xl md:text-[48px] font-semibold tracking-tight font-sans">
          Privacy Policy
        </h1>
        <p class="text-slate-500 text-sm md:text-base max-w-2xl leading-relaxed font-sans font-normal">
          At ElAraby, we value the trust you place in us. This Privacy Policy outlines how we collect, use, share, and protect your information when you use our platform. Your privacy is not just a feature—it's a commitment. Please take a moment to read through this policy carefully.
        </p>
      </div>
    </header>

    <!-- Content -->
    <UISection>
      <UIContainer class="max-w-4xl mx-auto">
        <div v-if="isLoading" class="flex flex-col items-center justify-center py-20 gap-4">
          <div class="w-10 h-10 border-4 border-[#0056b3] border-t-transparent rounded-full animate-spin"></div>
          <p class="text-slate-400 text-sm font-sans">Loading policy content...</p>
        </div>

        <div
          v-else
          class="privacy-content font-sans text-left"
          v-html="privacyContent"
        />
      </UIContainer>
    </UISection>
  </div>
</template>

<style scoped>
.privacy-content :deep(h2) {
  font-size: 1.25rem;
  font-weight: 700;
  color: #081628;
  margin-top: 2.5rem;
  margin-bottom: 1rem;
}

.privacy-content :deep(p) {
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.7;
  margin-bottom: 1.25rem;
}

.privacy-content :deep(ul) {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.privacy-content :deep(li) {
  font-size: 0.875rem;
  color: #64748b;
  line-height: 1.6;
}

.privacy-content :deep(a) {
  color: #0055B8;
  text-decoration: none;
  font-weight: 500;
  transition: opacity 0.2s ease;
}

.privacy-content :deep(a:hover) {
  text-decoration: underline;
  opacity: 0.85;
}

.privacy-content :deep(.contact-details-grid) {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin-top: 1.25rem;
  margin-bottom: 1.75rem;
  padding: 1.25rem;
  background-color: #f8fafc;
  border-radius: 12px;
}

.privacy-content :deep(.contact-detail-item) {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-size: 0.875rem;
  color: #64748b;
}

.privacy-content :deep(.contact-detail-item .icon) {
  font-size: 1.1rem;
  color: #0055B8;
  width: 20px;
  display: inline-flex;
  justify-content: center;
}

.privacy-content :deep(.contact-detail-item .label) {
  font-weight: 600;
  color: #334155;
}

.privacy-content :deep(.footer-note) {
  margin-top: 2rem;
  font-style: italic;
}
</style>

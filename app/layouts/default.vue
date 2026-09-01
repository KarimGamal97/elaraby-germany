<template>
  <div class="min-h-screen flex flex-col bg-white">
    <!-- The navigation bar -->
    <AppHeader />

    <!-- Page Content (Hero section, home sections, etc.) -->
    <main class="flex-grow">
      <slot />
    </main>

    <!-- The footer -->
    <AppFooter />

    <!-- Cookie Consent Banner -->
    <AppCookies />
  </div>
</template>

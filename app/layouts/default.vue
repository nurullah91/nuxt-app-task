<script setup lang="ts">
useHead({
  title: "Nurullah — Nuxt.js",
  meta: [
    {
      name: "description",
      content:
        "Minimal Nuxt 4 learning starter with layouts, server API, and dynamic routes.",
    },
  ],
});
</script>

<template>
  <div class="site-shell">
    <Header />
    <main class="site-main">
      <slot />
    </main>
    <Footer />
  </div>
</template>

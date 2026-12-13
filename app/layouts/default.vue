<script setup>
useHead({
  title: "My Nuxt.js App",
  meta: [
    {
      name: "description",
      content: "This is the home page of my Nuxt.js app.",
    },
  ],
});
</script>

<template>
  <Header />
  <main>
    <slot />
  </main>
  <Footer />
</template>

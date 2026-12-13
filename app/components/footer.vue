<script setup lang="ts">
const year = new Date().getFullYear();
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <span>&copy; {{ year }} Nurullah Nuxt. Minimal learning starter.</span>
      <div class="nav-links">
        <NuxtLink to="/about" class="nav-link">About</NuxtLink>
        <NuxtLink to="/users" class="nav-link">Users</NuxtLink>
      </div>
    </div>
  </footer>
</template>

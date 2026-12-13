<script setup lang="ts">
definePageMeta({
  layout: "admin",
});
</script>

<template>
  <div>
    <h1 class="page-title">About Nurullah</h1>
    <p class="page-lead">
      This page uses the <strong>admin</strong> layout instead of the default
      site navbar and footer.
    </p>

    <div class="grid-2">
      <article class="card">
        <h3>Folder Structure</h3>
        <p>
          Nuxt 4 keeps application code under <code>app/</code> with
          auto-imported components, layouts, and file-based pages.
        </p>
        <span class="code-tag">app/pages/about.vue</span>
      </article>

      <article class="card">
        <h3>API Integration</h3>
        <p>
          Server routes live in <code>server/api/</code> and expose typed JSON
          endpoints alongside your frontend routes.
        </p>
        <span class="code-tag">GET /api/user-details</span>
      </article>
    </div>

    <div
      style="margin-top: 1.5rem; display: flex; gap: 0.75rem; flex-wrap: wrap"
    >
      <NuxtLink to="/users" class="btn btn-outline">View Users &rarr;</NuxtLink>
      <NuxtLink to="/" class="btn btn-outline">Back to Home</NuxtLink>
    </div>
  </div>
</template>

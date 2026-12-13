<script setup lang="ts">
interface UserDetails {
  id: number;
  name: string;
  email: string;
  role: string;
  framework: string;
}

definePageMeta({
  layout: "default",
});

const { data: user, pending, error } = await useFetch<UserDetails>("/api/user-details");
</script>

<template>
  <div>
    <section class="hero">
      <div class="container hero-grid">
        <div>
          <span class="eyebrow">Nuxt 4 Minimal Starter</span>
          <h1>Build fast with clean layouts &amp; server APIs.</h1>
          <p class="hero-subtitle">
            A minimal learning project demonstrating file-based routing, multiple
            layouts, server API endpoints, and dynamic pages.
          </p>
          <div class="hero-actions">
            <NuxtLink to="/users" class="btn btn-primary">Explore Users &rarr;</NuxtLink>
            <NuxtLink to="/about" class="btn btn-ghost">Admin Layout Demo</NuxtLink>
          </div>
        </div>

        <aside class="api-card" aria-label="Server API preview">
          <div class="api-card-header">
            <span>GET /api/user-details</span>
            <span class="pill pill-cyan">200 OK</span>
          </div>

          <p v-if="pending" class="api-label">Loading user details...</p>
          <p v-else-if="error" class="api-label">Could not load user details.</p>
          <div v-else-if="user">
            <div class="api-row">
              <span class="api-label">Name</span>
              <span class="api-value">{{ user.name }}</span>
            </div>
            <div class="api-row">
              <span class="api-label">Email</span>
              <span class="api-value">{{ user.email }}</span>
            </div>
            <div class="api-row">
              <span class="api-label">Role</span>
              <span class="api-value">{{ user.role }}</span>
            </div>
            <div class="api-row">
              <span class="api-label">Framework</span>
              <span class="api-value">{{ user.framework }}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-header">
          <h2>What is included</h2>
          <p>Core building blocks kept intentionally small so they are easy to read and extend.</p>
        </div>

        <div class="grid-3">
          <article class="card">
            <h3>Multiple Layouts</h3>
            <p>
              The landing page uses the default navbar &amp; footer shell, while
              inner pages switch to a dedicated sidebar admin layout.
            </p>
            <span class="code-tag">app/layouts/admin.vue</span>
          </article>

          <article class="card">
            <h3>Server API Routes</h3>
            <p>
              Built-in Nitro endpoints return JSON directly from your app and
              are fetched cleanly with <code>useFetch</code>.
            </p>
            <span class="code-tag">server/api/user-details.ts</span>
          </article>

          <article class="card">
            <h3>Dynamic Routing</h3>
            <p>
              Browse users loaded from GitHub's public API and click through to
              individual detail views using route and query parameters.
            </p>
            <span class="code-tag">app/pages/users/[id].vue</span>
          </article>
        </div>
      </div>
    </section>
  </div>
</template>

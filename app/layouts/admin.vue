<template>
  <div class="admin-shell">
    <aside class="admin-sidebar">
      <NuxtLink to="/" class="admin-brand">
        <span class="brand-dot" aria-hidden="true" />
        <span>Admin Panel</span>
      </NuxtLink>

      <nav class="admin-nav" aria-label="Admin navigation">
        <NuxtLink to="/about" class="admin-nav-link">About</NuxtLink>
        <NuxtLink to="/users" class="admin-nav-link">Users</NuxtLink>
      </nav>

      <div class="admin-sidebar-footer">
        <NuxtLink to="/" class="admin-nav-link">&larr; Back to Home</NuxtLink>
      </div>
    </aside>

    <div class="admin-main">
      <header class="admin-topbar">
        <span class="admin-topbar-title">Nuxt Admin Layout</span>
        <span class="pill pill-blue">layout: admin</span>
      </header>

      <main class="admin-content">
        <slot />
      </main>
    </div>
  </div>
</template>

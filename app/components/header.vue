<template>
  <header class="navbar">
    <div class="container navbar-inner">
      <NuxtLink to="/" class="brand">
        <span class="brand-dot" aria-hidden="true" />
        <span
          >Nurullah
          <span style="color: var(--text-muted); font-weight: 500"
            >/ Nuxt</span
          ></span
        >
      </NuxtLink>

      <nav class="nav-links" aria-label="Main navigation">
        <NuxtLink to="/" class="nav-link">Home</NuxtLink>
        <NuxtLink to="/about" class="nav-link">About</NuxtLink>
        <NuxtLink to="/users" class="nav-link">Users</NuxtLink>
      </nav>
    </div>
  </header>
</template>

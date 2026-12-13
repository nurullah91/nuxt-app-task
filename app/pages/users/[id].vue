<script setup lang="ts">
definePageMeta({
  layout: "admin",
});

const route = useRoute();
const userId = computed(() => String(route.params.id ?? ""));
const userName = computed(() => String(route.query.name ?? "Unknown User"));
const initial = computed(() => userName.value.slice(0, 1).toUpperCase() || "U");
</script>

<template>
  <div>
    <h1 class="page-title">User Details</h1>
    <p class="page-lead">
      Dynamic route reading both path params (<code>id</code>) and query params (<code>name</code>).
    </p>

    <div class="card" style="max-width: 520px;">
      <div style="display: flex; align-items: center; gap: 0.9rem;">
        <span class="avatar" style="width: 48px; height: 48px; font-size: 1.1rem;">
          {{ initial }}
        </span>
        <div>
          <h3 style="margin: 0;">{{ userName }}</h3>
          <span class="user-sub">Dynamic Profile</span>
        </div>
      </div>

      <div class="detail-list">
        <div class="detail-item">
          <span style="color: var(--text-muted);">Route Param (id)</span>
          <strong>{{ userId }}</strong>
        </div>
        <div class="detail-item">
          <span style="color: var(--text-muted);">Query Param (name)</span>
          <strong>{{ userName }}</strong>
        </div>
        <div class="detail-item">
          <span style="color: var(--text-muted);">Active Layout</span>
          <span class="pill pill-blue">admin</span>
        </div>
      </div>

      <NuxtLink to="/users" class="btn btn-outline">&larr; Back to Users</NuxtLink>
    </div>
  </div>
</template>

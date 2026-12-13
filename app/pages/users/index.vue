<script setup lang="ts">
interface GitHubUser {
  id: number;
  login: string;
  avatar_url?: string;
}

definePageMeta({
  layout: "admin",
});

const { data: users, pending, error } = await useFetch<GitHubUser[]>(
  "https://api.github.com/users?per_page=12"
);
</script>

<template>
  <div>
    <h1 class="page-title">Users Directory</h1>
    <p class="page-lead">
      Showing {{ users?.length ?? 0 }} users fetched from GitHub's public API. Click any card to test dynamic routing.
    </p>

    <div v-if="pending" class="notice">Loading users...</div>

    <div v-else-if="error" class="notice">
      Unable to reach the GitHub API right now (it may be rate-limited or offline).
      You can still test the dynamic route directly:
      <NuxtLink to="/users/1?name=octocat" style="text-decoration: underline; font-weight: 600;">
        /users/1?name=octocat
      </NuxtLink>
    </div>

    <div v-else class="user-grid">
      <NuxtLink
        v-for="user in users"
        :key="user.id"
        :to="{ path: `/users/${user.id}`, query: { name: user.login } }"
        class="user-card"
      >
        <img
          v-if="user.avatar_url"
          :src="user.avatar_url"
          :alt="user.login"
          class="avatar"
          loading="lazy"
        />
        <span v-else class="avatar">{{ user.login.slice(0, 1).toUpperCase() }}</span>
        <div class="user-meta">
          <div class="user-name">{{ user.login }}</div>
          <div class="user-sub">ID #{{ user.id }}</div>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

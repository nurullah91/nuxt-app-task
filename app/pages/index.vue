<script setup>
definePageMeta({
  layout: "default",
});

const { user } = useFetch("/api/user-details");
</script>
<template>
  <h1>Welcome to My Nuxt.js App</h1>
  <div v-if="user">
    <h2>{{ user.name }}</h2>
    <p>Email: {{ user.email }}</p>
    <p>Role: {{ user.role }}</p>
  </div>
</template>

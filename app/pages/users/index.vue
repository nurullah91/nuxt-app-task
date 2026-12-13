<script setup>
definePageMeta({
  layout: "admin",
});

const { data: users } = useFetch("https://api.github.com/users");
</script>
<template>
  <h1>Total Users: {{ users?.length }}</h1>
  <div v-for="user in users">
    <h2>{{ user?.login }}</h2>
    <p>ID: {{ user?.id }}</p>
  </div>
</template>

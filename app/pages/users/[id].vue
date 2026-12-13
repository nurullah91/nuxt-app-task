<script setup>
definePageMeta({
  layout: "admin",
});
const route = useRoute();
</script>

<template>
  <h1>User ID: {{ route.params.id }}</h1>
  <h2>Name: {{ route?.query?.name }}</h2>
</template>

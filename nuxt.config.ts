// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  app: {
    head: {
      title: "Nurullah — Nuxt.js",
      meta: [
        {
          name: "description",
          content:
            "Minimal Nuxt 4 starter with layouts, server API, and dynamic routes.",
        },
      ],
    },
  },
});

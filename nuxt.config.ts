import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
  srcDir: './app',
  compatibilityDate: '2025-07-15',
  css: ['~/assets/css/main.css'],

  modules: ['@nuxt/image'],

  components: {
    dirs: [
      {
        path: '~/components',
        pathPrefix: false,
      },
    ],
  },

  imports: {
    autoImport: true,
  },

  image: {
    format: ['webp', 'png'],
    densities: [1, 2],
  },

  vite: {
    plugins: [tailwindcss()],
  },

  devtools: { enabled: true },

  app: {
    head: {
      titleTemplate: '%s | BearCare',
      title: 'Inicio',
    },
  },

  runtimeConfig: {
    jwtSecret: process.env.JWT_SECRET,
    public: {},
  },
}as any);
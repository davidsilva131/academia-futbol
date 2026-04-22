// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  site: 'https://academiaeudalioarriaga.com', // TODO: actualiza con tu dominio real
  vite: {
    plugins: [tailwindcss()],
  },
});

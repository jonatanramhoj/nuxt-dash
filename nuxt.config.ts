import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],
  alias: {
    "~shared": fileURLToPath(new URL("./shared", import.meta.url)),
  },
  vite: {
    plugins: [tailwindcss() as any],
  },
});

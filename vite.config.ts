import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), VitePWA({
    registerType: "prompt",
    workbox: {
      globPatterns: ["**/*.{js,ts,jtx,css,html,ico,png,svg,webp}"],
    },
    manifest: {
      name: "Module 4 React Final",
      short_name: "React Notes",
      description: "Реализация задания react приложение заметок",
      icons: [
        {
          src: "/icon-48.png",
          sizes: "48x48",
          type: "image/png",
        },
        {
          src: "/icon-72.png",
          sizes: "72x72",
          type: "image/png",
        },
        {
          src: "/icon-96.png",
          sizes: "96x96",
          type: "image/png",
        },
        {
          src: "/apple-touch-icon.png",
          sizes: "144x144",
          type: "image/png",
        },
        {
          src: "/icon-144.png",
          sizes: "144x144",
          type: "image/png",
        },
        {
          src: "/icon-192.png",
          sizes: "192x192",
          type: "image/png",
        },
        {
          src: "/icon-512.png",
          sizes: "512x512",
          type: "image/png",
        },
      ],
      theme_color: "#ffe54c",
      background_color: "#282c34",
      display: "standalone",
      scope: "/",
      start_url: "/",
      orientation: "portrait-primary",
    },
  })],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@contexts': path.resolve(__dirname, './src/contexts'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
    },
  },
});

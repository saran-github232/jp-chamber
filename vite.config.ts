import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Relative base ensures assets work on GitHub Pages (/jp-chamber/), Hostinger, and root domains
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three')) return 'three-vendor';
          if (id.includes('node_modules/gsap') || id.includes('node_modules/@gsap')) return 'gsap-vendor';
          if (id.includes('node_modules/@phosphor-icons')) return 'icons-vendor';
        },
      },
    },
  },
});

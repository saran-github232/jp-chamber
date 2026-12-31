import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  // Auto-select "/" on Vercel (supports clean URLs/SPA rewrites) and "./" for subpath/static hosts
  const base = env.VITE_BASE_PATH || (env.VERCEL === '1' ? '/' : './');

  return {
    base,
    plugins: [react(), tailwindcss()],
    build: {
      outDir: 'dist',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/gsap') || id.includes('node_modules/@gsap')) return 'gsap-vendor';
            if (id.includes('node_modules/@phosphor-icons')) return 'icons-vendor';
          },
        },
      },
    },
  };
});

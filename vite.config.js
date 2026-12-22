import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_PAGES === 'true' ? '/BARAKA/' : '/',
  // Top-level await in src/lib/supabase.js needs es2022.
  build: { target: 'es2022' }
});

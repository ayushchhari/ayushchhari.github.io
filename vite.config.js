import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps the relative "assets/..." paths used by the canvas engine working under any sub-path.
export default defineConfig({
  base: './',
  plugins: [react()],
});

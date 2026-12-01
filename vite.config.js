import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  base: './',
  plugins: [
    react({
      babel: {
        configFile: false,
        babelrc: false
      }
    })
  ],
  server: {
    port: 3000,
    host: true
  }
});

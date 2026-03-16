import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/auth': 'http://localhost:4000',
      '/products': 'http://localhost:4000',
      '/basket': 'http://localhost:4000',
      '/delivery': 'http://localhost:4000'
    }
  }
});


import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// Vite configuration. The `@` alias points at `src` so modules can use clean,
// absolute-style imports (e.g. `@/shared/models/keyword`) as the app grows.
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  server: {
    port: 5173,
    // Bind on all interfaces (IPv4 + IPv6) so the server is reachable from the
    // VM desktop browser and any proxy/tunnel, not just loopback.
    host: true,
    // Allow requests arriving via a proxied/tunnel hostname (e.g. when viewing
    // through a forwarded URL). Without this, Vite blocks non-localhost hosts.
    allowedHosts: true,
  },
});

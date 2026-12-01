import { readFileSync } from 'node:fs';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const pages = mode === 'pages';
  const lan = mode === 'lan';
  const backend = env.VITE_BACKEND_TARGET || 'http://127.0.0.1:8000';
  const proxy = {
    '/api': { target: backend, changeOrigin: true },
    '/static': { target: backend, changeOrigin: true },
    '/s3': {
      target: env.VITE_MINIO_TARGET || 'http://127.0.0.1:9000',
      changeOrigin: true,
      rewrite: (path: string) => path.replace(/^\/s3/, ''),
    },
  };

  return {
    plugins: [react()],
    base: pages ? './' : '/',
    build: { outDir: pages ? 'dist-pages' : 'dist' },
    server: { proxy },
    preview: {
      host: lan ? '0.0.0.0' : '127.0.0.1',
      port: lan ? 8443 : 4173,
      strictPort: true,
      proxy: pages ? {} : proxy,
      https: lan ? {
        cert: readFileSync('certs/lan.pem'),
        key: readFileSync('certs/lan-key.pem'),
      } : undefined,
    },
  };
});

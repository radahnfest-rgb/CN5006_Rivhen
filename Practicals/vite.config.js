import { defineConfig } from 'vite';

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  server: {
    port: 5473,
    strictPort: true,
    proxy: {
      '/api/persons': 'http://127.0.0.1:5409',
      '/catalogue': {
        target: 'http://127.0.0.1:5410',
        rewrite: path => path.slice('/catalogue'.length)
      }
    }
  }
});

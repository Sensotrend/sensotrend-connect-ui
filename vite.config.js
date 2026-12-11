import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages has no server-side routing. Serving index.html as 404.html lets
// deep links (/instructions/..., /eula, /goodbye-1, ...) still open in the app.
const spaFallback = () => ({
  name: 'spa-404-fallback',
  apply: 'build',
  async closeBundle() {
    const out = resolve(__dirname, 'dist');
    await copyFile(resolve(out, 'index.html'), resolve(out, '404.html'));
  },
});

export default defineConfig({
  // '/' for a custom domain; set BASE_PATH=/sensotrend-connect-ui/ for <user>.github.io/sensotrend-connect-ui/
  base: process.env.BASE_PATH || '/',
  plugins: [react({ include: /\.(js|jsx)$/ }), spaFallback()],
  define: {
    // The last released version of the service and the date of its last build,
    // shown on the instruction pages as they were when the service ended.
    __APP_VERSION__: JSON.stringify('2.4.15'),
    __BUILD_DATE__: JSON.stringify('2023-12-21'),
  },
  // The original sources use JSX in .js files.
  esbuild: { loader: 'jsx', include: /src\/.*\.jsx?$/, exclude: [] },
  optimizeDeps: { esbuildOptions: { loader: { '.js': 'jsx' } } },
});

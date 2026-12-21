/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import i18nextLoader from 'vite-plugin-i18next-loader';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    /**
     * Loads i18n translation JSON files from src/locales at build time.
     * Files are resolved by basename (e.g., de.json becomes the 'de' namespace),
     * making translations available to i18next without runtime file fetching.
     */
    i18nextLoader({
      paths: ['./src/locales'],
      namespaceResolution: 'basename',
    }),
  ],
  build: {
    /**
     * Bundle all CSS (global styles and CSS modules) into one stylesheet that
     * is linked from index.html. With code splitting the CSS for a lazy route
     * would only be requested after its JavaScript, and because the server
     * renders the HTML without those links the page would flash unstyled.
     */
    cssCodeSplit: false,
  },
  server: {
    // Automatically find an available port if the default is in use
    strictPort: false,
    hmr: {
      // Let Vite automatically find an available port for WebSocket/HMR
      // This prevents "Port is already in use" errors for the WebSocket server
      clientPort: undefined,
    },
  },
  preview: {
    // Automatically find an available port if the default is in use
    strictPort: false,
  },
  ssr: {
    // Ensure proper handling of external dependencies in SSR
    noExternal: [],
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html'],
      include: ['src/**'],
      exclude: [
        'src/test/**',
        'src/__tests__/**',
        'src/**/*.scss',
        'src/**/.DS_Store',
        'src/locales/**',
        'src/stories/**',
        'src/entry-client.tsx',
        'src/entry-server.tsx',
        'src/server.ts',
        'src/i18n.client.ts',
        'src/i18n.server.ts',
      ],
      thresholds: {
        statements: 90,
        branches: 90,
        functions: 90,
        lines: 90,

        // specific overrides for src/routes/config.ts due to an issue
        // with anonymous in this instance
        'src/routes/config.ts': {
          statements: 80,
          branches: 90,
          functions: 40,
          lines: 90,
        },
      },
    },
  },
});

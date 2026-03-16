import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import macros from 'unplugin-parcel-macros';
import optimizeLocales from '@react-aria/optimize-locales-plugin';

function withNormalizedMacroIds(plugin) {
  return {
    ...plugin,
    name: `${plugin.name}-normalized-ids`,
    transform(code, id) {
      return plugin.transform?.call(this, code, id.replace(/\?.*$/, ''));
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig({
  appType: 'spa', // 'spa' | 'mpa' | 'custom'
  plugins: [
    //macros.vite(), // Must be first!
    withNormalizedMacroIds(macros.vite()), // Must be first!
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    react(),
    {
      ...optimizeLocales.vite({
        locales: ['en-US'],
      }),
      enforce: 'pre',
    },
  ],
  build: {
    target: ['es2022'],
    // Lightning CSS produces a much smaller CSS bundle than the default minifier.
    cssMinify: 'lightningcss',
    rollupOptions: {
      output: {
        // Bundle all S2 and style-macro generated CSS into a single bundle instead of code splitting.
        // Because atomic CSS has so much overlap between components, loading all CSS up front results in
        // smaller bundles instead of producing duplication between pages.
        manualChunks(id) {
          if (
            /macro-(.*)\.css$/.test(id) ||
            /@react-spectrum\/s2\/.*\.css$/.test(id)
          ) {
            return 's2-styles';
          }
        },
      },
    },
  },
  optimizeDeps: {
    include: [],
  },
});

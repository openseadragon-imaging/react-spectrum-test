import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import macros from 'unplugin-parcel-macros';
import optimizeLocales from '@react-aria/optimize-locales-plugin';

// see discussion here for why this fixes code splitting:
//   https://github.com/TanStack/router/discussions/6928
function parcelMacrosWithNormalizedIds(): Plugin[] {
  const plugin = macros.vite();
  const plugins = Array.isArray(plugin) ? plugin : [plugin];

  const normalizedPlugins: Plugin[] = plugins.map((p) => ({
    ...p,
    name: `${p.name}-normalized-ids`,
    // transform(code: string, id: string) {
    //   return p.transform?.call(this, code, id.replace(/\?.*$/, ''));
    // },
    transform(code: string, id: string) {
      if (typeof p.transform === 'function') {
        return p.transform.call(this, code, id.replace(/\?.*$/, ''));
      } else if (p.transform && 'handler' in p.transform) {
        return p.transform.handler.call(this, code, id.replace(/\?.*$/, ''));
      }
    },
  })) as Plugin[];

  return normalizedPlugins;
}

// https://vitejs.dev/config/
export default defineConfig({
  appType: 'spa',
  plugins: [
    //** PROBLEM **
    macros.vite(), // Must be first!
    //...parcelMacrosWithNormalizedIds(), // Must be first!
    //** PROBLEM **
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
    //** PROBLEM **
    // Lightning CSS produces a much smaller CSS bundle than the default minifier.
    cssMinify: 'lightningcss',
    //cssMinify: false,
    //** PROBLEM **
    rollupOptions: {
      output: {
        // // Bundle all S2 and style-macro generated CSS into a single bundle instead of code splitting.
        // // Because atomic CSS has so much overlap between components, loading all CSS up front results in
        // // smaller bundles instead of producing duplication between pages.
        // codeSplitting: {
        //   groups: [
        //     {
        //       name(id) {
        //         if (
        //           /macro-(.*)\.css$/.test(id) ||
        //           /@react-spectrum\/s2\/.*\.css$/.test(id)
        //         ) {
        //           return 's2-styles';
        //         }
        //       },
        //     },
        //   ],
        // },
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

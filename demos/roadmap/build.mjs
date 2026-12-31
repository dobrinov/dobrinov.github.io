// Builds Roadmap's app for the film into _site/ (not in git), from a checkout of roadmap next to this repository:
//   node demos/roadmap/build.mjs && node ../landingpage/bin/landing.mjs capture demos/roadmap/shots.mjs
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), roadmap = resolve(here, '../../../roadmap'), web = join(roadmap, 'apps/web/node_modules');
const { build } = await import(pathToFileURL(join(web, 'vite/dist/node/index.js')));
await build({
  root: here, base: './', configFile: false, logLevel: 'warn', esbuild: { jsx: 'automatic' },
  resolve: { alias: { '@gantt/ui': join(roadmap, 'packages/ui'), '@gantt/core': join(roadmap, 'packages/core/src/index.ts'), 'react-dom/server': join(web, 'react-dom/server.browser.js'), react: join(web, 'react'), 'react-dom': join(web, 'react-dom') } },
  build: { outDir: '_site', emptyOutDir: true, chunkSizeWarningLimit: 9999 },
});
console.log('Roadmap’s app is in demos/roadmap/_site');

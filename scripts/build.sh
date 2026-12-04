set -e
cd "$(dirname "$0")/.."
node node_modules/typescript/bin/tsc -p tsconfig.json
node node_modules/vite/bin/vite.js build
node node_modules/vite/bin/vite.js build --ssr src/entry-server.tsx --outDir dist-ssr
node scripts/prerender.mjs
touch dist/.nojekyll

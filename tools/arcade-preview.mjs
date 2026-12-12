// Serve a sibling checkout for local development without changing the release pin.
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { createServer } from 'vite';

const root = process.cwd();
const source = resolve(process.argv[2] ?? '../arcade');
const entry = resolve(source, 'src/index.js');
if (!existsSync(entry)) throw new Error('Pass the path to the Arcade checkout.');
const server = await createServer({
  configFile: false,
  root,
  server: {
    host: '127.0.0.1', port: 5197, strictPort: true,
    fs: { allow: [root, resolve(source, 'src')] },
  },
  resolve: { alias: [{ find: /^arcade$/, replacement: entry }] },
  plugins: [{
    name: 'arcade-source',
    transformIndexHtml: {
      order: 'pre',
      handler: html => html.replace('/assets/arcade.js', '/src/arcade.js'),
    },
  }],
});
await server.listen();
console.log('Cabinet preview at http://127.0.0.1:5197/arcade/');

// Deployment syncs a static tree. Keep stable filenames for older documents,
// and key the current document by the contents of each entry point.
import {createHash} from 'node:crypto';
import {readFileSync, writeFileSync} from 'node:fs';
const path = 'arcade/index.html';
let html = readFileSync(path, 'utf8');
for (const file of ['assets/arcade.js','arcade/arcade.css']) {
  const digest = createHash('sha256').update(readFileSync(file)).digest('hex').slice(0,12);
  const entry = new RegExp('/' + file.replace('.', '\\.') + '(?:\\?v=[0-9a-f]+)?(?=")');
  if (!entry.test(html)) throw new Error('Missing cabinet entry ' + file);
  html = html.replace(entry, '/' + file + '?v=' + digest);
}
writeFileSync(path, html);

// Фиксируем состав именно этой сборки, включая сгенерированные имена JS и CSS.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'dist-pages';
async function list(dir) {
  const files = [];
  for (const entry of await readdir(join(root, dir), { withFileTypes: true })) {
    const path = dir ? dir + '/' + entry.name : entry.name;
    if (entry.isDirectory()) files.push(...await list(path));
    else if (!path.endsWith('.mp4') && path !== 'sw.js') files.push(path);
  }
  return files.sort();
}
const html = await readFile(join(root, 'index.html'), 'utf8');
await writeFile(join(root, 'index.html'), html.replace('</head>', '<link rel="manifest" href="./manifest.webmanifest"></head>'));
const files = await list('');
const hash = createHash('sha256');
for (const file of files) hash.update(file).update(await readFile(join(root, file)));
const template = await readFile(new URL('./worker.template.js', import.meta.url), 'utf8');
await writeFile(join(root, 'sw.js'), template
  .replace('__VERSION__', hash.digest('hex').slice(0, 16))
  .replace('/* FILES */ []', JSON.stringify(files)));

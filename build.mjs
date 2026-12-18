import { mkdir, copyFile } from 'node:fs/promises';
await mkdir('dist', { recursive: true });
for (const [source, dest] of Object.entries({
  'index.html': 'index.html',
  'node_modules/pdfjs-dist/build/pdf.min.mjs': 'pdf.min.mjs',
  'node_modules/pdfjs-dist/build/pdf.worker.min.mjs': 'pdf.worker.min.mjs',
  'node_modules/pdf-lib/dist/pdf-lib.min.js': 'pdf-lib.min.js'
})) await copyFile(source, 'dist/' + dest);
for (const [pkg, names] of [['pdfjs-dist', ['LICENSE']], ['pdf-lib', ['LICENSE.md', 'LICENSE']]]) {
  for (const name of names) {
    try { await copyFile(`node_modules/${pkg}/${name}`, `dist/${pkg}-${name}`); break; }
    catch (error) { if (error.code !== 'ENOENT') throw error; }
  }
}

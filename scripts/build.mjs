import { mkdir, copyFile, rm } from 'node:fs/promises';
await rm('dist', { recursive: true, force: true });
await mkdir('dist/src/styles', { recursive: true });
await copyFile('index.html', 'dist/index.html');
await copyFile('src/app.js', 'dist/src/app.js');
await copyFile('src/styles/app.css', 'dist/src/styles/app.css');
console.log('✓ Built Olymaris hotel template to dist/');

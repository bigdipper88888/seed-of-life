// 把多文件版打包成单文件 HTML（内联 CSS/JS，图片转 data URI）
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, '种下一颗种子（单文件版）.html');

const read = async (p) => (await fs.readFile(p, 'utf8')).replace(/^\uFEFF/, '');
let html = await read(path.join(ROOT, 'index.html'));

// 1. 内联 CSS
const css = await read(path.join(ROOT, 'css', 'app.css'));
html = html.replace(/<link rel="stylesheet" href="css\/app\.css">/, () => '<style>\n' + css + '\n</style>');

// 2. 内联 JS（按出现顺序）
const jsFiles = ['data.js', 'figures.js', 'three.min.js', 'app.js', 'part4.js', 'part5.js', 'part6.js', 'part7.js', 'part8.js', 'part9.js', 'part10.js', 'garden3d.js'];
for (const f of jsFiles) {
  const code = await read(path.join(ROOT, 'js', f));
  const tag = new RegExp('<script src="js/' + f.replace('.', '\\.') + '"></script>');
  if (!tag.test(html)) throw new Error('script tag not found: ' + f);
  html = html.replace(tag, () => '<script>\n/* ' + f + ' */\n' + code + '\n</script>');
}

// 3. 图片转 data URI
const imgDir = path.join(ROOT, 'img');
const files = await fs.readdir(imgDir);
const mime = f => f.endsWith('.png') ? 'image/png' : 'image/jpeg';
let replaced = 0;
for (const f of files) {
  const buf = await fs.readFile(path.join(imgDir, f));
  const uri = 'data:' + mime(f) + ';base64,' + buf.toString('base64');
  const needle = 'img/' + f;
  const before = html.split(needle).length - 1;
  if (before > 0) {
    html = html.split(needle).join(uri);
    replaced += before;
    console.log('inline', f, before, 'ref(s)');
  }
}

// 4. 标题标注单文件版
html = html.replace('<title>种下一颗种子 · 植物的一生</title>', '<title>种下一颗种子 · 植物的一生（单文件版）</title>');

await fs.writeFile(OUT, html, 'utf8');
const st = await fs.stat(OUT);
console.log('OK ->', OUT, (st.size / 1024 / 1024).toFixed(2) + ' MB', 'refs replaced:', replaced);

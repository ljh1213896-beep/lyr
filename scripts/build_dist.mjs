// 构建纯净可部署静态资产目录 dist/（供 Cloudflare Pages / Workers Assets 部署）
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');

fs.rmSync(DIST, { recursive: true, force: true });
fs.mkdirSync(DIST, { recursive: true });

const COPY_ITEMS = ['index.html', 'src', 'vendor', 'assets', 'deliverables'];
for (const item of COPY_ITEMS) {
  const src = path.join(ROOT, item);
  const dst = path.join(DIST, item);
  if (fs.existsSync(src)) {
    fs.cpSync(src, dst, { recursive: true });
  }
}

let totalBytes = 0;
function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else totalBytes += fs.statSync(p).size;
  }
}
walk(DIST);
console.log(`[OK] dist/ ready (${(totalBytes / 1048576).toFixed(2)} MB)`);

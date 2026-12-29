// Playwright + 本机 Edge 超采样无头渲染 V5：
// 1. 导出 5 张竖版 A3 静态成稿 (1754×2480 @ 2× = 3508×4961)
// 2. 导出 16:9 动态交互展厅截图 (00 / 01 / 04) 供视觉审查
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const RAW_DIR = path.join(ROOT, 'scripts', 'raw_exports');
fs.mkdirSync(RAW_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.gltf': 'model/gltf+json',
  '.bin': 'application/octet-stream',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const fp = path.join(ROOT, urlPath === '/' ? 'index.html' : urlPath);
  if (!fp.startsWith(ROOT) || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream' });
  fs.createReadStream(fp).pipe(res);
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const { port } = server.address();

const launchOpts = {
  headless: true,
  args: ['--enable-webgl', '--ignore-gpu-blocklist', '--use-angle=d3d11', '--enable-unsafe-swiftshader', '--disable-dev-shm-usage', '--no-sandbox']
};

let browser;
for (const ch of ['msedge', 'chrome']) {
  try {
    browser = await chromium.launch({ ...launchOpts, channel: ch });
    console.log(`Browser: ${ch}`);
    break;
  } catch {}
}
if (!browser) browser = await chromium.launch(launchOpts);

const NAMES = [
  '00_宣传海报_全域数字孪生总图谱_A3',
  '01_瓶_鲜酿锁鲜与相变冷链飞舱_A3',
  '02_步_咫尺破堵与沙滩索降微枢纽_A3',
  '03_青_山海驭风与合规立体空域走廊_A3',
  '04_云_智调夜宴与零碳微醺夜经济_A3'
];

const errors = [];
try {
  // A. 竖版 A3 印刷成稿 (2× 超采样)
  const ctxA3 = await browser.newContext({ viewport: { width: 1754, height: 2480 }, deviceScaleFactor: 2 });
  const page = await ctxA3.newPage();
  page.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.error('CONSOLE ERR:', m.text()); } });
  page.on('pageerror', (e) => { errors.push(String(e)); console.error('PAGE ERR:', e); });

  for (let i = 0; i < NAMES.length; i++) {
    const url = `http://127.0.0.1:${port}/index.html?mode=print&poster=${i}&export=1`;
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForFunction(() => window.__POSTER_READY__ === true, { timeout: 60000 });
    await page.waitForTimeout(400);
    const out = path.join(RAW_DIR, `${NAMES[i]}.png`);
    await page.screenshot({ path: out, type: 'png' });
    console.log(`A3[${i}] -> ${(fs.statSync(out).size / 1048576).toFixed(2)} MB`);
  }
  await ctxA3.close();

  // B. 16:9 横屏动态交互展厅截图
  const ctxLive = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1.5 });
  const pLive = await ctxLive.newPage();
  pLive.on('console', (m) => { if (m.type() === 'error') errors.push(`[live] ${m.text()}`); });
  pLive.on('pageerror', (e) => errors.push(`[live-page] ${String(e)}`));

  for (const idx of [0, 1, 4]) {
    await pLive.goto(`http://127.0.0.1:${port}/index.html?mode=live&poster=${idx}`, { waitUntil: 'networkidle', timeout: 60000 });
    await pLive.waitForTimeout(900);
    await pLive.screenshot({ path: path.join(RAW_DIR, `live_showcase_0${idx}.png`), type: 'png' });
    console.log(`Live showcase 0${idx} saved.`);
  }
  await ctxLive.close();

  if (errors.length) {
    console.warn('Errors:', errors);
    process.exitCode = 1;
  } else {
    console.log('Zero console/page errors!');
  }
} finally {
  if (browser) await browser.close();
  server.close();
}

// 免 git.exe：通过已认证的 gh.cmd REST Git Data API 将项目原子提交至 GitHub 仓库
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const GH = 'C:\\Users\\4lx\\.gemini\\config\\plugins\\github\\skills\\github\\scripts\\gh.cmd';
const OWNER = 'ljh1213896-beep';
const REPO = 'lyr';
const FULL = `${OWNER}/${REPO}`;

function gh(args, input = null) {
  // Windows Node v26 需通过 cmd.exe 调用 .cmd 脚本
  const quoted = args.map((a) => {
    const s = String(a);
    return /[\s"&|<>^()]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  });
  const cmdLine = `"${GH}" ${quoted.join(' ')}`;
  const out = execFileSync(cmdLine, {
    shell: true,
    encoding: 'utf8',
    maxBuffer: 80 * 1024 * 1024,
    input: input ?? undefined
  });
  return out.trim();
}

function ghJson(args, bodyObj = null) {
  const tmpFile = bodyObj ? path.join(ROOT, 'scripts', `_gh_payload_${Date.now()}_${Math.random().toString(36).slice(2)}.json`) : null;
  try {
    const fullArgs = [...args];
    if (tmpFile) {
      fs.writeFileSync(tmpFile, JSON.stringify(bodyObj), 'utf8');
      fullArgs.push('--input', tmpFile);
    }
    for (let attempt = 1; attempt <= 4; attempt++) {
      try {
        const raw = gh(fullArgs);
        return raw ? JSON.parse(raw) : null;
      } catch (err) {
        if (attempt === 4) throw err;
        console.warn(`  [retry ${attempt}/3] transient API error, waiting...`);
        Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1500 * attempt);
      }
    }
  } finally {
    if (tmpFile && fs.existsSync(tmpFile)) fs.unlinkSync(tmpFile);
  }
}

// 1. 确保仓库存在（带重试防瞬时 502）
try {
  ghJson(['api', `repos/${FULL}`]);
  console.log(`Repo ${FULL} exists.`);
} catch (e) {
  if (!String(e.message || e).includes('404')) {
    console.warn('Repo check transient error, assuming exists:', String(e).slice(0, 120));
  } else {
    console.log(`Creating public repo ${FULL}...`);
    ghJson(['api', '-X', 'POST', 'user/repos'], {
      name: REPO,
      description: '瓶步青云 — 青岛金沙滩啤酒低空智慧物流三维视觉立方体与交互数据可视化 (Three.js + SVG)',
      private: false,
      auto_init: true
    });
    await new Promise((r) => setTimeout(r, 2200));
  }
}

// 2. 获取当前 main 引用与提交
const refInfo = ghJson(['api', `repos/${FULL}/git/ref/heads/main`]);
const parentSha = refInfo.object.sha;
const commitInfo = ghJson(['api', `repos/${FULL}/git/commits/${parentSha}`]);
const baseTreeSha = commitInfo.tree.sha;

// 3. 收集要上传的文件（排除 node_modules, dist, raw_exports）
const TEXT_EXT = new Set(['.html', '.css', '.js', '.mjs', '.json', '.jsonc', '.md', '.py', '.svg']);
const files = [];
function collect(relDir = '') {
  const abs = relDir ? path.join(ROOT, relDir) : ROOT;
  for (const e of fs.readdirSync(abs, { withFileTypes: true })) {
    const rel = relDir ? `${relDir}/${e.name}` : e.name;
    if (e.isDirectory()) {
      if (['node_modules', 'dist', 'raw_exports', '.git'].includes(e.name)) continue;
      collect(rel);
    } else {
      if (e.name.startsWith('_gh_payload_')) continue;
      files.push(rel);
    }
  }
}
collect('');
console.log(`Uploading ${files.length} files to ${FULL}...`);

const treeEntries = [];
for (const rel of files) {
  const abs = path.join(ROOT, rel);
  const ext = path.extname(rel).toLowerCase();
  const isText = TEXT_EXT.has(ext);
  const buf = fs.readFileSync(abs);
  const payload = isText
    ? { content: buf.toString('utf8'), encoding: 'utf-8' }
    : { content: buf.toString('base64'), encoding: 'base64' };
  const blob = ghJson(['api', '-X', 'POST', `repos/${FULL}/git/blobs`], payload);
  treeEntries.push({ path: rel, mode: '100644', type: 'blob', sha: blob.sha });
  console.log(`  [+] ${rel} (${(buf.length / 1024).toFixed(1)} KB)`);
}

// 4. 创建 Tree / Commit 并更新 main 分支
const newTree = ghJson(['api', '-X', 'POST', `repos/${FULL}/git/trees`], {
  base_tree: baseTreeSha,
  tree: treeEntries
});

const newCommit = ghJson(['api', '-X', 'POST', `repos/${FULL}/git/commits`], {
  message: 'feat(v5): 保留V2高饱和宝石发光展板架构，全面去具象汉字，融合5套风格化插画+实时3D GLTF六旋翼+AIGC创作说明',
  tree: newTree.sha,
  parents: [parentSha]
});

ghJson(['api', '-X', 'PATCH', `repos/${FULL}/git/refs/heads/main`], {
  sha: newCommit.sha,
  force: false
});

console.log(`SUCCESS! Pushed commit ${newCommit.sha.slice(0, 7)} -> https://github.com/${FULL}`);

// 《瓶步青云》V2 无框高密度纯 SVG 数据可视化引擎
// 深度复刻并超越《四大发明》×《绿影浮生》核心图表语言：
// 1. 背景暗纹 CAD 工程蓝图罗盘（叠印于立体汉字立方体背后）
// 2. 360° 多环 21 齿皇冠瓶盖星盘极坐标雷达（含外延折线批注，零政区地图！）
// 3. 高密度多粒径泡沫气泡矩阵柱 + 平滑核密度分布曲线
// 4. 2.5D 轴测立体阶梯彩带柱图 + 偏心相切嵌套圆图
// 全部图表无死板外框直接生长在深色夜幕上，并支持鼠标悬浮遥测浮层 (data-tip)

const NS = 'http://www.w3.org/2000/svg';
const FONT_NUM = '"Bahnschrift","DIN Alternate","Consolas",monospace';
const FONT_CN = '"Microsoft YaHei UI","Microsoft YaHei","PingFang SC",sans-serif';

function el(tag, attrs = {}, text = null) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  if (text !== null) n.textContent = text;
  return n;
}

function makeSvg(w, h, cls = '') {
  const s = el('svg', { viewBox: `0 0 ${w} ${h}`, width: '100%', height: '100%' });
  if (cls) s.setAttribute('class', cls);
  return s;
}

// 精确生成 21 齿皇冠啤酒瓶盖闭合轮廓
function crownCapPath(cx, cy, outerR, teeth = 21, depth = 0.055) {
  const steps = teeth * 12;
  const innerR = outerR * (1 - depth);
  const midR = (outerR + innerR) / 2;
  const amp = (outerR - innerR) / 2;
  let d = '';
  for (let i = 0; i <= steps; i++) {
    const th = (i / steps) * Math.PI * 2 - Math.PI / 2;
    const w = Math.cos(th * teeth);
    const r = midR + amp * Math.sign(w) * Math.pow(Math.abs(w), 0.72);
    d += `${i === 0 ? 'M' : 'L'}${(cx + Math.cos(th) * r).toFixed(1)},${(cy + Math.sin(th) * r).toFixed(1)}`;
  }
  return `${d}Z`;
}

// 1. 背景暗纹 CAD 工程蓝图罗盘（渲染在 3D 立方体背后，12%-20% 精致暗纹）
export function renderBlueprintBackdrop(host, ch) {
  host.innerHTML = '';
  const W = 900;
  const H = 900;
  const cx = W / 2;
  const cy = H * 0.44;
  const svg = makeSvg(W, H);

  // 同心精密罗盘刻度圈
  [145, 225, 315, 375].forEach((r, idx) => {
    svg.appendChild(el('circle', {
      cx, cy, r,
      fill: 'none',
      stroke: idx % 2 === 0 ? ch.primary : ch.secondary,
      'stroke-opacity': idx === 2 ? 0.22 : 0.13,
      'stroke-width': idx === 2 ? 1.4 : 0.9,
      'stroke-dasharray': idx === 1 ? '6 5' : idx === 3 ? '2 7' : 'none'
    }));
  });

  // 21 齿皇冠瓶盖几何制图暗纹
  svg.appendChild(el('path', {
    d: crownCapPath(cx, cy, 290, 21, 0.045),
    fill: 'none',
    stroke: ch.primary,
    'stroke-opacity': 0.16,
    'stroke-width': 1.2
  }));

  // 48 根放射制图线
  for (let i = 0; i < 48; i++) {
    const th = (i / 48) * Math.PI * 2;
    const r0 = i % 4 === 0 ? 110 : 282;
    const r1 = i % 4 === 0 ? 395 : 315;
    svg.appendChild(el('line', {
      x1: cx + Math.cos(th) * r0, y1: cy + Math.sin(th) * r0,
      x2: cx + Math.cos(th) * r1, y2: cy + Math.sin(th) * r1,
      stroke: ch.primary,
      'stroke-opacity': i % 4 === 0 ? 0.14 : 0.09,
      'stroke-width': i % 4 === 0 ? 1.0 : 0.7
    }));
  }

  // 右下标志性扇形放射光芒线条（致敬《指南针》视觉立方体右侧放射光束）
  for (let i = 0; i < 16; i++) {
    const th = (-35 + i * 7.2) * Math.PI / 180;
    const len = 85 + (i % 3) * 32;
    svg.appendChild(el('line', {
      x1: cx + 220 + Math.cos(th) * 58,
      y1: cy + 170 + Math.sin(th) * 58,
      x2: cx + 220 + Math.cos(th) * (58 + len),
      y2: cy + 170 + Math.sin(th) * (58 + len),
      stroke: ch.secondary,
      'stroke-opacity': 0.2,
      'stroke-width': 2.2,
      'stroke-linecap': 'round'
    }));
  }

  host.appendChild(svg);
}

// 2. 右上：360° 多环 21 齿皇冠瓶盖星盘极坐标雷达（无外框，含放射引线微批注）
export function renderAstrolabePolar(host, ch, sim = null) {
  host.innerHTML = '';
  const W = 440;
  const H = 310;
  const cx = W / 2;
  const cy = H / 2 + 4;
  const R = 114;
  const svg = makeSvg(W, H);

  // 外层 21 齿皇冠瓶盖压边刻度环
  svg.appendChild(el('path', {
    d: crownCapPath(cx, cy, R + 12, 21, 0.055),
    fill: 'rgba(0,0,0,0.22)',
    stroke: ch.primary,
    'stroke-width': 1.6,
    'stroke-opacity': 0.85
  }));

  // 72 道细密星盘刻度
  for (let i = 0; i < 72; i++) {
    const th = (i / 72) * Math.PI * 2 - Math.PI / 2;
    const r0 = i % 6 === 0 ? R - 10 : R - 4;
    svg.appendChild(el('line', {
      x1: cx + Math.cos(th) * r0, y1: cy + Math.sin(th) * r0,
      x2: cx + Math.cos(th) * (R + 3), y2: cy + Math.sin(th) * (R + 3),
      stroke: i % 6 === 0 ? '#ffffff' : ch.primary,
      'stroke-opacity': i % 6 === 0 ? 0.72 : 0.35,
      'stroke-width': i % 6 === 0 ? 1.4 : 0.8
    }));
  }

  // 三层同心虚线轨道
  [0.36, 0.62, 0.84].forEach((f, idx) => {
    svg.appendChild(el('circle', {
      cx, cy, r: R * f,
      fill: 'none',
      stroke: ch.primary,
      'stroke-opacity': 0.25,
      'stroke-dasharray': idx === 1 ? '4 4' : '2 3'
    }));
  });

  // 极坐标扇区 / 多维包络连线（带 data-tip 交互）
  const items = ch.polarItems;
  const boost = sim ? 0.92 + sim.demandRatio * 0.08 : 1;
  const polyPts = [];

  items.forEach((it, idx) => {
    const th = ((it.angle - 90) * Math.PI) / 180;
    const val = Math.min(100, it.val * boost);
    const rr = R * 0.28 + R * 0.64 * (val / 100);
    const px = cx + Math.cos(th) * rr;
    const py = cy + Math.sin(th) * rr;
    polyPts.push(`${px.toFixed(1)},${py.toFixed(1)}`);

    // 放射能量针
    svg.appendChild(el('line', {
      x1: cx + Math.cos(th) * 32, y1: cy + Math.sin(th) * 32,
      x2: px, y2: py,
      stroke: idx % 2 === 0 ? ch.primary : ch.secondary,
      'stroke-width': 2.2,
      'stroke-opacity': 0.78
    }));

    const dot = el('circle', {
      cx: px, cy: py, r: 5,
      fill: idx % 2 === 0 ? ch.primary : ch.secondary,
      stroke: '#030809',
      'stroke-width': 1.5,
      'data-tip': `${it.label}｜指数 ${Math.round(val)}｜${it.note}`,
      style: 'cursor:pointer'
    });
    svg.appendChild(dot);

    // 精选 4 个点拉出简洁折线微批注（避开拥挤重叠）
    if (idx < 4 || items.length <= 5) {
      const lx = cx + Math.cos(th) * (R + 30);
      const ly = cy + Math.sin(th) * (R + 24);
      const isRight = Math.cos(th) >= 0;
      const ex = isRight ? lx + 28 : lx - 28;
      svg.appendChild(el('polyline', {
        points: `${px.toFixed(1)},${py.toFixed(1)} ${lx.toFixed(1)},${ly.toFixed(1)} ${ex.toFixed(1)},${ly.toFixed(1)}`,
        fill: 'none',
        stroke: ch.primary,
        'stroke-opacity': 0.52,
        'stroke-width': 0.9
      }));
      svg.appendChild(el('text', {
        x: isRight ? ex + 4 : ex - 4,
        y: ly + 4,
        fill: '#ffffff',
        'font-size': 11,
        'font-weight': 700,
        'font-family': FONT_CN,
        'text-anchor': isRight ? 'start' : 'end'
      }, `${it.label}`));
    }
  });

  // 半透明多边形包络
  svg.appendChild(el('polygon', {
    points: polyPts.join(' '),
    fill: ch.primary,
    'fill-opacity': 0.16,
    stroke: ch.secondary,
    'stroke-width': 1.6,
    'stroke-opacity': 0.85
  }));

  // 中心数值（加大圆环留白防触边）
  svg.appendChild(el('circle', { cx, cy, r: 40, fill: 'rgba(3,9,10,0.88)', stroke: ch.primary, 'stroke-width': 1.5 }));
  svg.appendChild(el('text', { x: cx, y: cy + 2, fill: ch.primary, 'font-size': 19, 'font-weight': 800, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, ch.polarCenter.value));
  svg.appendChild(el('text', { x: cx, y: cy + 17, fill: '#cbd5e1', 'font-size': 8.2, 'font-family': FONT_CN, 'text-anchor': 'middle' }, ch.polarCenter.label.slice(0, 7)));

  host.appendChild(svg);
}

// 3. 右下：高密度多粒径啤酒泡沫气泡矩阵柱 + 核密度分布曲线（对标《造纸术》《指南针》《火药》！）
export function renderBubbleMatrixChart(host, ch, sim = null) {
  host.innerHTML = '';
  const W = 440;
  const H = 228;
  const svg = makeSvg(W, H);
  const cols = ch.bubblesCols;
  const vals = ch.bubblesVals;
  const cnts = ch.bubblesCounts;
  const n = cols.length;
  const padL = 22;
  const padR = 20;
  const baseY = 178;
  const maxH = 132;
  const slot = (W - padL - padR) / n;

  // 标题行
  svg.appendChild(el('text', { x: 4, y: 16, fill: ch.primary, 'font-size': 11.5, 'font-weight': 700, 'font-family': FONT_CN }, ch.bubblesTitle));

  // 底基线
  svg.appendChild(el('line', { x1: padL - 6, y1: baseY, x2: W - padR + 6, y2: baseY, stroke: ch.primary, 'stroke-opacity': 0.45, 'stroke-width': 1.2 }));

  const curvePts = [];
  const scaleMod = sim ? 0.82 + sim.demandRatio * 0.22 : 1;

  cols.forEach((lbl, i) => {
    const cx = padL + i * slot + slot / 2;
    const v = Math.min(1, vals[i] * scaleMod);
    const colH = v * maxH;
    const layers = Math.max(4, Math.round(v * 14));

    // 多粒径泡沫气泡堆叠柱
    for (let k = 0; k < layers; k++) {
      const seed = Math.sin((i + 1) * 91.7 + (k + 1) * 17.3) * 43758.5453;
      const r1 = seed - Math.floor(seed);
      const seed2 = Math.sin((i + 3) * 31.1 + k * 47.9) * 43758.5453;
      const r2 = seed2 - Math.floor(seed2);
      const bx = cx + (r1 - 0.5) * (slot * 0.56);
      const by = baseY - 6 - (k / Math.max(1, layers - 1)) * colH;
      const rad = 2.6 + (1 - k / layers) * 4.4 + r2 * 1.8;
      const col = k % 3 === 0 ? ch.primary : k % 3 === 1 ? ch.secondary : '#fffdf7';
      svg.appendChild(el('circle', {
        cx: bx.toFixed(1),
        cy: by.toFixed(1),
        r: rad.toFixed(1),
        fill: col,
        'fill-opacity': (0.34 + r2 * 0.55).toFixed(2),
        'data-tip': `${lbl} 节点｜指标 ${cnts[i]}｜归一化密度 ${Math.round(v * 100)}%`,
        style: 'cursor:pointer'
      }));
    }

    // 下方极细渐变投影柱条
    svg.appendChild(el('rect', {
      x: cx - 5, y: baseY + 3, width: 10, height: Math.max(6, v * 26),
      fill: ch.primary, 'fill-opacity': 0.55, rx: 1.5
    }));
    svg.appendChild(el('text', { x: cx, y: H - 6, fill: '#cbd5e1', 'font-size': 9.8, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, lbl));
    svg.appendChild(el('text', { x: cx, y: baseY - colH - 9, fill: ch.secondary, 'font-size': 9.5, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, cnts[i]));
    curvePts.push([cx, baseY - colH]);
  });

  // 平滑密度包络线
  let pathD = '';
  curvePts.forEach(([x, y], i) => {
    if (i === 0) pathD += `M${x},${y}`;
    else {
      const [px, py] = curvePts[i - 1];
      const mx = (px + x) / 2;
      pathD += ` C${mx},${py} ${mx},${y} ${x},${y}`;
    }
  });
  svg.appendChild(el('path', { d: pathD, fill: 'none', stroke: '#ffffff', 'stroke-width': 1.3, 'stroke-opacity': 0.65, 'stroke-dasharray': '3 2' }));

  host.appendChild(svg);
}

// 4. 左上：2.5D 光谱胶囊柱阵（对标《印刷术》《指南针》左上角发光柱阵）
export function renderTopSpectrumBars(host, ch, sim = null) {
  host.innerHTML = '';
  const W = 400;
  const H = 104;
  const svg = makeSvg(W, H);
  const bars = 18;
  const gap = (W - 12) / bars;
  const load = sim ? 0.65 + sim.demandRatio * 0.4 : 0.92;

  for (let i = 0; i < bars; i++) {
    const wave = 0.28 + 0.62 * Math.abs(Math.sin(i * 0.52 + ch.id * 1.1));
    const bh = Math.min(72, Math.max(12, wave * 68 * load));
    const x = 6 + i * gap;
    const y = 78 - bh;
    const col = i % 3 === 0 ? ch.primary : i % 3 === 1 ? ch.secondary : ch.tertiary;
    svg.appendChild(el('rect', { x, y, width: gap * 0.52, height: bh, rx: 3, fill: col, 'fill-opacity': 0.72 }));
    svg.appendChild(el('rect', { x, y: y - 5, width: gap * 0.52, height: 3, rx: 1, fill: '#ffffff', 'fill-opacity': 0.7 }));
  }
  svg.appendChild(el('line', { x1: 4, y1: 82, x2: W - 4, y2: 82, stroke: ch.primary, 'stroke-opacity': 0.4 }));
  svg.appendChild(el('text', { x: 6, y: 98, fill: '#94a3b8', 'font-size': 10, 'font-family': FONT_NUM }, 'REAL-TIME TELEMETRY SPECTRUM · 实时低空遥测频谱'));
  host.appendChild(svg);
}

// 5. 左下：2.5D 轴测阶梯彩带图 + 偏心相切嵌套圆图（致敬《指南针》左下角神来之笔！）
export function renderRibbonAndNestedCircles(host, ch) {
  host.innerHTML = '';
  const W = 466;
  const H = 166;
  const svg = makeSvg(W, H);

  // 左半部：轴测立体阶梯彩带条
  const bars = ch.ribbonBars;
  bars.forEach((b, i) => {
    const x0 = 10 + i * 28;
    const h = 24 + (b.val / 100) * 84;
    const yTop = 130 - h;
    // 垂直立柱 + 右斜折带
    const d = `M${x0},130 L${x0},${yTop} L${x0 + 50},${yTop - 15} L${x0 + 50},${yTop - 3} L${x0 + 13},${yTop + 8} L${x0 + 13},130 Z`;
    svg.appendChild(el('path', {
      d,
      fill: b.color,
      'fill-opacity': 0.82,
      stroke: '#030809',
      'stroke-width': 0.7,
      'data-tip': `${b.label}｜指标 ${b.val}`,
      style: 'cursor:pointer'
    }));
    const shortLbl = /^\d{4}/.test(b.label)
      ? b.label.slice(0, 4)
      : b.label.split(' ')[0].slice(0, 3);
    svg.appendChild(el('text', {
      x: x0 + 6.5, y: 147 + (i % 2) * 11,
      fill: '#cbd5e1',
      'font-size': 8.4,
      'font-family': FONT_CN,
      'text-anchor': 'middle'
    }, shortLbl));
  });

  // 右半部：偏心相切嵌套同底圆图（4 层同切点圆，右侧留足 150px 文字空间防裁切）
  const baseCx = 252;
  const baseCy = 130;
  const maxR = 52;
  ch.nestedCircles.forEach((c, idx) => {
    const rr = (c.r / 100) * maxR;
    const cy = baseCy - rr;
    svg.appendChild(el('circle', {
      cx: baseCx, cy, r: rr,
      fill: c.color,
      'fill-opacity': idx === 0 ? 0.24 : 0.34,
      stroke: c.color,
      'stroke-width': 1.3,
      'data-tip': c.label,
      style: 'cursor:pointer'
    }));
    const ly = 42 + idx * 24;
    svg.appendChild(el('line', { x1: baseCx + rr * 0.72, y1: cy - rr * 0.2, x2: 312, y2: ly, stroke: c.color, 'stroke-opacity': 0.65, 'stroke-width': 0.9 }));
    svg.appendChild(el('text', { x: 318, y: ly + 4, fill: '#f1f5f9', 'font-size': 10.2, 'font-family': FONT_CN }, c.label));
  });

  host.appendChild(svg);
}

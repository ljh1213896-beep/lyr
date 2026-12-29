// 《瓶步青云》V5 高饱和发光宝石矢量图表库
// 复刻并精修 V2 广受认可的 5 大标志性图表：频谱条、21齿皇冠极坐标盘、等轴测堆叠柱、同心嵌套环、多层发光泡谱
// 全面修复小字重叠与文字截断（如 "19:30 干" → "19:30 干杯峰"）

import { TELEMETRY_SPECTRUM } from './data.js';

function el(tag, attrs = {}, parent = null) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  if (parent) parent.appendChild(node);
  return node;
}

function clear(host) {
  if (!host) return null;
  host.innerHTML = '';
  return host;
}

// 1. 中央英雄后方发光轨道工程蓝图背景
export function renderBlueprintBackdrop(host, ch) {
  if (!clear(host)) return;
  const svg = el('svg', { viewBox: '0 0 900 900', class: 'bp-svg' }, host);
  const defs = el('defs', {}, svg);
  const rg = el('radialGradient', { id: `bp-g-${ch.id}`, cx: '50%', cy: '50%', r: '50%' }, defs);
  el('stop', { offset: '0%', 'stop-color': ch.accent, 'stop-opacity': '0.24' }, rg);
  el('stop', { offset: '42%', 'stop-color': ch.accent, 'stop-opacity': '0.07' }, rg);
  el('stop', { offset: '100%', 'stop-color': '#000000', 'stop-opacity': '0' }, rg);

  el('circle', { cx: 450, cy: 450, r: 440, fill: `url(#bp-g-${ch.id})` }, svg);

  // 外圈同心轨道与 21 齿皇冠刻度
  [412, 368, 326, 260].forEach((r, idx) => {
    el('circle', {
      cx: 450, cy: 450, r, fill: 'none', stroke: ch.accent,
      'stroke-opacity': idx === 0 ? 0.22 : idx === 1 ? 0.3 : 0.14,
      'stroke-width': idx === 1 ? 1.4 : 0.9,
      'stroke-dasharray': idx === 2 ? '5 8' : idx === 0 ? '2 7' : 'none'
    }, svg);
  });

  // 72 细刻度 + 21 主齿位
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2 - Math.PI / 2;
    const major = i % 6 === 0;
    const r1 = major ? 356 : 363;
    const r2 = major ? 378 : 372;
    el('line', {
      x1: (450 + Math.cos(a) * r1).toFixed(1),
      y1: (450 + Math.sin(a) * r1).toFixed(1),
      x2: (450 + Math.cos(a) * r2).toFixed(1),
      y2: (450 + Math.sin(a) * r2).toFixed(1),
      stroke: major ? ch.secondary : ch.accent,
      'stroke-opacity': major ? 0.45 : 0.18,
      'stroke-width': major ? 1.4 : 0.8
    }, svg);
  }

  // 极细十字坐标轴
  el('line', { x1: 30, y1: 450, x2: 870, y2: 450, stroke: ch.accent, 'stroke-opacity': 0.12, 'stroke-width': 0.9 }, svg);
  el('line', { x1: 450, y1: 30, x2: 450, y2: 870, stroke: ch.accent, 'stroke-opacity': 0.12, 'stroke-width': 0.9 }, svg);

  // 右下侧装饰放射线束（复刻 V2/《四大发明》精致光线感）
  for (let k = 0; k < 10; k++) {
    const ang = -0.35 + k * 0.11;
    const len = 55 + (k % 3) * 28;
    el('line', {
      x1: (675 + Math.cos(ang) * 45).toFixed(1),
      y1: (660 + Math.sin(ang) * 45).toFixed(1),
      x2: (675 + Math.cos(ang) * (45 + len)).toFixed(1),
      y2: (660 + Math.sin(ang) * (45 + len)).toFixed(1),
      stroke: ch.secondary,
      'stroke-opacity': 0.28,
      'stroke-width': 1.1
    }, svg);
  }
}

// 2. 顶部左侧实时遥测发光频谱条
export function renderSpectrumBars(host, ch, sim) {
  if (!clear(host)) return;
  const W = 400, H = 58;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart-svg' }, host);
  const defs = el('defs', {}, svg);
  const gA = el('linearGradient', { id: `spec-a-${ch.id}`, x1: 0, y1: 1, x2: 0, y2: 0 }, defs);
  el('stop', { offset: '0%', 'stop-color': ch.accent, 'stop-opacity': '0.35' }, gA);
  el('stop', { offset: '100%', 'stop-color': ch.accent, 'stop-opacity': '0.98' }, gA);
  const gB = el('linearGradient', { id: `spec-b-${ch.id}`, x1: 0, y1: 1, x2: 0, y2: 0 }, defs);
  el('stop', { offset: '0%', 'stop-color': ch.secondary, 'stop-opacity': '0.3' }, gB);
  el('stop', { offset: '100%', 'stop-color': ch.secondary, 'stop-opacity': '0.98' }, gB);

  const count = TELEMETRY_SPECTRUM.length;
  const step = W / count;
  const mod = sim ? 0.8 + sim.demandRatio * 0.25 : 1;

  for (let i = 0; i < count; i++) {
    const val = Math.min(1, TELEMETRY_SPECTRUM[i] * mod * (0.86 + Math.sin((sim?.hour || 19.5) + i * 0.6) * 0.14));
    const bh = Math.max(8, val * (H - 12));
    const x = i * step + 3;
    const w = step - 6;
    const fill = i % 3 === 2 ? `url(#spec-b-${ch.id})` : `url(#spec-a-${ch.id})`;
    el('rect', { x: x.toFixed(1), y: (H - bh - 4).toFixed(1), width: w.toFixed(1), height: bh.toFixed(1), rx: 2.2, fill }, svg);
    el('rect', { x: x.toFixed(1), y: (H - bh - 4).toFixed(1), width: w.toFixed(1), height: 2.4, rx: 1, fill: '#F7F3EA', opacity: 0.72 }, svg);
  }
  el('line', { x1: 0, y1: H - 2, x2: W, y2: H - 2, stroke: ch.accent, 'stroke-opacity': 0.28, 'stroke-width': 0.8 }, svg);
}

// 3. 右侧 21 齿皇冠发光极坐标罗盘
export function renderPolarChart(host, ch, sim) {
  if (!clear(host)) return;
  const W = 400, H = 268, cx = 200, cy = 136;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart-svg' }, host);
  const defs = el('defs', {}, svg);
  const fg = el('radialGradient', { id: `pol-f-${ch.id}`, cx: '50%', cy: '50%', r: '50%' }, defs);
  el('stop', { offset: '0%', 'stop-color': ch.accent, 'stop-opacity': '0.32' }, fg);
  el('stop', { offset: '100%', 'stop-color': ch.secondary, 'stop-opacity': '0.08' }, fg);

  // 21 齿皇冠波形外环
  const outerR = 92;
  let ringD = '';
  for (let i = 0; i <= 126; i++) {
    const a = (i / 126) * Math.PI * 2 - Math.PI / 2;
    const wave = Math.sin(a * 21) * 4.2;
    const r = outerR + wave;
    ringD += `${i === 0 ? 'M' : 'L'}${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)} `;
  }
  el('path', { d: ringD + 'Z', fill: 'none', stroke: ch.accent, 'stroke-opacity': 0.55, 'stroke-width': 1.25 }, svg);

  [72, 54, 38].forEach((r, idx) => {
    el('circle', {
      cx, cy, r, fill: 'none', stroke: ch.accent,
      'stroke-opacity': idx === 0 ? 0.2 : 0.14,
      'stroke-width': 0.8, 'stroke-dasharray': idx === 1 ? '3 5' : 'none'
    }, svg);
  });

  // 内部数据多边形
  const n = ch.polarLabels.length;
  const vals = n === 6 ? [0.92, 0.84, 0.78, 0.88, 0.96, 0.75] : [0.96, 0.88, 0.82, 0.91, 0.85];
  const demandBoost = sim ? 0.9 + sim.demandRatio * 0.12 : 1;
  const pts = [];
  const pts2 = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const rv = Math.min(78, (28 + vals[i] * 48) * demandBoost);
    const rv2 = Math.min(74, 24 + vals[(i + 2) % n] * 38);
    pts.push([cx + Math.cos(a) * rv, cy + Math.sin(a) * rv]);
    pts2.push([cx + Math.cos(a) * rv2, cy + Math.sin(a) * rv2]);

    // 放射引线 + 标签
    const lx1 = cx + Math.cos(a) * 96;
    const ly1 = cy + Math.sin(a) * 96;
    const lx2 = cx + Math.cos(a) * 116;
    const ly2 = cy + Math.sin(a) * 116;
    el('line', { x1: lx1.toFixed(1), y1: ly1.toFixed(1), x2: lx2.toFixed(1), y2: ly2.toFixed(1), stroke: ch.accent, 'stroke-opacity': 0.45, 'stroke-width': 0.9 }, svg);
    const cos = Math.cos(a);
    const anchor = cos > 0.25 ? 'start' : cos < -0.25 ? 'end' : 'middle';
    const tx = cx + Math.cos(a) * 124;
    const ty = cy + Math.sin(a) * 124 + 4;
    const t = el('text', {
      x: tx.toFixed(1), y: ty.toFixed(1), fill: '#E8E4DA',
      'font-size': 11.5, 'font-weight': 600, 'text-anchor': anchor,
      'font-family': '"Microsoft YaHei UI", sans-serif'
    }, svg);
    t.textContent = ch.polarLabels[i];
  }

  el('polygon', {
    points: pts2.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' '),
    fill: ch.secondary, 'fill-opacity': 0.12, stroke: ch.secondary, 'stroke-width': 1.35, 'stroke-opacity': 0.85
  }, svg);
  el('polygon', {
    points: pts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' '),
    fill: `url(#pol-f-${ch.id})`, stroke: ch.accent, 'stroke-width': 1.9
  }, svg);
  pts.forEach((p, idx) => {
    const dot = el('circle', { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: 3.4, fill: ch.secondary, stroke: '#05080A', 'stroke-width': 1 }, svg);
    dot.setAttribute('data-tip', `${ch.polarLabels[idx]} · 动态响应 ${(vals[idx] * 100).toFixed(0)}%`);
  });

  // 中心数值圆核（完整显示标签不截断、不碰边！）
  el('circle', { cx, cy, r: 39, fill: '#050A0E', 'fill-opacity': 0.92, stroke: ch.accent, 'stroke-opacity': 0.78, 'stroke-width': 1.3 }, svg);
  const centerVal = ch.id === 4 && sim ? sim.ordersPerHour.toLocaleString() : ch.polarCenter.value;
  const centerSub = ch.id === 4 && sim ? `${sim.timeStr} 潮汐` : ch.polarCenter.label;
  const tv = el('text', {
    x: cx, y: cy + 2, fill: '#FFFFFF', 'font-size': centerVal.length > 5 ? 16 : 18.5,
    'font-weight': 800, 'text-anchor': 'middle', 'font-family': '"Bahnschrift", "Microsoft YaHei UI", sans-serif'
  }, svg);
  tv.textContent = centerVal;
  const ts = el('text', {
    x: cx, y: cy + 17, fill: ch.muted, 'font-size': 8.4,
    'text-anchor': 'middle', 'font-family': '"Microsoft YaHei UI", sans-serif'
  }, svg);
  ts.textContent = centerSub;
}

// 4. 左下角标志性组合图：等轴测立体折臂柱 + 同心嵌套环（严格零重叠排版）
export function renderIsoAndRings(host, ch) {
  if (!clear(host)) return;
  const W = 456, H = 152;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart-svg' }, host);

  // 左半：等轴测立体折臂柱（加宽柱距确保中文标签零碰撞）
  const bars = ch.isoBars || [];
  const maxV = Math.max(...bars.map((b) => b.v), 1);
  const bx0 = 22, baseY = 122, step = Math.min(40, 178 / Math.max(1, bars.length));
  bars.forEach((b, i) => {
    const h = 18 + (b.v / maxV) * 86;
    const x = bx0 + i * step;
    const topY = baseY - h;
    el('path', {
      d: `M${x},${baseY} L${x},${topY} L${x + 14},${topY - 8} L${x + 22},${topY - 4} L${x + 22},${topY + 4} L${x + 14},${topY} L${x + 8},${topY + 3} L${x + 8},${baseY} Z`,
      fill: b.c, 'fill-opacity': 0.88, stroke: '#04080B', 'stroke-width': 0.8
    }, svg);
    el('path', {
      d: `M${x},${topY} L${x + 14},${topY - 8} L${x + 22},${topY - 4} L${x + 8},${topY + 3} Z`,
      fill: '#FFFFFF', 'fill-opacity': 0.28
    }, svg);
    const lbl = el('text', {
      x: x + 4, y: baseY + 17, fill: '#B8C5CE', 'font-size': bars.length >= 5 ? 8.6 : 9.0,
      'text-anchor': 'middle', 'font-family': '"Microsoft YaHei UI", sans-serif'
    }, svg);
    lbl.textContent = b.lbl;
    const gTip = el('rect', { x: x - 2, y: topY - 10, width: 26, height: h + 12, fill: 'transparent' }, svg);
    gTip.setAttribute('data-tip', `${b.lbl}：${b.v}`);
  });

  // 右半：底切同心嵌套环 + 清晰对齐右侧标签
  const rcx = 262, rcy = 122;
  const maxR = 47;
  ch.nestedRings.forEach((ring, idx) => {
    const r = (ring.r / 100) * maxR;
    const cy = rcy - r;
    el('circle', {
      cx: rcx, cy, r, fill: ring.c, 'fill-opacity': 0.2 + idx * 0.06,
      stroke: ring.c, 'stroke-width': 1.25, 'stroke-opacity': 0.9
    }, svg);
    const ly = 32 + idx * 24;
    const anchorY = rcy - r * 2 + 4;
    el('polyline', {
      points: `${rcx + 2},${Math.max(14, anchorY)} ${rcx + 48},${ly} ${rcx + 62},${ly}`,
      fill: 'none', stroke: ring.c, 'stroke-opacity': 0.55, 'stroke-width': 0.85
    }, svg);
    el('circle', { cx: rcx + 62, cy: ly, r: 2.2, fill: ring.c }, svg);
    const txt = el('text', {
      x: rcx + 68, y: ly + 3.5, fill: '#DCE6EE', 'font-size': 10.5,
      'font-family': '"Microsoft YaHei UI", sans-serif'
    }, svg);
    txt.textContent = ring.label;
  });
}

// 5. 右下角标志性多层发光粒子波峰泡谱（复刻 V2/《四大发明》极具辨识度的发光散点波谱）
export function renderBubbleWave(host, ch) {
  if (!clear(host)) return;
  const W = 408, H = 166;
  const padL = 16, padR = 16, padT = 24, padB = 26;
  const plotW = W - padL - padR, plotH = H - padT - padB;
  const svg = el('svg', { viewBox: `0 0 ${W} ${H}`, class: 'chart-svg' }, host);

  const xs = ch.bubbleAxis || [];
  const ys = ch.bubblePeak || [];
  const lbls = ch.bubbleLabels || [];
  const maxY = Math.max(...ys, 1);
  const minY = Math.min(...ys, 0);
  const span = Math.max(1, maxY - minY * 0.72);
  const step = xs.length > 1 ? plotW / (xs.length - 1) : plotW;

  // 淡参考水平网格
  for (let g = 0; g <= 3; g++) {
    const gy = padT + (g / 3) * plotH;
    el('line', { x1: padL, y1: gy, x2: W - padR, y2: gy, stroke: ch.accent, 'stroke-opacity': 0.1, 'stroke-width': 0.7, 'stroke-dasharray': '2 4' }, svg);
  }

  const linePts = [];
  const colors = [ch.accent, ch.secondary, ch.tertiary || '#5CE2D6', '#F4F1EA'];
  xs.forEach((lab, i) => {
    const cx = padL + i * step;
    const norm = Math.max(0.18, (ys[i] - minY * 0.72) / span);
    const cy = padT + plotH * (1 - norm * 0.88);
    linePts.push(`${cx.toFixed(1)},${cy.toFixed(1)}`);

    // 底部虚柱 + 垂直彩色泡谱（确定性伪随机分布）
    el('line', { x1: cx, y1: padT + plotH, x2: cx, y2: cy, stroke: ch.accent, 'stroke-opacity': 0.16, 'stroke-width': 1 }, svg);
    const bubbles = 5 + Math.round(norm * 5);
    for (let b = 0; b < bubbles; b++) {
      const s1 = Math.sin((i + 1) * 12.9898 + (b + 1) * 78.233) * 43758.5453;
      const randX = (s1 - Math.floor(s1)) - 0.5;
      const by = padT + plotH - (b / Math.max(1, bubbles - 1)) * (padT + plotH - cy);
      const bx = cx + randX * 14;
      const r = 2.6 + ((b * 3 + i) % 4) * 0.9;
      el('circle', {
        cx: bx.toFixed(1), cy: by.toFixed(1), r: r.toFixed(1),
        fill: colors[(i + b) % colors.length], 'fill-opacity': (0.38 + (b / bubbles) * 0.55).toFixed(2)
      }, svg);
    }

    // 顶峰发光核 + 数值标注
    const pk = el('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: 4.1, fill: ch.secondary, stroke: '#05080A', 'stroke-width': 1 }, svg);
    pk.setAttribute('data-tip', `${lab}：${lbls[i]}`);
    const vt = el('text', {
      x: cx.toFixed(1), y: (cy - 9).toFixed(1), fill: '#FFF5DE', 'font-size': 9.2,
      'font-weight': 700, 'text-anchor': 'middle', 'font-family': '"Bahnschrift", sans-serif'
    }, svg);
    vt.textContent = lbls[i];

    const xt = el('text', {
      x: cx.toFixed(1), y: H - 7, fill: '#9CB0BE', 'font-size': 9.5,
      'text-anchor': 'middle', 'font-family': '"Bahnschrift", "Microsoft YaHei UI", sans-serif'
    }, svg);
    xt.textContent = lab;
  });

  el('polyline', {
    points: linePts.join(' '), fill: 'none', stroke: '#F7F3EA',
    'stroke-opacity': 0.55, 'stroke-width': 1.25, 'stroke-dasharray': '3 4'
  }, svg);
}

// 《瓶步青云》V4 A类竞赛典藏版纯矢量 SVG 图表引擎
// 原则：1) 每章采用最贴合物理本质的定制图型（彻底告别换色模板）；
//       2) 极简编辑美学：细线坐标、暖白文字、克制语义单强调色、充足留白；
//       3) 所有标签完整显示，零截断、零重叠！

import { CHART_DATA } from './data.js';

const NS = 'http://www.w3.org/2000/svg';
const FONT_NUM = '"Bahnschrift","DIN Alternate","Consolas",monospace';
const FONT_CN = '"Microsoft YaHei UI","Microsoft YaHei","PingFang SC",sans-serif';

function el(tag, attrs = {}, text = null) {
  const n = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v));
  if (text !== null) n.textContent = text;
  return n;
}

function makeSvg(w, h) {
  return el('svg', { viewBox: `0 0 ${w} ${h}`, width: '100%', height: '100%' });
}

// 21 齿皇冠瓶盖精密轮廓（仅作细线几何特征符号）
function crownPath(cx, cy, outerR, teeth = 21, depth = 0.045) {
  const steps = teeth * 10;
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

// 极淡背景工程制图罗盘（10%-14% 细线，克制衬托雕塑主体）
export function renderBlueprintBackdrop(host, ch) {
  host.innerHTML = '';
  const svg = makeSvg(900, 900);
  const cx = 450, cy = 440;
  [165, 255, 345].forEach((r, i) => {
    svg.appendChild(el('circle', {
      cx, cy, r, fill: 'none', stroke: i === 1 ? ch.accent : '#F3EFE6',
      'stroke-opacity': i === 1 ? 0.14 : 0.07, 'stroke-width': 0.9,
      'stroke-dasharray': i === 2 ? '2 7' : 'none'
    }));
  });
  svg.appendChild(el('path', {
    d: crownPath(cx, cy, 305, 21, 0.036), fill: 'none',
    stroke: ch.accent, 'stroke-opacity': 0.11, 'stroke-width': 1
  }));
  // 十字极细轴线
  svg.appendChild(el('line', { x1: 60, y1: cy, x2: 840, y2: cy, stroke: '#F3EFE6', 'stroke-opacity': 0.06, 'stroke-width': 0.8 }));
  svg.appendChild(el('line', { x1: cx, y1: 60, x2: cx, y2: 820, stroke: '#F3EFE6', 'stroke-opacity': 0.06, 'stroke-width': 0.8 }));
  host.appendChild(svg);
}

// =====================================================================
// 右上角：5 张完全不同的定制极坐标核心主图（零截断文字！）
// =====================================================================
export function renderPolarChart(host, ch, sim = null) {
  host.innerHTML = '';
  const W = 420, H = 310, cx = W / 2, cy = H / 2 + 2, R = 108;
  const svg = makeSvg(W, H);

  // 统一精密 21 齿极细外框建立系列识别
  svg.appendChild(el('path', {
    d: crownPath(cx, cy, R + 16, 21, 0.042),
    fill: 'none', stroke: ch.accent, 'stroke-opacity': 0.55, 'stroke-width': 1.2
  }));
  svg.appendChild(el('circle', { cx, cy, r: R + 4, fill: 'none', stroke: '#F3EFE6', 'stroke-opacity': 0.14, 'stroke-width': 0.8 }));

  if (ch.id === 0) {
    // 00：全域六维效能玫瑰环
    const items = CHART_DATA.overviewPolar;
    const innerR = 46, maxR = R - 2;
    items.forEach((it, i) => {
      const a0 = (i / 6) * Math.PI * 2 - Math.PI / 2 + 0.06;
      const a1 = ((i + 1) / 6) * Math.PI * 2 - Math.PI / 2 - 0.06;
      const rr = innerR + ((maxR - innerR) * it.val) / 100;
      const p = (r, a) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
      const [x0, y0] = p(innerR, a0), [x1, y1] = p(rr, a0), [x2, y2] = p(rr, a1), [x3, y3] = p(innerR, a1);
      svg.appendChild(el('path', {
        d: `M${x0},${y0} L${x1},${y1} A${rr},${rr} 0 0 1 ${x2},${y2} L${x3},${y3} A${innerR},${innerR} 0 0 0 ${x0},${y0} Z`,
        fill: i % 2 === 0 ? ch.accent : ch.secondary, 'fill-opacity': i % 2 === 0 ? 0.42 : 0.28,
        stroke: i % 2 === 0 ? ch.accent : ch.secondary, 'stroke-width': 1.2,
        'data-tip': `${it.label}：${it.val} 分`
      }));
      const mid = (a0 + a1) / 2;
      const [lx, ly] = p(R + 30, mid);
      svg.appendChild(el('text', { x: lx, y: ly + 4, fill: '#F3EFE6', 'font-size': 10.5, 'font-family': FONT_CN, 'text-anchor': 'middle' }, `${it.label} ${it.val}`));
    });
  } else if (ch.id === 1) {
    // 01：五维原浆风味活性雷达对比
    const { axes, drone, bag, box } = CHART_DATA.bottleRadar;
    [0.33, 0.66, 1].forEach((f) => {
      const pts = axes.map((_, i) => {
        const th = (i / 5) * Math.PI * 2 - Math.PI / 2;
        return `${cx + Math.cos(th) * R * 0.9 * f},${cy + Math.sin(th) * R * 0.9 * f}`;
      }).join(' ');
      svg.appendChild(el('polygon', { points: pts, fill: 'none', stroke: '#F3EFE6', 'stroke-opacity': 0.14 }));
    });
    axes.forEach((lbl, i) => {
      const th = (i / 5) * Math.PI * 2 - Math.PI / 2;
      const [lx, ly] = [cx + Math.cos(th) * (R + 28), cy + Math.sin(th) * (R + 22)];
      svg.appendChild(el('text', { x: lx, y: ly + 4, fill: '#F3EFE6', 'font-size': 11, 'font-family': FONT_CN, 'text-anchor': 'middle' }, lbl));
    });
    const drawPoly = (arr, col, op, dash = '') => {
      const pts = arr.map((v, i) => {
        const th = (i / 5) * Math.PI * 2 - Math.PI / 2;
        return `${cx + Math.cos(th) * R * 0.9 * (v / 100)},${cy + Math.sin(th) * R * 0.9 * (v / 100)}`;
      }).join(' ');
      svg.appendChild(el('polygon', { points: pts, fill: col, 'fill-opacity': op, stroke: col, 'stroke-width': 1.6, 'stroke-dasharray': dash }));
    };
    drawPoly(box, '#7B9087', 0.08, '3 3');
    drawPoly(bag, ch.secondary, 0.12, '5 3');
    drawPoly(drone, ch.accent, 0.28);
  } else if (ch.id === 2) {
    // 02：6 分钟等时可达域靶盘
    [0.25, 0.5, 0.75, 1].forEach((f, idx) => {
      svg.appendChild(el('circle', { cx, cy, r: R * f, fill: 'none', stroke: ch.accent, 'stroke-opacity': 0.24, 'stroke-dasharray': idx < 3 ? '3 4' : 'none' }));
      if (idx > 0) {
        const a = (155 * Math.PI) / 180;
        svg.appendChild(el('text', { x: cx + Math.cos(a) * R * f - 4, y: cy + Math.sin(a) * R * f + 12, fill: ch.muted, 'font-size': 9.5, 'font-family': FONT_NUM, 'text-anchor': 'end' }, `${(3.2 * f).toFixed(1)}k`));
      }
    });
    svg.appendChild(el('circle', { cx, cy, r: R * 0.1, fill: 'rgba(212,109,83,0.75)', stroke: '#D46D53', 'stroke-width': 1.4 }));
    svg.appendChild(el('text', { x: cx, y: cy + 24, fill: '#E59A87', 'font-size': 9.5, 'font-family': FONT_CN, 'text-anchor': 'middle' }, '地面仅 320m'));
    CHART_DATA.stepHubs.slice(0, 8).forEach((h, i) => {
      const th = (i / 8) * Math.PI * 2 - Math.PI / 2 + 0.2;
      const rr = (h.dist / 3.2) * R;
      const [hx, hy] = [cx + Math.cos(th) * rr, cy + Math.sin(th) * rr];
      svg.appendChild(el('line', { x1: cx, y1: cy, x2: hx, y2: hy, stroke: ch.secondary, 'stroke-opacity': 0.35, 'stroke-width': 0.9 }));
      svg.appendChild(el('circle', { cx: hx, cy: hy, r: 4, fill: ch.secondary, 'data-tip': `${h.id} · ${h.dist}km · ${h.rate}单/h` }));
    });
  } else if (ch.id === 3) {
    // 03：真·16 方位青岛夏季海风玫瑰图
    const data = CHART_DATA.windRose;
    const step = (Math.PI * 2) / 16;
    const maxTot = 20;
    const inR = 26;
    [5, 10, 15].forEach((v) => {
      svg.appendChild(el('circle', { cx, cy, r: inR + ((R - inR) * v) / maxTot, fill: 'none', stroke: '#F3EFE6', 'stroke-opacity': 0.12 }));
    });
    data.forEach((d, i) => {
      const aC = i * step - Math.PI / 2;
      const a0 = aC - step * 0.38, a1 = aC + step * 0.38;
      const sl = (r0, r1, col, op) => {
        const p = (r, a) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
        const [x0, y0] = p(r0, a0), [x1, y1] = p(r1, a0), [x2, y2] = p(r1, a1), [x3, y3] = p(r0, a1);
        svg.appendChild(el('path', { d: `M${x0},${y0} L${x1},${y1} A${r1},${r1} 0 0 1 ${x2},${y2} L${x3},${y3} A${r0},${r0} 0 0 0 ${x0},${y0} Z`, fill: col, 'fill-opacity': op }));
      };
      const ra = inR + ((R - inR) * d.a) / maxTot;
      const rb = ra + ((R - inR) * d.b) / maxTot;
      const rc = rb + ((R - inR) * d.c) / maxTot;
      sl(inR, ra, '#4B7485', 0.55);
      sl(ra, rb, ch.accent, 0.72);
      if (d.c > 0.2) sl(rb, rc, ch.secondary, 0.92);
      if (i % 2 === 0) {
        svg.appendChild(el('text', { x: cx + Math.cos(aC) * (R + 28), y: cy + Math.sin(aC) * (R + 26) + 4, fill: d.d === 'SE' ? ch.secondary : '#94A3B8', 'font-size': 10, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, d.d));
      }
    });
  } else {
    // 04：真·24 小时微醺潮汐耦合圆钟（完整标签零截断！）
    const hrs = CHART_DATA.cloudHourly;
    const inR = 48, maxR = R - 2;
    const boost = sim ? 0.9 + sim.demandRatio * 0.12 : 1;
    hrs.forEach((v, h) => {
      const a = (h / 24) * Math.PI * 2 - Math.PI / 2;
      const rOut = inR + ((maxR - inR) * Math.min(2000, v * boost)) / 2050;
      const peak = h === 19 || h === 20 || h === 21;
      svg.appendChild(el('line', {
        x1: cx + Math.cos(a) * inR, y1: cy + Math.sin(a) * inR,
        x2: cx + Math.cos(a) * rOut, y2: cy + Math.sin(a) * rOut,
        stroke: peak ? ch.secondary : h >= 17 ? ch.accent : '#5B6770',
        'stroke-width': peak ? 6.5 : 4.2, 'stroke-linecap': 'round',
        'data-tip': `${String(h).padStart(2, '0')}:00 · ${v} 单/h`
      }));
      if (h % 3 === 0) {
        svg.appendChild(el('text', {
          x: cx + Math.cos(a) * (R + 29), y: cy + Math.sin(a) * (R + 28) + 4,
          fill: peak ? ch.secondary : '#94A3B8', 'font-size': 10, 'font-family': FONT_NUM, 'text-anchor': 'middle'
        }, `${String(h).padStart(2, '0')}h`));
      }
    });
  }

  // 中心数字徽章（增大半径 & 完整显示标签，绝不截断！）
  if (ch.id !== 2) {
    svg.appendChild(el('circle', { cx, cy, r: ch.id === 3 ? 25 : 40, fill: ch.bgTop, stroke: ch.accent, 'stroke-opacity': 0.55, 'stroke-width': 1 }));
    svg.appendChild(el('text', { x: cx, y: cy + (ch.id === 3 ? 5 : 1), fill: ch.accent, 'font-size': ch.id === 3 ? 14 : 20, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, ch.polarCenter.value));
    if (ch.id !== 3) {
      svg.appendChild(el('text', { x: cx, y: cy + 17, fill: '#B6C0C8', 'font-size': 9.5, 'font-family': FONT_CN, 'text-anchor': 'middle' }, ch.polarCenter.label));
    }
  }
  host.appendChild(svg);
}

// =====================================================================
// 底部/两侧：10 组完全不同的定制信息图表（无框极简编辑风）
// =====================================================================
export function renderChapterCharts(leftHost, rightHost, ch) {
  leftHost.innerHTML = '';
  rightHost.innerHTML = '';
  const W = 720, H = 400;

  if (ch.id === 0) {
    // 左：1903–2030 四代追鲜演进时间轴
    const sL = makeSvg(W, H);
    const eras = CHART_DATA.overviewEras;
    const baseY = 292;
    sL.appendChild(el('line', { x1: 48, y1: baseY, x2: W - 48, y2: baseY, stroke: '#F3EFE6', 'stroke-opacity': 0.28, 'stroke-width': 1.2 }));
    sL.appendChild(el('text', { x: 48, y: 26, fill: ch.muted, 'font-size': 12.5, 'font-family': FONT_CN }, '鲜度保持率 (%) · 上方圆弧映射追鲜覆盖半径 (km)'));

    eras.forEach((e, i) => {
      const x = 112 + i * 165;
      const bh = (e.fresh / 100) * 145;
      const isLast = i === 3;
      const col = isLast ? ch.accent : i === 1 ? ch.secondary : i === 2 ? '#D46D53' : '#64748B';
      // 半径圆圈（远离柱顶）
      const rr = 12 + e.radius * 3.8;
      sL.appendChild(el('circle', { cx: x, cy: 78, r: rr, fill: col, 'fill-opacity': 0.16, stroke: col, 'stroke-width': 1.4, 'stroke-dasharray': isLast ? 'none' : '3 3' }));
      sL.appendChild(el('text', { x, y: 82, fill: '#F3EFE6', 'font-size': 11.5, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, `${e.radius}km`));
      // 鲜度柱
      sL.appendChild(el('rect', { x: x - 26, y: baseY - bh, width: 52, height: bh, fill: col, 'fill-opacity': isLast ? 0.85 : 0.34, stroke: col, 'stroke-width': 1.2 }));
      sL.appendChild(el('text', { x, y: baseY - bh - 10, fill: isLast ? ch.accent : '#F3EFE6', 'font-size': 18, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, `${e.fresh}%`));
      sL.appendChild(el('text', { x, y: baseY + 26, fill: '#F3EFE6', 'font-size': 17, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, e.year));
      sL.appendChild(el('text', { x, y: baseY + 48, fill: col, 'font-size': 13.5, 'font-family': FONT_CN, 'text-anchor': 'middle' }, e.era));
      sL.appendChild(el('text', { x, y: baseY + 69, fill: ch.muted, 'font-size': 12.5, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, `耗时 ${e.time} min`));
    });
    leftHost.appendChild(sL);

    // 右：丝滑桑基流向图
    const sR = makeSvg(W, H);
    const { nodes, links } = CHART_DATA.overviewSankey;
    const colX = [24, 280, 536], nw = 160;
    const map = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const outO = {}, inO = {};
    nodes.forEach((n) => { outO[n.id] = 0; inO[n.id] = 0; });

    links.forEach((lk) => {
      const a = map[lk.from], b = map[lk.to];
      const ah = a.h * (H - 44) * lk.w;
      const bh = Math.min(ah, b.h * (H - 44) * 0.44);
      const y0 = 22 + a.y * (H - 44) + outO[a.id] + ah / 2;
      const y1 = 22 + b.y * (H - 44) + inO[b.id] + bh / 2;
      outO[a.id] += ah;
      inO[b.id] += bh * 0.9;
      const x0 = colX[a.col] + nw, x1 = colX[b.col], mx = (x0 + x1) / 2;
      sR.appendChild(el('path', {
        d: `M${x0},${y0} C${mx},${y0} ${mx},${y1} ${x1},${y1}`,
        fill: 'none', stroke: a.accent ? ch.accent : ch.secondary,
        'stroke-width': Math.max(3, ah * 0.66), 'stroke-opacity': 0.24
      }));
    });
    nodes.forEach((n) => {
      const x = colX[n.col], y = 22 + n.y * (H - 44), h = n.h * (H - 44);
      const col = n.accent ? ch.accent : ch.secondary;
      sR.appendChild(el('rect', { x, y, width: nw, height: h, fill: 'rgba(11,16,21,0.9)', stroke: col, 'stroke-opacity': 0.72, 'stroke-width': 1.2 }));
      sR.appendChild(el('rect', { x, y, width: 4, height: h, fill: col }));
      sR.appendChild(el('text', { x: x + 14, y: y + h / 2 - 4, fill: '#F3EFE6', 'font-size': 14, 'font-weight': 700, 'font-family': FONT_CN }, n.label));
      sR.appendChild(el('text', { x: x + 14, y: y + h / 2 + 15, fill: ch.muted, 'font-size': 12, 'font-family': FONT_NUM }, n.sub));
    });
    rightHost.appendChild(sR);
  } else if (ch.id === 1) {
    // 左：0–60min 温升与泡沫衰减双轴曲线
    const sL = makeSvg(W, H);
    const { t, dTemp, bTemp, dFoam, bFoam } = CHART_DATA.bottleDecay;
    const pL = 56, pR = 56, pT = 46, pB = 52, gw = W - pL - pR, gh = H - pT - pB;
    const sx = (v) => pL + (v / 60) * gw;
    const syT = (v) => pT + gh - (v / 24) * gh;
    const syF = (v) => pT + gh - (v / 105) * gh;

    sL.appendChild(el('rect', { x: sx(0), y: pT, width: sx(6) - sx(0), height: gh, fill: ch.accent, 'fill-opacity': 0.14 }));
    sL.appendChild(el('text', { x: sx(6) + 8, y: pT + gh - 16, fill: ch.accent, 'font-size': 12, 'font-family': FONT_CN }, '← 0–6 min 低空黄金锁鲜区'));

    [0, 6, 12, 18, 24].forEach((v) => {
      sL.appendChild(el('line', { x1: pL, y1: syT(v), x2: pL + gw, y2: syT(v), stroke: '#F3EFE6', 'stroke-opacity': 0.1 }));
      sL.appendChild(el('text', { x: pL - 10, y: syT(v) + 4, fill: ch.accent, 'font-size': 11.5, 'font-family': FONT_NUM, 'text-anchor': 'end' }, `${v}°C`));
    });
    [0, 50, 100].forEach((v) => {
      sL.appendChild(el('text', { x: pL + gw + 10, y: syF(v) + 4, fill: ch.secondary, 'font-size': 11.5, 'font-family': FONT_NUM }, `${v}%`));
    });
    t.forEach((v) => sL.appendChild(el('text', { x: sx(v), y: pT + gh + 22, fill: ch.muted, 'font-size': 11.5, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, `${v}m`)));

    const line = (arr, yFn, col, da = '') => {
      const d = arr.map((v, i) => `${i === 0 ? 'M' : 'L'}${sx(t[i])},${yFn(v)}`).join(' ');
      sL.appendChild(el('path', { d, fill: 'none', stroke: col, 'stroke-width': 2.4, 'stroke-dasharray': da }));
    };
    line(bTemp, syT, '#D46D53', '5 4');
    line(dTemp, syT, ch.accent);
    line(bFoam, syF, '#7B9087', '4 4');
    line(dFoam, syF, ch.secondary);

    sL.appendChild(el('circle', { cx: sx(15), cy: syF(68.5), r: 4.5, fill: '#D46D53' }));
    sL.appendChild(el('text', { x: sx(15) + 8, y: syF(68.5) - 6, fill: '#E59A87', 'font-size': 11.5, 'font-family': FONT_CN }, '15m 消泡失活拐点'));
    sL.appendChild(el('text', { x: pL, y: 20, fill: '#F3EFE6', 'font-size': 11.5, 'font-family': FONT_CN }, '━━ 低空酒温/活性    ╌╌ 散啤袋酒温/泡沫衰减'));
    leftHost.appendChild(sL);

    // 右：2.80kg 冷链空投舱质量分解
    const sR = makeSvg(W, H);
    let xx = 20;
    const tw = W - 40;
    const cols = [ch.accent, '#5C9AB5', ch.secondary, '#7B9087'];
    CHART_DATA.bottleMass.forEach((m, i) => {
      const w = (m.pct / 100) * tw;
      sR.appendChild(el('rect', { x: xx, y: 24, width: w - 3, height: 42, fill: cols[i], 'fill-opacity': i === 0 ? 0.85 : 0.65 }));
      sR.appendChild(el('text', { x: xx + w / 2, y: 51, fill: '#060A08', 'font-size': m.pct > 10 ? 16 : 13, 'font-weight': 800, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, `${m.pct}%`));
      xx += w;
    });
    CHART_DATA.bottleMass.forEach((m, i) => {
      const y = 104 + i * 72;
      sR.appendChild(el('text', { x: 20, y: y + 18, fill: '#F3EFE6', 'font-size': 16, 'font-weight': 600, 'font-family': FONT_CN }, m.name));
      sR.appendChild(el('text', { x: W - 20, y: y + 18, fill: cols[i], 'font-size': 17, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'end' }, `${m.kg.toFixed(2)} kg`));
      sR.appendChild(el('rect', { x: 20, y: y + 29, width: tw, height: 9, fill: 'rgba(243,239,230,0.08)' }));
      sR.appendChild(el('rect', { x: 20, y: y + 29, width: (m.pct / 100) * tw, height: 9, fill: cols[i] }));
      sR.appendChild(el('text', { x: 20, y: y + 56, fill: ch.muted, 'font-size': 12.5, 'font-family': FONT_CN }, m.note));
    });
    rightHost.appendChild(sR);
  } else if (ch.id === 2) {
    // 左：348s 瀑布甘特图 vs 地面 46 min
    const sL = makeSvg(W, H);
    const pL = 172, gw = W - pL - 36;
    const sx = (s) => pL + (s / 360) * gw;
    [0, 60, 120, 180, 240, 300, 360].forEach((v) => {
      sL.appendChild(el('line', { x1: sx(v), y1: 28, x2: sx(v), y2: 274, stroke: '#F3EFE6', 'stroke-opacity': 0.09 }));
      sL.appendChild(el('text', { x: sx(v), y: 294, fill: ch.muted, 'font-size': 11.5, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, `${v}s`));
    });
    CHART_DATA.stepWaterfall.forEach((st, i) => {
      const y = 38 + i * 47;
      sL.appendChild(el('text', { x: pL - 12, y: y + 20, fill: '#F3EFE6', 'font-size': 14, 'font-family': FONT_CN, 'text-anchor': 'end' }, st.phase));
      const bw = Math.max(14, sx(st.start + st.dur) - sx(st.start));
      sL.appendChild(el('rect', { x: sx(st.start), y: y + 2, width: bw, height: 26, fill: i === 2 ? ch.accent : ch.secondary, 'fill-opacity': i === 2 ? 0.85 : 0.65 }));
      sL.appendChild(el('text', { x: bw > 60 ? sx(st.start) + bw / 2 : sx(st.start) + bw + 8, y: y + 20, fill: bw > 60 ? '#060A0F' : '#F3EFE6', 'font-size': 12.5, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': bw > 60 ? 'middle' : 'start' }, `${st.dur}s`));
    });
    sL.appendChild(el('text', { x: 20, y: 338, fill: ch.accent, 'font-size': 14, 'font-weight': 700, 'font-family': FONT_CN }, '低空直达总计'));
    sL.appendChild(el('rect', { x: 172, y: 322, width: 64, height: 20, fill: ch.accent }));
    sL.appendChild(el('text', { x: 248, y: 337, fill: ch.accent, 'font-size': 14.5, 'font-weight': 700, 'font-family': FONT_NUM }, '5.8 min (348s) · 提速 7.9×'));

    sL.appendChild(el('text', { x: 20, y: 374, fill: '#D46D53', 'font-size': 14, 'font-weight': 700, 'font-family': FONT_CN }, '地面高峰梗阻'));
    sL.appendChild(el('rect', { x: 172, y: 358, width: 510, height: 20, fill: '#D46D53', 'fill-opacity': 0.72 }));
    sL.appendChild(el('text', { x: 672, y: 373, fill: '#F3EFE6', 'font-size': 13, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'end' }, '46 min (2,760s)'));
    leftHost.appendChild(sL);

    // 右：12 座沙滩微枢纽泡沫散点图
    const sR = makeSvg(W, H);
    const pLR = 58, pTR = 34, gwr = W - pLR - 30, ghr = H - pTR - 54;
    const sxH = (d) => pLR + ((d - 0.6) / 2.8) * gwr;
    const syH = (r) => pTR + ghr - ((r - 60) / 128) * ghr;
    const gCol = { '核心': ch.secondary, '主轴': ch.accent, '滨海': '#4EA889' };
    [80, 110, 140, 170].forEach((v) => {
      sR.appendChild(el('line', { x1: pLR, y1: syH(v), x2: pLR + gwr, y2: syH(v), stroke: '#F3EFE6', 'stroke-opacity': 0.1 }));
      sR.appendChild(el('text', { x: pLR - 10, y: syH(v) + 4, fill: ch.muted, 'font-size': 11.5, 'font-family': FONT_NUM, 'text-anchor': 'end' }, `${v}`));
    });
    [1.0, 1.5, 2.0, 2.5, 3.0].forEach((d) => sR.appendChild(el('text', { x: sxH(d), y: pTR + ghr + 22, fill: ch.muted, 'font-size': 11.5, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, `${d.toFixed(1)}km`)));
    CHART_DATA.stepHubs.forEach((h) => {
      const col = gCol[h.g];
      sR.appendChild(el('circle', { cx: sxH(h.dist), cy: syH(h.rate), r: 9 + (h.cap - 18) * 1.1, fill: col, 'fill-opacity': 0.25, stroke: col, 'stroke-width': 1.5, 'data-tip': `${h.id} (${h.g}) · ${h.dist}km · ${h.rate}单/h` }));
      sR.appendChild(el('text', { x: sxH(h.dist), y: syH(h.rate) + 4, fill: '#F3EFE6', 'font-size': 10, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, h.id));
    });
    rightHost.appendChild(sR);
  } else if (ch.id === 3) {
    // 左：0–300m 垂直空域分层流量与声学剖面
    const sL = makeSvg(W, H);
    CHART_DATA.airLayers.forEach((l, i) => {
      const y = 26 + i * 92;
      const col = i === 1 ? ch.accent : i === 0 ? ch.secondary : i === 3 ? '#B86452' : '#5B6770';
      sL.appendChild(el('line', { x1: 18, y1: y + 76, x2: W - 18, y2: y + 76, stroke: '#F3EFE6', 'stroke-opacity': 0.14 }));
      sL.appendChild(el('text', { x: 20, y: y + 28, fill: col, 'font-size': 16.5, 'font-weight': 700, 'font-family': FONT_NUM }, l.band));
      sL.appendChild(el('text', { x: 20, y: y + 54, fill: '#F3EFE6', 'font-size': 14.5, 'font-family': FONT_CN }, l.name));
      sL.appendChild(el('rect', { x: 248, y: y + 24, width: 280, height: 14, fill: 'rgba(243,239,230,0.08)' }));
      sL.appendChild(el('rect', { x: 248, y: y + 24, width: (l.flow / 80) * 280, height: 14, fill: col }));
      sL.appendChild(el('text', { x: 256 + (l.flow / 80) * 280, y: y + 36, fill: '#F3EFE6', 'font-size': 13, 'font-weight': 700, 'font-family': FONT_NUM }, `${l.flow}%`));
      sL.appendChild(el('text', { x: 248, y: y + 58, fill: ch.muted, 'font-size': 12, 'font-family': FONT_CN }, l.note));
      sL.appendChild(el('text', { x: W - 20, y: y + 40, fill: l.db <= 50 ? ch.accent : '#F3EFE6', 'font-size': 26, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'end' }, `${l.db} dB`));
    });
    leftHost.appendChild(sL);

    // 右：四源传感器卡尔曼融合避障置信度矩阵
    const sR = makeSvg(W, H);
    const { rows, cols, vals } = CHART_DATA.sensorMatrix;
    const pLR = 128, pTR = 44, cw = (W - pLR - 16) / cols.length, rh = (H - pTR - 28) / rows.length;
    cols.forEach((c, ci) => sR.appendChild(el('text', { x: pLR + ci * cw + cw / 2, y: 26, fill: ci === 4 ? ch.secondary : '#F3EFE6', 'font-size': 13, 'font-weight': 700, 'font-family': FONT_CN, 'text-anchor': 'middle' }, c)));
    rows.forEach((r, ri) => {
      sR.appendChild(el('text', { x: pLR - 12, y: pTR + ri * rh + rh / 2 + 5, fill: '#F3EFE6', 'font-size': 13.5, 'font-family': FONT_CN, 'text-anchor': 'end' }, r));
      vals[ri].forEach((v, ci) => {
        const x = pLR + ci * cw + 3, y = pTR + ri * rh + 3, n = Math.max(0, Math.min(1, (v - 88) / 12));
        const fill = ci === 4 ? `rgba(223,180,104,${(0.24 + n * 0.56).toFixed(2)})` : `rgba(120,180,206,${(0.12 + n * 0.5).toFixed(2)})`;
        sR.appendChild(el('rect', { x, y, width: cw - 6, height: rh - 6, fill, stroke: ci === 4 ? ch.secondary : 'rgba(243,239,230,0.12)', 'stroke-width': ci === 4 ? 1.4 : 0.8 }));
        sR.appendChild(el('text', { x: x + (cw - 6) / 2, y: y + (rh - 6) / 2 + 5, fill: '#F3EFE6', 'font-size': 15.5, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, `${v.toFixed(1)}%`));
      });
    });
    rightHost.appendChild(sR);
  } else {
    // 04 左：2027–2030 吞吐演进与减碳双轴图（零重叠）
    const sL = makeSvg(W, H);
    const data = CHART_DATA.cloudYearly;
    const pL = 56, pR = 56, pT = 46, pB = 60, gw = W - pL - pR, gh = H - pT - pB, slot = gw / 4;
    [0, 4000, 8000, 12000, 16000].forEach((v) => {
      const y = pT + gh - (v / 16000) * gh;
      sL.appendChild(el('line', { x1: pL, y1: y, x2: pL + gw, y2: y, stroke: '#F3EFE6', 'stroke-opacity': 0.1 }));
      sL.appendChild(el('text', { x: pL - 8, y: y + 4, fill: ch.muted, 'font-size': 11.5, 'font-family': FONT_NUM, 'text-anchor': 'end' }, v === 0 ? '0' : `${v / 1000}k`));
    });
    let ld = '';
    data.forEach((d, i) => {
      const cx = pL + i * slot + slot / 2;
      const bh = (d.o / 16000) * gh;
      sL.appendChild(el('rect', { x: cx - 38, y: pT + gh - bh, width: 76, height: bh, fill: i === 3 ? ch.accent : ch.secondary, 'fill-opacity': i === 3 ? 0.85 : 0.36, stroke: i === 3 ? ch.accent : ch.secondary, 'stroke-width': 1.2 }));
      sL.appendChild(el('text', { x: cx, y: pT + gh - bh - 10, fill: '#F3EFE6', 'font-size': 16, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, d.o.toLocaleString()));
      sL.appendChild(el('text', { x: cx, y: pT + gh + 24, fill: '#F3EFE6', 'font-size': 17, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, d.y));
      sL.appendChild(el('text', { x: cx, y: pT + gh + 44, fill: ch.muted, 'font-size': 11.5, 'font-family': FONT_CN, 'text-anchor': 'middle' }, d.f));
      const ly = pT + gh - (d.c / 100) * gh;
      ld += `${i === 0 ? 'M' : 'L'}${cx},${ly} `;
    });
    sL.appendChild(el('path', { d: ld, fill: 'none', stroke: '#F3EFE6', 'stroke-width': 2.2 }));
    data.forEach((d, i) => {
      const cx = pL + i * slot + slot / 2;
      const ly = pT + gh - (d.c / 100) * gh;
      sL.appendChild(el('circle', { cx, cy: ly, r: 5, fill: ch.bgTop, stroke: '#F3EFE6', 'stroke-width': 2 }));
      sL.appendChild(el('text', { x: cx, y: ly + 22, fill: ch.accent, 'font-size': 12.5, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, `${d.c}t`));
    });
    sL.appendChild(el('text', { x: pL, y: 20, fill: '#F3EFE6', 'font-size': 12, 'font-family': FONT_CN }, '■ 柱体：单夜订单 (单/夜)    ━━ 折线：单季累计减碳 (吨 CO₂)'));
    leftHost.appendChild(sL);

    // 右：4.6× 跨时段复用矩阵
    const sR = makeSvg(W, H);
    let xx = 20;
    const tw = W - 40;
    const cols = [ch.accent, ch.secondary, '#5C9AB5', '#4EA889'];
    CHART_DATA.cloudReuse.forEach((it, i) => {
      const w = (it.share / 100) * tw;
      sR.appendChild(el('rect', { x: xx, y: 24, width: w - 3, height: 38, fill: cols[i], 'fill-opacity': 0.8 }));
      sR.appendChild(el('text', { x: xx + w / 2, y: 49, fill: '#0B0808', 'font-size': 15.5, 'font-weight': 800, 'font-family': FONT_NUM, 'text-anchor': 'middle' }, `${it.share}%`));
      xx += w;
    });
    CHART_DATA.cloudReuse.forEach((it, i) => {
      const y = 96 + i * 74;
      sR.appendChild(el('line', { x1: 20, y1: y + 58, x2: W - 20, y2: y + 58, stroke: '#F3EFE6', 'stroke-opacity': 0.14 }));
      sR.appendChild(el('rect', { x: 20, y: y + 10, width: 4, height: 38, fill: cols[i] }));
      sR.appendChild(el('text', { x: 38, y: y + 26, fill: '#F3EFE6', 'font-size': 17, 'font-weight': 600, 'font-family': FONT_CN }, it.name));
      sR.appendChild(el('text', { x: 38, y: y + 48, fill: ch.muted, 'font-size': 12.5, 'font-family': FONT_NUM }, `运行窗口：${it.win}`));
      sR.appendChild(el('text', { x: W - 20, y: y + 36, fill: cols[i], 'font-size': 26, 'font-weight': 700, 'font-family': FONT_NUM, 'text-anchor': 'end' }, it.mult));
    });
    rightHost.appendChild(sR);
  }
}

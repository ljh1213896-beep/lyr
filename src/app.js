// 《瓶步青云》V4 A类典藏版双模主控制器
import { CHAPTERS, PROJECT_META, computeSimState } from './data.js';
import { createIsometricCubeEngine } from './isometric_cubes.js';
import { renderBlueprintBackdrop, renderPolarChart, renderChapterCharts } from './charts.js';
import { exportLiveSnapshotPng, triggerDownloadUrl } from './exporter.js';

const NS = 'http://www.w3.org/2000/svg';
const params = new URLSearchParams(location.search);
const exportMode = params.get('export') === '1';
const initialMode = params.get('mode') === 'print' ? 'print' : params.get('mode') === 'quad' ? 'quad' : 'live';
const initialPoster = params.get('poster') !== null ? Math.max(0, Math.min(4, parseInt(params.get('poster'), 10) || 0)) : 1;

if (exportMode) document.body.classList.add('export-mode');

let currentMode = initialMode;
let currentId = initialPoster;
let simHour = 19.5;
let simWind = 6.8;
let selectedHotspot = null;
let tourTimer = null;

let liveEngine = null;
let printEngine = null;
const tooltip = document.getElementById('tooltip');

function bindTooltips(root) {
  root.querySelectorAll('[data-tip]').forEach((node) => {
    node.addEventListener('pointerenter', () => {
      tooltip.textContent = node.getAttribute('data-tip');
      tooltip.classList.add('visible');
    });
    node.addEventListener('pointermove', (e) => {
      tooltip.style.left = `${Math.min(window.innerWidth - 260, e.clientX)}px`;
      tooltip.style.top = `${Math.max(54, e.clientY - 38)}px`;
    });
    node.addEventListener('pointerleave', () => tooltip.classList.remove('visible'));
  });
}

function applyTheme(ch) {
  const s = document.documentElement.style;
  s.setProperty('--bg-top', ch.bgTop);
  s.setProperty('--bg-mid', ch.bgMid);
  s.setProperty('--bg-bot', ch.bgBot);
  s.setProperty('--accent', ch.accent);
  s.setProperty('--secondary', ch.secondary);
  s.setProperty('--muted', ch.muted);
  s.setProperty('--ink', ch.ink);
}

function selectHotspot(hsId) {
  const ch = CHAPTERS[currentId];
  selectedHotspot = selectedHotspot === hsId ? null : hsId;
  const detail = document.getElementById('live-hs-detail');
  if (selectedHotspot) {
    const hs = ch.hotspots.find((h) => h.id === selectedHotspot);
    if (hs) {
      detail.textContent = `${hs.label} — ${hs.desc}`;
      detail.classList.add('show');
    }
    liveEngine?.focusHotspot(selectedHotspot);
  } else {
    detail.classList.remove('show');
    liveEngine?.resetCamera();
  }
  document.querySelectorAll('.hs-chip').forEach((b) => b.classList.toggle('active', b.dataset.hs === selectedHotspot));
}

function updateLiveSim() {
  const ch = CHAPTERS[currentId];
  const sim = computeSimState(simHour, simWind);
  liveEngine?.setSimState(sim);
  document.getElementById('sim-hour-val').textContent = sim.timeStr;
  document.getElementById('sim-wind-val').textContent = `${sim.windMs}m/s`;
  document.getElementById('sim-orders-live').textContent = `${sim.ordersPerHour.toLocaleString()} 单/h`;
  document.getElementById('sim-eta-live').textContent = `${sim.etaMin} min`;
  document.getElementById('sim-temp-live').textContent = `${sim.tempC}°C`;
  renderPolarChart(document.getElementById('live-polar-host'), ch, sim);
  bindTooltips(document.getElementById('live-shell'));
}

function renderLive(ch) {
  applyTheme(ch);
  const sim = computeSimState(simHour, simWind);
  document.getElementById('live-en').textContent = `${PROJECT_META.competitionTag} · ${ch.enLabel}`;
  document.getElementById('live-title').textContent = ch.title;
  document.getElementById('live-sub').textContent = ch.subtitle;
  document.getElementById('live-kpis').innerHTML = ch.kpis.map((k) => `<div class="lh-kpi"><b>${k.v}</b><em>${k.u}</em><span>${k.l}</span></div>`).join('');
  document.getElementById('live-lead').textContent = ch.lead;
  document.getElementById('live-stories').innerHTML = ch.stories.map((st, i) => `
    <div class="ed-story" data-idx="${i}">
      <div class="ed-story-h"><span>${st.n}</span>${st.head}</div>
      <div class="ed-story-b">${st.body}</div>
    </div>`).join('');
  document.querySelectorAll('#live-stories .ed-story').forEach((el) => {
    el.addEventListener('click', () => selectHotspot(ch.hotspots[Number(el.dataset.idx)]?.id || ch.hotspots[0].id));
  });

  document.getElementById('live-lc-title').innerHTML = `${ch.leftChartTitle}<small>FIG.${ch.code}A</small>`;
  document.getElementById('live-rc-title').innerHTML = `${ch.rightChartTitle}<small>FIG.${ch.code}B</small>`;
  document.getElementById('live-polar-title').innerHTML = `${ch.polarTitle}<small>21-TOOTH</small>`;

  renderBlueprintBackdrop(document.getElementById('live-blueprint'), ch);
  renderPolarChart(document.getElementById('live-polar-host'), ch, sim);
  renderChapterCharts(document.getElementById('live-lc-svg'), document.getElementById('live-rc-svg'), ch);

  document.getElementById('live-seal').textContent = ch.sealChar;
  document.getElementById('live-foot-en').textContent = PROJECT_META.footerEn;
  document.getElementById('live-foot-disc').textContent = PROJECT_META.disclaimer;

  const hud = document.getElementById('live-hotspot-hud');
  hud.innerHTML = ch.hotspots.map((h) => `<button class="hs-chip" data-hs="${h.id}">${h.label}</button>`).join('') +
    `<button class="hs-chip" data-hs="__reset">⟲ 复位</button>`;
  hud.querySelectorAll('.hs-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.hs === '__reset') {
        selectedHotspot = null;
        document.getElementById('live-hs-detail').classList.remove('show');
        liveEngine?.resetCamera();
        hud.querySelectorAll('.hs-chip').forEach((b) => b.classList.remove('active'));
      } else selectHotspot(btn.dataset.hs);
    });
  });
  document.getElementById('live-hs-detail').classList.remove('show');
  selectedHotspot = null;
  bindTooltips(document.getElementById('live-shell'));

  if (!liveEngine) {
    liveEngine = createIsometricCubeEngine(document.getElementById('live-cube-layer'));
    liveEngine.setOnHotspotPick((id) => selectHotspot(id));
  }
  liveEngine.setSimState(sim);
  liveEngine.setChapter(ch, { isPrintMode: false });
  liveEngine.start();
}

function renderA3Callouts(ch) {
  const svg = document.getElementById('a3-callout-svg');
  const cards = document.getElementById('a3-callout-cards');
  svg.innerHTML = '';
  cards.innerHTML = '';
  if (!printEngine || !ch.callouts) return;

  const stageW = 1602, stageH = 1126;
  const cubeW = 1340, cubeXOff = (stageW - cubeW) / 2;

  ch.callouts.forEach((c) => {
    const p = printEngine.projectToPx(c.anchor);
    const px = cubeXOff + p.x;
    const py = p.y;
    const cardW = 298;
    const lx = (c.x / 100) * stageW;
    const ly = ((c.y - 26) / 48) * stageH;
    const clampedY = Math.max(40, Math.min(stageH - 120, ly));

    const box = document.createElement('div');
    box.className = `a3-co ${c.align === 'right' ? 'right' : ''}`;
    box.style.left = `${lx.toFixed(1)}px`;
    box.style.top = `${clampedY.toFixed(1)}px`;
    box.innerHTML = `<div class="a3-co-tag">${c.tag}</div><div class="a3-co-t">${c.title}</div><div class="a3-co-d">${c.desc}</div>`;
    cards.appendChild(box);

    const ex = c.align === 'right' ? lx : lx + cardW;
    const ey = clampedY + 26;
    const midX = c.align === 'right' ? Math.min(ex - 28, px + 44) : Math.max(ex + 28, px - 44);
    const line = document.createElementNS(NS, 'polyline');
    line.setAttribute('points', `${ex.toFixed(1)},${ey.toFixed(1)} ${midX.toFixed(1)},${ey.toFixed(1)} ${px.toFixed(1)},${py.toFixed(1)}`);
    line.setAttribute('fill', 'none');
    line.setAttribute('stroke', ch.accent);
    line.setAttribute('stroke-opacity', '0.68');
    line.setAttribute('stroke-width', '1.3');
    svg.appendChild(line);

    const dot = document.createElementNS(NS, 'circle');
    dot.setAttribute('cx', px.toFixed(1));
    dot.setAttribute('cy', py.toFixed(1));
    dot.setAttribute('r', '4.2');
    dot.setAttribute('fill', ch.ink);
    dot.setAttribute('stroke', ch.accent);
    dot.setAttribute('stroke-width', '1.8');
    svg.appendChild(dot);
  });
}

function applyA3Scale() {
  if (exportMode) return;
  const sc = document.getElementById('a3-scaler');
  const s = Math.min((window.innerWidth - 40) / 1754, (window.innerHeight - 82) / 2480, 1);
  sc.style.width = '1754px';
  sc.style.height = '2480px';
  sc.style.transform = `scale(${s.toFixed(4)})`;
}

async function renderPrint(ch) {
  window.__POSTER_READY__ = false;
  applyTheme(ch);

  document.getElementById('a3-h-meta').textContent = `${PROJECT_META.competitionTag}  ·  ${ch.enLabel}`;
  document.getElementById('a3-h-title').textContent = ch.title;
  document.getElementById('a3-h-sub').textContent = ch.subtitle;
  document.getElementById('a3-h-lead').textContent = ch.lead;
  document.getElementById('a3-h-kpis').innerHTML = ch.kpis.map((k) => `<div class="a3-kpi"><b>${k.v}</b><em>${k.u}</em><span>${k.l}</span></div>`).join('');
  document.getElementById('a3-polar-title').textContent = ch.polarTitle;
  document.getElementById('a3-polar-sub').textContent = ch.polarSub;

  document.getElementById('a3-stories').innerHTML = ch.stories.map((st) => `
    <div class="a3-st"><div class="a3-st-n">${st.n}</div><div><div class="a3-st-h">${st.head}</div><div class="a3-st-b">${st.body}</div></div></div>`).join('');

  document.getElementById('a3-lc-title').textContent = ch.leftChartTitle;
  document.getElementById('a3-lc-sub').textContent = ch.leftChartSub;
  document.getElementById('a3-lc-idx').textContent = `FIG.${ch.code}A`;
  document.getElementById('a3-rc-title').textContent = ch.rightChartTitle;
  document.getElementById('a3-rc-sub').textContent = ch.rightChartSub;
  document.getElementById('a3-rc-idx').textContent = `FIG.${ch.code}B`;

  document.getElementById('a3-seal').textContent = ch.sealChar;
  document.getElementById('a3-f-en').textContent = PROJECT_META.footerEn;
  document.getElementById('a3-f-disc').textContent = `${PROJECT_META.disclaimer} · ${PROJECT_META.regulation}`;
  document.getElementById('a3-seq').innerHTML = CHAPTERS.map((c) => `<span class="${c.id === ch.id ? 'on' : ''}">${c.sealChar}</span>`).join('');

  renderBlueprintBackdrop(document.getElementById('a3-blueprint'), ch);
  renderPolarChart(document.getElementById('a3-polar-svg'), ch, null);
  renderChapterCharts(document.getElementById('a3-lc-svg'), document.getElementById('a3-rc-svg'), ch);

  if (!printEngine) {
    printEngine = createIsometricCubeEngine(document.getElementById('a3-cube-layer'));
    printEngine.setOnCameraUpdate(() => renderA3Callouts(CHAPTERS[currentId]));
  }
  printEngine.stop();
  printEngine.setChapter(ch, { isPrintMode: true, width: 1340, height: 1126 });
  renderA3Callouts(ch);
  if (!exportMode) printEngine.start();

  if (document.fonts?.ready) await document.fonts.ready;
  printEngine.renderStatic(0.8);
  renderA3Callouts(ch);
  applyA3Scale();
  window.__POSTER_READY__ = true;
}

function layoutQuad() {
  const qs = document.getElementById('quad-stage');
  const s = Math.min((window.innerWidth - 64) / (1754 * 4), (window.innerHeight - 86) / 2480);
  qs.querySelectorAll('.quad-tile').forEach((tile) => {
    tile.style.width = `${Math.floor(1754 * s)}px`;
    tile.style.height = `${Math.floor(2480 * s)}px`;
    tile.querySelector('iframe').style.transform = `scale(${s.toFixed(4)})`;
  });
}

function renderQuad() {
  const qs = document.getElementById('quad-stage');
  if (!qs.children.length) {
    [1, 2, 3, 4].forEach((id) => {
      const tile = document.createElement('div');
      tile.className = 'quad-tile';
      const iframe = document.createElement('iframe');
      iframe.src = `./index.html?mode=print&poster=${id}&export=1`;
      tile.appendChild(iframe);
      qs.appendChild(tile);
    });
  }
  layoutQuad();
}

function switchView(mode, id = currentId) {
  currentMode = mode;
  currentId = id;
  document.body.classList.remove('mode-live', 'mode-print', 'mode-quad');
  document.body.classList.add(`mode-${mode}`);
  document.querySelectorAll('[data-mode-btn]').forEach((b) => b.classList.toggle('active', b.dataset.modeBtn === mode));
  document.querySelectorAll('[data-ch-btn]').forEach((b) => b.classList.toggle('active', Number(b.dataset.chBtn) === id));

  const ch = CHAPTERS[id];
  if (mode === 'live') { printEngine?.stop(); renderLive(ch); }
  else if (mode === 'print') { liveEngine?.stop(); renderPrint(ch); }
  else { liveEngine?.stop(); printEngine?.stop(); renderQuad(); }
}

document.querySelectorAll('[data-mode-btn]').forEach((b) => b.addEventListener('click', () => switchView(b.dataset.modeBtn, currentId)));
document.querySelectorAll('[data-ch-btn]').forEach((b) => b.addEventListener('click', () => switchView(currentMode === 'quad' ? 'live' : currentMode, Number(b.dataset.chBtn))));

document.getElementById('btn-tour').addEventListener('click', () => {
  const btn = document.getElementById('btn-tour');
  if (tourTimer) { clearInterval(tourTimer); tourTimer = null; btn.classList.remove('touring'); btn.textContent = '▶ 自动导览'; return; }
  if (currentMode !== 'live') switchView('live', 0);
  btn.classList.add('touring'); btn.textContent = '⏸ 停止导览';
  let i = 0;
  const seq = [[0, null], [0, 'h0'], [1, null], [1, 'b0'], [2, null], [2, 's1'], [3, null], [3, 'q1'], [4, null], [4, 'y0']];
  tourTimer = setInterval(() => {
    const [cid, hsid] = seq[i++ % seq.length];
    if (cid !== currentId) switchView('live', cid);
    else if (hsid) selectHotspot(hsid);
    else { selectedHotspot = null; document.getElementById('live-hs-detail').classList.remove('show'); liveEngine?.resetCamera(); }
  }, 3200);
});

document.getElementById('btn-dl-master').addEventListener('click', () => {
  const ch = CHAPTERS[currentId];
  triggerDownloadUrl(`./deliverables/${ch.fileStem}.jpg`, `${ch.fileStem}.jpg`);
});
document.getElementById('btn-dl-snap').addEventListener('click', () => {
  const ch = CHAPTERS[currentId];
  if (currentMode !== 'live') return triggerDownloadUrl(`./deliverables/${ch.fileStem}.jpg`, `${ch.fileStem}.jpg`);
  exportLiveSnapshotPng({
    chapter: ch,
    webglCanvas: liveEngine?.getCanvas(),
    backdropHost: document.getElementById('live-blueprint'),
    polarHost: document.getElementById('live-polar-host'),
    leftHost: document.getElementById('live-lc-svg'),
    rightHost: document.getElementById('live-rc-svg'),
    sim: computeSimState(simHour, simWind)
  });
});

document.getElementById('sim-hour').addEventListener('input', (e) => { simHour = parseFloat(e.target.value); updateLiveSim(); });
document.getElementById('sim-wind').addEventListener('input', (e) => { simWind = parseFloat(e.target.value); updateLiveSim(); });
window.addEventListener('resize', () => {
  if (currentMode === 'live') liveEngine?.resize();
  else if (currentMode === 'print') applyA3Scale();
  else layoutQuad();
});

switchView(initialMode, initialPoster);

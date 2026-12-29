// 《瓶步青云》V2 双模主控制器（动态交互展厅 ⇄ 静态竖版 A3 展板 ⇄ 四联视觉立方体总览）
import { CHAPTERS, PROJECT_META, computeSimState } from './data.js';
import { createIsometricCubeEngine } from './isometric_cubes.js';
import {
  renderBlueprintBackdrop,
  renderAstrolabePolar,
  renderBubbleMatrixChart,
  renderTopSpectrumBars,
  renderRibbonAndNestedCircles
} from './charts.js';
import { exportLiveSnapshotPng, triggerDownloadUrl } from './exporter.js';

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

// 双端各自持有或复用正轴测 Three.js 引擎
const liveCubeHost = document.getElementById('live-cube-layer');
const printCubeHost = document.getElementById('a3-cube-layer');
let liveEngine = null;
let printEngine = null;

const tooltip = document.getElementById('tooltip');

function bindTooltips(root) {
  root.querySelectorAll('[data-tip]').forEach((el) => {
    el.addEventListener('pointerenter', () => {
      tooltip.textContent = el.getAttribute('data-tip');
      tooltip.classList.add('visible');
    });
    el.addEventListener('pointermove', (e) => {
      tooltip.style.left = `${Math.min(window.innerWidth - 260, e.clientX)}px`;
      tooltip.style.top = `${Math.max(54, e.clientY - 38)}px`;
    });
    el.addEventListener('pointerleave', () => tooltip.classList.remove('visible'));
  });
}

function applyThemeVars(ch) {
  const s = document.documentElement.style;
  s.setProperty('--bg-top', ch.bgTop);
  s.setProperty('--bg-mid', ch.bgMid);
  s.setProperty('--bg-bot', ch.bgBot);
  s.setProperty('--primary', ch.primary);
  s.setProperty('--secondary', ch.secondary);
  s.setProperty('--tertiary', ch.tertiary);
  s.setProperty('--glow', ch.glowHex);
  s.setProperty('--bar-grad', ch.barGrad);
}

function renderStoryList(host, ch, interactive = true) {
  host.innerHTML = ch.stories
    .map(
      (st, i) => `
      <div class="story-item" data-story-idx="${i}">
        <div class="story-ribbon">${st.title}</div>
        <div class="story-text">${st.text}</div>
      </div>`
    )
    .join('');
  if (interactive) {
    host.querySelectorAll('.story-item').forEach((item) => {
      item.addEventListener('click', () => {
        const idx = Number(item.dataset.storyIdx);
        const hs = ch.hotspots[idx] || ch.hotspots[0];
        selectHotspot(hs.id);
      });
    });
  }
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
  document.querySelectorAll('.hs-chip').forEach((b) => {
    b.classList.toggle('active', b.dataset.hs === selectedHotspot);
  });
}

function updateLiveChartsOnly() {
  const ch = CHAPTERS[currentId];
  const sim = computeSimState(simHour, simWind);
  liveEngine?.setSimState(sim);

  document.getElementById('sim-hour-val').textContent = sim.timeStr;
  document.getElementById('sim-wind-val').textContent = `${sim.windMs}m/s`;
  document.getElementById('sim-eta-live').textContent = `${sim.etaMin} min`;
  document.getElementById('sim-orders-live').textContent = `${sim.ordersPerHour.toLocaleString()} 单/h`;
  document.getElementById('sim-temp-live').textContent = `${sim.tempC}℃`;

  renderAstrolabePolar(document.getElementById('live-polar-host'), ch, sim);
  renderBubbleMatrixChart(document.getElementById('live-bubbles-host'), ch, sim);
  renderTopSpectrumBars(document.getElementById('live-spectrum-host'), ch, sim);
  bindTooltips(document.getElementById('live-shell'));
}

function renderLiveMode(ch) {
  applyThemeVars(ch);
  const sim = computeSimState(simHour, simWind);

  document.getElementById('live-flag-l-cn').textContent = ch.leftHeadCn;
  document.getElementById('live-flag-l-en').textContent = ch.leftHeadEn;
  document.getElementById('live-flag-r-cn').textContent = ch.rightHeadCn;
  document.getElementById('live-flag-r-en').textContent = ch.rightHeadEn;
  document.getElementById('live-title').textContent = ch.titleLeft;
  document.getElementById('live-sub').textContent = ch.subtitle;
  document.getElementById('live-seal').textContent = ch.sealChar;
  document.getElementById('live-footer-en').textContent = PROJECT_META.footerEn;
  document.getElementById('live-footer-disc').textContent = PROJECT_META.disclaimer;
  document.getElementById('live-kpi-inline').innerHTML = ch.kpis
    .map((k) => `<div><b>${k.v}</b><span>${k.l}</span></div>`)
    .join('');

  renderStoryList(document.getElementById('live-story-list'), ch, true);
  renderBlueprintBackdrop(document.getElementById('live-blueprint'), ch);
  renderTopSpectrumBars(document.getElementById('live-spectrum-host'), ch, sim);
  renderRibbonAndNestedCircles(document.getElementById('live-ribbon-host'), ch);
  renderAstrolabePolar(document.getElementById('live-polar-host'), ch, sim);
  renderBubbleMatrixChart(document.getElementById('live-bubbles-host'), ch, sim);

  // 热点切换胶囊
  const hsHud = document.getElementById('live-hotspot-hud');
  hsHud.innerHTML =
    ch.hotspots.map((h) => `<button class="hs-chip" data-hs="${h.id}">${h.label}</button>`).join('') +
    `<button class="hs-chip" data-hs="__reset">⟲ 复位轴测视角</button>`;
  hsHud.querySelectorAll('.hs-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.hs === '__reset') {
        selectedHotspot = null;
        document.getElementById('live-hs-detail').classList.remove('show');
        liveEngine?.resetCamera();
        hsHud.querySelectorAll('.hs-chip').forEach((b) => b.classList.remove('active'));
      } else {
        selectHotspot(btn.dataset.hs);
      }
    });
  });
  document.getElementById('live-hs-detail').classList.remove('show');
  selectedHotspot = null;

  bindTooltips(document.getElementById('live-shell'));

  if (!liveEngine) {
    liveEngine = createIsometricCubeEngine(liveCubeHost);
    liveEngine.setOnHotspotPick((id) => selectHotspot(id));
  }
  liveEngine.setSimState(sim);
  liveEngine.setChapter(ch, { isPrintMode: false });
  liveEngine.start();
}

function applyA3Scale() {
  if (exportMode) return;
  const scaler = document.getElementById('a3-scaler');
  const aw = window.innerWidth - 40;
  const ah = window.innerHeight - 86;
  const s = Math.min(aw / 1754, ah / 2480, 1);
  scaler.style.width = '1754px';
  scaler.style.height = '2480px';
  scaler.style.transform = `scale(${s.toFixed(4)})`;
}

async function renderPrintMode(ch) {
  window.__POSTER_READY__ = false;
  applyThemeVars(ch);

  document.getElementById('a3-flag-l-cn').textContent = ch.leftHeadCn;
  document.getElementById('a3-flag-l-en').textContent = ch.leftHeadEn;
  document.getElementById('a3-flag-r-cn').textContent = ch.rightHeadCn;
  document.getElementById('a3-flag-r-en').textContent = ch.rightHeadEn;
  document.getElementById('a3-title').textContent = ch.titleLeft;
  document.getElementById('a3-sub').textContent = ch.subtitle;
  document.getElementById('a3-cm-num').textContent = `SERIES ${ch.code} / 04`;
  document.getElementById('a3-cm-tag').textContent = '低空经济创意设计专题赛 · 选题 D';
  document.getElementById('a3-kpi-rail').innerHTML = ch.kpis
    .map((k) => `<div class="a3-kpi-item"><b>${k.v}</b><span>${k.l}</span></div>`)
    .join('');

  renderStoryList(document.getElementById('a3-story-list'), ch, false);
  renderBlueprintBackdrop(document.getElementById('a3-blueprint'), ch);
  renderRibbonAndNestedCircles(document.getElementById('a3-ribbon-host'), ch);
  renderAstrolabePolar(document.getElementById('a3-polar-host'), ch, null);
  renderBubbleMatrixChart(document.getElementById('a3-bubbles-host'), ch, null);

  document.getElementById('a3-seal').textContent = ch.sealChar;
  document.getElementById('a3-footer-en').textContent = PROJECT_META.footerEn;
  document.getElementById('a3-footer-disc').textContent = `${PROJECT_META.disclaimer} · ${PROJECT_META.regulation}`;
  document.getElementById('a3-seq').innerHTML = CHAPTERS.map(
    (c) => `<span class="${c.id === ch.id ? 'on' : ''}">${c.sealChar}</span>`
  ).join('');

  if (!printEngine) {
    printEngine = createIsometricCubeEngine(printCubeHost);
  }
  printEngine.stop();
  printEngine.setChapter(ch, { isPrintMode: true, width: 1460, height: 1110 });
  if (!exportMode) printEngine.start();

  if (document.fonts?.ready) await document.fonts.ready;
  printEngine.renderStatic(0.8);
  printEngine.renderStatic(0.82);
  applyA3Scale();
  window.__POSTER_READY__ = true;
}

function layoutQuad() {
  const qs = document.getElementById('quad-stage');
  const aw = window.innerWidth - 64;
  const ah = window.innerHeight - 90;
  const s = Math.min(aw / (1754 * 4), ah / 2480);
  qs.querySelectorAll('.quad-tile').forEach((tile) => {
    tile.style.width = `${Math.floor(1754 * s)}px`;
    tile.style.height = `${Math.floor(2480 * s)}px`;
    const iframe = tile.querySelector('iframe');
    iframe.style.transform = `scale(${s.toFixed(4)})`;
  });
}

function renderQuadMode() {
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

function updateTopBarState() {
  document.querySelectorAll('[data-mode-btn]').forEach((b) => b.classList.toggle('active', b.dataset.modeBtn === currentMode));
  document.querySelectorAll('[data-ch-btn]').forEach((b) => b.classList.toggle('active', Number(b.dataset.chBtn) === currentId));
}

function switchView(mode, id = currentId) {
  currentMode = mode;
  currentId = id;
  document.body.classList.remove('mode-live', 'mode-print', 'mode-quad');
  document.body.classList.add(`mode-${mode}`);
  updateTopBarState();

  const ch = CHAPTERS[currentId];
  if (mode === 'live') {
    printEngine?.stop();
    renderLiveMode(ch);
  } else if (mode === 'print') {
    liveEngine?.stop();
    renderPrintMode(ch);
  } else {
    liveEngine?.stop();
    printEngine?.stop();
    renderQuadMode();
  }
}

function toggleAutoTour() {
  const btn = document.getElementById('btn-tour');
  if (tourTimer) {
    clearInterval(tourTimer);
    tourTimer = null;
    btn.classList.remove('touring');
    btn.textContent = '▶ 自动导览';
    return;
  }
  if (currentMode !== 'live') switchView('live', 0);
  btn.classList.add('touring');
  btn.textContent = '⏸ 停止导览';
  let step = 0;
  const sequence = [
    [0, null], [0, 'h0'], [0, 'h2'],
    [1, null], [1, 'b0'], [1, 'b3'],
    [2, null], [2, 's1'],
    [3, null], [3, 'q1'],
    [4, null], [4, 'y0']
  ];
  tourTimer = setInterval(() => {
    const [cid, hsid] = sequence[step % sequence.length];
    if (cid !== currentId) {
      switchView('live', cid);
    } else if (hsid) {
      selectHotspot(hsid);
    } else {
      selectedHotspot = null;
      document.getElementById('live-hs-detail').classList.remove('show');
      liveEngine?.resetCamera();
    }
    step++;
  }, 3200);
}

// 绑定按钮与工况滑杆
document.querySelectorAll('[data-mode-btn]').forEach((b) => {
  b.addEventListener('click', () => switchView(b.dataset.modeBtn, currentId));
});
document.querySelectorAll('[data-ch-btn]').forEach((b) => {
  b.addEventListener('click', () => {
    const targetMode = currentMode === 'quad' ? 'live' : currentMode;
    switchView(targetMode, Number(b.dataset.chBtn));
  });
});
document.getElementById('btn-tour').addEventListener('click', toggleAutoTour);

document.getElementById('btn-dl-master').addEventListener('click', () => {
  const ch = CHAPTERS[currentId];
  triggerDownloadUrl(`./deliverables/${ch.fileStem}.jpg`, `${ch.fileStem}.jpg`);
});

document.getElementById('btn-dl-snap').addEventListener('click', () => {
  const ch = CHAPTERS[currentId];
  const sim = computeSimState(simHour, simWind);
  if (currentMode !== 'live') {
    triggerDownloadUrl(`./deliverables/${ch.fileStem}.jpg`, `${ch.fileStem}.jpg`);
    return;
  }
  exportLiveSnapshotPng({
    chapter: ch,
    webglCanvas: liveEngine?.getCanvas(),
    backdropHost: document.getElementById('live-blueprint'),
    polarHost: document.getElementById('live-polar-host'),
    bubblesHost: document.getElementById('live-bubbles-host'),
    spectrumHost: document.getElementById('live-spectrum-host'),
    ribbonHost: document.getElementById('live-ribbon-host'),
    sim
  });
});

document.getElementById('sim-hour').addEventListener('input', (e) => {
  simHour = parseFloat(e.target.value);
  updateLiveChartsOnly();
});
document.getElementById('sim-wind').addEventListener('input', (e) => {
  simWind = parseFloat(e.target.value);
  updateLiveChartsOnly();
});

window.addEventListener('resize', () => {
  if (currentMode === 'live') liveEngine?.resize();
  else if (currentMode === 'print') applyA3Scale();
  else layoutQuad();
});

switchView(initialMode, initialPoster);

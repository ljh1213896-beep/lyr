// 《瓶步青云》V5 旗舰定稿版主控制器
import { CHAPTERS, PROJECT_META, computeSimState } from './data.js';
import {
  renderBlueprintBackdrop,
  renderSpectrumBars,
  renderPolarChart,
  renderIsoAndRings,
  renderBubbleWave
} from './charts.js';
import { createAmbientOverlay, createDrone3DStage } from './hero_engine.js';
import { exportLiveSnapshotPng, triggerDownloadUrl } from './exporter.js';

const params = new URLSearchParams(location.search);
const exportMode = params.get('export') === '1';
const modeParam = params.get('mode');
const initialMode = ['live', 'print', 'quad', '3d'].includes(modeParam) ? modeParam : 'live';
const initialPoster = params.get('poster') !== null ? Math.max(0, Math.min(4, parseInt(params.get('poster'), 10) || 0)) : 1;

if (exportMode) document.body.classList.add('export-mode');

let currentMode = initialMode;
let currentId = initialPoster;
let currentAltIdx = 0;
let simHour = 19.5;
let simWind = 6.8;
let selectedHotspot = null;
let tourTimer = null;

const tooltip = document.getElementById('tooltip');
const ambient = createAmbientOverlay(
  document.getElementById('live-ambient-canvas'),
  () => CHAPTERS[currentId],
  () => computeSimState(simHour, simWind)
);
const drone3D = createDrone3DStage(document.getElementById('stage-3d-viewport'));

function applyTheme(ch) {
  const s = document.documentElement.style;
  s.setProperty('--bg-top', ch.bgTop);
  s.setProperty('--bg-mid', ch.bgMid);
  s.setProperty('--bg-bot', ch.bgBot);
  s.setProperty('--accent', ch.accent);
  s.setProperty('--secondary', ch.secondary);
  s.setProperty('--tertiary', ch.tertiary || ch.secondary);
  s.setProperty('--muted', ch.muted);
  s.setProperty('--ink', ch.ink);
}

function bindTooltips(root) {
  root.querySelectorAll('[data-tip]').forEach((node) => {
    node.addEventListener('pointerenter', () => {
      tooltip.textContent = node.getAttribute('data-tip');
      tooltip.classList.add('visible');
    });
    node.addEventListener('pointermove', (e) => {
      tooltip.style.left = `${Math.min(window.innerWidth - 260, e.clientX + 12)}px`;
      tooltip.style.top = `${Math.max(54, e.clientY - 36)}px`;
    });
    node.addEventListener('pointerleave', () => tooltip.classList.remove('visible'));
  });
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
  } else {
    detail.classList.remove('show');
  }
  document.querySelectorAll('.hs-chip, .hs-pin').forEach((b) => b.classList.toggle('active', b.dataset.hs === selectedHotspot));
}

function updateLiveSim() {
  const ch = CHAPTERS[currentId];
  const sim = computeSimState(simHour, simWind);
  document.getElementById('sim-hour-val').textContent = sim.timeStr;
  document.getElementById('sim-wind-val').textContent = `${sim.windMs}m/s`;
  document.getElementById('sim-orders-live').textContent = `${sim.ordersPerHour.toLocaleString()} 单/h`;
  document.getElementById('sim-eta-live').textContent = `${sim.etaMin} min`;
  document.getElementById('sim-temp-live').textContent = `${sim.tempC}°C`;
  renderSpectrumBars(document.getElementById('live-spec-host'), ch, sim);
  renderPolarChart(document.getElementById('live-polar-host'), ch, sim);
  bindTooltips(document.getElementById('live-shell'));
}

function applyHeroSource(ch, idx) {
  const altList = ch.heroAlt || [];
  const chosen = altList[idx] || { src: ch.heroImg, blend: ch.heroBlend };
  if (chosen.src === '__3D_DRONE__') {
    setMode('3d');
    return;
  }
  const img = document.getElementById('live-hero-img');
  img.style.mixBlendMode = chosen.blend || 'normal';
  img.classList.toggle('mode-normal', (chosen.blend || 'normal') === 'normal');
  img.src = chosen.src;
  document.querySelectorAll('.alt-pill').forEach((p, i) => p.classList.toggle('active', i === idx));
}

function renderLive(ch) {
  applyTheme(ch);
  currentAltIdx = 0;
  selectedHotspot = null;
  document.getElementById('live-hs-detail').classList.remove('show');
  const sim = computeSimState(simHour, simWind);

  document.getElementById('live-lh').textContent = ch.leftHeading;
  document.getElementById('live-le').textContent = ch.leftEn;
  document.getElementById('live-title').textContent = ch.title;
  document.getElementById('live-sub').textContent = ch.subtitle;
  document.getElementById('live-rh').textContent = ch.rightHeading;
  document.getElementById('live-re').textContent = ch.rightEn;

  document.getElementById('live-stories').innerHTML = ch.stories.map((st, i) => `
    <div class="glow-card" data-idx="${i}">
      <div class="glow-card-h">${st.n}. ${st.head}</div>
      <div class="glow-card-b">${st.body}</div>
    </div>`).join('');
  document.querySelectorAll('#live-stories .glow-card').forEach((el) => {
    el.addEventListener('click', () => {
      const hs = ch.hotspots[Number(el.dataset.idx)] || ch.hotspots[0];
      if (hs) selectHotspot(hs.id);
    });
  });

  renderBlueprintBackdrop(document.getElementById('live-blueprint'), ch);
  renderSpectrumBars(document.getElementById('live-spec-host'), ch, sim);
  renderIsoAndRings(document.getElementById('live-iso-host'), ch);
  renderPolarChart(document.getElementById('live-polar-host'), ch, sim);
  document.getElementById('live-bubble-title').textContent = ch.bubbleTitle;
  renderBubbleWave(document.getElementById('live-bubble-host'), ch);

  // 风格化主视觉 + 切换胶囊
  const altHost = document.getElementById('live-alt-switcher');
  if (ch.heroAlt && ch.heroAlt.length > 1) {
    altHost.style.display = 'flex';
    altHost.innerHTML = ch.heroAlt.map((a, i) => `<button class="alt-pill ${i === 0 ? 'active' : ''}" data-alt="${i}">${a.label}</button>`).join('');
    altHost.querySelectorAll('.alt-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.alt);
        currentAltIdx = idx;
        applyHeroSource(ch, idx);
      });
    });
  } else {
    altHost.style.display = 'none';
  }
  applyHeroSource(ch, 0);

  // 交互热点圆点 + 底部按钮
  const pins = document.getElementById('live-pins');
  pins.innerHTML = ch.hotspots.map((h) => `
    <button class="hs-pin" data-hs="${h.id}" style="left:${h.x}%;top:${h.y}%;" data-tip="${h.label}"></button>`).join('');
  pins.querySelectorAll('.hs-pin').forEach((p) => p.addEventListener('click', () => selectHotspot(p.dataset.hs)));

  const hud = document.getElementById('live-hotspot-hud');
  hud.innerHTML = ch.hotspots.map((h) => `<button class="hs-chip" data-hs="${h.id}">${h.label}</button>`).join('') +
    `<button class="hs-chip" data-hs="__reset">⟲ 复位</button>`;
  hud.querySelectorAll('.hs-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.hs === '__reset') {
        selectedHotspot = null;
        document.getElementById('live-hs-detail').classList.remove('show');
        hud.querySelectorAll('.hs-chip').forEach((b) => b.classList.remove('active'));
        pins.querySelectorAll('.hs-pin').forEach((b) => b.classList.remove('active'));
      } else {
        selectHotspot(btn.dataset.hs);
      }
    });
  });

  document.getElementById('live-seal').textContent = ch.sealChar;
  document.getElementById('live-foot-en').textContent = PROJECT_META.footerEn;
  document.getElementById('live-foot-disc').textContent = PROJECT_META.disclaimer;
  document.getElementById('live-kpis').innerHTML = ch.kpis.map((k) => `<div class="lf-kpi"><b>${k.v}</b><span>${k.l}</span></div>`).join('');

  ambient.resize();
  bindTooltips(document.getElementById('live-shell'));
}

// A3 竖版高密度海报渲染
function renderCallouts(ch) {
  const svg = document.getElementById('a3-callout-svg');
  const cards = document.getElementById('a3-callout-cards');
  svg.innerHTML = ''; cards.innerHTML = '';
  const W = 810, H = 1380;
  (ch.callouts || []).forEach((co) => {
    const ax = (co.ax / 100) * W;
    const ay = (co.ay / 100) * H;
    const isLeft = co.lx < 50;
    const lx = isLeft ? -16 : W - 194;
    const ly = (co.ly / 100) * H;
    const elbowX = isLeft ? lx + 206 : lx - 4;
    const midX = isLeft ? elbowX + 24 : elbowX - 24;

    const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
    poly.setAttribute('points', `${ax.toFixed(1)},${ay.toFixed(1)} ${midX.toFixed(1)},${(ly + 24).toFixed(1)} ${elbowX.toFixed(1)},${(ly + 24).toFixed(1)}`);
    poly.setAttribute('fill', 'none');
    poly.setAttribute('stroke', ch.accent);
    poly.setAttribute('stroke-opacity', '0.78');
    poly.setAttribute('stroke-width', '1.4');
    svg.appendChild(poly);

    const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
    dot.setAttribute('cx', ax.toFixed(1));
    dot.setAttribute('cy', ay.toFixed(1));
    dot.setAttribute('r', '5.5');
    dot.setAttribute('fill', ch.secondary);
    dot.setAttribute('stroke', '#05080A');
    dot.setAttribute('stroke-width', '1.8');
    svg.appendChild(dot);

    const card = document.createElement('div');
    card.className = 'a3-co-card';
    card.style.left = `${(lx / W) * 100}%`;
    card.style.top = `${co.ly}%`;
    card.innerHTML = `<div class="a3-co-tag">${co.tag}</div><div class="a3-co-title">${co.title}</div><div class="a3-co-desc">${co.desc}</div>`;
    cards.appendChild(card);
  });
}

function scaleA3() {
  const scaler = document.getElementById('a3-scaler');
  if (exportMode) {
    scaler.style.transform = 'scale(1)';
    return;
  }
  const availW = window.innerWidth - 40;
  const availH = window.innerHeight - 66;
  const s = Math.min(availW / 1754, availH / 2480, 1);
  scaler.style.transform = `scale(${s.toFixed(4)})`;
}

async function renderPrint(ch) {
  window.__POSTER_READY__ = false;
  applyTheme(ch);
  const sim = computeSimState(19.5, 6.8);

  document.getElementById('a3-lh').textContent = ch.leftHeading;
  document.getElementById('a3-le').textContent = ch.leftEn;
  document.getElementById('a3-kicker').textContent = `${PROJECT_META.competitionTag} · ${ch.code} / 04`;
  document.getElementById('a3-title').textContent = ch.title;
  document.getElementById('a3-sub').textContent = ch.subtitle;
  document.getElementById('a3-rh').textContent = ch.rightHeading;
  document.getElementById('a3-re').textContent = ch.rightEn;
  document.getElementById('a3-lead').textContent = ch.lead;

  document.getElementById('a3-stories').innerHTML = ch.stories.map((st) => `
    <div class="glow-card">
      <div class="glow-card-h">${st.n}. ${st.head}</div>
      <div class="glow-card-b">${st.body}</div>
    </div>`).join('');

  document.getElementById('a3-kpis').innerHTML = ch.kpis.map((k) => `
    <div class="a3-kpi-item"><b>${k.v}</b><span>${k.l}</span></div>`).join('');

  renderBlueprintBackdrop(document.getElementById('a3-blueprint'), ch);
  renderSpectrumBars(document.getElementById('a3-spec-host'), ch, sim);
  renderPolarChart(document.getElementById('a3-polar-host'), ch, sim);

  document.getElementById('a3-iso-title').textContent = '结构载荷 / 效能对比与辐射圈层';
  document.getElementById('a3-iso-idx').textContent = `FIG.${ch.code}A`;
  renderIsoAndRings(document.getElementById('a3-iso-host'), ch);

  document.getElementById('a3-bub-title').textContent = ch.bubbleTitle;
  document.getElementById('a3-bub-idx').textContent = `FIG.${ch.code}B`;
  renderBubbleWave(document.getElementById('a3-bub-host'), ch);

  document.getElementById('a3-seal').textContent = ch.sealChar;
  document.getElementById('a3-f-en').textContent = PROJECT_META.footerEn;
  document.getElementById('a3-f-disc').textContent = `${PROJECT_META.disclaimer} · ${PROJECT_META.regulation}`;
  document.getElementById('a3-seq').innerHTML = CHAPTERS.map((c) => `<span class="${c.id === ch.id ? 'cur' : ''}">${c.code} ${c.sealChar}</span>`).join('');

  const img = document.getElementById('a3-hero-img');
  img.style.mixBlendMode = ch.heroBlend || 'normal';
  const loadPromise = new Promise((resolve) => {
    img.onload = resolve;
    img.onerror = resolve;
    img.src = ch.heroImg;
    if (img.complete && img.naturalWidth > 0) resolve();
  });
  await loadPromise;
  renderCallouts(ch);
  scaleA3();
  window.__POSTER_READY__ = true;
}

function renderQuad() {
  const host = document.getElementById('quad-stage');
  host.innerHTML = CHAPTERS.map((ch) => `
    <div class="quad-card" data-open="${ch.id}">
      <img src="./deliverables/${ch.fileStem}.jpg?v=5" alt="${ch.title}" onerror="this.src='${ch.heroImg}'" />
      <div class="quad-cap">${ch.title}</div>
    </div>`).join('');
  host.querySelectorAll('.quad-card').forEach((card) => {
    card.addEventListener('click', () => {
      currentId = Number(card.dataset.open);
      setMode('print');
    });
  });
}

function syncNav() {
  document.querySelectorAll('[data-mode-btn]').forEach((b) => b.classList.toggle('active', b.dataset.modeBtn === currentMode));
  document.querySelectorAll('[data-ch-btn]').forEach((b) => b.classList.toggle('active', Number(b.dataset.chBtn) === currentId));
}

function setMode(mode) {
  currentMode = mode;
  document.body.classList.remove('mode-live', 'mode-print', 'mode-quad', 'mode-3d');
  document.body.classList.add(`mode-${mode}`);
  ambient.setPaused(mode !== 'live');
  drone3D.setActive(mode === '3d', CHAPTERS[currentId]);
  syncNav();
  if (mode === 'live') renderLive(CHAPTERS[currentId]);
  else if (mode === 'print') renderPrint(CHAPTERS[currentId]);
  else if (mode === 'quad') renderQuad();
}

function setChapter(id) {
  currentId = id;
  syncNav();
  if (currentMode === 'live') renderLive(CHAPTERS[id]);
  else if (currentMode === 'print') renderPrint(CHAPTERS[id]);
  else if (currentMode === '3d') drone3D.setActive(true, CHAPTERS[id]);
  else setMode('live');
}

// 绑定鼠标微视差
const centerEl = document.getElementById('live-center');
centerEl.addEventListener('pointermove', (e) => {
  if (currentMode !== 'live') return;
  const r = centerEl.getBoundingClientRect();
  const dx = ((e.clientX - r.left) / r.width - 0.5) * 14;
  const dy = ((e.clientY - r.top) / r.height - 0.5) * 10;
  document.getElementById('live-hero-frame').style.transform = `perspective(1200px) rotateY(${dx * 0.45}deg) rotateX(${-dy * 0.45}deg) translate(${dx * 0.4}px, ${dy * 0.4}px)`;
});
centerEl.addEventListener('pointerleave', () => {
  document.getElementById('live-hero-frame').style.transform = '';
});

// 顶栏与滑块事件
document.querySelectorAll('[data-mode-btn]').forEach((b) => b.addEventListener('click', () => setMode(b.dataset.modeBtn)));
document.querySelectorAll('[data-ch-btn]').forEach((b) => b.addEventListener('click', () => setChapter(Number(b.dataset.chBtn))));

document.getElementById('sim-hour').addEventListener('input', (e) => { simHour = parseFloat(e.target.value); updateLiveSim(); });
document.getElementById('sim-wind').addEventListener('input', (e) => { simWind = parseFloat(e.target.value); updateLiveSim(); });
document.getElementById('btn-3d-reset').addEventListener('click', () => drone3D.reset());

document.getElementById('btn-tour').addEventListener('click', (e) => {
  if (tourTimer) {
    clearInterval(tourTimer); tourTimer = null;
    e.currentTarget.textContent = '▶ 自动导览';
    e.currentTarget.classList.remove('warn');
  } else {
    if (currentMode === 'quad' || currentMode === '3d') setMode('live');
    e.currentTarget.textContent = '⏸ 停止导览';
    e.currentTarget.classList.add('warn');
    tourTimer = setInterval(() => setChapter((currentId + 1) % CHAPTERS.length), 4600);
  }
});

document.getElementById('btn-dl-master').addEventListener('click', () => {
  const ch = CHAPTERS[currentId];
  triggerDownloadUrl(`./deliverables/${ch.fileStem}.jpg`, `${ch.fileStem}.jpg`);
});

document.getElementById('btn-dl-snap').addEventListener('click', () => {
  const ch = CHAPTERS[currentId];
  exportLiveSnapshotPng({
    chapter: ch,
    heroImg: document.getElementById('live-hero-img'),
    backdropHost: document.getElementById('live-blueprint'),
    polarHost: document.getElementById('live-polar-host'),
    isoHost: document.getElementById('live-iso-host'),
    bubbleHost: document.getElementById('live-bubble-host'),
    sim: computeSimState(simHour, simWind)
  });
});

window.addEventListener('resize', () => {
  ambient.resize();
  drone3D.resize();
  if (currentMode === 'print') scaleA3();
});

// 初始启动
setMode(currentMode);
if (currentMode === 'live') updateLiveSim();

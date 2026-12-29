// 《瓶步青云》V4 典藏版 Three.js 正轴测场景引擎
// 彻底消灭模板复用：5 座篇章拥有各自完全独立的微缩底座地形与高精细雕塑主体 + 精微矿石光影材质 + 3D 实时投影引线坐标

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function createSoftDotTexture() {
  const c = document.createElement('canvas');
  c.width = 48;
  c.height = 48;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.28, 'rgba(255,255,255,0.6)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 48, 48);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

const DOT_TEX = createSoftDotTexture();

// 精致暗曜建筑底座平台（带极细金属边线、坐标刻度与微光阴影盘，零廉价霓虹泛光）
function buildArchitecturalPlinth(w, d, accentHex, secondaryHex, { ticks = true } = {}) {
  const g = new THREE.Group();
  const baseGeo = new THREE.BoxGeometry(w, 0.28, d);
  const baseMat = new THREE.MeshStandardMaterial({
    color: 0x0b1015,
    metalness: 0.45,
    roughness: 0.72
  });
  const slab = new THREE.Mesh(baseGeo, baseMat);
  slab.position.y = -0.14;
  g.add(slab);

  // 顶面极细网格线（优雅低对比度）
  const grid = new THREE.GridHelper(Math.min(w, d), 14, accentHex, 0x26323d);
  grid.scale.set(w / Math.min(w, d), 1, d / Math.min(w, d));
  grid.position.y = 0.008;
  grid.material.transparent = true;
  grid.material.opacity = 0.24;
  g.add(grid);

  // 顶/底锐利极细倒角轮廓线
  const edgeTop = new THREE.LineSegments(
    new THREE.EdgesGeometry(baseGeo),
    new THREE.LineBasicMaterial({ color: accentHex, transparent: true, opacity: 0.55 })
  );
  edgeTop.position.y = -0.14;
  g.add(edgeTop);

  // 底部柔光投影裙边
  const halo = new THREE.Mesh(
    new THREE.PlaneGeometry(w + 1.4, d + 1.4),
    new THREE.MeshBasicMaterial({
      color: secondaryHex || accentHex,
      transparent: true,
      opacity: 0.045,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  halo.rotation.x = -Math.PI / 2;
  halo.position.y = -0.3;
  g.add(halo);

  if (ticks) {
    const pts = [];
    for (let i = 0; i <= 28; i++) {
      const x = -w / 2 + (i / 28) * w;
      const len = i % 7 === 0 ? 0.28 : 0.12;
      pts.push(new THREE.Vector3(x, 0.01, d / 2 + 0.06), new THREE.Vector3(x, 0.01, d / 2 + 0.06 + len));
    }
    for (let i = 0; i <= 24; i++) {
      const z = -d / 2 + (i / 24) * d;
      const len = i % 6 === 0 ? 0.28 : 0.12;
      pts.push(new THREE.Vector3(w / 2 + 0.06, 0.01, z), new THREE.Vector3(w / 2 + 0.06 + len, 0.01, z));
    }
    g.add(new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: 0xf3efe6, transparent: true, opacity: 0.34 })
    ));
  }
  return g;
}

// 克制型矿石玻璃体（精致半透明实体 + 细锐边缘线）
function buildMineralGlass(geometry, color, { opacity = 0.18, edgeColor = null, edgeOpacity = 0.78, threshold = 18 } = {}) {
  const g = new THREE.Group();
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.12,
    transparent: true,
    opacity,
    roughness: 0.22,
    metalness: 0.2,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  g.add(new THREE.Mesh(geometry, mat));
  g.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry, threshold),
    new THREE.LineBasicMaterial({ color: edgeColor ?? color, transparent: true, opacity: edgeOpacity })
  ));
  return g;
}

// 精密 21 齿皇冠啤酒瓶盖（哑光金属金 × 精细齿缘）
function buildCrownCap(outerR, depth, goldColor, sealColor = 0xf3efe6) {
  const teeth = 21;
  const shape = new THREE.Shape();
  const steps = teeth * 10;
  for (let i = 0; i <= steps; i++) {
    const th = (i / steps) * Math.PI * 2;
    const wave = Math.cos(th * teeth);
    const r = outerR * (0.94 + 0.075 * Math.sign(wave) * Math.pow(Math.abs(wave), 0.72));
    if (i === 0) shape.moveTo(Math.cos(th) * r, Math.sin(th) * r);
    else shape.lineTo(Math.cos(th) * r, Math.sin(th) * r);
  }
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: depth * 0.2, bevelSize: outerR * 0.024, bevelSegments: 2 });
  geo.center();
  const g = new THREE.Group();
  const capMesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({ color: goldColor, emissive: goldColor, emissiveIntensity: 0.16, metalness: 0.72, roughness: 0.28 })
  );
  g.add(capMesh);
  g.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(geo, 22),
    new THREE.LineBasicMaterial({ color: sealColor, transparent: true, opacity: 0.65 })
  ));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(outerR * 0.64, outerR * 0.024, 8, 42), new THREE.MeshBasicMaterial({ color: sealColor, transparent: true, opacity: 0.75 }));
  ring.position.z = depth * 0.56;
  g.add(ring);
  g.rotation.x = Math.PI / 2;
  return g;
}

// 经典流线青岛原浆啤酒瓶（精致等高切片线 + 酒标弧面 + 琥珀酒体 + 泡沫冠）
function buildBeerBottle(scale, glassColor, goldColor, { showLiquid = true, detail = true } = {}) {
  const g = new THREE.Group();
  g.scale.setScalar(scale);
  const prof = [
    new THREE.Vector2(0, -1.6), new THREE.Vector2(0.46, -1.6), new THREE.Vector2(0.56, -1.48),
    new THREE.Vector2(0.58, -0.7), new THREE.Vector2(0.56, 0.12), new THREE.Vector2(0.51, 0.52),
    new THREE.Vector2(0.32, 0.92), new THREE.Vector2(0.18, 1.32), new THREE.Vector2(0.17, 1.68),
    new THREE.Vector2(0.22, 1.76), new THREE.Vector2(0.2, 1.85), new THREE.Vector2(0, 1.85)
  ];
  const geo = new THREE.LatheGeometry(prof, 52);
  g.add(new THREE.Mesh(geo, new THREE.MeshPhysicalMaterial({
    color: glassColor, emissive: glassColor, emissiveIntensity: 0.14,
    transparent: true, opacity: 0.34, roughness: 0.12, metalness: 0.18, depthWrite: false, side: THREE.DoubleSide
  })));

  if (detail) {
    // 精密等高测绘环
    [-1.4, -0.95, -0.5, -0.05, 0.38, 0.74, 1.12, 1.5, 1.78].forEach((yy) => {
      const rr = yy <= -1.4 ? 0.54 : yy >= 1.5 ? 0.18 : yy >= 1.1 ? 0.25 : yy >= 0.74 ? 0.4 : yy >= 0.38 ? 0.53 : 0.575;
      const rMesh = new THREE.Mesh(
        new THREE.TorusGeometry(rr, 0.006, 6, 48),
        new THREE.MeshBasicMaterial({ color: 0xf3efe6, transparent: true, opacity: 0.32 })
      );
      rMesh.rotation.x = Math.PI / 2;
      rMesh.position.y = yy;
      g.add(rMesh);
    });
    // 弧形酒标框
    const lbl = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.CylinderGeometry(0.59, 0.59, 0.72, 32, 1, true, -0.82, 1.64), 24),
      new THREE.LineBasicMaterial({ color: goldColor, transparent: true, opacity: 0.78 })
    );
    lbl.position.y = -0.35;
    g.add(lbl);
  }

  if (showLiquid) {
    const liqGeo = new THREE.LatheGeometry([
      new THREE.Vector2(0, -1.5), new THREE.Vector2(0.49, -1.5), new THREE.Vector2(0.5, 0.12),
      new THREE.Vector2(0.44, 0.46), new THREE.Vector2(0.26, 0.74), new THREE.Vector2(0, 0.74)
    ], 40);
    g.add(new THREE.Mesh(liqGeo, new THREE.MeshPhysicalMaterial({
      color: goldColor, emissive: goldColor, emissiveIntensity: 0.28,
      transparent: true, opacity: 0.68, roughness: 0.18, depthWrite: false
    })));
    const foam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.26, 0.32, 0.13, 32),
      new THREE.MeshBasicMaterial({ color: 0xf7f2e7, transparent: true, opacity: 0.88 })
    );
    foam.position.y = 0.78;
    g.add(foam);
  }
  return g;
}

// 工业级哑光碳纤六旋翼冷链无人机（克制双色，结构利落）
function buildHexDrone(scale, frameColor, accentColor, { includePod = true, includeSkids = true } = {}) {
  const d = new THREE.Group();
  d.scale.setScalar(scale);

  const shell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.54, 0.44, 0.22, 6),
    new THREE.MeshStandardMaterial({ color: 0x1a222b, metalness: 0.72, roughness: 0.32 })
  );
  d.add(shell);
  d.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(shell.geometry),
    new THREE.LineBasicMaterial({ color: frameColor, transparent: true, opacity: 0.88 })
  ));
  // 双 RTK 定位天线
  for (const ox of [-0.22, 0.22]) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 6), new THREE.MeshBasicMaterial({ color: 0xf3efe6 }));
    mast.position.set(ox, 0.2, 0);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), new THREE.MeshBasicMaterial({ color: accentColor }));
    cap.position.set(ox, 0.3, 0);
    d.add(mast, cap);
  }

  const rotors = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(a) * 1.44;
    const z = Math.sin(a) * 1.44;
    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.075, 0.09),
      new THREE.MeshStandardMaterial({ color: 0x222c36, metalness: 0.65, roughness: 0.35 })
    );
    arm.position.set(Math.cos(a) * 0.88, 0.02, Math.sin(a) * 0.88);
    arm.rotation.y = -a;
    d.add(arm);

    const motor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.14, 0.16, 12),
      new THREE.MeshStandardMaterial({ color: 0x2d3748, metalness: 0.78, roughness: 0.25 })
    );
    motor.position.set(x, 0.09, z);
    d.add(motor);

    const guard = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.016, 8, 32),
      new THREE.MeshBasicMaterial({ color: i < 2 ? accentColor : frameColor, transparent: true, opacity: 0.82 })
    );
    guard.rotation.x = Math.PI / 2;
    guard.position.set(x, 0.17, z);
    d.add(guard);

    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 0.015, 0.068),
      new THREE.MeshBasicMaterial({ color: 0xf3efe6, transparent: true, opacity: 0.86 })
    );
    blade.position.set(x, 0.185, z);
    d.add(blade);
    rotors.push({ mesh: blade, dir: i % 2 === 0 ? 1 : -1 });
  }

  if (includeSkids) {
    const mat = new THREE.LineBasicMaterial({ color: frameColor, transparent: true, opacity: 0.75 });
    for (const s of [-1, 1]) {
      const pts = [new THREE.Vector3(s * 0.42, -0.08, 0.34), new THREE.Vector3(s * 0.65, -0.58, 0.44), new THREE.Vector3(s * 0.65, -0.58, -0.44), new THREE.Vector3(s * 0.42, -0.08, -0.34)];
      d.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat));
      const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.36, 8), new THREE.MeshBasicMaterial({ color: frameColor }));
      rail.rotation.x = Math.PI / 2;
      rail.position.set(s * 0.65, -0.58, 0);
      d.add(rail);
    }
  }
  if (includePod) {
    const pod = buildMineralGlass(new THREE.CylinderGeometry(0.32, 0.3, 0.48, 6), accentColor, { opacity: 0.38, edgeColor: accentColor });
    pod.position.set(0, -0.38, 0);
    d.add(pod);
  }
  d.userData.rotors = rotors;
  return d;
}

// 柔和微粒（像香槟/原浆中的细微气泡）
function buildSubtleParticles(color, count, anims, w, h, y0 = 0.2, size = 0.09) {
  const pos = new Float32Array(count * 3);
  const spd = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const r1 = Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1);
    const r2 = Math.abs((Math.sin(i * 78.233) * 43758.5453) % 1);
    const r3 = Math.abs((Math.sin(i * 39.425) * 43758.5453) % 1);
    pos[i * 3] = (r1 - 0.5) * w;
    pos[i * 3 + 1] = y0 + r2 * h;
    pos[i * 3 + 2] = (r3 - 0.5) * w * 0.55;
    spd[i] = 0.25 + (i % 6) * 0.11;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({
    size, color, map: DOT_TEX, transparent: true, opacity: 0.65, depthWrite: false, blending: THREE.AdditiveBlending
  }));
  anims.push((t, sim) => {
    const a = geo.attributes.position;
    const m = 0.5 + sim.demandRatio * 0.7;
    for (let i = 0; i < count; i++) {
      let y = a.getY(i) + 0.008 * spd[i] * m;
      if (y > y0 + h) y = y0;
      a.setY(i, y);
    }
    a.needsUpdate = true;
  });
  return pts;
}

// =====================================================================
// 5 座完全独立的专属场景底座 + 高精雕塑主视觉（彻底告别复制粘贴！）
// =====================================================================

// 00【总】：金沙滩月牙湾地形等高线沙盘 + 尖顶啤酒大棚 + 前置冷站 + 21 齿皇冠空域环
function buildScene0(ch, anims) {
  const root = new THREE.Group();
  const A = ch.accent;
  const S = ch.secondary;

  root.add(buildArchitecturalPlinth(7.4, 6.2, A, S));

  // 专属地形：14 条精致月牙湾 LiDAR 地形等高线脊（北侧啤酒城阶地 → 月牙细沙滩 → 南侧黄海波浪）
  const coastZ = (x) => Math.sin(x * 0.58 + 0.3) * 0.85 + 0.9;
  for (let row = 0; row < 16; row++) {
    const zBase = -2.85 + (row / 15) * 5.7;
    const pts = [];
    for (let i = 0; i <= 48; i++) {
      const x = -3.45 + (i / 48) * 6.9;
      const d = zBase - coastZ(x);
      let y = 0.06;
      if (d < -0.4) {
        y = 0.14 + Math.max(0, Math.sin(x * 0.9) * 0.08 + (-d - 0.4) * 0.09);
      } else if (d < 0.45) {
        y = 0.08 + (1 - (d + 0.4) / 0.85) * 0.08;
      } else {
        y = 0.03 + Math.sin(x * 1.8 + row) * 0.025;
      }
      pts.push(new THREE.Vector3(x, y, zBase));
    }
    const isShore = Math.abs(row - 10) <= 1;
    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: isShore ? A : row > 11 ? 0x4b7485 : 0x3b6859, transparent: true, opacity: isShore ? 0.92 : 0.38 })
    ));
  }

  // 北侧前置冷站六棱母港（专属建筑）
  const coldHub = buildMineralGlass(new THREE.CylinderGeometry(0.75, 0.9, 0.92, 6), S, { opacity: 0.32, edgeColor: S });
  coldHub.position.set(-2.1, 0.62, -1.3);
  root.add(coldHub);
  const hubMast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 1.4, 8), new THREE.MeshBasicMaterial({ color: A }));
  hubMast.position.set(-2.1, 1.35, -1.3);
  root.add(hubMast);

  // 啤酒城尖顶大棚建筑集群（哑光暗体 + 精致发光屋脊线）
  [
    [-0.55, -1.45, 0.92, 0.68, 0.72], [0.85, -1.25, 1.08, 0.9, 0.82], [2.15, -0.82, 0.78, 0.62, 0.68],
    [-1.1, -0.1, 0.86, 0.54, 0.68], [0.35, 0.05, 1.24, 1.06, 0.92], [1.75, 0.32, 0.88, 0.66, 0.72]
  ].forEach(([x, z, w, h, d], i) => {
    const col = i === 4 ? A : S;
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshStandardMaterial({ color: 0x151d24, metalness: 0.4, roughness: 0.55 }));
    body.position.set(x, 0.14 + h / 2, z);
    root.add(body);
    const bodyEdge = new THREE.LineSegments(new THREE.EdgesGeometry(body.geometry), new THREE.LineBasicMaterial({ color: col, transparent: true, opacity: 0.72 }));
    bodyEdge.position.copy(body.position);
    root.add(bodyEdge);
    const roof = buildMineralGlass(new THREE.ConeGeometry(Math.max(w, d) * 0.58, 0.34, 4), col, { opacity: 0.22, edgeColor: col });
    roof.rotation.y = Math.PI / 4;
    roof.position.set(x, 0.14 + h + 0.17, z);
    root.add(roof);
  });

  // 12 座沙滩微枢纽目标靶环 + 优雅抛物线金色航迹
  const start = new THREE.Vector3(-2.1, 1.48, -1.3);
  const hubs = [
    [-1.6, 1.25], [-0.45, 1.5], [0.75, 1.38], [1.95, 1.32], [2.65, 0.6], [1.75, 0.32],
    [0.35, 0.05], [0.85, -1.25], [2.15, -0.82], [-0.55, -1.45], [-2.55, 0.65], [2.7, -0.2]
  ];
  hubs.forEach(([hx, hz], idx) => {
    const pad = new THREE.Mesh(new THREE.RingGeometry(0.12, 0.18, 6), new THREE.MeshBasicMaterial({ color: idx % 3 === 0 ? A : 0xf3efe6, side: THREE.DoubleSide }));
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(hx, 0.14, hz);
    root.add(pad);

    const end = new THREE.Vector3(hx, 0.22, hz);
    const mid = start.clone().lerp(end, 0.5);
    mid.y = 2.65 + (idx % 4) * 0.44;
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(curve.getPoints(42)),
      new THREE.LineBasicMaterial({ color: idx % 2 === 0 ? A : S, transparent: true, opacity: idx % 2 === 0 ? 0.85 : 0.48 })
    ));
    if (idx < 5) {
      const dr = buildHexDrone(0.22, A, S, { includePod: true, includeSkids: false });
      root.add(dr);
      anims.push((t, sim) => {
        const u = (t * (0.12 + sim.demandRatio * 0.14) + idx * 0.2) % 1;
        dr.position.copy(curve.getPoint(u));
        if (dr.userData.rotors) dr.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 14 * r.dir));
      });
    }
  });

  // 顶层悬浮 21 齿皇冠空域基准环（精致金属感）
  const crown = buildCrownCap(1.52, 0.1, A, 0xf3efe6);
  crown.position.y = 4.35;
  root.add(crown);
  anims.push((t) => { crown.rotation.z = t * 0.16; });

  root.add(buildSubtleParticles(A, 90, anims, 6.2, 4.2, 0.35, 0.08));
  return root;
}

// 01【瓶】：专属酿造与冷链质检实验底座 + 爆炸解构欧式原浆酒瓶
function buildScene1(ch, anims) {
  const root = new THREE.Group();
  const A = ch.accent;
  const S = ch.secondary;

  root.add(buildArchitecturalPlinth(6.8, 5.6, A, S));

  // 专属底座：左侧三联紫铜/曜石糖化发酵罐群 + 弯曲冷媒微管线
  [-1.95, -1.25, -0.55].forEach((tx, idx) => {
    const h = 0.92 + (idx === 1 ? 0.28 : 0);
    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, h, 20),
      new THREE.MeshStandardMaterial({ color: 0x1c2824, metalness: 0.72, roughness: 0.28 })
    );
    tank.position.set(tx, h / 2, -1.5);
    root.add(tank);
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.22, 20),
      new THREE.MeshStandardMaterial({ color: 0x263832, metalness: 0.72, roughness: 0.28 })
    );
    cone.position.set(tx, h + 0.11, -1.5);
    root.add(cone);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.015, 6, 24), new THREE.MeshBasicMaterial({ color: idx === 1 ? S : A }));
    band.rotation.x = Math.PI / 2;
    band.position.set(tx, h * 0.6, -1.5);
    root.add(band);
  });

  // 弧形冷媒管道连接发酵罐 → 中心酒瓶底座
  const pipeCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.25, 0.6, -1.2), new THREE.Vector3(-1.2, 0.32, -0.3), new THREE.Vector3(-0.7, 0.25, 0.0)
  ]);
  root.add(new THREE.Mesh(new THREE.TubeGeometry(pipeCurve, 24, 0.04, 8, false), new THREE.MeshStandardMaterial({ color: A, emissive: A, emissiveIntensity: 0.25, metalness: 0.6 })));

  // 右前：NFC 激光测温质检拱门 + 滑行中的 6 只微缩原浆瓶
  const track = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 0.42), new THREE.MeshStandardMaterial({ color: 0x151c22, metalness: 0.5 }));
  track.position.set(1.4, 0.08, 1.55);
  root.add(track);
  const arch = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.32, 0.75, 0.62)), new THREE.LineBasicMaterial({ color: S }));
  arch.position.set(1.4, 0.46, 1.55);
  root.add(arch);
  const qcBottles = [];
  for (let i = 0; i < 6; i++) {
    const mb = buildBeerBottle(0.16, A, S, { showLiquid: true, detail: false });
    mb.position.set(0.3 + i * 0.44, 0.36, 1.55);
    root.add(mb);
    qcBottles.push({ m: mb, base: i / 6 });
  }

  // 主雕塑：巨型欧式原浆酒瓶透明剖面 + 21 齿压铸金盖 + 爆炸展开六棱气凝胶双半壳 + 三轴陀螺双环
  const hero = new THREE.Group();
  hero.position.set(0, 2.75, 0);
  root.add(hero);

  const bottle = buildBeerBottle(1.36, A, S, { showLiquid: true, detail: true });
  hero.add(bottle);

  const cap = buildCrownCap(0.6, 0.18, S, 0xf3efe6);
  cap.position.set(0, 2.95, 0);
  hero.add(cap);

  // 左右爆炸式六棱 PCM 蓄冷半壳
  const shellL = buildMineralGlass(new THREE.CylinderGeometry(1.22, 1.22, 2.65, 6, 1, true, Math.PI * 0.56, Math.PI * 0.88), A, { opacity: 0.14, edgeColor: A, threshold: 8 });
  shellL.position.set(-1.05, -0.18, 0);
  hero.add(shellL);
  const shellR = buildMineralGlass(new THREE.CylinderGeometry(1.22, 1.22, 2.65, 6, 1, true, -Math.PI * 0.44, Math.PI * 0.88), S, { opacity: 0.12, edgeColor: S, threshold: 8 });
  shellR.position.set(1.05, -0.18, 0);
  hero.add(shellR);

  // 三轴陀螺阻尼双圆环（细雅暖金+翡翠）
  const g1 = new THREE.Mesh(new THREE.TorusGeometry(1.98, 0.018, 8, 72), new THREE.MeshBasicMaterial({ color: A, transparent: true, opacity: 0.78 }));
  g1.rotation.set(0.55, 0.18, 0.1);
  hero.add(g1);
  const g2 = new THREE.Mesh(new THREE.TorusGeometry(2.26, 0.014, 8, 72), new THREE.MeshBasicMaterial({ color: S, transparent: true, opacity: 0.7 }));
  g2.rotation.set(-0.46, 0.62, 0.22);
  hero.add(g2);

  // 底部测温同心圈
  for (const r of [0.95, 1.38]) {
    const sr = new THREE.Mesh(new THREE.RingGeometry(r - 0.025, r, 64), new THREE.MeshBasicMaterial({ color: r > 1.2 ? S : A, side: THREE.DoubleSide, transparent: true, opacity: 0.6 }));
    sr.rotation.x = -Math.PI / 2;
    sr.position.y = 0.04;
    root.add(sr);
  }

  root.add(buildSubtleParticles(S, 75, anims, 0.9, 2.5, 1.15, 0.08));
  root.add(buildSubtleParticles(A, 55, anims, 5.4, 4.6, 0.4, 0.07));

  anims.push((t, sim) => {
    cap.position.y = 2.95 + Math.sin(t * 2.0) * 0.08;
    cap.rotation.z = t * 0.28;
    bottle.rotation.y = t * 0.14;
    g1.rotation.z = t * 0.18;
    g2.rotation.y = -t * 0.15;
    qcBottles.forEach(({ m, base }) => {
      const u = (base + t * (0.08 + sim.demandRatio * 0.08)) % 1;
      m.position.x = 0.15 + u * 2.5;
    });
  });
  return root;
}

// 02【步】：专属金沙滩人潮热力沙盘底座 + 工业六旋翼光纤索降双瓶胶囊 + 六边形微枢纽塔
function buildScene2(ch, anims) {
  const root = new THREE.Group();
  const A = ch.accent;
  const S = ch.secondary;

  root.add(buildArchitecturalPlinth(7.2, 6.0, A, S));

  // 专属底座：金沙滩细沙波纹条带 + 两侧微缩沙滩帐篷与红珊瑚拥堵人潮热力地形
  for (let i = 0; i < 12; i++) {
    const z = -2.5 + (i / 11) * 5.0;
    const pts = [];
    for (let j = 0; j <= 40; j++) {
      const x = -3.3 + (j / 40) * 6.6;
      const dist = Math.hypot(x, z);
      const peak = dist > 1.45 ? Math.exp(-Math.pow((Math.abs(x) - 2.1) / 0.85, 2) - Math.pow(z / 1.3, 2)) : 0;
      pts.push(new THREE.Vector3(x, 0.04 + peak * 0.52, z));
    }
    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: i % 2 === 0 ? 0x627c8e : A, transparent: true, opacity: 0.34 })
    ));
  }

  // 拥堵人潮热力点云柱（克制珊瑚红，仅在左右拥堵走廊出现）
  for (let i = 0; i < 18; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const x = side * (1.75 + (Math.sin(i * 4.3) * 0.5 + 0.5) * 1.15);
    const z = ((i % 9) - 4) * 0.52;
    const h = 0.25 + (Math.cos(i * 2.1) * 0.5 + 0.5) * 0.65;
    const col = h > 0.65 ? 0xd46d53 : S;
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, h, 0.18),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.22, roughness: 0.4, transparent: true, opacity: 0.82 })
    );
    bar.position.set(x, h / 2 + 0.02, z);
    root.add(bar);
  }

  // 中心六边形智能恒温取酒微枢纽塔 + 同心引导环
  const tower = buildMineralGlass(new THREE.CylinderGeometry(1.08, 1.38, 1.1, 6), A, { opacity: 0.24, edgeColor: A });
  tower.position.set(0, 0.62, 0);
  root.add(tower);
  for (const [r, c] of [[0.68, S], [1.05, A], [1.55, 0xf3efe6]]) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(r - 0.03, r, 48), new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, transparent: true, opacity: 0.72 }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 1.2, 0);
    root.add(ring);
  }

  // 悬停大型精密工业六旋翼无人机
  const drone = buildHexDrone(1.32, A, S, { includePod: false, includeSkids: true });
  drone.position.set(0, 4.75, 0);
  root.add(drone);

  // 克制下洗激光测距虚线锥
  const cone = new THREE.Mesh(
    new THREE.CylinderGeometry(0.95, 1.65, 3.4, 32, 1, true),
    new THREE.MeshBasicMaterial({ color: A, transparent: true, opacity: 0.055, side: THREE.DoubleSide, depthWrite: false })
  );
  cone.position.set(0, 2.95, 0);
  root.add(cone);

  // 光纤索降缆 + 双瓶琥珀冷链胶囊
  root.add(new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 4.55, 0), new THREE.Vector3(0, 1.25, 0)]),
    new THREE.LineBasicMaterial({ color: S })
  ));
  const pod = new THREE.Group();
  pod.position.set(0, 2.95, 0);
  pod.add(buildMineralGlass(new THREE.CylinderGeometry(0.58, 0.54, 1.08, 6), S, { opacity: 0.22, edgeColor: S }));
  for (const ox of [-0.19, 0.19]) {
    const mb = buildBeerBottle(0.26, 0x3db887, S, { showLiquid: true, detail: false });
    mb.position.set(ox, 0, 0);
    pod.add(mb);
  }
  const scanHex = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.014, 6, 6), new THREE.MeshBasicMaterial({ color: A }));
  scanHex.rotation.x = Math.PI / 2;
  pod.add(scanHex);
  root.add(pod);

  // 左侧直飞越障抛物参考线
  const arc = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-2.85, 0.85, 0.2), new THREE.Vector3(-1.5, 4.85, 0), new THREE.Vector3(0, 4.75, 0));
  root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(arc.getPoints(36)), new THREE.LineBasicMaterial({ color: S, transparent: true, opacity: 0.72 })));

  root.add(buildSubtleParticles(A, 70, anims, 5.2, 4.4, 0.5, 0.075));

  anims.push((t, sim) => {
    pod.position.y = 2.98 + Math.sin(t * (1.2 + sim.demandRatio * 0.5)) * 0.45;
    scanHex.rotation.z = t * 0.55;
    drone.position.y = 4.75 + Math.sin(t * 1.1) * 0.07;
    if (drone.userData.rotors) drone.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 15 * r.dir));
  });
  return root;
}

// 03【青】：专属海岸礁石 + 灯塔 + 测风气象站底座 + 0–300m 四层全息空域切片塔
function buildScene3(ch, anims) {
  const root = new THREE.Group();
  const A = ch.accent;
  const S = ch.secondary;

  root.add(buildArchitecturalPlinth(6.8, 5.8, A, S));

  // 专属底座：海岸礁石等高线 + 极简圆柱滨海灯塔（青岛海滨意象！）
  for (let i = 0; i < 10; i++) {
    const z = -2.4 + (i / 9) * 4.8;
    const pts = [];
    for (let j = 0; j <= 36; j++) {
      const x = -3.1 + (j / 36) * 6.2;
      const rocky = Math.exp(-Math.pow((x + 1.8) / 1.1, 2) - Math.pow((z - 1.0) / 0.95, 2)) * 0.48;
      pts.push(new THREE.Vector3(x, 0.04 + rocky + (z > 0.5 ? Math.sin(x * 2 + i) * 0.03 : 0), z));
    }
    root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: i > 5 ? A : 0x455a64, transparent: true, opacity: 0.45 })));
  }
  const lh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 1.12, 16), new THREE.MeshStandardMaterial({ color: 0xe6e2d8, roughness: 0.4, metalness: 0.2 }));
  lh.position.set(-1.9, 0.62, 1.05);
  const lhCap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.18, 12), new THREE.MeshBasicMaterial({ color: S }));
  lhCap.position.set(-1.9, 1.24, 1.05);
  root.add(lh, lhCap);

  // 四层垂直空域切片塔
  const tw = 5.2;
  const td = 4.4;
  [
    { y: 1.05, c: 0xb86452, op: 0.11 }, // L1 净空层
    { y: 2.15, c: 0x5c9ab5, op: 0.1 },  // L2 索降缓冲层
    { y: 3.3, c: A, op: 0.17 },         // L3 静音走廊
    { y: 4.5, c: S, op: 0.11 }          // L4 灯光秀隔离穹顶
  ].forEach((sl, idx) => {
    const slab = buildMineralGlass(new THREE.BoxGeometry(tw, 0.05, td), sl.c, { opacity: sl.op, edgeColor: sl.c, edgeOpacity: idx === 2 ? 0.95 : 0.62 });
    slab.position.y = sl.y;
    root.add(slab);
    if (idx === 2) {
      const g = new THREE.GridHelper(td, 8, A, A);
      g.scale.set(tw / td, 1, 1);
      g.position.y = sl.y + 0.032;
      g.material.transparent = true;
      g.material.opacity = 0.28;
      root.add(g);
    }
  });

  // 四角极细高度刻度立柱
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      root.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(sx * tw / 2, 0.05, sz * td / 2), new THREE.Vector3(sx * tw / 2, 4.95, sz * td / 2)]),
        new THREE.LineBasicMaterial({ color: 0xf3efe6, transparent: true, opacity: 0.24 })
      ));
    }
  }

  // L4 顶部灯光秀动态电子围栏半球穹顶
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(2.05, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: S, wireframe: true, transparent: true, opacity: 0.34 })
  );
  dome.scale.set(1.12, 0.5, 0.9);
  dome.position.y = 4.53;
  root.add(dome);

  // 超声测风雷达站立杆
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 3.4, 8), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.7 }));
  mast.position.set(1.85, 1.75, -1.3);
  const dish = buildMineralGlass(new THREE.ConeGeometry(0.38, 0.22, 16), S, { opacity: 0.32, edgeColor: S });
  dish.position.set(1.85, 3.55, -1.3);
  dish.rotation.x = Math.PI * 0.35;
  root.add(mast, dish);

  // L3 双向静音走廊 + 两架抗风侧倾无人机
  for (const lz of [-0.85, 0.85]) {
    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2.5, 3.45, lz), new THREE.Vector3(2.5, 3.45, lz)]),
      new THREE.LineBasicMaterial({ color: lz > 0 ? S : A })
    ));
  }
  const d1 = buildHexDrone(0.5, A, S, { includePod: true, includeSkids: true });
  d1.position.set(-0.85, 3.52, 0.85);
  const d2 = buildHexDrone(0.45, 0xf3efe6, A, { includePod: true, includeSkids: true });
  d2.position.set(0.9, 3.52, -0.85);
  root.add(d1, d2);

  // 12 条丝滑 3D 海风流线带
  const winds = [];
  for (let i = 0; i < 12; i++) {
    const y0 = 1.45 + (i / 11) * 3.0;
    const z0 = ((i * 1.37) % 3.6) - 1.8;
    const pts = [];
    for (let s = 0; s <= 32; s++) {
      const t = s / 32;
      pts.push(new THREE.Vector3(-3.1 + t * 6.2, y0 + Math.sin(t * Math.PI * 2 + i) * 0.16, z0 + Math.cos(t * Math.PI * 1.5 + i) * 0.28));
    }
    const ln = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: i % 4 === 0 ? S : A, transparent: true, opacity: i % 4 === 0 ? 0.72 : 0.36 })
    );
    root.add(ln);
    winds.push(ln);
  }

  anims.push((t, sim) => {
    const tilt = -(sim.windMs / 13.8) * 0.26;
    d1.rotation.z = tilt;
    d2.rotation.z = -tilt * 0.8;
    d1.position.x = -0.85 + Math.sin(t * 0.8) * 0.8;
    d2.position.x = 0.9 + Math.cos(t * 0.78) * 0.8;
    if (d1.userData.rotors) d1.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 14 * r.dir));
    if (d2.userData.rotors) d2.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 14 * r.dir));
    dome.rotation.y = t * 0.08;
    dish.rotation.z = t * 0.5;
    winds.forEach((ln, idx) => { ln.position.x = Math.sin(t * (0.45 + sim.windMs * 0.07) + idx) * 0.22; });
  });
  return root;
}

// 04【云】：专属光储光伏板阵列 + 6 座自动换电母港底座 + AI 多壳层算力晶核 + 三维倾斜轨道百机蜂群
function buildScene4(ch, anims) {
  const root = new THREE.Group();
  const A = ch.accent;
  const S = ch.secondary;

  root.add(buildArchitecturalPlinth(7.0, 6.0, A, S));

  // 专属底座：左侧深蓝倾斜光伏绿电板阵
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const pv = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.04, 0.34),
        new THREE.MeshStandardMaterial({ color: 0x1e3547, emissive: 0x2c5c7a, emissiveIntensity: 0.25, metalness: 0.65, roughness: 0.25 })
      );
      pv.position.set(-2.55 + c * 0.66, 0.16, -0.7 + r * 0.62);
      pv.rotation.x = 0.38;
      root.add(pv);
    }
  }

  // 同心金色夜经济能量涟漪
  for (let r = 0.78; r <= 2.95; r += 0.54) {
    const rip = new THREE.Mesh(
      new THREE.RingGeometry(r - 0.025, r, 72),
      new THREE.MeshBasicMaterial({ color: r < 1.8 ? S : A, side: THREE.DoubleSide, transparent: true, opacity: Math.max(0.16, 0.68 - r * 0.16) })
    );
    rip.rotation.x = -Math.PI / 2;
    rip.position.y = 0.02;
    root.add(rip);
  }

  const center = new THREE.Vector3(0, 3.65, 0);

  // 6 座六棱自动换电补冷母港 + 光纤直连中央算力晶核
  for (let i = 0; i < 6; i++) {
    const th = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const px = Math.cos(th) * 2.45;
    const pz = Math.sin(th) * 2.1;
    const dock = buildMineralGlass(new THREE.CylinderGeometry(0.32, 0.42, 0.58, 6), i % 2 === 0 ? A : S, { opacity: 0.3, edgeColor: i % 2 === 0 ? A : S });
    dock.position.set(px, 0.31, pz);
    root.add(dock);
    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(px, 0.62, pz), center]),
      new THREE.LineBasicMaterial({ color: i % 2 === 0 ? A : S, transparent: true, opacity: 0.48 })
    ));
  }

  // 中央多壳层 AI 蜂群算力晶核
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.72, 0),
    new THREE.MeshStandardMaterial({ color: A, emissive: S, emissiveIntensity: 0.42, metalness: 0.5, roughness: 0.2 })
  );
  core.position.copy(center);
  root.add(core);
  const cage1 = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.32, 1), 1), new THREE.LineBasicMaterial({ color: S, transparent: true, opacity: 0.78 }));
  cage1.position.copy(center);
  root.add(cage1);
  const cage2 = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(1.82, 0), 1), new THREE.LineBasicMaterial({ color: A, transparent: true, opacity: 0.4 }));
  cage2.position.copy(center);
  root.add(cage2);

  // 三条倾斜星轨环
  const orbits = [
    { r: 2.35, rx: 1.24, rz: 0.28, col: A },
    { r: 2.82, rx: 1.44, rz: -0.34, col: S },
    { r: 3.22, rx: 1.12, rz: 0.52, col: 0xf3efe6 }
  ].map((o) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(o.r, 0.018, 8, 84), new THREE.MeshBasicMaterial({ color: o.col, transparent: true, opacity: 0.7 }));
    ring.rotation.set(o.rx, 0, o.rz);
    ring.position.copy(center);
    root.add(ring);
    return ring;
  });

  // 28 架环绕调度微光节点机
  const swarm = [];
  for (let i = 0; i < 28; i++) {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.095, 0), new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? A : i % 3 === 1 ? S : 0xf3efe6 }));
    root.add(m);
    swarm.push({ m, p: (i / 28) * Math.PI * 2, r: 2.25 + (i % 3) * 0.45, y: 2.75 + (i % 4) * 0.62 });
  }

  root.add(buildSubtleParticles(A, 90, anims, 5.2, 4.6, 0.4, 0.075));

  anims.push((t, sim) => {
    core.rotation.y = t * 0.58;
    core.rotation.x = -t * 0.36;
    cage1.rotation.y = -t * 0.2;
    cage2.rotation.z = t * 0.12;
    orbits[0].rotation.z = 0.28 + t * 0.14;
    orbits[1].rotation.z = -0.34 - t * 0.1;
    const spd = 0.42 + sim.demandRatio * 0.6;
    swarm.forEach((s) => {
      const a = s.p + t * spd;
      s.m.position.set(Math.cos(a) * s.r, s.y + Math.sin(a * 2) * 0.2, Math.sin(a) * s.r * 0.8);
    });
  });
  return root;
}

function buildHotspotMarkers(ch) {
  const g = new THREE.Group();
  const markers = [];
  ch.hotspots.forEach((hs, idx) => {
    const m = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.2, 0),
      new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? ch.accent : ch.secondary, transparent: true, opacity: 0.92 })
    );
    m.position.set(...hs.target);
    m.userData.hotspotId = hs.id;
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.34, 24), new THREE.MeshBasicMaterial({ color: 0xf3efe6, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }));
    ring.lookAt(16, 11.2, 16);
    m.add(ring);
    g.add(m);
    markers.push({ mesh: m, ring, base: new THREE.Vector3(...hs.target), idx });
  });
  return { group: g, markers };
}

export function createIsometricCubeEngine(container) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.add(new THREE.AmbientLight(0xd9e4ec, 0.82));
  const key = new THREE.DirectionalLight(0xfff5e4, 1.5);
  key.position.set(12, 22, 14);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x9ec5e0, 0.85);
  rim.position.set(-14, 9, -10);
  scene.add(rim);

  const camera = new THREE.OrthographicCamera(-6, 6, 6, -6, 0.1, 100);
  const DEFAULT_POS = new THREE.Vector3(16, 11.2, 16);
  const DEFAULT_TARGET = new THREE.Vector3(0, 2.35, 0);
  let frustumSize = 10.6;

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minZoom = 0.72;
  controls.maxZoom = 2.6;
  controls.maxPolarAngle = Math.PI * 0.48;
  controls.minPolarAngle = Math.PI * 0.12;

  const stageGroup = new THREE.Group();
  scene.add(stageGroup);

  let activeAnims = [];
  let activeMarkers = [];
  let activeHotspotId = null;
  let showMarkers = true;
  let currentChapter = null;
  let currentSim = { demandRatio: 0.9, windMs: 6.8 };
  let onHotspotPick = null;
  let onCameraUpdate = null;
  let rafId = 0;
  let running = true;
  let camGoal = null;
  let lastW = 800;
  let lastH = 800;

  function resize(w, h) {
    lastW = Math.max(100, w || container.clientWidth || 800);
    lastH = Math.max(100, h || container.clientHeight || 800);
    const aspect = lastW / lastH;
    camera.left = (-frustumSize * aspect) / 2;
    camera.right = (frustumSize * aspect) / 2;
    camera.top = frustumSize / 2;
    camera.bottom = -frustumSize / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(lastW, lastH, false);
    renderer.domElement.style.width = `${lastW}px`;
    renderer.domElement.style.height = `${lastH}px`;
  }

  function applyImmediateCamera(zoomOverride = 1.0) {
    camGoal = null;
    camera.position.copy(DEFAULT_POS);
    camera.zoom = zoomOverride;
    camera.updateProjectionMatrix();
    controls.target.copy(DEFAULT_TARGET);
    controls.update();
  }

  function setChapter(ch, { isPrintMode = false, width = null, height = null } = {}) {
    currentChapter = ch;
    activeHotspotId = null;
    showMarkers = !isPrintMode;
    while (stageGroup.children.length) stageGroup.remove(stageGroup.children[0]);
    activeAnims = [];

    let built;
    if (ch.id === 0) built = buildScene0(ch, activeAnims);
    else if (ch.id === 1) built = buildScene1(ch, activeAnims);
    else if (ch.id === 2) built = buildScene2(ch, activeAnims);
    else if (ch.id === 3) built = buildScene3(ch, activeAnims);
    else built = buildScene4(ch, activeAnims);
    stageGroup.add(built);

    const { group: mGrp, markers } = buildHotspotMarkers(ch);
    mGrp.visible = showMarkers;
    stageGroup.add(mGrp);
    activeMarkers = markers;

    frustumSize = isPrintMode ? 9.8 : 10.4;
    resize(width, height);
    applyImmediateCamera(isPrintMode ? 1.02 : 1.0);
    renderFrame(0.8);
    renderFrame(0.82);
  }

  function projectToPx(vec3) {
    const v = new THREE.Vector3(...vec3);
    v.project(camera);
    return { x: (v.x * 0.5 + 0.5) * lastW, y: (-v.y * 0.5 + 0.5) * lastH };
  }

  function focusHotspot(hsId) {
    if (!currentChapter) return;
    if (!hsId) return resetCamera();
    const hs = currentChapter.hotspots.find((h) => h.id === hsId);
    if (!hs) return;
    activeHotspotId = hs.id;
    camGoal = { target: new THREE.Vector3(...hs.target), zoom: hs.zoom || 1.48 };
  }

  function resetCamera() {
    activeHotspotId = null;
    camGoal = { target: DEFAULT_TARGET.clone(), zoom: 1.0, pos: DEFAULT_POS.clone() };
  }

  function renderFrame(t) {
    activeAnims.forEach((fn) => fn(t, currentSim));
    activeMarkers.forEach(({ mesh, ring, base, idx }) => {
      const sel = currentChapter && currentChapter.hotspots[idx]?.id === activeHotspotId;
      mesh.position.y = base.y + Math.sin(t * 1.8 + idx) * 0.05;
      ring.scale.setScalar(sel ? 1.38 : 1 + Math.sin(t * 3 + idx) * 0.08);
      ring.lookAt(camera.position);
    });
    renderer.render(scene, camera);
    if (onCameraUpdate) onCameraUpdate();
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = null;
  renderer.domElement.addEventListener('pointerdown', (e) => { downPos = { x: e.clientX, y: e.clientY }; camGoal = null; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!downPos || !showMarkers) return;
    if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 6) return;
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(activeMarkers.map((m) => m.mesh), false);
    if (hits.length > 0) {
      const id = hits[0].object.userData.hotspotId;
      focusHotspot(id);
      if (onHotspotPick) onHotspotPick(id);
    }
  });

  let last = performance.now();
  const tStart = last;
  function tick(now) {
    if (!running) return;
    rafId = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (camGoal) {
      const k = 1 - Math.exp(-7.2 * dt);
      controls.target.lerp(camGoal.target, k);
      camera.zoom += (camGoal.zoom - camera.zoom) * k;
      if (camGoal.pos) camera.position.lerp(camGoal.pos, k);
      camera.updateProjectionMatrix();
      if (controls.target.distanceTo(camGoal.target) < 0.01 && Math.abs(camera.zoom - camGoal.zoom) < 0.01) camGoal = null;
    }
    controls.update();
    renderFrame((now - tStart) * 0.001 + 0.8);
  }

  return {
    setChapter,
    setSimState: (s) => { currentSim = s; },
    focusHotspot,
    resetCamera,
    resize,
    projectToPx,
    setOnHotspotPick: (cb) => { onHotspotPick = cb; },
    setOnCameraUpdate: (cb) => { onCameraUpdate = cb; },
    getCanvas: () => renderer.domElement,
    renderStatic: (t = 0.8) => renderFrame(t),
    start: () => { running = true; last = performance.now(); tick(last); },
    stop: () => { running = false; cancelAnimationFrame(rafId); },
    dispose: () => { running = false; cancelAnimationFrame(rafId); controls.dispose(); renderer.dispose(); }
  };
}

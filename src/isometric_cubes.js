// 《瓶步青云》V2 正轴测透明玻璃“视觉立方体”引擎（对标《四大发明》精密建筑剖面美学）
// 核心升级：真·OrthographicCamera 正轴测 + 无强泛光高锐度渲染 + 48刻度工坊底座 + 建筑化空心立体汉字（瓶/步/青/云/总）

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function createSoftDotTexture() {
  const c = document.createElement('canvas');
  c.width = 48;
  c.height = 48;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.35, 'rgba(255,255,255,0.65)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 48, 48);
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

const DOT_TEX = createSoftDotTexture();

function makeTelemetryScreenTexture(accentHex = '#1AF298', bgHex = '#03130c') {
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 160, 96);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 3;
  ctx.strokeRect(3, 3, 154, 90);
  // 迷你折线与柱状
  for (let i = 0; i < 8; i++) {
    const h = 14 + Math.abs(Math.sin(i * 0.9 + 0.4)) * 42;
    ctx.fillStyle = accentHex;
    ctx.globalAlpha = 0.55;
    ctx.fillRect(14 + i * 16, 78 - h, 10, h);
  }
  ctx.globalAlpha = 1;
  ctx.beginPath();
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  for (let i = 0; i < 8; i++) {
    const x = 19 + i * 16;
    const y = 62 - Math.abs(Math.sin(i * 0.7)) * 38;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  const t = new THREE.CanvasTexture(c);
  t.needsUpdate = true;
  return t;
}

// 核心构件 1：建筑级透明亚克力玻璃方舱（双层锐利边缘线 + 通透有色玻璃壁 + 可选发光内底板）
function buildGlassBox(w, h, d, color, { wallOpacity = 0.16, edgeOpacity = 0.94, innerFloor = false, innerColor = null } = {}) {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.18,
    transparent: true,
    opacity: wallOpacity,
    roughness: 0.14,
    metalness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  g.add(new THREE.Mesh(geo, mat));

  // 主棱边荧光线
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: edgeOpacity })
  );
  g.add(edges);

  // 高亮顶框白线增强建筑体块层次
  const topGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(w * 0.99, d * 0.99));
  const topFrame = new THREE.LineSegments(
    topGeo,
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.34 })
  );
  topFrame.rotation.x = -Math.PI / 2;
  topFrame.position.y = h / 2 + 0.004;
  g.add(topFrame);

  if (innerFloor) {
    const fl = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 0.94, d * 0.94),
      new THREE.MeshBasicMaterial({
        color: innerColor ?? color,
        transparent: true,
        opacity: 0.24,
        side: THREE.DoubleSide
      })
    );
    fl.rotation.x = -Math.PI / 2;
    fl.position.y = -h / 2 + 0.015;
    g.add(fl);
  }
  return g;
}

// 核心构件 2：沿着任意两点构建建筑化透明玻璃走廊梁（用于拼装巨型立体汉字“瓶/步/青/云”）
function buildGlassStroke(p1, p2, thickness, depth, color, secondary = 0xffffff) {
  const v1 = new THREE.Vector3(...p1);
  const v2 = new THREE.Vector3(...p2);
  const dir = v2.clone().sub(v1);
  const len = Math.max(0.08, dir.length());
  const mid = v1.clone().add(v2).multiplyScalar(0.5);

  const g = new THREE.Group();
  const beam = buildGlassBox(len + thickness * 0.22, thickness, depth, color, {
    wallOpacity: 0.19,
    edgeOpacity: 0.95,
    innerFloor: true,
    innerColor: secondary
  });
  g.add(beam);

  // 内部中线导流轨道（赋予汉字“立体科技管廊”的精致细节）
  if (len > 0.7) {
    const pipe = new THREE.Mesh(
      new THREE.BoxGeometry(len * 0.88, thickness * 0.12, depth * 0.14),
      new THREE.MeshBasicMaterial({ color: secondary, transparent: true, opacity: 0.62 })
    );
    pipe.position.y = -thickness * 0.14;
    g.add(pipe);

    // 等距隔断肋板
    const ribs = Math.min(5, Math.max(1, Math.floor(len / 0.85)));
    for (let i = 1; i <= ribs; i++) {
      const rx = -len / 2 + (i / (ribs + 1)) * len;
      const rib = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.PlaneGeometry(depth * 0.9, thickness * 0.9)),
        new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.2 })
      );
      rib.rotation.y = Math.PI / 2;
      rib.position.x = rx;
      g.add(rib);
    }
  }

  g.position.copy(mid);
  const angle = Math.atan2(dir.y, dir.x);
  g.rotation.z = angle;
  return g;
}

// 微缩工业设备：精密六旋翼冷链无人机
function buildMiniHexDrone(scale, primary, accent) {
  const d = new THREE.Group();
  d.scale.setScalar(scale);
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.36, 0.2, 6),
    new THREE.MeshStandardMaterial({ color: primary, emissive: primary, emissiveIntensity: 0.35, metalness: 0.3, roughness: 0.3 })
  );
  d.add(body);

  const pod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.24, 0.38, 6),
    new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.4, roughness: 0.2 })
  );
  pod.position.y = -0.3;
  d.add(pod);

  const rotors = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * 1.15;
    const z = Math.sin(a) * 1.15;
    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.06, 0.08),
      new THREE.MeshBasicMaterial({ color: primary })
    );
    arm.position.set(x * 0.5, 0.02, z * 0.5);
    arm.rotation.y = -a;
    d.add(arm);

    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.025, 6, 20),
      new THREE.MeshBasicMaterial({ color: i < 2 ? accent : primary, transparent: true, opacity: 0.9 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.set(x, 0.14, z);
    d.add(ring);

    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.02, 0.06),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.85 })
    );
    blade.position.set(x, 0.15, z);
    d.add(blade);
    rotors.push({ mesh: blade, dir: i % 2 === 0 ? 1 : -1 });
  }
  d.userData.rotors = rotors;
  return d;
}

// 微缩工业设备：三联发光原浆发酵罐
function buildFermenterCluster(primary, accent) {
  const g = new THREE.Group();
  [-0.52, 0, 0.52].forEach((ox, i) => {
    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.2, 0.72 + (i === 1 ? 0.16 : 0), 16),
      new THREE.MeshStandardMaterial({ color: 0xd9e8e2, emissive: primary, emissiveIntensity: 0.14, metalness: 0.55, roughness: 0.25 })
    );
    tank.position.set(ox, 0.42 + (i === 1 ? 0.08 : 0), 0);
    g.add(tank);
    const band = new THREE.Mesh(
      new THREE.TorusGeometry(0.21, 0.018, 6, 20),
      new THREE.MeshBasicMaterial({ color: i === 1 ? accent : primary })
    );
    band.rotation.x = Math.PI / 2;
    band.position.set(ox, 0.55, 0);
    g.add(band);
  });
  return g;
}

// 微缩工业设备：移动青啤绿瓶传送带
function buildBottleConveyor(primary, accent, anims) {
  const g = new THREE.Group();
  const belt = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.14, 0.46),
    new THREE.MeshStandardMaterial({ color: 0x102028, metalness: 0.4, roughness: 0.5 })
  );
  belt.position.y = 0.22;
  g.add(belt);
  const rail = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(2.12, 0.16, 0.48)),
    new THREE.LineBasicMaterial({ color: primary })
  );
  rail.position.y = 0.22;
  g.add(rail);

  const bottles = [];
  for (let i = 0; i < 8; i++) {
    const b = new THREE.Group();
    const body = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.06, 0.22, 10),
      new THREE.MeshStandardMaterial({ color: 0x1af298, emissive: 0x0a7a4b, emissiveIntensity: 0.4 })
    );
    body.position.y = 0.11;
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.05, 0.12, 8),
      new THREE.MeshStandardMaterial({ color: 0x1af298, emissive: 0x0a7a4b, emissiveIntensity: 0.4 })
    );
    neck.position.y = 0.27;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.028, 8), new THREE.MeshBasicMaterial({ color: accent }));
    cap.position.y = 0.34;
    b.add(body, neck, cap);
    b.position.set(-0.9 + i * 0.26, 0.29, 0);
    g.add(b);
    bottles.push({ mesh: b, base: i / 8 });
  }
  anims.push((t, sim) => {
    const spd = 0.09 + sim.demandRatio * 0.1;
    bottles.forEach(({ mesh, base }) => {
      const p = (base + t * spd) % 1;
      mesh.position.x = -0.95 + p * 1.9;
    });
  });
  return g;
}

// 微缩工业设备：发光控制台 + 迷你操纵员
function buildControlDesk(primary, accent) {
  const g = new THREE.Group();
  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.34, 0.42),
    new THREE.MeshStandardMaterial({ color: 0x182530, metalness: 0.4, roughness: 0.4 })
  );
  desk.position.y = 0.17;
  g.add(desk);
  const scrTex = makeTelemetryScreenTexture(typeof primary === 'string' ? primary : `#${primary.toString(16).padStart(6, '0')}`);
  const scr = new THREE.Mesh(
    new THREE.PlaneGeometry(0.86, 0.48),
    new THREE.MeshBasicMaterial({ map: scrTex, side: THREE.DoubleSide })
  );
  scr.position.set(0, 0.62, -0.14);
  scr.rotation.x = -0.16;
  g.add(scr);
  // 迷你操纵员剪影
  for (const ox of [-0.26, 0.24]) {
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.34, 8), new THREE.MeshBasicMaterial({ color: accent }));
    torso.position.set(ox, 0.22, 0.32);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    head.position.set(ox, 0.45, 0.32);
    g.add(torso, head);
  }
  return g;
}

// 微缩工业设备：AGV 智能装舱车
function buildAgvCart(primary, accent, anims, zRange = 1.6, xFixed = 0) {
  const cart = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.18, 0.56),
    new THREE.MeshStandardMaterial({ color: primary, emissive: primary, emissiveIntensity: 0.35 })
  );
  body.position.y = 0.14;
  const crate = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 0.26, 6),
    new THREE.MeshStandardMaterial({ color: accent, emissive: accent, emissiveIntensity: 0.42 })
  );
  crate.position.y = 0.34;
  cart.add(body, crate);
  cart.position.set(xFixed, 0, 0);
  anims.push((t) => {
    cart.position.z = Math.sin(t * 0.75) * zRange * 0.42;
  });
  return cart;
}

// 发光流体导流彩带（致敬《印刷术·大》与《造纸术·四》中从高层倾泻到工坊底座的发光滑道！）
function buildFlowRibbon(points3D, color, width = 0.34) {
  const curve = new THREE.CatmullRomCurve3(points3D.map((p) => new THREE.Vector3(...p)));
  const segs = 40;
  const pts = curve.getPoints(segs);
  const positions = [];
  const indices = [];
  for (let i = 0; i <= segs; i++) {
    const p = pts[i];
    positions.push(p.x, p.y, p.z - width / 2);
    positions.push(p.x, p.y, p.z + width / 2);
    if (i < segs) {
      const a = i * 2;
      indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const mesh = new THREE.Mesh(
    geo,
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.42, side: THREE.DoubleSide, depthWrite: false })
  );
  const g = new THREE.Group();
  g.add(mesh);
  // 边缘亮线
  const leftLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(p.x, p.y, p.z - width / 2))),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.92 })
  );
  const rightLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(pts.map((p) => new THREE.Vector3(p.x, p.y, p.z + width / 2))),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.65 })
  );
  g.add(leftLine, rightLine);
  return { group: g, curve };
}

// 通用：带 48 格精密刻度尺的双层轴测 4 舱室工坊基座
function buildRuledWorkshopBase(primary, secondary, tertiary, anims, { chapterId = 1 } = {}) {
  const base = new THREE.Group();
  const W = 6.6;
  const H = 1.25;
  const D = 6.2;

  // 主透明玻璃外盒
  const shell = buildGlassBox(W, H, D, primary, { wallOpacity: 0.14, edgeOpacity: 0.95, innerFloor: true, innerColor: primary });
  shell.position.y = H / 2;
  base.add(shell);

  // 内部十字透明隔断（划出 4 间独立工坊舱室）
  const divX = buildGlassBox(W * 0.96, H * 0.88, 0.04, primary, { wallOpacity: 0.14, edgeOpacity: 0.42 });
  divX.position.y = H * 0.46;
  const divZ = buildGlassBox(0.04, H * 0.88, D * 0.96, primary, { wallOpacity: 0.14, edgeOpacity: 0.42 });
  divZ.position.y = H * 0.46;
  base.add(divX, divZ);

  // 底板精密轴测棋盘格线
  const floorGrid = new THREE.GridHelper(6.0, 12, primary, primary);
  floorGrid.scale.set(1.04, 1, 0.96);
  floorGrid.position.y = 0.04;
  floorGrid.material.transparent = true;
  floorGrid.material.opacity = 0.24;
  base.add(floorGrid);

  // 外沿标志性 48 格精密轴测刻度尺（致敬《四大发明》基座下沿！）
  const tickPts = [];
  for (let i = 0; i <= 32; i++) {
    const x = -W / 2 + (i / 32) * W;
    const len = i % 4 === 0 ? 0.36 : 0.18;
    tickPts.push(new THREE.Vector3(x, 0, D / 2 + 0.04), new THREE.Vector3(x, 0, D / 2 + 0.04 + len));
  }
  for (let i = 0; i <= 30; i++) {
    const z = -D / 2 + (i / 30) * D;
    const len = i % 5 === 0 ? 0.36 : 0.18;
    tickPts.push(new THREE.Vector3(W / 2 + 0.04, 0, z), new THREE.Vector3(W / 2 + 0.04 + len, 0, z));
  }
  base.add(
    new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(tickPts),
      new THREE.LineBasicMaterial({ color: primary, transparent: true, opacity: 0.68 })
    )
  );

  // 4 间舱室内部高精细微缩场景
  // 舱室 1（左前）：原浆发酵罐集群
  const ferm = buildFermenterCluster(primary, secondary);
  ferm.position.set(-1.65, 0.04, 1.45);
  base.add(ferm);

  // 舱室 2（右前）：青啤绿瓶移动传送带 + AGV 小车
  const conv = buildBottleConveyor(primary, tertiary, anims);
  conv.position.set(1.58, 0.04, 1.15);
  base.add(conv);
  const agv = buildAgvCart(secondary, tertiary, anims, 1.5, 2.15);
  agv.position.y = 0.04;
  base.add(agv);

  // 舱室 3（左后）：发光远程遥测控制台
  const desk = buildControlDesk(primary, secondary);
  desk.position.set(-1.6, 0.04, -1.55);
  base.add(desk);

  // 舱室 4（右后）：六边形无人机起降停机坪 + 微型取酒塔
  const padGroup = new THREE.Group();
  padGroup.position.set(1.65, 0.06, -1.55);
  const ring1 = new THREE.Mesh(
    new THREE.RingGeometry(0.62, 0.74, 6),
    new THREE.MeshBasicMaterial({ color: tertiary, side: THREE.DoubleSide })
  );
  ring1.rotation.x = -Math.PI / 2;
  const ring2 = new THREE.Mesh(
    new THREE.RingGeometry(0.28, 0.36, 24),
    new THREE.MeshBasicMaterial({ color: primary, side: THREE.DoubleSide })
  );
  ring2.rotation.x = -Math.PI / 2;
  padGroup.add(ring1, ring2);
  if (chapterId === 2 || chapterId === 4) {
    const tower = buildGlassBox(0.55, 0.85, 0.55, tertiary, { wallOpacity: 0.3, edgeOpacity: 0.95 });
    tower.position.set(0, 0.44, 0);
    padGroup.add(tower);
  }
  base.add(padGroup);

  return base;
}

// 升腾啤酒泡沫微粒子 + 垂直遥测数字流柱
function buildRisingBubbles(primary, secondary, count, anims, boxW = 5.4, boxH = 5.8) {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const speed = new Float32Array(count);
  const c1 = new THREE.Color(primary);
  const c2 = new THREE.Color(secondary);
  const c3 = new THREE.Color(0xffffff);

  for (let i = 0; i < count; i++) {
    const s = Math.sin(i * 12.9898) * 43758.5453;
    const r1 = s - Math.floor(s);
    const s2 = Math.sin(i * 78.233) * 43758.5453;
    const r2 = s2 - Math.floor(s2);
    const s3 = Math.sin(i * 39.425) * 43758.5453;
    const r3 = s3 - Math.floor(s3);
    pos[i * 3] = (r1 - 0.5) * boxW;
    pos[i * 3 + 1] = 0.6 + r2 * boxH;
    pos[i * 3 + 2] = (r3 - 0.5) * 2.6;
    speed[i] = 0.35 + (i % 7) * 0.14;
    const cc = i % 3 === 0 ? c1 : i % 3 === 1 ? c2 : c3;
    col[i * 3] = cc.r;
    col[i * 3 + 1] = cc.g;
    col[i * 3 + 2] = cc.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(
    geo,
    new THREE.PointsMaterial({
      size: 0.15,
      map: DOT_TEX,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    })
  );
  anims.push((t, sim) => {
    const attr = geo.attributes.position;
    const mult = 0.55 + sim.demandRatio * 0.9;
    for (let i = 0; i < count; i++) {
      let y = attr.getY(i) + 0.012 * speed[i] * mult;
      if (y > 0.6 + boxH) y = 0.6;
      attr.setY(i, y);
    }
    attr.needsUpdate = true;
  });
  return pts;
}

// =====================================================================
// 五大章节正轴测视觉立方体构建器
// =====================================================================

// 00【总】：金沙滩月牙湾双层立体沙盘视觉立方体
function buildChapter0Cube(ch, anims) {
  const root = new THREE.Group();
  const P = ch.primary;
  const S = ch.secondary;
  const T = ch.tertiary;

  root.add(buildRuledWorkshopBase(P, S, T, anims, { chapterId: 0 }));

  // 中层悬浮：金沙滩月牙湾 LiDAR 地形 + 啤酒大棚透明棱柱群
  const midSlab = buildGlassBox(6.4, 0.24, 6.0, S, { wallOpacity: 0.14, edgeOpacity: 0.85, innerFloor: true, innerColor: '#052922' });
  midSlab.position.y = 2.05;
  root.add(midSlab);

  // 海岸线发光弧
  const arcPts = [];
  for (let i = 0; i <= 40; i++) {
    const x = -2.9 + (i / 40) * 5.8;
    const z = Math.sin(x * 0.65) * 0.72 + 1.05;
    arcPts.push(new THREE.Vector3(x, 2.22, z));
  }
  root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(arcPts), new THREE.LineBasicMaterial({ color: P })));

  // 9 座啤酒大棚透明棱柱集群
  const tents = [
    [-1.8, -1.1, 1.0, 0.85, 0.8, S],
    [-0.4, -1.2, 0.85, 0.7, 0.75, T],
    [0.9, -1.0, 1.05, 0.95, 0.85, P],
    [2.0, -0.7, 0.75, 0.65, 0.7, S],
    [-1.2, 0.1, 0.8, 0.62, 0.65, P],
    [0.3, 0.15, 1.15, 1.12, 0.95, S],
    [1.65, 0.35, 0.85, 0.72, 0.72, T]
  ];
  tents.forEach(([x, z, w, h, d, col]) => {
    const tBox = buildGlassBox(w, h, d, col, { wallOpacity: 0.28, edgeOpacity: 0.96 });
    tBox.position.set(x, 2.18 + h / 2, z);
    root.add(tBox);
  });

  // 上层悬浮：60–120m 静音航网框 + 12 条发光抛物线航道
  const skyFrame = buildGlassBox(6.2, 0.1, 5.8, T, { wallOpacity: 0.08, edgeOpacity: 0.52 });
  skyFrame.position.y = 4.45;
  root.add(skyFrame);

  // 4 根垂直透明立柱连接双层沙盘形成完整“视觉立方体”
  for (const sx of [-3.05, 3.05]) {
    for (const sz of [-2.85, 2.85]) {
      const pLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(sx, 1.25, sz), new THREE.Vector3(sx, 4.45, sz)]),
        new THREE.LineBasicMaterial({ color: P, transparent: true, opacity: 0.48 })
      );
      root.add(pLine);
    }
  }

  // 6 条抛物线低空闪送航道 + 动态飞行的微缩无人机
  const start = new THREE.Vector3(-1.85, 2.85, -1.15);
  const targets = [
    [1.9, 2.4, 1.4], [0.8, 2.4, 1.8], [-0.8, 2.4, 1.6], [2.1, 2.5, -0.5], [0.3, 2.9, 0.15], [-2.1, 2.4, 1.2]
  ];
  targets.forEach((tp, idx) => {
    const end = new THREE.Vector3(...tp);
    const mid = start.clone().lerp(end, 0.5);
    mid.y = 4.65 + (idx % 3) * 0.45;
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    root.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(curve.getPoints(36)),
        new THREE.LineBasicMaterial({ color: idx % 2 === 0 ? P : S, transparent: true, opacity: 0.85 })
      )
    );
    const dr = buildMiniHexDrone(0.28, idx % 2 === 0 ? T : S, P);
    root.add(dr);
    anims.push((t, sim) => {
      const u = ((t * (0.14 + sim.demandRatio * 0.14)) + idx * 0.17) % 1;
      dr.position.copy(curve.getPoint(u));
      if (dr.userData.rotors) dr.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 14 * r.dir));
    });
  });

  // 顶层悬浮 21 齿皇冠全息主环
  const crown = new THREE.Mesh(
    new THREE.TorusGeometry(1.55, 0.032, 8, 21),
    new THREE.MeshBasicMaterial({ color: P, transparent: true, opacity: 0.86 })
  );
  crown.rotation.x = Math.PI / 2;
  crown.position.y = 5.45;
  root.add(crown);
  anims.push((t) => { crown.rotation.z = t * 0.18; });

  root.add(buildRisingBubbles(P, S, 160, anims, 5.6, 4.8));
  return root;
}

// 01【瓶】：建筑化空心透明玻璃汉字【瓶】立方体（青啤翠绿）
function buildChapter1Cube(ch, anims) {
  const root = new THREE.Group();
  const P = ch.primary;
  const S = ch.secondary;
  const T = ch.tertiary;
  root.add(buildRuledWorkshopBase(P, S, T, anims, { chapterId: 1 }));

  // 建筑化立体汉字【瓶】= 左【并】+ 右【瓦】（高 1.25 → 6.3）
  const d = 1.65;
  const th = 0.56;
  const strokes = [
    // 并（左侧双层酿造塔）
    [[-2.2, 5.2, 0], [-1.7, 4.4, 0]],
    [[-0.65, 5.2, 0], [-1.05, 4.4, 0]],
    [[-2.35, 4.15, 0], [-0.4, 4.15, 0]],
    [[-2.45, 2.85, 0], [-0.35, 2.85, 0]],
    [[-1.85, 4.15, 0], [-1.85, 1.35, 0]],
    [[-0.9, 4.15, 0], [-0.9, 1.35, 0]],
    // 瓦（右侧冷链空投廊）
    [[0.25, 4.85, 0], [2.45, 4.85, 0]],
    [[1.15, 4.85, 0], [0.55, 1.45, 0]],
    [[0.35, 1.45, 0], [1.65, 1.75, 0]],
    [[0.95, 3.65, 0], [2.2, 3.65, 0]],
    [[2.1, 3.65, 0], [2.2, 1.6, 0]],
    [[2.2, 1.6, 0], [2.65, 1.6, 0]]
  ];
  strokes.forEach(([a, b], i) => {
    root.add(buildGlassStroke(a, b, th, d, i % 3 === 0 ? S : P, T));
  });

  // 核心彩蛋：右侧“瓦”腔体内部竖立的微缩翡翠绿青岛原浆酒瓶 + 悬浮 21 齿金盖
  const bGroup = new THREE.Group();
  bGroup.position.set(1.42, 2.55, 0);
  const bBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.3, 1.15, 20),
    new THREE.MeshPhysicalMaterial({ color: 0x1af298, emissive: 0x0b7a4b, emissiveIntensity: 0.48, transparent: true, opacity: 0.72, roughness: 0.15 })
  );
  const bNeck = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.25, 0.65, 16),
    new THREE.MeshPhysicalMaterial({ color: 0x1af298, emissive: 0x0b7a4b, emissiveIntensity: 0.48, transparent: true, opacity: 0.72, roughness: 0.15 })
  );
  bNeck.position.y = 0.88;
  const bCap = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 21), new THREE.MeshBasicMaterial({ color: T }));
  bCap.position.y = 1.48;
  bGroup.add(bBody, bNeck, bCap);
  root.add(bGroup);

  // 从高层倾泻而下的琥珀原浆锁鲜发光流带
  const { group: ribG, curve } = buildFlowRibbon(
    [[-1.8, 4.1, 0.3], [-1.2, 3.0, 0.5], [0.2, 2.3, 0.6], [1.4, 1.5, 0.7], [1.6, 0.9, 1.1]],
    T,
    0.3
  );
  root.add(ribG);

  const podDrone = buildMiniHexDrone(0.42, P, T);
  podDrone.position.set(0.0, 5.85, 0);
  root.add(podDrone);

  anims.push((t, sim) => {
    bCap.position.y = 1.48 + Math.sin(t * 2.2) * 0.08;
    podDrone.position.y = 5.85 + Math.sin(t * 1.4) * 0.12;
    podDrone.rotation.z = -(sim.windMs / 14) * 0.15;
    if (podDrone.userData.rotors) podDrone.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 14 * r.dir));
    // 沿滑道移动发光微泡
    if (curve) bGroup.rotation.y = t * 0.4;
  });

  root.add(buildRisingBubbles(P, T, 150, anims, 5.0, 5.2));
  return root;
}

// 02【步】：建筑化空心透明玻璃汉字【步】立方体（深海电光科技蓝）
function buildChapter2Cube(ch, anims) {
  const root = new THREE.Group();
  const P = ch.primary;
  const S = ch.secondary;
  const T = ch.tertiary;
  root.add(buildRuledWorkshopBase(P, S, T, anims, { chapterId: 2 }));

  // 建筑化立体汉字【步】= 上【止】+ 下【少】
  const d = 1.7;
  const th = 0.56;
  const strokes = [
    // 上部【止】
    [[0.0, 5.65, 0], [0.0, 3.65, 0]],
    [[0.0, 4.7, 0], [1.65, 4.7, 0]],
    [[-1.35, 4.95, 0], [-1.35, 3.65, 0]],
    [[-2.2, 3.65, 0], [2.2, 3.65, 0]],
    // 下部【少】
    [[0.0, 3.55, 0], [0.0, 2.1, 0]],
    [[-1.4, 3.05, 0], [-2.0, 2.2, 0]],
    [[1.35, 3.05, 0], [2.05, 2.2, 0]],
    [[1.55, 2.55, 0], [-1.55, 1.35, 0]]
  ];
  strokes.forEach(([a, b], i) => {
    root.add(buildGlassStroke(a, b, th, d, i % 2 === 0 ? P : S, T));
  });

  // 核心彩蛋：垂直光纤索降通道 + 正在上下悬吊的冷链啤酒舱 + 顶层悬停六旋翼
  const drone = buildMiniHexDrone(0.55, P, T);
  drone.position.set(0.0, 6.2, 0.3);
  root.add(drone);

  const cableLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 6.0, 0.3), new THREE.Vector3(0, 1.0, 0.3)]),
    new THREE.LineBasicMaterial({ color: T })
  );
  root.add(cableLine);

  const winchPod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.24, 0.56, 6),
    new THREE.MeshStandardMaterial({ color: T, emissive: T, emissiveIntensity: 0.48 })
  );
  winchPod.position.set(0, 2.8, 0.3);
  root.add(winchPod);

  // 高空飞渡至微枢纽的蓝色光速滑道
  const { group: rib } = buildFlowRibbon(
    [[-1.9, 3.65, 0.5], [-0.4, 2.65, 0.7], [1.1, 1.75, 0.85], [1.85, 0.85, -1.1]],
    P,
    0.34
  );
  root.add(rib);

  anims.push((t, sim) => {
    const bob = Math.sin(t * (1.2 + sim.demandRatio * 0.6)) * 1.1;
    winchPod.position.y = 2.95 + bob;
    drone.position.y = 6.2 + Math.sin(t * 1.3) * 0.1;
    if (drone.userData.rotors) drone.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 16 * r.dir));
  });

  root.add(buildRisingBubbles(P, T, 140, anims, 4.8, 5.4));
  return root;
}

// 03【青】：建筑化空心透明玻璃汉字【青】立方体（电光幻紫 × 青柠荧光绿）
function buildChapter3Cube(ch, anims) {
  const root = new THREE.Group();
  const P = ch.primary;
  const S = ch.secondary;
  const T = ch.tertiary;
  root.add(buildRuledWorkshopBase(P, S, T, anims, { chapterId: 3 }));

  // 建筑化立体汉字【青】= 上【丰】分层空域 + 下【月】稳态走廊
  const d = 1.68;
  const th = 0.52;
  const strokes = [
    // 上【丰】——刚好对应四层合规垂直空域切片！
    [[-1.85, 5.35, 0], [1.85, 5.35, 0]],
    [[-1.45, 4.55, 0], [1.45, 4.55, 0]],
    [[-2.35, 3.75, 0], [2.35, 3.75, 0]],
    [[0.0, 5.85, 0], [0.0, 3.75, 0]],
    // 下【月】
    [[-1.35, 3.2, 0], [-1.35, 1.35, 0]],
    [[1.35, 3.2, 0], [1.35, 1.35, 0]],
    [[-1.35, 3.2, 0], [1.35, 3.2, 0]],
    [[-1.35, 2.42, 0], [1.35, 2.42, 0]],
    [[-1.35, 1.72, 0], [1.35, 1.72, 0]]
  ];
  strokes.forEach(([a, b], i) => {
    root.add(buildGlassStroke(a, b, th, d, i % 2 === 0 ? P : S, T));
  });

  // 穿行于 60–120m 走廊的青柠色海风流线簇（真实动态流动感）
  const windLines = [];
  for (let i = 0; i < 6; i++) {
    const pts = [];
    for (let s = 0; s <= 28; s++) {
      const t = s / 28;
      pts.push(new THREE.Vector3(-3.1 + t * 6.2, 2.0 + i * 0.56 + Math.sin(t * Math.PI * 2 + i) * 0.22, Math.cos(t * Math.PI + i) * 1.1));
    }
    const ln = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: i % 2 === 0 ? S : T, transparent: true, opacity: 0.72 })
    );
    root.add(ln);
    windLines.push(ln);
  }

  // 紫绿双旋翼抗风飞行编队
  const d1 = buildMiniHexDrone(0.42, S, P);
  d1.position.set(-1.1, 4.55, 1.25);
  const d2 = buildMiniHexDrone(0.36, P, S);
  d2.position.set(1.2, 3.75, 1.1);
  root.add(d1, d2);

  // 贯穿上下的紫色发光流体带（致敬《印刷术·大》！）
  const { group: rib1 } = buildFlowRibbon(
    [[0.0, 5.3, 0.2], [-0.9, 3.7, 0.5], [-0.4, 2.4, 0.75], [0.6, 1.35, 1.0]],
    P,
    0.42
  );
  const { group: rib2 } = buildFlowRibbon(
    [[0.2, 5.2, -0.2], [1.1, 3.6, 0.3], [1.4, 2.3, 0.65], [1.8, 1.25, 1.0]],
    S,
    0.34
  );
  root.add(rib1, rib2);

  anims.push((t, sim) => {
    const tilt = -(sim.windMs / 13.8) * 0.26;
    d1.rotation.z = tilt;
    d2.rotation.z = tilt * 0.85;
    d1.position.x = -1.2 + Math.sin(t * 0.9) * 0.85;
    d2.position.x = 1.2 + Math.cos(t * 0.85) * 0.75;
    if (d1.userData.rotors) d1.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 14 * r.dir));
    if (d2.userData.rotors) d2.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 14 * r.dir));
    windLines.forEach((ln, idx) => {
      ln.position.x = Math.sin(t * (0.4 + sim.windMs * 0.08) + idx) * 0.22;
    });
  });

  root.add(buildRisingBubbles(P, S, 160, anims, 5.2, 5.2));
  return root;
}

// 04【云】：建筑化空心透明玻璃汉字【云】立方体（绯红焰粉 × 微醺琥珀金）
function buildChapter4Cube(ch, anims) {
  const root = new THREE.Group();
  const P = ch.primary;
  const S = ch.secondary;
  const T = ch.tertiary;
  root.add(buildRuledWorkshopBase(P, S, T, anims, { chapterId: 4 }));

  // 建筑化立体汉字【云】= 双层算力云廊 + 倾斜能量中继通道
  const d = 1.75;
  const th = 0.6;
  const strokes = [
    [[-1.75, 5.3, 0], [1.75, 5.3, 0]],
    [[-2.4, 3.85, 0], [2.4, 3.85, 0]],
    [[0.05, 3.85, 0], [-1.75, 1.55, 0]],
    [[-1.95, 1.55, 0], [1.85, 1.8, 0]],
    [[1.05, 2.85, 0], [2.1, 1.5, 0]]
  ];
  strokes.forEach(([a, b], i) => {
    root.add(buildGlassStroke(a, b, th, d, i % 2 === 0 ? P : S, T));
  });

  // 顶部云端 AI 二十面体算力核
  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.62, 0),
    new THREE.MeshBasicMaterial({ color: S, wireframe: true, transparent: true, opacity: 0.92 })
  );
  core.position.set(0.0, 6.25, 0.0);
  root.add(core);
  const coreInner = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.35, 0),
    new THREE.MeshStandardMaterial({ color: P, emissive: P, emissiveIntensity: 0.8 })
  );
  coreInner.position.copy(core.position);
  root.add(coreInner);

  // 环绕双波峰能量轨道
  const orbit1 = new THREE.Mesh(
    new THREE.TorusGeometry(2.35, 0.025, 8, 64),
    new THREE.MeshBasicMaterial({ color: S, transparent: true, opacity: 0.72 })
  );
  orbit1.rotation.set(1.22, 0, 0.2);
  orbit1.position.y = 3.55;
  root.add(orbit1);

  // 蜂群微光点（24 架围绕云廊协同调度）
  const swarm = [];
  for (let i = 0; i < 16; i++) {
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11, 0),
      new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? S : P })
    );
    root.add(orb);
    swarm.push({ mesh: orb, phase: (i / 16) * Math.PI * 2, r: 2.1 + (i % 3) * 0.45, y: 2.4 + (i % 4) * 0.82 });
  }

  // 从云端倾泻至夜经济底座的绯金双流带
  const { group: rib } = buildFlowRibbon(
    [[-1.2, 5.2, 0.3], [0.0, 3.8, 0.65], [-0.9, 2.2, 0.8], [0.8, 1.35, 1.0], [1.6, 0.85, 1.3]],
    S,
    0.36
  );
  root.add(rib);

  anims.push((t, sim) => {
    core.rotation.y = t * 0.65;
    coreInner.rotation.x = -t * 0.9;
    const spd = 0.45 + sim.demandRatio * 0.6;
    swarm.forEach((s) => {
      const a = s.phase + t * spd;
      s.mesh.position.set(Math.cos(a) * s.r, s.y + Math.sin(a * 2) * 0.22, Math.sin(a) * s.r * 0.68);
    });
  });

  root.add(buildRisingBubbles(P, S, 180, anims, 5.2, 5.6));
  return root;
}

// 挂载可点击的透明热点钻石标记（仅动态交互模式显性呈现）
function buildHotspotMarkers(chapter) {
  const g = new THREE.Group();
  const markers = [];
  chapter.hotspots.forEach((hs, idx) => {
    const m = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? chapter.secondary : chapter.primary, wireframe: false, transparent: true, opacity: 0.88 })
    );
    m.position.set(...hs.target);
    m.userData.hotspotId = hs.id;
    m.userData.hotspotIndex = idx;

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.39, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.72, side: THREE.DoubleSide })
    );
    ring.lookAt(16, 14.5, 16);
    m.add(ring);

    g.add(m);
    markers.push({ mesh: m, ring, base: new THREE.Vector3(...hs.target), idx });
  });
  return { group: g, markers };
}

/**
 * 创建正轴测视觉立方体 Three.js 引擎
 */
export function createIsometricCubeEngine(container) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
    powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // 柔和建筑感三点布光
  scene.add(new THREE.AmbientLight(0xdbeafe, 0.85));
  const dirKey = new THREE.DirectionalLight(0xffffff, 1.35);
  dirKey.position.set(12, 20, 14);
  scene.add(dirKey);
  const dirRim = new THREE.DirectionalLight(0x88ccff, 0.9);
  dirRim.position.set(-14, 10, -10);
  scene.add(dirRim);

  // 真·正轴测投影相机
  const camera = new THREE.OrthographicCamera(-6, 6, 6, -6, 0.1, 100);
  const DEFAULT_CAM_POS = new THREE.Vector3(16, 12.2, 16);
  const DEFAULT_TARGET = new THREE.Vector3(0, 2.75, 0);
  const DEFAULT_ZOOM = 1.0;
  let frustumSize = 11.4;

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
  let currentSim = { demandRatio: 0.9, windMs: 6.5 };
  let onHotspotPick = null;
  let rafId = 0;
  let running = true;

  // Cinetic expo-out 平滑运镜目标态
  let camGoal = null;

  function resize(w, h) {
    const W = Math.max(100, w || container.clientWidth || 800);
    const H = Math.max(100, h || container.clientHeight || 800);
    const aspect = W / H;
    camera.left = (-frustumSize * aspect) / 2;
    camera.right = (frustumSize * aspect) / 2;
    camera.top = frustumSize / 2;
    camera.bottom = -frustumSize / 2;
    camera.updateProjectionMatrix();
    renderer.setSize(W, H, false);
    renderer.domElement.style.width = `${W}px`;
    renderer.domElement.style.height = `${H}px`;
  }

  function applyImmediateCamera(zoomOverride = DEFAULT_ZOOM) {
    camGoal = null;
    camera.position.copy(DEFAULT_CAM_POS);
    camera.zoom = zoomOverride;
    camera.updateProjectionMatrix();
    controls.target.copy(DEFAULT_TARGET);
    controls.update();
  }

  function setChapter(chapter, { isPrintMode = false, width = null, height = null } = {}) {
    currentChapter = chapter;
    activeHotspotId = null;
    showMarkers = !isPrintMode;
    while (stageGroup.children.length) stageGroup.remove(stageGroup.children[0]);
    activeAnims = [];

    let built;
    if (chapter.id === 0) built = buildChapter0Cube(chapter, activeAnims);
    else if (chapter.id === 1) built = buildChapter1Cube(chapter, activeAnims);
    else if (chapter.id === 2) built = buildChapter2Cube(chapter, activeAnims);
    else if (chapter.id === 3) built = buildChapter3Cube(chapter, activeAnims);
    else built = buildChapter4Cube(chapter, activeAnims);

    stageGroup.add(built);

    const { group: mGrp, markers } = buildHotspotMarkers(chapter);
    mGrp.visible = showMarkers;
    stageGroup.add(mGrp);
    activeMarkers = markers;

    // 针对竖版 A3 调整正轴测视口比例，让立体汉字立方体霸气填满中腰
    frustumSize = isPrintMode ? 10.1 : 10.6;
    resize(width, height);
    applyImmediateCamera(isPrintMode ? 1.02 : 1.0);
    renderFrame(0.8);
    renderFrame(0.82);
  }

  function focusHotspot(hsId) {
    if (!currentChapter) return;
    if (!hsId) {
      resetCamera();
      return;
    }
    const hs = currentChapter.hotspots.find((h) => h.id === hsId);
    if (!hs) return;
    activeHotspotId = hs.id;
    camGoal = {
      target: new THREE.Vector3(...hs.target),
      zoom: hs.zoom || 1.48
    };
  }

  function resetCamera() {
    activeHotspotId = null;
    camGoal = {
      target: DEFAULT_TARGET.clone(),
      zoom: DEFAULT_ZOOM,
      pos: DEFAULT_CAM_POS.clone()
    };
  }

  function renderFrame(t) {
    activeAnims.forEach((fn) => fn(t, currentSim));
    activeMarkers.forEach(({ mesh, ring, base, idx }) => {
      const sel = currentChapter && currentChapter.hotspots[idx]?.id === activeHotspotId;
      const pulse = 1 + Math.sin(t * 3.4 + idx) * (sel ? 0.24 : 0.1);
      mesh.position.y = base.y + Math.sin(t * 1.8 + idx) * 0.06;
      ring.scale.setScalar(pulse * (sel ? 1.35 : 1));
      ring.lookAt(camera.position);
    });
    renderer.render(scene, camera);
  }

  // 点击拾取 3D 舱室热点
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = null;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    camGoal = null; // 用户主动拖拽时立即让出镜头控制权
  });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!downPos || !showMarkers) return;
    const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
    if (dist > 6) return;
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
      const k = 1 - Math.exp(-7.2 * dt); // Cinetic expo-out 平滑阻尼
      controls.target.lerp(camGoal.target, k);
      camera.zoom += (camGoal.zoom - camera.zoom) * k;
      if (camGoal.pos) camera.position.lerp(camGoal.pos, k);
      camera.updateProjectionMatrix();
      if (controls.target.distanceTo(camGoal.target) < 0.01 && Math.abs(camera.zoom - camGoal.zoom) < 0.01) {
        camGoal = null;
      }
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
    setOnHotspotPick: (cb) => { onHotspotPick = cb; },
    getCanvas: () => renderer.domElement,
    renderStatic: (t = 0.8) => renderFrame(t),
    start: () => { running = true; last = performance.now(); tick(last); },
    stop: () => { running = false; cancelAnimationFrame(rafId); },
    dispose: () => {
      running = false;
      cancelAnimationFrame(rafId);
      controls.dispose();
      renderer.dispose();
    }
  };
}

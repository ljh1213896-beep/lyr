// 《瓶步青云》V3 正轴测透明玻璃“视觉立方体”引擎
// 核心升级：彻底摒弃方块拼接汉字，全面重塑为 5 座高精细主题立体剖面雕塑装置
//   00 总：金沙滩月牙湾双层立体沙盘 + 21齿皇冠空域环 + 啤酒大棚棱柱群 + 航网编队
//   01 瓶：欧式流线啤酒瓶透明剖面 + 悬浮21齿金盖 + 爆炸展开六棱PCM冷链舱 + 三轴陀螺环
//   02 步：高精度工业六旋翼无人机 + 35m光纤索降缆与双瓶冷链胶囊 + 六边形取酒微枢纽 + 拥堵热力柱
//   03 青：0–300m 四层全息空域切片塔 + 灯光秀电子围栏穹顶 + 3D海风矢量流线与抗风编队
//   04 云：AI 多壳层算力晶核 + 三维倾斜轨道百机蜂群 + 6座光储换电母港 + 夜经济同心涟漪

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

function createSoftDotTexture() {
  const c = document.createElement('canvas');
  c.width = 48;
  c.height = 48;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(24, 24, 0, 24, 24, 24);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.32, 'rgba(255,255,255,0.68)');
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

// 精密透明亚克力玻璃方舱
function buildGlassBox(w, h, d, color, { wallOpacity = 0.14, edgeOpacity = 0.92, innerFloor = false, innerColor = null } = {}) {
  const g = new THREE.Group();
  const geo = new THREE.BoxGeometry(w, h, d);
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.16,
    transparent: true,
    opacity: wallOpacity,
    roughness: 0.14,
    metalness: 0.08,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  g.add(new THREE.Mesh(geo, mat));

  g.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(geo),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: edgeOpacity })
  ));

  const topFrame = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.PlaneGeometry(w * 0.99, d * 0.99)),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.3 })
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
        opacity: 0.22,
        side: THREE.DoubleSide
      })
    );
    fl.rotation.x = -Math.PI / 2;
    fl.position.y = -h / 2 + 0.015;
    g.add(fl);
  }
  return g;
}

// 通用：为任何几何体加透明全息玻璃壁与锐利边缘线
function buildHoloSolid(geometry, color, { wallOpacity = 0.18, edgeOpacity = 0.92, threshold = 18 } = {}) {
  const g = new THREE.Group();
  const mat = new THREE.MeshPhysicalMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.22,
    transparent: true,
    opacity: wallOpacity,
    roughness: 0.16,
    metalness: 0.15,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  g.add(new THREE.Mesh(geometry, mat));
  g.add(new THREE.LineSegments(
    new THREE.EdgesGeometry(geometry, threshold),
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: edgeOpacity })
  ));
  return g;
}

// 精确 21 齿皇冠啤酒瓶盖 3D 雕塑构件
function buildCrownCap3D(outerR, depth, primaryColor, innerSealColor = 0xffffff) {
  const teeth = 21;
  const shape = new THREE.Shape();
  const steps = teeth * 10;
  for (let i = 0; i <= steps; i++) {
    const th = (i / steps) * Math.PI * 2;
    const wave = Math.cos(th * teeth);
    const shaped = Math.sign(wave) * Math.pow(Math.abs(wave), 0.72);
    const r = outerR * (0.94 + 0.08 * shaped);
    if (i === 0) shape.moveTo(Math.cos(th) * r, Math.sin(th) * r);
    else shape.lineTo(Math.cos(th) * r, Math.sin(th) * r);
  }
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: depth * 0.22,
    bevelSize: outerR * 0.028,
    bevelSegments: 2
  });
  geo.center();

  const g = new THREE.Group();
  g.add(buildHoloSolid(geo, primaryColor, { wallOpacity: 0.34, edgeOpacity: 0.98, threshold: 20 }));

  // 压边顶环与微压硅胶平衡阀
  const seal = new THREE.Mesh(
    new THREE.TorusGeometry(outerR * 0.62, outerR * 0.032, 10, 42),
    new THREE.MeshBasicMaterial({ color: innerSealColor, transparent: true, opacity: 0.85 })
  );
  seal.position.z = depth * 0.56;
  g.add(seal);

  const valve = new THREE.Mesh(
    new THREE.CylinderGeometry(outerR * 0.18, outerR * 0.22, depth * 0.55, 16),
    new THREE.MeshStandardMaterial({ color: innerSealColor, emissive: primaryColor, emissiveIntensity: 0.45, roughness: 0.25 })
  );
  valve.rotation.x = Math.PI / 2;
  valve.position.z = depth * 0.35;
  g.add(valve);

  g.rotation.x = Math.PI / 2;
  return g;
}

// 经典欧式流线啤酒瓶 3D 模型（高段数 LatheGeometry，可选内部琥珀液柱与微气泡）
function buildDetailedBeerBottle(scale, glassColor, beerColor, { showLiquid = true, showEdges = true } = {}) {
  const g = new THREE.Group();
  g.scale.setScalar(scale);
  const profile = [
    new THREE.Vector2(0.0, -1.6),
    new THREE.Vector2(0.46, -1.6),
    new THREE.Vector2(0.56, -1.48),
    new THREE.Vector2(0.58, -0.7),
    new THREE.Vector2(0.56, 0.12),
    new THREE.Vector2(0.51, 0.52),
    new THREE.Vector2(0.32, 0.92),
    new THREE.Vector2(0.18, 1.32),
    new THREE.Vector2(0.17, 1.68),
    new THREE.Vector2(0.22, 1.76),
    new THREE.Vector2(0.2, 1.85),
    new THREE.Vector2(0.0, 1.85)
  ];
  const geo = new THREE.LatheGeometry(profile, 48);
  const mat = new THREE.MeshPhysicalMaterial({
    color: glassColor,
    emissive: glassColor,
    emissiveIntensity: 0.26,
    transparent: true,
    opacity: 0.36,
    roughness: 0.08,
    metalness: 0.12,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  g.add(new THREE.Mesh(geo, mat));

  if (showEdges) {
    // 水平等高切片环 + 纵肋线（工业工程蓝图美感）
    [-1.4, -0.85, -0.3, 0.22, 0.65, 1.1, 1.55, 1.78].forEach((yy) => {
      let rr = 0.57;
      if (yy <= -1.4) rr = 0.54;
      else if (yy >= 1.55) rr = 0.18;
      else if (yy >= 1.1) rr = 0.25;
      else if (yy >= 0.65) rr = 0.43;
      else if (yy >= 0.22) rr = 0.55;
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(rr, 0.008, 6, 48),
        new THREE.MeshBasicMaterial({ color: glassColor, transparent: true, opacity: 0.62 })
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = yy;
      g.add(ring);
    });
    // 酒标弧面指示框
    const labelGeo = new THREE.CylinderGeometry(0.585, 0.585, 0.68, 32, 1, true, -0.85, 1.7);
    const label = new THREE.LineSegments(
      new THREE.EdgesGeometry(labelGeo, 25),
      new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.48 })
    );
    label.position.y = -0.35;
    g.add(label);
  }

  if (showLiquid) {
    const liqProfile = [
      new THREE.Vector2(0.0, -1.5),
      new THREE.Vector2(0.5, -1.5),
      new THREE.Vector2(0.51, 0.1),
      new THREE.Vector2(0.45, 0.45),
      new THREE.Vector2(0.27, 0.72),
      new THREE.Vector2(0.0, 0.72)
    ];
    const liqGeo = new THREE.LatheGeometry(liqProfile, 40);
    const liq = new THREE.Mesh(
      liqGeo,
      new THREE.MeshPhysicalMaterial({
        color: beerColor,
        emissive: beerColor,
        emissiveIntensity: 0.42,
        transparent: true,
        opacity: 0.64,
        roughness: 0.15,
        depthWrite: false
      })
    );
    g.add(liq);

    // 顶层绵密泡沫冠
    const foam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.27, 0.34, 0.14, 28),
      new THREE.MeshBasicMaterial({ color: 0xfffdf5, transparent: true, opacity: 0.85 })
    );
    foam.position.y = 0.76;
    g.add(foam);
  }
  return g;
}

// 精密工业六旋翼冷链无人机（含 RTK 双天线、镂空机臂、电机座、保护环、起落滑撬与旋转双叶桨）
function buildDetailedHexDrone(scale, primary, accent, { includePod = true, includeSkids = true } = {}) {
  const d = new THREE.Group();
  d.scale.setScalar(scale);

  // 流线六棱主体外壳
  const body = buildHoloSolid(new THREE.CylinderGeometry(0.56, 0.46, 0.24, 6), primary, { wallOpacity: 0.32, edgeOpacity: 0.98 });
  d.add(body);
  const topCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.48, 0.12, 6),
    new THREE.MeshStandardMaterial({ color: 0x0f1f2b, emissive: primary, emissiveIntensity: 0.2, roughness: 0.3, metalness: 0.6 })
  );
  topCap.position.y = 0.18;
  d.add(topCap);

  // 双 RTK 厘米级定位蘑菇头天线
  for (const ox of [-0.22, 0.22]) {
    const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.16, 6), new THREE.MeshBasicMaterial({ color: 0xffffff }));
    mast.position.set(ox, 0.3, 0);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: accent }));
    dome.position.set(ox, 0.39, 0);
    d.add(mast, dome);
  }

  // 6 组机臂 + 电机 + 保护环 + 双叶桨 + 气动光盘
  const rotors = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const x = Math.cos(a) * 1.45;
    const z = Math.sin(a) * 1.45;

    const arm = buildHoloSolid(new THREE.BoxGeometry(1.18, 0.08, 0.1), primary, { wallOpacity: 0.28, edgeOpacity: 0.92 });
    arm.position.set(Math.cos(a) * 0.9, 0.02, Math.sin(a) * 0.9);
    arm.rotation.y = -a;
    d.add(arm);

    const motor = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.15, 0.16, 12),
      new THREE.MeshStandardMaterial({ color: 0x162834, emissive: i < 2 ? accent : primary, emissiveIntensity: 0.35, metalness: 0.6 })
    );
    motor.position.set(x, 0.09, z);
    d.add(motor);

    const guard = new THREE.Mesh(
      new THREE.TorusGeometry(0.56, 0.022, 8, 28),
      new THREE.MeshBasicMaterial({ color: i < 2 ? accent : primary, transparent: true, opacity: 0.92 })
    );
    guard.rotation.x = Math.PI / 2;
    guard.position.set(x, 0.18, z);
    d.add(guard);

    const disc = new THREE.Mesh(
      new THREE.RingGeometry(0.08, 0.54, 24),
      new THREE.MeshBasicMaterial({ color: i < 2 ? accent : primary, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false })
    );
    disc.rotation.x = -Math.PI / 2;
    disc.position.set(x, 0.185, z);
    d.add(disc);

    const blade = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 0.018, 0.075),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.88 })
    );
    blade.position.set(x, 0.195, z);
    d.add(blade);
    rotors.push({ mesh: blade, dir: i % 2 === 0 ? 1 : -1 });

    // 航行灯珠
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.042, 8, 8),
      new THREE.MeshBasicMaterial({ color: i < 2 ? 0xff4d6d : 0x1af298 })
    );
    led.position.set(x, -0.02, z);
    d.add(led);
  }

  // 双侧滑撬起落架
  if (includeSkids) {
    const skidMat = new THREE.LineBasicMaterial({ color: primary, transparent: true, opacity: 0.92 });
    for (const s of [-1, 1]) {
      const pts = [
        new THREE.Vector3(s * 0.42, -0.1, 0.36),
        new THREE.Vector3(s * 0.65, -0.62, 0.45),
        new THREE.Vector3(s * 0.65, -0.62, -0.45),
        new THREE.Vector3(s * 0.42, -0.1, -0.36)
      ];
      d.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), skidMat));
      const rail = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.024, 1.38, 8),
        new THREE.MeshBasicMaterial({ color: primary })
      );
      rail.rotation.x = Math.PI / 2;
      rail.position.set(s * 0.65, -0.62, 0);
      d.add(rail);
    }
  }

  // 可选：底部六棱相变冷链舱
  if (includePod) {
    const pod = buildHoloSolid(new THREE.CylinderGeometry(0.32, 0.3, 0.48, 6), accent, { wallOpacity: 0.34, edgeOpacity: 0.98 });
    pod.position.set(0, -0.38, 0);
    d.add(pod);
  }

  d.userData.rotors = rotors;
  return d;
}

// 微缩工业设备：三联发光原浆发酵罐
function buildFermenterCluster(primary, accent) {
  const g = new THREE.Group();
  [-0.52, 0, 0.52].forEach((ox, i) => {
    const h = 0.72 + (i === 1 ? 0.16 : 0);
    const tank = new THREE.Mesh(
      new THREE.CylinderGeometry(0.2, 0.2, h, 16),
      new THREE.MeshStandardMaterial({ color: 0xd9e8e2, emissive: primary, emissiveIntensity: 0.14, metalness: 0.55, roughness: 0.25 })
    );
    tank.position.set(ox, 0.06 + h / 2, 0);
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

// 微缩工业设备：滚动青啤绿瓶传送带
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
      new THREE.MeshStandardMaterial({ color: 0x1af298, emissive: 0x0a7a4b, emissiveIntensity: 0.42 })
    );
    body.position.y = 0.11;
    const neck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.05, 0.12, 8),
      new THREE.MeshStandardMaterial({ color: 0x1af298, emissive: 0x0a7a4b, emissiveIntensity: 0.42 })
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

// 微缩工业设备：发光控制台 + 迷你操作员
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

// 通用：带 48 格精密刻度尺的双层轴测 4 舱室工坊基座
function buildRuledWorkshopBase(primary, secondary, tertiary, anims, { chapterId = 1 } = {}) {
  const base = new THREE.Group();
  const W = 6.6;
  const H = 1.18;
  const D = 6.2;

  const shell = buildGlassBox(W, H, D, primary, { wallOpacity: 0.11, edgeOpacity: 0.92, innerFloor: true, innerColor: primary });
  shell.position.y = H / 2;
  base.add(shell);

  // 内部十字透明隔断
  const divX = buildGlassBox(W * 0.96, H * 0.85, 0.04, primary, { wallOpacity: 0.12, edgeOpacity: 0.38 });
  divX.position.y = H * 0.44;
  const divZ = buildGlassBox(0.04, H * 0.85, D * 0.96, primary, { wallOpacity: 0.12, edgeOpacity: 0.38 });
  divZ.position.y = H * 0.44;
  base.add(divX, divZ);

  const floorGrid = new THREE.GridHelper(6.0, 12, primary, primary);
  floorGrid.scale.set(1.04, 1, 0.96);
  floorGrid.position.y = 0.04;
  floorGrid.material.transparent = true;
  floorGrid.material.opacity = 0.22;
  base.add(floorGrid);

  // 外沿精密刻度尺
  const tickPts = [];
  for (let i = 0; i <= 32; i++) {
    const x = -W / 2 + (i / 32) * W;
    const len = i % 4 === 0 ? 0.38 : 0.18;
    tickPts.push(new THREE.Vector3(x, 0, D / 2 + 0.04), new THREE.Vector3(x, 0, D / 2 + 0.04 + len));
  }
  for (let i = 0; i <= 30; i++) {
    const z = -D / 2 + (i / 30) * D;
    const len = i % 5 === 0 ? 0.38 : 0.18;
    tickPts.push(new THREE.Vector3(W / 2 + 0.04, 0, z), new THREE.Vector3(W / 2 + 0.04 + len, 0, z));
  }
  base.add(
    new THREE.LineSegments(
      new THREE.BufferGeometry().setFromPoints(tickPts),
      new THREE.LineBasicMaterial({ color: primary, transparent: true, opacity: 0.65 })
    )
  );

  // 四间舱室微缩设备
  const ferm = buildFermenterCluster(primary, secondary);
  ferm.position.set(-1.68, 0.04, 1.52);
  base.add(ferm);

  const conv = buildBottleConveyor(primary, tertiary, anims);
  conv.position.set(1.55, 0.04, 1.25);
  base.add(conv);

  const agv = buildAgvCart(secondary, tertiary, anims, 1.4, 2.2);
  agv.position.y = 0.04;
  base.add(agv);

  const desk = buildControlDesk(primary, secondary);
  desk.position.set(-1.65, 0.04, -1.55);
  base.add(desk);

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
  if (chapterId === 4) {
    const tower = buildGlassBox(0.5, 0.76, 0.5, tertiary, { wallOpacity: 0.28, edgeOpacity: 0.94 });
    tower.position.set(0, 0.4, 0);
    padGroup.add(tower);
  }
  base.add(padGroup);

  return base;
}

// 升腾啤酒泡沫微粒
function buildRisingBubbles(primary, secondary, count, anims, boxW = 4.6, boxH = 5.4, yStart = 0.8) {
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const speed = new Float32Array(count);
  const c1 = new THREE.Color(primary);
  const c2 = new THREE.Color(secondary);
  const c3 = new THREE.Color(0xffffff);

  for (let i = 0; i < count; i++) {
    const r1 = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const r2 = (Math.sin(i * 78.233) * 43758.5453) % 1;
    const r3 = (Math.sin(i * 39.425) * 43758.5453) % 1;
    pos[i * 3] = (Math.abs(r1) - 0.5) * boxW;
    pos[i * 3 + 1] = yStart + Math.abs(r2) * boxH;
    pos[i * 3 + 2] = (Math.abs(r3) - 0.5) * (boxW * 0.45);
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
      size: 0.14,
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
      let y = attr.getY(i) + 0.011 * speed[i] * mult;
      if (y > yStart + boxH) y = yStart;
      attr.setY(i, y);
    }
    attr.needsUpdate = true;
  });
  return pts;
}

// =====================================================================
// 五大章节主题雕塑装置（零汉字管框！全具象工业 × 低空 × 青啤三维美学）
// =====================================================================

// 00【总】：金沙滩月牙湾双层立体沙盘视觉立方体
function buildChapter0Scene(ch, anims) {
  const root = new THREE.Group();
  const P = ch.primary;
  const S = ch.secondary;
  const T = ch.tertiary;

  root.add(buildRuledWorkshopBase(P, S, T, anims, { chapterId: 0 }));

  // 中层悬浮：金沙滩月牙湾地形 + 浪线 + 啤酒大棚尖顶棱柱群
  const midSlab = buildGlassBox(6.4, 0.22, 6.0, S, { wallOpacity: 0.13, edgeOpacity: 0.86, innerFloor: true, innerColor: '#052922' });
  midSlab.position.y = 2.05;
  root.add(midSlab);

  // 三重海湾月牙等高浪线
  for (let w = 0; w < 3; w++) {
    const arcPts = [];
    for (let i = 0; i <= 44; i++) {
      const x = -2.9 + (i / 44) * 5.8;
      const z = Math.sin(x * 0.65) * 0.72 + 1.0 + w * 0.42;
      arcPts.push(new THREE.Vector3(x, 2.19 + w * 0.02, z));
    }
    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(arcPts),
      new THREE.LineBasicMaterial({ color: w === 0 ? P : T, transparent: true, opacity: w === 0 ? 0.95 : 0.48 })
    ));
  }

  // 啤酒城标志性大棚棱柱 + 尖顶塔 + 前置冷站母港
  const station = buildHoloSolid(new THREE.CylinderGeometry(0.68, 0.82, 0.88, 6), S, { wallOpacity: 0.3, edgeOpacity: 0.98 });
  station.position.set(-1.95, 2.6, -1.15);
  root.add(station);

  const tents = [
    [-0.45, -1.25, 0.95, 0.72, 0.75, T],
    [0.95, -1.05, 1.08, 0.94, 0.88, P],
    [2.1, -0.68, 0.78, 0.65, 0.7, S],
    [-1.15, 0.08, 0.84, 0.6, 0.68, P],
    [0.3, 0.16, 1.18, 1.1, 0.96, S],
    [1.68, 0.38, 0.85, 0.72, 0.72, T]
  ];
  tents.forEach(([x, z, w, h, d, col]) => {
    const tBox = buildGlassBox(w, h, d, col, { wallOpacity: 0.25, edgeOpacity: 0.94 });
    tBox.position.set(x, 2.18 + h / 2, z);
    root.add(tBox);
    // 尖顶三角棱锥增添建筑识别度
    const roof = buildHoloSolid(new THREE.ConeGeometry(Math.max(w, d) * 0.56, 0.36, 4), col, { wallOpacity: 0.24, edgeOpacity: 0.85 });
    roof.rotation.y = Math.PI / 4;
    roof.position.set(x, 2.18 + h + 0.18, z);
    root.add(roof);
  });

  // 上层 60–120m 静音航网框
  const skyFrame = buildGlassBox(6.2, 0.08, 5.8, T, { wallOpacity: 0.07, edgeOpacity: 0.5 });
  skyFrame.position.y = 4.55;
  root.add(skyFrame);

  // 4 根垂直透明立柱
  for (const sx of [-3.05, 3.05]) {
    for (const sz of [-2.85, 2.85]) {
      root.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(sx, 1.18, sz), new THREE.Vector3(sx, 4.55, sz)]),
        new THREE.LineBasicMaterial({ color: P, transparent: true, opacity: 0.45 })
      ));
    }
  }

  // 8 条抛物线航道 + 动态飞行无人机群
  const start = new THREE.Vector3(-1.95, 3.05, -1.15);
  const targets = [
    [1.9, 2.4, 1.45], [0.85, 2.4, 1.85], [-0.85, 2.4, 1.65], [2.1, 2.55, -0.55],
    [0.3, 3.15, 0.16], [-2.1, 2.4, 1.2], [0.95, 3.0, -1.05], [1.68, 2.75, 0.38]
  ];
  targets.forEach((tp, idx) => {
    const end = new THREE.Vector3(...tp);
    const mid = start.clone().lerp(end, 0.5);
    mid.y = 4.72 + (idx % 3) * 0.42;
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(curve.getPoints(36)),
      new THREE.LineBasicMaterial({ color: idx % 2 === 0 ? P : S, transparent: true, opacity: 0.85 })
    ));
    if (idx < 6) {
      const dr = buildDetailedHexDrone(0.24, idx % 2 === 0 ? T : S, P, { includePod: true, includeSkids: false });
      root.add(dr);
      anims.push((t, sim) => {
        const u = ((t * (0.14 + sim.demandRatio * 0.14)) + idx * 0.17) % 1;
        dr.position.copy(curve.getPoint(u));
        if (dr.userData.rotors) dr.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 14 * r.dir));
      });
    }
  });

  // 顶层悬浮 21 齿皇冠空域主环
  const crown = buildCrownCap3D(1.38, 0.12, P, S);
  crown.position.y = 5.55;
  root.add(crown);
  anims.push((t) => { crown.rotation.z = t * 0.22; });

  root.add(buildRisingBubbles(P, S, 170, anims, 5.4, 4.8, 1.0));
  return root;
}

// 01【瓶】：巨型欧式啤酒瓶剖面 × 悬浮 21 齿金盖 × 爆炸式六棱 PCM 冷链飞舱 × 三轴陀螺环
function buildChapter1Scene(ch, anims) {
  const root = new THREE.Group();
  const P = ch.primary;
  const S = ch.secondary;
  const T = ch.tertiary;

  root.add(buildRuledWorkshopBase(P, S, T, anims, { chapterId: 1 }));

  const hero = new THREE.Group();
  hero.position.set(0, 3.6, 0);
  root.add(hero);

  // 1. 核心巨型欧式流线青啤玻璃瓶（内含琥珀原浆液柱 + 白色泡沫冠）
  const bottle = buildDetailedBeerBottle(1.3, P, T, { showLiquid: true, showEdges: true });
  hero.add(bottle);

  // 2. 顶部悬浮拆解的精密 21 齿皇冠金色瓶盖
  const cap = buildCrownCap3D(0.56, 0.18, T, 0xffffff);
  cap.position.set(0, 2.86, 0);
  hero.add(cap);

  // 3. 左右爆炸展开式六棱碳纤气凝胶 & PCM 相变冰晶护盾半壳
  const shellGeoL = new THREE.CylinderGeometry(1.18, 1.18, 2.7, 6, 1, true, Math.PI * 0.55, Math.PI * 0.9);
  const shellL = buildHoloSolid(shellGeoL, P, { wallOpacity: 0.14, edgeOpacity: 0.94, threshold: 8 });
  shellL.position.set(-0.98, -0.15, 0);
  hero.add(shellL);

  const shellGeoR = new THREE.CylinderGeometry(1.18, 1.18, 2.7, 6, 1, true, -Math.PI * 0.45, Math.PI * 0.9);
  const shellR = buildHoloSolid(shellGeoR, S, { wallOpacity: 0.12, edgeOpacity: 0.9, threshold: 8 });
  shellR.position.set(1.02, -0.15, 0);
  hero.add(shellR);

  // 4. 爆炸展开式水平六角 PCM 相变蓄冷环（3 层不同半径凸显工程精密感）
  const pcmTop = buildHoloSolid(new THREE.TorusGeometry(1.25, 0.06, 6, 6), 0x26c6ff, { wallOpacity: 0.28, edgeOpacity: 0.96 });
  pcmTop.rotation.x = Math.PI / 2;
  pcmTop.position.set(0, 0.96, 0);
  hero.add(pcmTop);

  const pcmBot = buildHoloSolid(new THREE.TorusGeometry(1.36, 0.055, 6, 6), 0x26c6ff, { wallOpacity: 0.24, edgeOpacity: 0.92 });
  pcmBot.rotation.x = Math.PI / 2;
  pcmBot.position.set(0, -1.25, 0);
  hero.add(pcmBot);

  // 5. 三轴陀螺阻尼减震双圆环
  const gimbal1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.98, 0.025, 10, 72),
    new THREE.MeshBasicMaterial({ color: P, transparent: true, opacity: 0.78 })
  );
  gimbal1.rotation.set(0.55, 0.2, 0.1);
  hero.add(gimbal1);

  const gimbal2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.26, 0.02, 10, 72),
    new THREE.MeshBasicMaterial({ color: T, transparent: true, opacity: 0.72 })
  );
  gimbal2.rotation.set(-0.48, 0.65, 0.2);
  hero.add(gimbal2);

  // 6. 瓶底 2.4℃ NFC 激光测温扫描双环
  const scanRing = new THREE.Mesh(
    new THREE.RingGeometry(0.95, 1.56, 48),
    new THREE.MeshBasicMaterial({ color: P, transparent: true, opacity: 0.34, side: THREE.DoubleSide, depthWrite: false })
  );
  scanRing.rotation.x = -Math.PI / 2;
  scanRing.position.y = -2.18;
  hero.add(scanRing);

  // 7. 瓶内升腾 CO₂ 微气泡
  const innerBubbles = buildRisingBubbles(T, 0xffffff, 80, anims, 1.0, 2.6, 1.85);
  root.add(innerBubbles);

  // 外围轻盈环境冷雾点云
  root.add(buildRisingBubbles(P, S, 110, anims, 5.2, 5.4, 1.0));

  anims.push((t) => {
    cap.position.y = 2.86 + Math.sin(t * 2.0) * 0.09;
    cap.rotation.z = t * 0.36;
    bottle.rotation.y = t * 0.18;
    pcmTop.rotation.z = -t * 0.24;
    pcmBot.rotation.z = t * 0.2;
    gimbal1.rotation.z = t * 0.22;
    gimbal2.rotation.y = -t * 0.18;
  });

  return root;
}

// 02【步】：高精度工业六旋翼无人机 × 光纤索降双瓶冷链胶囊 × 六边形取酒微枢纽 × 人潮热力柱阵
function buildChapter2Scene(ch, anims) {
  const root = new THREE.Group();
  const P = ch.primary;
  const S = ch.secondary;
  const T = ch.tertiary;

  root.add(buildRuledWorkshopBase(P, S, T, anims, { chapterId: 2 }));

  // 1. 悬停大型精密工业六旋翼冷链无人机
  const mainDrone = buildDetailedHexDrone(1.38, P, T, { includePod: false, includeSkids: true });
  mainDrone.position.set(0, 5.65, 0);
  root.add(mainDrone);

  // 下洗引导锥（超克制半透明光学导引光锥）
  const cone = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 2.05, 4.1, 32, 1, true),
    new THREE.MeshBasicMaterial({ color: P, transparent: true, opacity: 0.075, side: THREE.DoubleSide, depthWrite: false })
  );
  cone.position.set(0, 3.55, 0);
  root.add(cone);

  // 2. 光纤视觉引导垂直索降缆 + 脉冲点
  root.add(new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 5.4, 0), new THREE.Vector3(0, 2.05, 0)]),
    new THREE.LineBasicMaterial({ color: T })
  ));

  // 正在索降的透明六棱双瓶冷链胶囊
  const podGroup = new THREE.Group();
  podGroup.position.set(0, 3.65, 0);
  const podOuter = buildHoloSolid(new THREE.CylinderGeometry(0.62, 0.58, 1.15, 6), T, { wallOpacity: 0.24, edgeOpacity: 0.98 });
  podGroup.add(podOuter);
  // 胶囊内部并列放置两只微缩翠绿青啤瓶！
  for (const ox of [-0.2, 0.2]) {
    const mb = buildDetailedBeerBottle(0.28, 0x1af298, T, { showLiquid: true, showEdges: false });
    mb.position.set(ox, 0.0, 0);
    podGroup.add(mb);
  }
  const scanBox = new THREE.Mesh(
    new THREE.TorusGeometry(0.92, 0.018, 6, 6),
    new THREE.MeshBasicMaterial({ color: P, transparent: true, opacity: 0.85 })
  );
  scanBox.rotation.x = Math.PI / 2;
  podGroup.add(scanBox);
  root.add(podGroup);

  // 3. 中部六边形沙滩智能恒温取酒微枢纽塔（坐落在底座上方）
  const hubTower = buildHoloSolid(new THREE.CylinderGeometry(1.18, 1.48, 1.15, 6), P, { wallOpacity: 0.26, edgeOpacity: 0.96 });
  hubTower.position.set(0, 1.76, 0);
  root.add(hubTower);

  // 靶心双层发光降落环
  for (const [r, c] of [[0.72, T], [1.12, P], [1.58, S]]) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(r - 0.04, r, 48),
      new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, transparent: true, opacity: 0.8 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 2.36, 0);
    root.add(ring);
  }

  // 4. 周围红珊瑚色地面人潮拥堵热力柱阵（直观反差：地面 4.2人/㎡ 梗阻 vs 空中直线跨越）
  const crowdCoords = [
    [-2.3, 1.2, 0.95], [-1.95, 1.85, 0.72], [-2.55, 0.35, 0.6], [-2.15, -0.4, 0.82],
    [2.15, 1.25, 0.88], [2.48, 0.48, 1.05], [1.95, 1.9, 0.68], [2.32, -0.48, 0.76],
    [-1.4, 2.2, 0.58], [1.38, 2.15, 0.62], [-2.25, -1.2, 0.52], [2.25, -1.25, 0.64]
  ];
  crowdCoords.forEach(([x, z, h]) => {
    const bar = buildGlassBox(0.24, h, 0.24, h > 0.8 ? 0xff4d6d : T, { wallOpacity: 0.44, edgeOpacity: 0.95 });
    bar.position.set(x, 1.18 + h / 2, z);
    root.add(bar);
  });

  // 侧面弧线航迹示意图（直飞越过人海）
  const arc = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-2.6, 1.5, 0.4),
    new THREE.Vector3(-1.35, 5.75, 0.0),
    new THREE.Vector3(0, 5.65, 0)
  );
  root.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(arc.getPoints(40)), new THREE.LineBasicMaterial({ color: T, transparent: true, opacity: 0.82 })));

  root.add(buildRisingBubbles(P, T, 130, anims, 5.0, 5.2, 1.1));

  anims.push((t, sim) => {
    const sway = Math.sin(t * (1.25 + sim.demandRatio * 0.55));
    podGroup.position.y = 3.72 + sway * 0.52;
    scanBox.rotation.z = t * 0.6;
    mainDrone.position.y = 5.65 + Math.sin(t * 1.1) * 0.08;
    if (mainDrone.userData.rotors) mainDrone.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 16 * r.dir));
  });

  return root;
}

// 03【青】：0–300m 四层合规全息空域分层塔 × 灯光秀隔离穹顶 × 3D 海风流线与抗风编队
function buildChapter3Scene(ch, anims) {
  const root = new THREE.Group();
  const P = ch.primary;
  const S = ch.secondary;
  const T = ch.tertiary;

  root.add(buildRuledWorkshopBase(P, S, T, anims, { chapterId: 3 }));

  const towerW = 5.4;
  const towerD = 4.6;
  const slices = [
    { y: 1.85, color: 0xff3d7f, op: 0.16, label: 'L1' }, // 0–30m 净空层
    { y: 2.95, color: T, op: 0.14, label: 'L2' },        // 30–60m 索降缓冲层
    { y: 4.12, color: P, op: 0.2, label: 'L3' },         // 60–120m 鲜啤静音走廊
    { y: 5.32, color: 0xffb830, op: 0.14, label: 'L4' }  // 120–300m 灯光秀隔离穹顶
  ];

  // 四角垂直高度刻度导柱
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      root.add(new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(sx * towerW / 2, 1.18, sz * towerD / 2),
          new THREE.Vector3(sx * towerW / 2, 5.7, sz * towerD / 2)
        ]),
        new THREE.LineBasicMaterial({ color: P, transparent: true, opacity: 0.55 })
      ));
    }
  }

  // 四层全息透明切片 + 精密网格
  slices.forEach((sl, idx) => {
    const slab = buildGlassBox(towerW, 0.08, towerD, sl.color, { wallOpacity: sl.op, edgeOpacity: 0.94 });
    slab.position.y = sl.y;
    root.add(slab);

    const grid = new THREE.GridHelper(Math.min(towerW, towerD), 8, sl.color, sl.color);
    grid.scale.set(towerW / Math.min(towerW, towerD), 1, towerD / Math.min(towerW, towerD));
    grid.position.y = sl.y + 0.045;
    grid.material.transparent = true;
    grid.material.opacity = idx === 2 ? 0.36 : 0.16;
    root.add(grid);
  });

  // L1 净空层微缩城市与树冠建筑棱柱
  [[-1.6, -0.8, 0.5], [-0.4, 0.7, 0.65], [1.2, -0.6, 0.58], [1.7, 0.9, 0.44], [-1.3, 1.0, 0.38]].forEach(([x, z, h]) => {
    const b = buildGlassBox(0.55, h, 0.55, 0xff3d7f, { wallOpacity: 0.32, edgeOpacity: 0.88 });
    b.position.set(x, 1.89 + h / 2, z);
    root.add(b);
  });

  // L4 顶部灯光秀动态电子围栏半球穹顶
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(2.15, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: 0xffb830, wireframe: true, transparent: true, opacity: 0.38 })
  );
  dome.scale.set(1.12, 0.52, 0.92);
  dome.position.y = 5.36;
  root.add(dome);

  // 中心气象超声测风雷达立杆
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 1.65, 8), new THREE.MeshBasicMaterial({ color: S }));
  mast.position.set(1.9, 3.7, -1.65);
  const dish = buildHoloSolid(new THREE.ConeGeometry(0.42, 0.24, 16), S, { wallOpacity: 0.34, edgeOpacity: 0.96 });
  dish.position.set(1.9, 4.6, -1.65);
  dish.rotation.x = Math.PI * 0.32;
  root.add(mast, dish);

  // L3 60–120m 静音走廊内对向双航道 + 两架抗风姿态补偿无人机
  for (const lz of [-0.9, 0.9]) {
    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-2.6, 4.35, lz), new THREE.Vector3(2.6, 4.35, lz)]),
      new THREE.LineBasicMaterial({ color: lz > 0 ? S : T })
    ));
  }
  const d1 = buildDetailedHexDrone(0.56, S, P, { includePod: true, includeSkids: true });
  d1.position.set(-0.9, 4.42, 0.9);
  const d2 = buildDetailedHexDrone(0.5, P, S, { includePod: true, includeSkids: true });
  d2.position.set(1.0, 4.42, -0.9);
  root.add(d1, d2);

  // 14 条青柠×冰青 3D 海陆风矢量流线簇
  const windLines = [];
  for (let i = 0; i < 14; i++) {
    const y0 = 2.0 + (i / 13) * 3.55;
    const z0 = ((i * 1.37) % 3.8) - 1.9;
    const pts = [];
    for (let s = 0; s <= 32; s++) {
      const t = s / 32;
      pts.push(new THREE.Vector3(-3.3 + t * 6.6, y0 + Math.sin(t * Math.PI * 2 + i) * 0.22, z0 + Math.cos(t * Math.PI * 1.6 + i) * 0.34));
    }
    const ln = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: i % 4 === 0 ? 0xffb830 : i % 2 === 0 ? S : T, transparent: true, opacity: i % 4 === 0 ? 0.8 : 0.48 })
    );
    root.add(ln);
    windLines.push(ln);
  }

  root.add(buildRisingBubbles(P, S, 130, anims, 5.2, 5.0, 1.2));

  anims.push((t, sim) => {
    const tilt = -(sim.windMs / 13.8) * 0.28;
    d1.rotation.z = tilt;
    d2.rotation.z = -tilt * 0.82;
    d1.position.x = -0.9 + Math.sin(t * 0.85) * 0.9;
    d2.position.x = 1.0 + Math.cos(t * 0.8) * 0.85;
    if (d1.userData.rotors) d1.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 15 * r.dir));
    if (d2.userData.rotors) d2.userData.rotors.forEach((r) => (r.mesh.rotation.y = t * 15 * r.dir));
    dome.rotation.y = t * 0.1;
    dish.rotation.z = t * 0.6;
    windLines.forEach((ln, idx) => {
      ln.position.x = Math.sin(t * (0.5 + sim.windMs * 0.08) + idx) * 0.24;
    });
  });

  return root;
}

// 04【云】：AI 多壳层算力晶核 × 三层倾斜星轨百机蜂群 × 6 座光储换电母港 × 夜经济能量涟漪
function buildChapter4Scene(ch, anims) {
  const root = new THREE.Group();
  const P = ch.primary;
  const S = ch.secondary;
  const T = ch.tertiary;

  root.add(buildRuledWorkshopBase(P, S, T, anims, { chapterId: 4 }));

  const coreCenter = new THREE.Vector3(0, 4.15, 0);

  // 1. 多壳层 AI 蜂群算力晶核
  const innerNucleus = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.76, 0),
    new THREE.MeshPhysicalMaterial({ color: S, emissive: P, emissiveIntensity: 0.65, roughness: 0.12, metalness: 0.3 })
  );
  innerNucleus.position.copy(coreCenter);
  root.add(innerNucleus);

  const midCage = buildHoloSolid(new THREE.IcosahedronGeometry(1.38, 1), P, { wallOpacity: 0.1, edgeOpacity: 0.94, threshold: 1 });
  midCage.position.copy(coreCenter);
  root.add(midCage);

  const outerCage = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.DodecahedronGeometry(1.88, 0), 1),
    new THREE.LineBasicMaterial({ color: S, transparent: true, opacity: 0.48 })
  );
  outerCage.position.copy(coreCenter);
  root.add(outerCage);

  // 2. 三层交叉倾斜星轨数据环
  const orbits = [
    { r: 2.38, rx: 1.24, rz: 0.28, col: P },
    { r: 2.86, rx: 1.44, rz: -0.36, col: S },
    { r: 3.3, rx: 1.12, rz: 0.52, col: 0x26c6ff }
  ].map((o) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(o.r, 0.024, 8, 84),
      new THREE.MeshBasicMaterial({ color: o.col, transparent: true, opacity: 0.78 })
    );
    ring.rotation.set(o.rx, 0, o.rz);
    ring.position.copy(coreCenter);
    root.add(ring);
    return ring;
  });

  // 3. 24 架环绕调度的微缩蜂群光节点机
  const swarm = [];
  for (let i = 0; i < 24; i++) {
    const orb = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.11, 0),
      new THREE.MeshBasicMaterial({ color: i % 3 === 0 ? S : i % 3 === 1 ? P : 0xffffff })
    );
    root.add(orb);
    swarm.push({ mesh: orb, phase: (i / 24) * Math.PI * 2, r: 2.25 + (i % 3) * 0.46, y: 3.2 + (i % 4) * 0.62 });
  }

  // 4. 6 座环绕式六棱光储直供自动换电母港（带倾斜光伏翼板与能量光纤直连晶核）
  for (let i = 0; i < 6; i++) {
    const th = (i / 6) * Math.PI * 2 + Math.PI / 6;
    const px = Math.cos(th) * 2.55;
    const pz = Math.sin(th) * 2.2;
    const dock = buildHoloSolid(new THREE.CylinderGeometry(0.32, 0.42, 0.56, 6), i % 2 === 0 ? S : P, { wallOpacity: 0.32, edgeOpacity: 0.96 });
    dock.position.set(px, 1.48, pz);
    root.add(dock);

    // 迷你光伏翼板
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.03, 0.24),
      new THREE.MeshBasicMaterial({ color: 0x26c6ff, transparent: true, opacity: 0.72 })
    );
    panel.position.set(px * 1.08, 1.82, pz * 1.08);
    panel.rotation.set(0.35, -th, 0);
    root.add(panel);

    root.add(new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(px, 1.78, pz), coreCenter]),
      new THREE.LineBasicMaterial({ color: i % 2 === 0 ? S : P, transparent: true, opacity: 0.56 })
    ));
  }

  // 5. 底座上方扩散的金色夜经济能量同心涟漪
  for (let r = 0.85; r <= 3.05; r += 0.55) {
    const rip = new THREE.Mesh(
      new THREE.RingGeometry(r - 0.035, r, 64),
      new THREE.MeshBasicMaterial({ color: r < 1.8 ? P : S, transparent: true, opacity: Math.max(0.2, 0.78 - r * 0.18), side: THREE.DoubleSide })
    );
    rip.rotation.x = -Math.PI / 2;
    rip.position.y = 1.21;
    root.add(rip);
  }

  root.add(buildRisingBubbles(P, S, 160, anims, 5.2, 5.2, 1.2));

  anims.push((t, sim) => {
    innerNucleus.rotation.y = t * 0.65;
    innerNucleus.rotation.x = -t * 0.42;
    midCage.rotation.y = -t * 0.24;
    outerCage.rotation.z = t * 0.14;
    orbits[0].rotation.z = 0.28 + t * 0.16;
    orbits[1].rotation.z = -0.36 - t * 0.12;
    const spd = 0.45 + sim.demandRatio * 0.65;
    swarm.forEach((s) => {
      const a = s.phase + t * spd;
      s.mesh.position.set(Math.cos(a) * s.r, s.y + Math.sin(a * 2) * 0.22, Math.sin(a) * s.r * 0.82);
    });
  });

  return root;
}

// 挂载可点击的透明热点钻石标记（仅动态交互模式显性呈现）
function buildHotspotMarkers(chapter) {
  const g = new THREE.Group();
  const markers = [];
  chapter.hotspots.forEach((hs, idx) => {
    const m = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.24, 0),
      new THREE.MeshBasicMaterial({ color: idx % 2 === 0 ? chapter.secondary : chapter.primary, transparent: true, opacity: 0.9 })
    );
    m.position.set(...hs.target);
    m.userData.hotspotId = hs.id;
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.4, 24),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
    );
    ring.lookAt(16, 12.2, 16);
    m.add(ring);
    g.add(m);
    markers.push({ mesh: m, ring, base: new THREE.Vector3(...hs.target), idx });
  });
  return { group: g, markers };
}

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
  scene.add(new THREE.AmbientLight(0xdbeafe, 0.88));
  const dirKey = new THREE.DirectionalLight(0xffffff, 1.42);
  dirKey.position.set(12, 20, 14);
  scene.add(dirKey);
  const dirRim = new THREE.DirectionalLight(0x88ccff, 0.95);
  dirRim.position.set(-14, 10, -10);
  scene.add(dirRim);

  const camera = new THREE.OrthographicCamera(-6, 6, 6, -6, 0.1, 100);
  const DEFAULT_CAM_POS = new THREE.Vector3(16, 11.8, 16);
  const DEFAULT_TARGET = new THREE.Vector3(0, 2.95, 0);
  const DEFAULT_ZOOM = 1.0;
  let frustumSize = 11.2;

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
  let rafId = 0;
  let running = true;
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
    if (chapter.id === 0) built = buildChapter0Scene(chapter, activeAnims);
    else if (chapter.id === 1) built = buildChapter1Scene(chapter, activeAnims);
    else if (chapter.id === 2) built = buildChapter2Scene(chapter, activeAnims);
    else if (chapter.id === 3) built = buildChapter3Scene(chapter, activeAnims);
    else built = buildChapter4Scene(chapter, activeAnims);

    stageGroup.add(built);

    const { group: mGrp, markers } = buildHotspotMarkers(chapter);
    mGrp.visible = showMarkers;
    stageGroup.add(mGrp);
    activeMarkers = markers;

    frustumSize = isPrintMode ? 10.2 : 10.7;
    resize(width, height);
    applyImmediateCamera(isPrintMode ? 1.02 : 1.0);
    renderFrame(0.8);
    renderFrame(0.82);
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
    camGoal = { target: DEFAULT_TARGET.clone(), zoom: DEFAULT_ZOOM, pos: DEFAULT_CAM_POS.clone() };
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

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let downPos = null;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    downPos = { x: e.clientX, y: e.clientY };
    camGoal = null;
  });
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

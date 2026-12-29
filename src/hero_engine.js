// 《瓶步青云》V5 混合视觉引擎：
// 1. 风格化主视觉无痕径向融合层 + 实时 Canvas 粒子/航线流光与鼠标微视差
// 2. 实时 Three.js WebGL 3D 检视模式：加载开源六旋翼 GLTF 模型 + 程序化鎏金点云月牙湾地形 + 发光冰酿双瓶冷链舱

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ========== 1. 实时氛围粒子与航线流光层（叠加于风格化插画上） ==========
export function createAmbientOverlay(canvas, getChapter, getSim) {
  if (!canvas) return { resize() {}, setPaused() {}, dispose() {} };
  const ctx = canvas.getContext('2d');
  let w = 640, h = 640, raf = 0, paused = false;

  const motes = Array.from({ length: 48 }, (_, i) => ({
    x: Math.random(), y: Math.random(),
    r: 0.9 + Math.random() * 2.1,
    vx: (Math.random() - 0.5) * 0.00025,
    vy: -0.00018 - Math.random() * 0.00038,
    phase: i * 0.7
  }));

  function resize() {
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect || rect.width < 10) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    w = rect.width; h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function hexToRgba(hex, a) {
    const hVal = hex.replace('#', '');
    const n = parseInt(hVal.length === 3 ? hVal.split('').map((c) => c + c).join('') : hVal, 16);
    return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
  }

  function draw(now) {
    if (!paused) {
      const ch = getChapter();
      const sim = getSim();
      const speedMul = 0.7 + (sim?.windMs || 6.8) / 14;
      ctx.clearRect(0, 0, w, h);

      // 细微旋转轨道扫描弧
      const t = now * 0.00035 * speedMul;
      const cx = w * 0.5, cy = h * 0.49;
      const rx = Math.min(w, h) * 0.42;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = hexToRgba(ch.accent, 0.24);
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.arc(0, 0, rx, t, t + 1.15);
      ctx.stroke();

      ctx.strokeStyle = hexToRgba(ch.secondary, 0.22);
      ctx.beginPath();
      ctx.arc(0, 0, rx * 0.84, -t * 1.25, -t * 1.25 + 0.9);
      ctx.stroke();

      // 沿弧飞行的发光微粒
      const px = Math.cos(t + 1.15) * rx, py = Math.sin(t + 1.15) * rx;
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.arc(px, py, 2.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // 上升的微醺泡沫 / 金点云浮尘
      motes.forEach((m, idx) => {
        m.x = (m.x + m.vx * speedMul + 1) % 1;
        m.y = (m.y + m.vy * speedMul + 1) % 1;
        const alpha = (0.18 + Math.sin(now * 0.002 + m.phase) * 0.14) * (0.7 + (sim?.demandRatio || 0.7) * 0.4);
        ctx.fillStyle = idx % 3 === 0 ? hexToRgba(ch.secondary, alpha) : hexToRgba(ch.accent, alpha);
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    raf = requestAnimationFrame(draw);
  }

  resize();
  raf = requestAnimationFrame(draw);
  return {
    resize,
    setPaused(v) { paused = v; },
    dispose() { cancelAnimationFrame(raf); }
  };
}

// ========== 2. 实时 Three.js 3D 检视器（GLTF 六旋翼 + 鎏金点云月牙湾 + 发光冷链胶囊） ==========
export function createDrone3DStage(container) {
  let renderer, scene, camera, controls, raf = 0, alive = true, active = false;
  let dronePivot = null, capsuleGroup = null, pointCloud = null, orbitRing = null;
  let loadStarted = false;
  let currentAccent = '#28C2FF', currentSecondary = '#F5B848';

  function init() {
    if (renderer || !container) return;
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(4.8, 3.3, 5.4);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 10.5;
    controls.target.set(0, 0.25, 0);

    // 灯光：宝石蓝青主轮廓光 + 暖琥珀底光 + 柔和补光
    scene.add(new THREE.AmbientLight('#8AB2D4', 0.9));
    const key = new THREE.DirectionalLight('#E8F6FF', 2.4);
    key.position.set(5, 8, 5);
    scene.add(key);
    const rimA = new THREE.PointLight(currentAccent, 18, 16);
    rimA.position.set(-4.2, 2.8, -2.5);
    scene.add(rimA);
    const rimB = new THREE.PointLight(currentSecondary, 14, 14);
    rimB.position.set(3.6, -1.2, 2.8);
    scene.add(rimB);

    // 1. 程序化鎏金点云月牙湾地形（无中国行政边界地图，纯抽象沙滩波纹）
    const pCount = 2600;
    const positions = new Float32Array(pCount * 3);
    const colors = new Float32Array(pCount * 3);
    const cGold = new THREE.Color('#F0B84D');
    const cCyan = new THREE.Color('#28C2FF');
    for (let i = 0; i < pCount; i++) {
      const gx = ((i % 65) / 64 - 0.5) * 6.8;
      const gz = (Math.floor(i / 65) / 39 - 0.5) * 4.6;
      const wave = Math.sin(gx * 1.1 + gz * 0.6) * 0.22 + Math.cos(gz * 1.4 - gx * 0.5) * 0.16;
      const coast = Math.exp(-Math.pow((gz + Math.sin(gx * 0.7) * 0.45) * 0.7, 2)) * 0.34;
      positions[i * 3] = gx;
      positions[i * 3 + 1] = -1.65 + wave + coast;
      positions[i * 3 + 2] = gz;
      const mix = Math.min(1, Math.max(0, (coast + wave + 0.3) / 0.85));
      const col = cCyan.clone().lerp(cGold, mix);
      colors[i * 3] = col.r; colors[i * 3 + 1] = col.g; colors[i * 3 + 2] = col.b;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    pointCloud = new THREE.Points(pGeo, new THREE.PointsMaterial({
      size: 0.048, vertexColors: true, transparent: true, opacity: 0.82, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    scene.add(pointCloud);

    // 2. 悬停环与参考轨道
    orbitRing = new THREE.Group();
    [2.1, 2.75].forEach((r, idx) => {
      const geo = new THREE.RingGeometry(r - 0.012, r + 0.012, 96);
      geo.rotateX(-Math.PI / 2);
      const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
        color: idx === 0 ? currentAccent : currentSecondary, transparent: true, opacity: idx === 0 ? 0.55 : 0.3, side: THREE.DoubleSide
      }));
      mesh.position.y = idx === 0 ? -0.9 : -1.55;
      orbitRing.add(mesh);
    });
    scene.add(orbitRing);

    // 3. 发光双瓶冷链索降胶囊（悬挂于无人机正下方）
    capsuleGroup = new THREE.Group();
    const cable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.01, 0.01, 1.35, 8),
      new THREE.MeshBasicMaterial({ color: '#84EAFF', transparent: true, opacity: 0.85 })
    );
    cable.position.y = 0.05;
    capsuleGroup.add(cable);

    const shell = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.28, 0.56, 12, 24),
      new THREE.MeshPhysicalMaterial({
        color: '#2FD096', emissive: '#0B5E42', emissiveIntensity: 0.7,
        roughness: 0.14, metalness: 0.08, transmission: 0.7, transparent: true, opacity: 0.72, wireframe: false
      })
    );
    shell.position.y = -0.68;
    capsuleGroup.add(shell);

    const wireShell = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.305, 0.58, 6, 12),
      new THREE.MeshBasicMaterial({ color: '#F5B848', wireframe: true, transparent: true, opacity: 0.42 })
    );
    wireShell.position.y = -0.68;
    capsuleGroup.add(wireShell);

    const innerGlow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.12, 0.48, 16),
      new THREE.MeshStandardMaterial({ color: '#F5B848', emissive: '#F5B848', emissiveIntensity: 1.5, roughness: 0.2 })
    );
    innerGlow.position.y = -0.68;
    capsuleGroup.add(innerGlow);
    scene.add(capsuleGroup);

    // 4. 加载开源六旋翼 GLTF 模型（带回退几何体防网络慢）
    dronePivot = new THREE.Group();
    dronePivot.position.y = 0.88;
    scene.add(dronePivot);

    if (!loadStarted) {
      loadStarted = true;
      const status = document.getElementById('stage-3d-status');
      if (status) status.textContent = '正在加载 3D 碳纤无人机模型...';
      const loader = new GLTFLoader();
      loader.load('./assets/models/drone/scene.gltf', (gltf) => {
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        const size = new THREE.Vector3();
        box.getSize(size);
        const scale = 3.2 / Math.max(size.x, size.y, size.z, 0.001);
        model.scale.setScalar(scale);
        const center = new THREE.Vector3();
        box.getCenter(center);
        model.position.sub(center.multiplyScalar(scale));
        model.traverse((obj) => {
          if (obj.isMesh && obj.material) {
            obj.material.metalness = Math.min(0.85, (obj.material.metalness ?? 0.5) + 0.15);
            obj.material.roughness = Math.max(0.22, (obj.material.roughness ?? 0.4));
          }
        });
        dronePivot.add(model);
        if (status) status.textContent = '拖拽 360° 旋转 · 滚轮缩放 · 实时 GLTF + 点云月牙湾';
      }, undefined, () => {
        // 兜底：若离线缺失，绘制干净发光线框六旋翼
        const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.16, 6), new THREE.MeshBasicMaterial({ color: currentAccent, wireframe: true }));
        dronePivot.add(hub);
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const arm = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.05, 0.08), new THREE.MeshBasicMaterial({ color: currentSecondary, wireframe: true }));
          arm.position.set(Math.cos(a) * 0.72, 0, Math.sin(a) * 0.72);
          arm.rotation.y = -a;
          dronePivot.add(arm);
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.02, 8, 24), new THREE.MeshBasicMaterial({ color: currentAccent }));
          ring.rotation.x = Math.PI / 2;
          ring.position.set(Math.cos(a) * 1.38, 0.05, Math.sin(a) * 1.38);
          dronePivot.add(ring);
        }
        if (status) status.textContent = '拖拽 360° 旋转 · 线框备援模式';
      });
    }

    resize();
    animate(0);
  }

  function resize() {
    if (!renderer || !container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    camera.aspect = rect.width / rect.height;
    camera.updateProjectionMatrix();
    renderer.setSize(rect.width, rect.height, false);
  }

  function animate(now) {
    if (!alive) return;
    raf = requestAnimationFrame(animate);
    if (!active || !renderer) return;
    const t = now * 0.001;
    if (dronePivot) {
      dronePivot.position.y = 0.88 + Math.sin(t * 1.8) * 0.09;
      dronePivot.rotation.y += 0.0022;
      dronePivot.rotation.z = Math.sin(t * 1.1) * 0.035;
    }
    if (capsuleGroup) {
      capsuleGroup.position.y = Math.sin(t * 1.8 - 0.5) * 0.11;
      capsuleGroup.rotation.y = t * 0.55;
    }
    if (orbitRing) orbitRing.rotation.y = -t * 0.16;
    if (pointCloud) pointCloud.rotation.y = Math.sin(t * 0.25) * 0.06;
    controls.update();
    renderer.render(scene, camera);
  }

  return {
    setActive(v, ch) {
      active = v;
      if (ch) {
        currentAccent = ch.accent;
        currentSecondary = ch.secondary;
      }
      if (v) {
        init();
        resize();
      }
    },
    resize,
    reset() {
      if (camera && controls) {
        camera.position.set(4.8, 3.3, 5.4);
        controls.target.set(0, 0.25, 0);
        controls.update();
      }
    },
    getCanvas() { return renderer?.domElement || null; },
    dispose() {
      alive = false;
      cancelAnimationFrame(raf);
      renderer?.dispose();
    }
  };
}

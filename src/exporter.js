// 浏览器端纯前端高清出图合成器（无依赖、零报错弹窗）
// 通道 1：直接下载经过 300 DPI 元数据校验的预导出参赛 A3 JPG 成稿
// 通道 2：实时捕获当前自定义 3D 旋转机位 + 仿真工况合成导出高清 PNG

function svgToImage(svgEl, targetW, targetH) {
  return new Promise((resolve) => {
    if (!svgEl) return resolve(null);
    const clone = svgEl.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', String(targetW));
    clone.setAttribute('height', String(targetH));
    const xml = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve(null);
    };
    img.src = url;
  });
}

export function triggerDownloadUrl(url, filename) {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

/**
 * 实时合成导出当前 3D 机位与图表的高清 PNG（支持动态展厅与静态展板双模式）
 */
export async function exportLiveSnapshotPng({ chapter, webglCanvas, backdropHost, polarHost, bubblesHost, spectrumHost, ribbonHost, sim }) {
  const W = 2400;
  const H = 1350;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');

  // 1. 深邃单色相渐变背景
  const g = ctx.createRadialGradient(W * 0.5, H * 0.48, 80, W * 0.5, H * 0.48, W * 0.65);
  g.addColorStop(0, chapter.bgMid);
  g.addColorStop(1, chapter.bgTop);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // 2. 背景 CAD 蓝图罗盘 SVG
  const bgImg = await svgToImage(backdropHost?.querySelector('svg'), 1080, 1080);
  if (bgImg) ctx.drawImage(bgImg, (W - 1080) / 2, (H - 1080) / 2 - 10, 1080, 1080);

  // 3. 当前 3D 视觉立方体 WebGL 帧（居中保持宽高比）
  if (webglCanvas && webglCanvas.width > 0) {
    const scale = Math.min((W * 0.56) / webglCanvas.width, (H * 0.86) / webglCanvas.height);
    const dw = webglCanvas.width * scale;
    const dh = webglCanvas.height * scale;
    ctx.drawImage(webglCanvas, (W - dw) / 2, (H - dh) / 2 + 24, dw, dh);
  }

  // 4. 顶部大主标与副标
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 56px "Microsoft YaHei UI", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${chapter.titleLeft} · ${chapter.titleRight}`, W / 2, 92);

  ctx.strokeStyle = 'rgba(255,255,255,0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 390, 134);
  ctx.lineTo(W / 2 - 190, 134);
  ctx.moveTo(W / 2 + 190, 134);
  ctx.lineTo(W / 2 + 390, 134);
  ctx.stroke();

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 24px "Microsoft YaHei UI", "PingFang SC", sans-serif';
  ctx.fillText(chapter.subtitle, W / 2, 142);

  // 5. 四角无框 SVG 图表
  const specImg = await svgToImage(spectrumHost?.querySelector('svg'), 560, 146);
  if (specImg) ctx.drawImage(specImg, 64, 185, 560, 146);

  const ribImg = await svgToImage(ribbonHost?.querySelector('svg'), 580, 236);
  if (ribImg) ctx.drawImage(ribImg, 64, H - 300, 580, 236);

  const polImg = await svgToImage(polarHost?.querySelector('svg'), 620, 438);
  if (polImg) ctx.drawImage(polImg, W - 675, 195, 620, 438);

  const bubImg = await svgToImage(bubblesHost?.querySelector('svg'), 620, 322);
  if (bubImg) ctx.drawImage(bubImg, W - 675, H - 385, 620, 322);

  // 6. 左侧章节简介文字
  ctx.textAlign = 'left';
  let sy = 385;
  chapter.stories.forEach((st) => {
    const gr = ctx.createLinearGradient(64, sy, 520, sy);
    gr.addColorStop(0, chapter.primary);
    gr.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gr;
    ctx.globalAlpha = 0.72;
    ctx.fillRect(64, sy, 460, 38);
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#030809';
    ctx.font = '800 22px "Microsoft YaHei UI", "PingFang SC", sans-serif';
    ctx.fillText(st.title, 78, sy + 27);
    ctx.fillStyle = 'rgba(241,245,249,0.92)';
    ctx.font = '400 18px "Microsoft YaHei UI", "PingFang SC", sans-serif';
    // 简单中文折行
    let line = '';
    let ly = sy + 68;
    for (const ch of st.text) {
      if (ctx.measureText(line + ch).width > 500) {
        ctx.fillText(line, 64, ly);
        line = ch;
        ly += 29;
      } else {
        line += ch;
      }
    }
    if (line) ctx.fillText(line, 64, ly);
    sy = ly + 42;
  });

  // 7. 左下角发光方印 + 底部工况摘要
  ctx.fillStyle = chapter.primary;
  ctx.fillRect(64, H - 102, 56, 56);
  ctx.fillStyle = '#030809';
  ctx.font = '900 36px "Microsoft YaHei UI", "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(chapter.sealChar, 92, H - 62);

  ctx.textAlign = 'right';
  ctx.fillStyle = '#94a3b8';
  ctx.font = '600 18px "Bahnschrift", "Consolas", monospace';
  ctx.fillText(`SIM ${sim.timeStr} | WIND ${sim.windMs} m/s | ${sim.ordersPerHour} orders/h | ETA ${sim.etaMin} min`, W - 64, H - 56);

  c.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    triggerDownloadUrl(url, `${chapter.fileStem}_自定义交互视角.png`);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }, 'image/png');
}

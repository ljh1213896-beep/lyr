// 纯前端高清导出合成器：直出预校验 300DPI A3 JPG + 实时离屏合成自定义交互视角 PNG
function svgToImage(svgEl, w, h) {
  return new Promise((resolve) => {
    if (!svgEl) return resolve(null);
    const clone = svgEl.cloneNode(true);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', String(w));
    clone.setAttribute('height', String(h));
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(clone)], { type: 'image/svg+xml;charset=utf-8' }));
    const img = new Image();
    img.onload = () => { URL.revokeObjectURL(url); resolve(img); };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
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

export async function exportLiveSnapshotPng({ chapter, webglCanvas, backdropHost, polarHost, leftHost, rightHost, sim }) {
  const W = 2400, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');

  const g = ctx.createRadialGradient(W * 0.5, H * 0.45, 80, W * 0.5, H * 0.45, W * 0.65);
  g.addColorStop(0, chapter.bgMid);
  g.addColorStop(1, chapter.bgTop);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  const bgImg = await svgToImage(backdropHost?.querySelector('svg'), 1020, 1020);
  if (bgImg) ctx.drawImage(bgImg, (W - 1020) / 2, (H - 1020) / 2 - 20, 1020, 1020);

  if (webglCanvas && webglCanvas.width > 0) {
    const s = Math.min((W * 0.52) / webglCanvas.width, (H * 0.78) / webglCanvas.height);
    ctx.drawImage(webglCanvas, (W - webglCanvas.width * s) / 2, (H - webglCanvas.height * s) / 2 - 10, webglCanvas.width * s, webglCanvas.height * s);
  }

  ctx.fillStyle = chapter.ink;
  ctx.font = '800 58px "Microsoft YaHei UI", sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(chapter.title, 76, 108);
  ctx.fillStyle = chapter.muted;
  ctx.font = '400 24px "Microsoft YaHei UI", sans-serif';
  ctx.fillText(chapter.subtitle, 76, 152);

  const pImg = await svgToImage(polarHost?.querySelector('svg'), 540, 398);
  if (pImg) ctx.drawImage(pImg, W - 610, 64, 540, 398);
  const lImg = await svgToImage(leftHost?.querySelector('svg'), 620, 344);
  if (lImg) ctx.drawImage(lImg, 76, H - 398, 620, 344);
  const rImg = await svgToImage(rightHost?.querySelector('svg'), 620, 344);
  if (rImg) ctx.drawImage(rImg, W - 696, H - 398, 620, 344);

  ctx.textAlign = 'right';
  ctx.fillStyle = chapter.accent;
  ctx.font = '600 18px "Bahnschrift", monospace';
  ctx.fillText(`${sim.timeStr}  |  WIND ${sim.windMs} m/s  |  ${sim.ordersPerHour} orders/h  |  ETA ${sim.etaMin} min`, W - 76, H - 28);

  c.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    triggerDownloadUrl(url, `${chapter.fileStem}_交互视角.png`);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }, 'image/png');
}

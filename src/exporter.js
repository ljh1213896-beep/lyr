// 纯前端高清导出合成器：实时离屏合成自定义风格化交互视角 PNG + 预校验 300DPI 成稿下载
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

export async function exportLiveSnapshotPng({ chapter, heroImg, backdropHost, polarHost, isoHost, bubbleHost, sim }) {
  const W = 2400, H = 1350;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const ctx = c.getContext('2d');

  const g = ctx.createRadialGradient(W * 0.5, H * 0.45, 80, W * 0.5, H * 0.45, W * 0.65);
  g.addColorStop(0, chapter.bgMid);
  g.addColorStop(0.65, chapter.bgTop);
  g.addColorStop(1, chapter.bgBot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  const bgImg = await svgToImage(backdropHost?.querySelector('svg'), 1050, 1050);
  if (bgImg) ctx.drawImage(bgImg, (W - 1050) / 2, (H - 1050) / 2, 1050, 1050);

  if (heroImg && heroImg.complete && heroImg.naturalWidth > 0) {
    const ih = 980;
    const iw = (heroImg.naturalWidth / heroImg.naturalHeight) * ih;
    ctx.save();
    if (heroImg.style.mixBlendMode === 'screen') ctx.globalCompositeOperation = 'screen';
    ctx.drawImage(heroImg, (W - iw) / 2, (H - ih) / 2 + 24, iw, ih);
    ctx.restore();
  }

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 56px "Microsoft YaHei UI", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(chapter.title, W / 2, 92);
  ctx.fillStyle = chapter.muted;
  ctx.font = '400 22px "Microsoft YaHei UI", sans-serif';
  ctx.fillText(chapter.subtitle, W / 2, 134);

  const pImg = await svgToImage(polarHost?.querySelector('svg'), 540, 362);
  if (pImg) ctx.drawImage(pImg, W - 600, 190, 540, 362);
  const iImg = await svgToImage(isoHost?.querySelector('svg'), 560, 204);
  if (iImg) ctx.drawImage(iImg, 64, H - 310, 560, 204);
  const bImg = await svgToImage(bubbleHost?.querySelector('svg'), 560, 228);
  if (bImg) ctx.drawImage(bImg, W - 624, H - 330, 560, 228);

  ctx.textAlign = 'right';
  ctx.fillStyle = chapter.accent;
  ctx.font = '700 18px "Bahnschrift", monospace';
  ctx.fillText(`${sim.timeStr}  |  WIND ${sim.windMs} m/s  |  ${sim.ordersPerHour} orders/h  |  ETA ${sim.etaMin} min`, W - 64, H - 32);

  c.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    triggerDownloadUrl(url, `${chapter.fileStem}_交互视角.png`);
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }, 'image/png');
}

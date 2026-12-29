"""精确生成 3508×4961 (297×420mm @ 300 DPI) RGB JPG 参赛成稿与五联/四联总览图"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
RAW = ROOT / "scripts" / "raw_exports"
DELIV = ROOT / "deliverables"
DELIV.mkdir(parents=True, exist_ok=True)

TARGET = (3508, 4961)
MAX_BYTES = 4_750_000
NAMES = [
    "00_宣传海报_全域数字孪生总图谱_A3",
    "01_瓶_鲜酿锁鲜与相变冷链飞舱_A3",
    "02_步_咫尺破堵与沙滩索降微枢纽_A3",
    "03_青_山海驭风与合规立体空域走廊_A3",
    "04_云_智调夜宴与零碳微醺夜经济_A3",
]

all_imgs = []
quad = []
for name in NAMES:
    im = Image.open(RAW / f"{name}.png").convert("RGB")
    if im.size != TARGET:
        im = im.resize(TARGET, Image.Resampling.LANCZOS)
    dst = DELIV / f"{name}.jpg"
    best_q = 92
    for q in (94, 92, 90, 88, 86, 82):
        im.save(dst, format="JPEG", quality=q, subsampling=0, optimize=True, dpi=(300, 300))
        best_q = q
        if dst.stat().st_size <= MAX_BYTES:
            break
    print(f"[OK] {dst.name} | q={best_q} | {dst.stat().st_size/1024/1024:.2f} MB")
    all_imgs.append(im)
    if name.startswith(("01_", "02_", "03_", "04_")):
        quad.append(im)

if len(quad) == 4:
    tw = 900
    th = int(tw * TARGET[1] / TARGET[0])
    strip = Image.new("RGB", (tw * 4 + 36, th), (2, 5, 6))
    for i, im in enumerate(quad):
        strip.paste(im.resize((tw, th), Image.Resampling.LANCZOS), (i * (tw + 12), 0))
    out = DELIV / "preview_四联视觉立方体总览.jpg"
    strip.save(out, format="JPEG", quality=90, optimize=True, dpi=(150, 150))
    print(f"[OK] {out.name} | {strip.size} | {out.stat().st_size/1024/1024:.2f} MB")

if len(all_imgs) == 5:
    tw = 760
    th = int(tw * TARGET[1] / TARGET[0])
    strip5 = Image.new("RGB", (tw * 5 + 48, th), (2, 5, 6))
    for i, im in enumerate(all_imgs):
        strip5.paste(im.resize((tw, th), Image.Resampling.LANCZOS), (i * (tw + 12), 0))
    out5 = DELIV / "preview_五联系列总览.jpg"
    strip5.save(out5, format="JPEG", quality=90, optimize=True, dpi=(150, 150))
    print(f"[OK] {out5.name} | {strip5.size} | {out5.stat().st_size/1024/1024:.2f} MB")

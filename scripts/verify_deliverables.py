"""自动化规范与合规审计"""
from pathlib import Path
from PIL import Image
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
DELIV = ROOT / "deliverables"
EXPECTED = [
    "00_宣传海报_全域数字孪生总图谱_A3.jpg",
    "01_瓶_鲜酿锁鲜与相变冷链飞舱_A3.jpg",
    "02_步_咫尺破堵与沙滩索降微枢纽_A3.jpg",
    "03_青_山海驭风与合规立体空域走廊_A3.jpg",
    "04_云_智调夜宴与零碳微醺夜经济_A3.jpg",
]

errs = []
for f in EXPECTED:
    p = DELIV / f
    if not p.exists():
        errs.append(f"MISSING {f}")
        continue
    sz = p.stat().st_size
    with Image.open(p) as im:
        ok = im.format == "JPEG" and im.mode == "RGB" and im.size == (3508, 4961) and round(im.info.get("dpi", (0, 0))[0]) == 300 and sz < 5_000_000 and sz > 600_000
        print(f"[{'PASS' if ok else 'FAIL'}] {f} | {im.size} | DPI={im.info.get('dpi')} | {sz/1024/1024:.2f} MB")
        if not ok:
            errs.append(f"Spec fail: {f}")

for sf in list((ROOT / "src").glob("*.js")) + [ROOT / "index.html"]:
    t = sf.read_text(encoding="utf-8", errors="ignore")
    for pat in (r"指导教师\s*[:：]", r"作者姓名\s*[:：]", r"所属院校\s*[:：]", r"中国地图", r"省界", r"国界"):
        if re.search(pat, t):
            errs.append(f"Redline hit {pat} in {sf.name}")

doc = DELIV / "申报材料_500字设计说明与作品阐释.md"
if doc.exists():
    m = re.search(r"<!--ONLINE_START-->(.*?)<!--ONLINE_END-->", doc.read_text(encoding="utf-8"), flags=re.S)
    if m:
        body_len = len(re.sub(r"\s+", "", m.group(1)))
        print(f"Online desc length: {body_len}/500 chars")
        if body_len > 500:
            errs.append(f"Desc too long: {body_len}")

if errs:
    print("FAILED:", errs)
    sys.exit(1)
print("ALL CHECKS PASSED!")

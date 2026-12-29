# 《瓶步青云》AIGC 创作过程与人机协同说明

> 依据 **2027 第15届未来设计师 NCDA 产教融合赛 · 低空经济创意设计专题赛（选题 D：低空经济数字艺术与可视化）** 规则要求，本作品部分**概念主视觉插画**采用了 AIGC 辅助生成，现完整披露工具、核心提示词（Prompts）、筛选迭代与后期人工合成管线。

---

## 一、工具与混合创作管线

| 环节 | 使用工具 / 模型 | 职责 |
| :--- | :--- | :--- |
| 概念主视觉生成 | `gemini-nano-banana-3`（2:3 竖幅） | 生成去汉字、无行政边界地图的风格化主视觉插画初稿与多风格探索稿 |
| 实时 3D 模型检视 | `Three.js` + `GLTFLoader` + 开源六旋翼 GLTF（`hrshbrdhnn/3D-Drone-Threejs`） | 网页端提供可 360° 拖拽旋转的碳纤六旋翼 + 程序化鎏金点云月牙湾地形 + 发光双瓶冷链舱 |
| 数据可视化与排版 | 手写原生 `HTML / CSS / SVG / JS` | 精确绘制 5 大定制图表（实时频谱、21 齿皇冠极坐标盘、等轴测堆叠柱、同心嵌套环、多层发光泡谱）及引线标注 |
| 高清成稿与校验 | `Playwright` 无头超采样 + `Pillow` + 自动化合规脚本 | 直出 `3508×4961 px`（297×420 mm @ 300 DPI）RGB JPEG（< 5 MB），零身份标识、零误导地图 |

---

## 二、迭代轨迹（V1 → V5 关键审美转向）

1. **V1（早期 Three.js 基础演示）**：程序化基础几何体 + 泛光拖尾，信息密度低、质感不足。
2. **V2（高饱和发光宝石暗场 + 三维汉字立方体）**：确定了极受欢迎的翡翠绿 / 深海蓝 / 靛紫 / 绯红宝石暗幕、左右翼发光卡片与 21 齿极坐标图；但中间的具象三维汉字管体与参考案例过近。
3. **V3–V4（去汉字程序化建模 + 克制编辑排版）**：尝试完全用代码搭建抽象微缩底座与极简黑白排版，虽规范严谨，但基础几何体仍显生硬且弱化了最初的发光科技情绪张力。
4. **V5 写实探索稿（已淘汰留档）**：生成了 5 张写实 Cycles/Octane 质感玻璃剖面图（`00–04`）及瑞士工业爆炸图（`H`）。人工复核认为其过于偏商业摄影棚写实感，与 SVG 数据可视化图表缺乏风格化平面共鸣，**仅保留于网页互动对比图鉴**，不作为主印刷方案。
5. **V5 风格化定稿（当前正式提交版）**：回归并保留 **V2 广受认可的高饱和发光宝石布局架构**，全面去具象汉字，筛选出 **5 张风格化插画主视觉** + 1 张交互副视觉：
   - **`00 总`（`s_00_risograph.jpg`）**：新 Deco 丝网印版画风格（普鲁士蓝 + 翡翠绿 + 琥珀金 + 朱砂），强化宣传海报第一眼记忆点；网页端支持切换 **`alt_00_qinglv.jpg`（新中式青绿泥金）**。
   - **`01 瓶`（`s_01_glassvec.jpg`）**：发光玻璃矢量插画风格（清透赛璐璐翡翠绿剖面瓶塔 + 螺旋换热管 + 简化微缩控温工作室）。
   - **`02 步`（`s_02_pointcloud.jpg`）**：黑金点云月牙湾海岸 + 抛物航线朱砂脉动点 + 天文风向圆盘；网页端可一键切换 **实时 3D GLTF 六旋翼模型检视**。
   - **`03 青`（`s_03_strata.jpg`）**：四层半透明丝绸地形叠层（水深等深线 → 沙滩微枢纽 → 热力峰谷 → 飞行走廊层）。
   - **`04 云`（`s_04_linehub.jpg`）**：精绘建筑线稿绯红穹顶微站 + 螺旋起降坪 + 鎏金点云海岸基座。

---

## 三、核心 Prompts 摘要（脱敏结构化记录）

- **通用硬约束（Negative / Guardrails）**：`STRICTLY NO Chinese characters, NO English letters, NO numbers, NO text labels, NO logos, NO maps of China or provinces anywhere. Generous clean dark outer margins for vector chart compositing.`
- **`00 总` 新 Deco 丝网印海报**：*flat layered Art-Deco screenprint/risograph illustration on deep Prussian ink-blue/black, geometric emerald beer bottle silhouette rising above stylized ocean waves and golden crescent dune ribbons, festival pavilions, striped lighthouse, halftone sun/radar disk, sweeping flight-corridor arcs dotted with flat drones carrying golden capsules.*
- **`01 瓶` 发光玻璃矢量插画**：*stylized luminous isometric frosted-glass vector-3D illustration (NOT photorealistic), cutaway emerald beer-bottle tower with amber-gold spiral tubes, simplified chilling tanks, stylized drones carrying amber droplets, orbiting dashed radar rings, glowing isometric grid base.*
- **`02 步` 黑金点云山海**：*pitch obsidian-black archival poster featuring champagne-gold luminous dotted point-cloud abstract crescent coastline, tiny matte-gold lighthouse and geodesic dome pavilions, parabolic gold flight arcs with vermilion-red pulse dots, translucent golden astronomical dial wheel.*
- **`03 青` 多层透明地形叠层**：*deep ink-emerald obsidian micro-grid background featuring four floating stacked isometric translucent glass-silk terrain strata (abyssal sapphire bathymetry, sage-mint dune mesh, dusty-rose/gold silk heatmap peaks, frosted mist-cyan drone flight-corridor canopy) linked by vertical alignment pins.*
- **`04 云` 精绘线稿微站**：*isometric architectural cutaway of a futuristic beer-festival low-altitude micro-hub with glowing coral-crimson & amber geodesic shell, solar battery-swap tower, spiraling drone pads, golden beer-keg cold storage rings, resting on a sweeping champagne-gold point-cloud wave surface.*

---

## 四、合规与原创性声明

1. **零文字/零乱码校验**：全部入库 AIGC 图像均经高清逐张人工复查，确认无文字、无水印、无品牌商标。
2. **零错误地图红线**：全部海岸地形仅为抽象月牙湾波纹与沙丘等高线，严禁并杜绝任何中国国界/省市行政区划地图。
3. **零身份信息红线**：全套展板、代码、文档均不含院校、作者、指导教师及无关赛事标志。
4. **二次深度设计与数据主导**：AIGC 仅承担背景核心视觉意象渲染，全部文字叙事、物理口径推演（`348s` / `2.4±0.5°C` / `60–120m` / `13.8 m/s` / `-74%` / `4.6×`）、SVG 数据图表、交互仿真逻辑、实时 Three.js 场景与印前排版均由原创代码完成。

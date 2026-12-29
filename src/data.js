// 《瓶步青云——青岛金沙滩啤酒低空智慧物流的数据可视化》V2 统一数据源
// 对标《四大发明·古代科技的视觉立方体》四色分篇体系 + 原创“瓶·步·青·云”双关叙事
// 合规红线：零院校/作者/指导教师标识，零中国/省市行政区划地图

export const PROJECT_META = {
  brand: '瓶步青云',
  seriesTag: '青岛金沙滩啤酒低空智慧物流的视觉立方体',
  footerEn: 'PINGBU QINGYUN · LOW-ALTITUDE SMART BEER LOGISTICS VISUAL CUBE',
  disclaimer: '数据口径：基于公开工艺参数与 2027–2030 金沙滩低空冷链示范区前瞻仿真模型 · 零行政区划地图',
  regulation: '依据《无人驾驶航空器飞行管理暂行条例》适飞空域分层推演'
};

export const CHAPTERS = [
  {
    id: 0,
    key: 'overview',
    fileStem: '00_宣传海报_全域数字孪生总图谱_A3',
    sealChar: '总',
    code: '00',
    shortLabel: '00 全域总览',
    titleLeft: '瓶步青云 — 全域·孪生',
    titleRight: '全域·孪生',
    subtitle: '青岛金沙滩啤酒低空智慧物流的视觉立方体',
    leftHeadCn: '低空追鲜简介',
    leftHeadEn: 'Introduction to Sky-Beer Logistics',
    rightHeadCn: '全域物流数据分析',
    rightHeadEn: 'Golden Beach logistics data analysis',
    // 深海黑金 × 琥珀流金 × 青啤翠绿
    bgTop: '#030809',
    bgMid: '#071717',
    bgBot: '#020607',
    primary: '#FFB830',
    secondary: '#1AF298',
    tertiary: '#26C6FF',
    glowHex: 'rgba(255, 184, 48, 0.22)',
    barGrad: 'linear-gradient(90deg, #FFB830 0%, #1AF298 65%, rgba(26,242,152,0.08) 100%)',
    stories: [
      {
        idx: 1,
        title: '1. 街头散啤：百年追鲜执念',
        text: '从 1903 年登州路酒厂直饮到上世纪街头“塑料袋打散啤”，青岛人对刚出桶那一口活性原浆的分秒必争，催生了独一无二的城市鲜啤文化记忆。'
      },
      {
        idx: 2,
        title: '2. 万人沙滩：地面最后的痛点',
        text: '啤酒节高峰夜金沙滩汇聚 30 万+游客，核心区步行速度跌至 0.9 m/s，传统骑手配送长达 46 分钟，活性原浆因升温与晃动严重失活。'
      },
      {
        idx: 3,
        title: '3. 瓶步青云：2030 百机示范区',
        text: '百架纯电六旋翼沿 60–120m 合规静音走廊跨湾直达，5.8 分钟恒温 2.4±0.5℃ 索降取酒，以一瓶鲜啤激活西海岸低空夜经济新质生产力。'
      }
    ],
    hotspots: [
      { id: 'h0', label: '① 北侧前置智能冷站', target: [-1.8, 0.85, -1.6], zoom: 1.52, desc: '0–4℃ 原浆自动灌装 · AGV 接驳 6 号装舱位 · 日峰值备货 12,800 单' },
      { id: 'h1', label: '② 月牙湾啤酒大棚群', target: [0.0, 0.5, 0.1], zoom: 1.48, desc: '核心消费热力域 4.2 人/㎡ · 12 座沙滩智能微枢纽立体覆盖' },
      { id: 'h2', label: '③ 60–120m 静音航网', target: [0.3, 2.35, -0.2], zoom: 1.42, desc: '双向分层适飞走廊 · 严格避让 120–300m 夜间灯光秀隔离穹顶' },
      { id: 'h3', label: '④ 孪生蜂群调度母塔', target: [1.9, 1.45, 1.5], zoom: 1.52, desc: 'AI 预测潮汐波峰 · 18 秒无感自动换电与 PCM 相变冰晶补冷' }
    ],
    polarCenter: { value: '94.0', label: '全域综合效能指数' },
    polarItems: [
      { label: '鲜度锁定', val: 99, note: '2.4℃恒温 · 活性 99.2%', angle: 28 },
      { label: '跨湾提速', val: 94, note: '348s 达 · 较地面 7.9×', angle: 95 },
      { label: '风场韧性', val: 91, note: '满载稳抗 13.8 m/s', angle: 162 },
      { label: '静音合规', val: 96, note: '地面 46 dB 融入海浪', angle: 224 },
      { label: '潮汐调度', val: 95, note: '百机防撞共识 96.4%', angle: 288 },
      { label: '绿电低碳', val: 89, note: '单单能耗降 74%', angle: 334 }
    ],
    bubblesTitle: '2022–2030 金沙滩低空冷链吞吐演进与泡沫分布',
    bubblesCols: ['22', '23', '24', '25', '26', '27', '28', '29', '30'],
    bubblesVals: [0.16, 0.22, 0.30, 0.38, 0.48, 0.60, 0.72, 0.85, 0.98],
    bubblesCounts: ['620', '980', '1.4k', '2.1k', '3.0k', '4.2k', '6.9k', '9.6k', '12.8k'],
    ribbonBars: [
      { label: '1903 厂区', val: 96, color: '#64748B' },
      { label: '1980s 散啤', val: 68, color: '#1AF298' },
      { label: '2015 骑手', val: 51, color: '#FF3D7F' },
      { label: '2027 试点', val: 84, color: '#26C6FF' },
      { label: '2030 蜂群', val: 99, color: '#FFB830' }
    ],
    nestedCircles: [
      { label: '12,800 单/夜 总峰值', r: 100, color: '#FFB830' },
      { label: '6,400 单 啤酒大棚', r: 74, color: '#1AF298' },
      { label: '4,200 单 沙滩露营', r: 53, color: '#26C6FF' },
      { label: '2,200 单 跨湾接驳', r: 34, color: '#FF3D7F' }
    ],
    kpis: [
      { v: '5.8 min', l: '跨湾极速送达' },
      { v: '2.4±0.5℃', l: '恒温活性锁鲜' },
      { v: '12,800', l: '2030 单夜峰值' }
    ]
  },
  {
    id: 1,
    key: 'bottle',
    fileStem: '01_瓶_鲜酿锁鲜与相变冷链飞舱_A3',
    sealChar: '瓶',
    code: '01',
    shortLabel: '01 瓶·锁鲜',
    titleLeft: '瓶 — 鲜酿·锁鲜',
    titleRight: '相变冷链',
    subtitle: '青岛金沙滩啤酒低空智慧物流的视觉立方体',
    leftHeadCn: '锁鲜工艺简介',
    leftHeadEn: 'Introduction to Cold-Chain Pod',
    rightHeadCn: '锁鲜数据分析',
    rightHeadEn: 'Freshness telemetry analysis',
    // 对标《指南针·明》：青啤翡翠荧光绿 + 深森墨绿夜幕
    bgTop: '#030906',
    bgMid: '#071F14',
    bgBot: '#020705',
    primary: '#1AF298',
    secondary: '#E8FF7A',
    tertiary: '#FFB830',
    glowHex: 'rgba(26, 242, 152, 0.24)',
    barGrad: 'linear-gradient(90deg, #1AF298 0%, #6EF7A7 62%, rgba(26,242,152,0.06) 100%)',
    stories: [
      {
        idx: 1,
        title: '1. 原浆执念：7天活性生死线',
        text: '青岛原浆不过滤、不稀释、不杀菌，富含活性酵母与麦芽酯香。但离开酿酒桶超过 15 分钟即开始升温消泡，传统塑料袋步行 1km 鲜度仅余 68%。'
      },
      {
        idx: 2,
        title: '2. 相变冷链：六棱气凝胶冰晶舱',
        text: '围绕经典绿玻瓶打造 2.8kg 轻量化空投舱，内嵌 2.2℃ 相变 PCM 冰晶内胆与气凝胶隔热壳，零外接功耗实现 60 分钟被动稳温锁鲜，原浆酒体占 62% 载荷。'
      },
      {
        idx: 3,
        title: '3. 陀螺抑振：护航绵密挂杯泡沫',
        text: '底部三轴陀螺阻尼悬架与双层硅胶 21 齿气密瓶盖协同，将飞行峰值加速度压制在 ≤0.08g，防止高空微压泄压喷涌，五维风味保持率达 99.2%。'
      }
    ],
    hotspots: [
      { id: 'b0', label: '① 21齿金盖气密锁', target: [0.0, 6.45, 0.0], zoom: 1.56, desc: '双层硅胶微压平衡阀 · 自动匹配 120m 气压差 · 杜绝开盖喷涌' },
      { id: 'b1', label: '② 六棱PCM冷链半壳', target: [-1.05, 3.45, 0.2], zoom: 1.5, desc: '相变点 2.2℃ · 高潜热零功耗锁冷 60 min · 单舱仅重 0.50kg' },
      { id: 'b2', label: '③ 三轴陀螺抑振双环', target: [1.55, 3.5, 0.2], zoom: 1.48, desc: '抑振效率 94.6% · 保护 CO₂ 杀口感与活性酵母完整结构' },
      { id: 'b3', label: '④ 糖化与NFC检测底座', target: [0.0, 0.75, 0.4], zoom: 1.48, desc: '微缩绿玻瓶传送带 · 毫秒级激光测温环 · 偏差超 ±0.5℃ 告警' }
    ],
    polarCenter: { value: '99.2%', label: '五维风味保持率' },
    polarItems: [
      { label: '活性酵母', val: 99, note: '2.4℃舱 99% vs 散啤 72%', angle: 25 },
      { label: '挂杯泡沫', val: 98, note: '绵密留存 240s+', angle: 95 },
      { label: '麦芽酯香', val: 99, note: '零氧化 · 原桶风味', angle: 165 },
      { label: 'CO₂杀口', val: 99.5, note: '微压锁气无泄漏', angle: 235 },
      { label: '抗振防溢', val: 99.5, note: '峰值振动 ≤0.08g', angle: 308 }
    ],
    bubblesTitle: '0–60 min 原浆风味活性衰减与泡沫气泡粒径谱',
    bubblesCols: ['0m', '5m', '10m', '15m', '20m', '30m', '40m', '50m', '60m'],
    bubblesVals: [0.99, 0.98, 0.96, 0.92, 0.87, 0.78, 0.68, 0.58, 0.49],
    bubblesCounts: ['2.2℃', '2.4℃', '2.5℃', '2.7℃', '2.9℃', '3.3℃', '3.7℃', '4.1℃', '4.5℃'],
    ribbonBars: [
      { label: '原浆酒体', val: 62, color: '#1AF298' },
      { label: 'PCM蓄冷', val: 18, color: '#26C6FF' },
      { label: '气凝胶壳', val: 13, color: '#FFB830' },
      { label: '陀螺芯片', val: 7, color: '#E8FF7A' },
      { label: '总载荷稳', val: 94, color: '#6EF7A7' }
    ],
    nestedCircles: [
      { label: '2.80kg 起飞总重', r: 100, color: '#1AF298' },
      { label: '1.74kg 双瓶原浆', r: 78, color: '#E8FF7A' },
      { label: '0.50kg PCM冰晶', r: 44, color: '#26C6FF' },
      { label: '0.36kg 碳纤隔热', r: 30, color: '#FFB830' }
    ],
    kpis: [
      { v: '99.2%', l: '五维风味活性' },
      { v: '2.8 kg', l: '空投舱总载荷' },
      { v: '≤0.08g', l: '抑振加速度' }
    ]
  },
  {
    id: 2,
    key: 'step',
    fileStem: '02_步_咫尺破堵与沙滩索降微枢纽_A3',
    sealChar: '步',
    code: '02',
    shortLabel: '02 步·破堵',
    titleLeft: '步 — 咫尺·破堵',
    titleRight: '沙滩微枢纽',
    subtitle: '青岛金沙滩啤酒低空智慧物流的视觉立方体',
    leftHeadCn: '破堵履约简介',
    leftHeadEn: 'Introduction to Micro-Hub Drop',
    rightHeadCn: '时效与可达分析',
    rightHeadEn: 'Delivery latency & coverage data',
    // 对标《造纸术·四》：深海电光科技蓝 + 午夜靛蓝夜幕
    bgTop: '#020612',
    bgMid: '#061530',
    bgBot: '#02050D',
    primary: '#26C6FF',
    secondary: '#6B7CFF',
    tertiary: '#FFB830',
    glowHex: 'rgba(38, 198, 255, 0.25)',
    barGrad: 'linear-gradient(90deg, #26C6FF 0%, #6B7CFF 62%, rgba(38,198,255,0.06) 100%)',
    stories: [
      {
        idx: 1,
        title: '1. 人潮梗阻：二维步行的物理极限',
        text: '啤酒节单夜 30 万+客流让星光大道密度突破 4.2 人/㎡，地面 6 分钟仅能挪动 320m，传统外卖骑手绕行往返耗时长达 46 分钟，体验断崖下滑。'
      },
      {
        idx: 2,
        title: '2. 空中折叠：348 秒一步跨湾',
        text: '六旋翼载机直线飞越人海与照明灯杆：AGV 装舱 38s → 垂直爬升 32s → 高速巡航 195s → 视觉引导光纤索降 58s → 扫码开柜取酒 25s，较地面提速 7.9×。'
      },
      {
        idx: 3,
        title: '3. 无沙索降：12 座六边形微枢纽',
        text: '35m 安全悬停高差避免桨叶下洗气流扬起海沙，配合底部光学靶心引导环与恒温自提格口，形成覆盖 3.2km 月牙海岸的无接触即时取酒网。'
      }
    ],
    hotspots: [
      { id: 's0', label: '① 工业六旋翼载机', target: [0.0, 5.65, 0.0], zoom: 1.5, desc: '双余度飞控与 RTK 厘米级对准 · 自动检测下洗气流区人员安全' },
      { id: 's1', label: '② 双瓶索降冷链胶囊', target: [0.0, 3.7, 0.2], zoom: 1.56, desc: '35m 悬停放缆 · 视觉靶心闭环纠偏精度 ±8cm · 杜绝沙滩扬尘' },
      { id: 's2', label: '③ 沙滩取酒微枢纽塔', target: [0.0, 1.85, 0.2], zoom: 1.52, desc: '12 座六边形恒温取酒塔 · 单塔最高 168 单/小时核销吞吐' },
      { id: 's3', label: '④ 地面人潮热力梗阻', target: [2.25, 1.75, 0.8], zoom: 1.48, desc: '高峰 4.2 人/㎡ 拥堵柱阵 · 空中航线零冲突立体越障' }
    ],
    polarCenter: { value: '348s', label: '全自动履约总耗时' },
    polarItems: [
      { label: '青啤1号棚', val: 96, note: '1.35km · 168单/h', angle: 20 },
      { label: '中心舞台', val: 90, note: '1.85km · 156单/h', angle: 66 },
      { label: '慕尼黑棚', val: 86, note: '1.52km · 142单/h', angle: 112 },
      { label: '星光南口', val: 82, note: '2.15km · 138单/h', angle: 158 },
      { label: '露营A区', val: 76, note: '2.85km · 112单/h', angle: 208 },
      { label: '潮间带台', val: 70, note: '2.68km · 84单/h', angle: 256 },
      { label: '酒吧街', val: 84, note: '1.72km · 134单/h', angle: 312 }
    ],
    bubblesTitle: '12 座金沙滩微枢纽单塔峰值核销速率 (单/h)',
    bubblesCols: ['H01', 'H02', 'H03', 'H04', 'H05', 'H06', 'H07', 'H08', 'H09', 'H11'],
    bubblesVals: [0.96, 0.89, 0.82, 0.74, 0.80, 0.56, 0.65, 0.55, 0.49, 0.78],
    bubblesCounts: ['168', '156', '142', '128', '138', '96', '112', '94', '84', '134'],
    ribbonBars: [
      { label: 'AGV装舱', val: 38, color: '#FFB830' },
      { label: '垂直爬升', val: 32, color: '#26C6FF' },
      { label: '跨湾巡航', val: 95, color: '#6B7CFF' },
      { label: '光纤索降', val: 58, color: '#1AF298' },
      { label: '扫码取酒', val: 25, color: '#FF3D7F' }
    ],
    nestedCircles: [
      { label: '3.2km 低空6分钟半径', r: 100, color: '#26C6FF' },
      { label: '2.2km 常规配送圈', r: 68, color: '#6B7CFF' },
      { label: '1.3km 核心大棚群', r: 42, color: '#1AF298' },
      { label: '320m 地面人潮圈', r: 18, color: '#FF3D7F' }
    ],
    kpis: [
      { v: '348 s', l: '全链路履约耗时' },
      { v: '7.9×', l: '较地面高峰提速' },
      { v: '12 座', l: '沙滩智能微枢纽' }
    ]
  },
  {
    id: 3,
    key: 'qing',
    fileStem: '03_青_山海驭风与合规立体空域走廊_A3',
    sealChar: '青',
    code: '03',
    shortLabel: '03 青·驭风',
    titleLeft: '青 — 山海·驭风',
    titleRight: '立体空域走廊',
    subtitle: '青岛金沙滩啤酒低空智慧物流的视觉立方体',
    leftHeadCn: '空域规制简介',
    leftHeadEn: 'Introduction to Airspace Layers',
    rightHeadCn: '风场与避障分析',
    rightHeadEn: 'Wind vector & obstacle sensing',
    // 对标《印刷术·大》：电光幻紫 × 青柠荧光绿 + 暗夜紫幕
    bgTop: '#07030F',
    bgMid: '#180B2C',
    bgBot: '#05020B',
    primary: '#C850FF',
    secondary: '#80FF44',
    tertiary: '#26C6FF',
    glowHex: 'rgba(200, 80, 255, 0.25)',
    barGrad: 'linear-gradient(90deg, #C850FF 0%, #80FF44 65%, rgba(128,255,68,0.06) 100%)',
    stories: [
      {
        idx: 1,
        title: '1. 合规分层：严守低空安全条例',
        text: '紧扣《无人驾驶航空器飞行管理暂行条例》，将 0–300m 垂直空域精细切分为净空层、索降缓冲层、60–120m 鲜啤静音走廊与 120–300m 灯光秀隔离穹顶。'
      },
      {
        idx: 2,
        title: '2. 山海驭风：七级阵风前馈补偿',
        text: '青岛夏季盛行 SE/SSE 海陆风，飞控接入超声风速矢量场，毫秒级动态倾角补偿，实现满载 13.8 m/s 七级抗风稳态巡航，无惧海岸切变阵风。'
      },
      {
        idx: 3,
        title: '3. 静音融合：46 dB 融入海浪声景',
        text: '在 60–120m 走廊采用低噪声折叶桨型，地面等效声级仅 46 dB，远低于海浪与啤酒节环境声（78 dB）；四源传感器融合确保海雾夜航置信度 ≥99.6%。'
      }
    ],
    hotspots: [
      { id: 'q0', label: '① 120–300m 灯光秀穹顶', target: [0.0, 5.75, 0.0], zoom: 1.46, desc: '大型节庆动态电子围栏 · 与鲜啤物流保持绝对物理高度隔离' },
      { id: 'q1', label: '② 60–120m 双向静音走廊', target: [-0.85, 4.35, 0.8], zoom: 1.52, desc: '对向分层错峰航道 · 水平安全间隔 18m · 流量占比 76%' },
      { id: 'q2', label: '③ 超声测风雷达柱', target: [1.9, 4.4, -1.65], zoom: 1.56, desc: 'RTK-GNSS + 4D 毫米波 + 双目红外 + 超声风速计协同增益' },
      { id: 'q3', label: '④ 0–30m 净空缓冲层', target: [0.0, 2.1, 0.3], zoom: 1.48, desc: '非起降严禁水平切入 · 冗余降落伞与迫降安全 buffer' }
    ],
    polarCenter: { value: '13.8', label: 'm/s 满载抗风裕度' },
    polarItems: [
      { label: 'SE海风', val: 96, note: '盛行主导风向 · 频次 18.8%', angle: 135 },
      { label: 'SSE阵风', val: 88, note: '频次 17.0% · 补偿就绪', angle: 158 },
      { label: 'ESE风', val: 74, note: '频次 12.0% · 稳态巡航', angle: 112 },
      { label: 'S向风', val: 72, note: '频次 12.2% · 静音航向', angle: 180 },
      { label: 'NE微风', val: 42, note: '频次 3.5% · 极低阻耗', angle: 45 },
      { label: 'NW陆风', val: 48, note: '夜间切换 · 顺风提速', angle: 315 }
    ],
    bubblesTitle: '多工况四源传感器卡尔曼融合避障置信度',
    bubblesCols: ['晴朗', '微风', '海雾', '阵风', '强光', '夜航', '湿冷', '突降', '综合'],
    bubblesVals: [0.99, 0.98, 0.96, 0.94, 0.97, 0.96, 0.93, 0.89, 0.99],
    bubblesCounts: ['99.9', '99.8', '99.6', '99.2', '99.6', '99.5', '98.9', '97.8', '99.6'],
    ribbonBars: [
      { label: 'L4 穹顶', val: 12, color: '#FFB830' },
      { label: 'L3 走廊', val: 76, color: '#C850FF' },
      { label: 'L2 缓冲', val: 38, color: '#80FF44' },
      { label: 'L1 净空', val: 18, color: '#FF3D7F' },
      { label: '静音指数', val: 92, color: '#26C6FF' }
    ],
    nestedCircles: [
      { label: '78dB 啤酒节背景声', r: 100, color: '#FF3D7F' },
      { label: '54dB 索降过渡层', r: 69, color: '#C850FF' },
      { label: '46dB 走廊地面等效', r: 54, color: '#80FF44' },
      { label: '31dB 隔离穹顶外逸', r: 34, color: '#26C6FF' }
    ],
    kpis: [
      { v: '13.8 m/s', l: '七级抗风裕度' },
      { v: '46 dB', l: '地面等效声级' },
      { v: '99.6%', l: '海雾避障置信' }
    ]
  },
  {
    id: 4,
    key: 'cloud',
    fileStem: '04_云_智调夜宴与零碳微醺夜经济_A3',
    sealChar: '云',
    code: '04',
    shortLabel: '04 云·夜宴',
    titleLeft: '云 — 智调·夜宴',
    titleRight: '零碳夜经济',
    subtitle: '青岛金沙滩啤酒低空智慧物流的视觉立方体',
    leftHeadCn: '蜂群调度简介',
    leftHeadEn: 'Introduction to Swarm Dispatch',
    rightHeadCn: '夜经济与碳减排',
    rightHeadEn: 'Night economy & carbon data',
    // 对标《火药·发》：绯红焰粉 × 微醺琥珀金 + 暗绯夜幕
    bgTop: '#100307',
    bgMid: '#260812',
    bgBot: '#0B0205',
    primary: '#FF3D7F',
    secondary: '#FFB830',
    tertiary: '#FF8533',
    glowHex: 'rgba(255, 61, 127, 0.25)',
    barGrad: 'linear-gradient(90deg, #FF3D7F 0%, #FFB830 65%, rgba(255,184,48,0.06) 100%)',
    stories: [
      {
        idx: 1,
        title: '1. 双波峰潮汐：AI 毫秒削峰填谷',
        text: '每晚 19:30 开幕干杯潮与 21:30 狂欢返场迎来双波峰（1,960 单/h）。云端孪生调度核实时统筹百机防碰撞共识与 4D 航迹重规划，波峰预测准确率达 96.4%。'
      },
      {
        idx: 2,
        title: '2. 18 秒无感换电：6 座光储母港',
        text: '6 座全自动光储直供换电母港内，机械臂 18 秒同步完成电池包与 PCM 相变冰晶舱热插拔，支撑纯电蜂群跨夜不间断高频周转。'
      },
      {
        idx: 3,
        title: '3. 一瓶酒激活一座城：4.6× 复用乘数',
        text: '纯电低空单单能耗较燃油冷链骤降 74%，单季累计减碳 61.5 吨；非节庆时段复用于海鲜冷链、海岛 AED 急救与海岸巡检，释放 4.6× 综合产业乘数。'
      }
    ],
    hotspots: [
      { id: 'y0', label: '① AI 蜂群算力晶核', target: [0.0, 4.2, 0.0], zoom: 1.54, desc: '实时仿真 100 架飞行态 · 毫秒级避让与动态订单撮合' },
      { id: 'y1', label: '② 三维倾斜调度轨道', target: [-1.85, 4.2, 1.2], zoom: 1.46, desc: '潮汐需求预测 96.4% · 自动拉起备用运力应对突发干杯潮' },
      { id: 'y2', label: '③ 6座光储换电母港', target: [2.2, 1.65, 1.2], zoom: 1.54, desc: '电池 + PCM 冰晶同步热插拔 · 光伏绿电直供零碳闭环' },
      { id: 'y3', label: '④ 夜经济能量涟漪', target: [0.0, 1.25, 1.6], zoom: 1.44, desc: '鲜啤 44% · 海鲜 24% · 巡检 18% · 海岛急救 14%' }
    ],
    polarCenter: { value: '1,960', label: '19:30 干杯峰值单/h' },
    polarItems: [
      { label: '00h', val: 18, note: '140 单/h · 巡检切入', angle: 0 },
      { label: '03h', val: 8, note: '35 单/h · 休眠补冷', angle: 45 },
      { label: '06h', val: 28, note: '210 单/h · 海鲜早配', angle: 90 },
      { label: '12h', val: 42, note: '580 单/h · 午间尝鲜', angle: 180 },
      { label: '17h', val: 64, note: '940 单/h · 预热备货', angle: 255 },
      { label: '19:30', val: 100, note: '1,960 单/h · 开幕高峰', angle: 292 },
      { label: '21:30', val: 95, note: '1,890 单/h · 返场高峰', angle: 325 }
    ],
    bubblesTitle: '24 小时微醺潮汐与零碳减排跃升 (吨 CO₂)',
    bubblesCols: ['04h', '08h', '12h', '16h', '18h', '19h', '20h', '21h', '23h'],
    bubblesVals: [0.08, 0.16, 0.34, 0.42, 0.72, 0.99, 0.92, 0.96, 0.36],
    bubblesCounts: ['30', '130', '580', '690', '1.4k', '1.96k', '1.78k', '1.89k', '560'],
    ribbonBars: [
      { label: '鲜啤配送', val: 88, color: '#FF3D7F' },
      { label: '海鲜冷链', val: 62, color: '#26C6FF' },
      { label: '海岛急救', val: 48, color: '#1AF298' },
      { label: '海岸巡检', val: 54, color: '#FFB830' },
      { label: '减碳效能', val: 74, color: '#FF8533' }
    ],
    nestedCircles: [
      { label: '4.6× 全生态综合乘数', r: 100, color: '#FF3D7F' },
      { label: '1.8× 节庆鲜啤零售', r: 76, color: '#FFB830' },
      { label: '1.1× 海鲜冷链复用', r: 52, color: '#26C6FF' },
      { label: '0.9× 急救绿色通道', r: 34, color: '#1AF298' }
    ],
    kpis: [
      { v: '100 架', l: '纯电智能蜂群' },
      { v: '-74%', l: '单单能耗降幅' },
      { v: '18 s', l: '自动换电补冷' }
    ]
  }
];

/**
 * 实时工况仿真函数：依据节庆时刻 (14..24) 与西海岸海风风速 (3..13.8 m/s) 计算动态遥测系数
 */
export function computeSimState(hour, windMs) {
  // 围绕 19:30 与 21:30 生成双波峰订单系数 (0.28 .. 1.0)
  const p1 = Math.exp(-Math.pow((hour - 19.5) / 1.45, 2));
  const p2 = Math.exp(-Math.pow((hour - 21.5) / 1.15, 2)) * 0.94;
  const base = 0.22;
  const demandRatio = Math.min(1, Math.max(0.2, base + p1 * 0.78 + p2 * 0.72));
  const ordersPerHour = Math.round(1960 * demandRatio);
  const activeDrones = Math.max(18, Math.min(100, Math.round(100 * (0.22 + demandRatio * 0.78))));
  const windRatio = Math.min(1, Math.max(0, (windMs - 3) / (13.8 - 3)));
  const etaSec = Math.round(322 + windRatio * 48 + demandRatio * 14);
  const tempC = (2.18 + windRatio * 0.24 + demandRatio * 0.16).toFixed(1);
  const tiltDeg = (windRatio * 11.4).toFixed(1);
  const noiseDb = Math.round(43 + demandRatio * 5 + windRatio * 2);
  return {
    hour,
    windMs: Number(windMs.toFixed(1)),
    demandRatio,
    ordersPerHour,
    activeDrones,
    etaSec,
    etaMin: (etaSec / 60).toFixed(1),
    tempC,
    tiltDeg,
    noiseDb,
    timeStr: `${String(Math.floor(hour)).padStart(2, '0')}:${hour % 1 >= 0.5 ? '30' : '00'}`
  };
}

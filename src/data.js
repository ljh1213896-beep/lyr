// 《瓶步青云——青岛金沙滩啤酒低空智慧物流的数据可视化》V5 旗舰定稿版数据与主题
// 视觉方向：保留 V2 高饱和暗场发光立体展板架构 + 去具象汉字 + 融合风格化插画 / 黑金点云 / 多层拓扑 / 实时 GLTF 3D
// 合规红线：零院校/作者/指导教师标识，零中国/省市行政区划地图

export const PROJECT_META = {
  brand: '瓶步青云',
  seriesTag: '青岛金沙滩啤酒低空智慧物流 · 视觉数据图谱',
  competitionTag: '2027 低空经济创意设计专题赛 · 选题 D',
  footerEn: 'PINGBU QINGYUN · LOW-ALTITUDE SMART BEER LOGISTICS VISUALIZATION ATLAS',
  disclaimer: '数据口径：基于公开工艺参数与 2027–2030 金沙滩低空冷链示范区仿真推演 · 仅绘局部月牙湾等高线（零行政区划地图）',
  regulation: '依据《无人驾驶航空器飞行管理暂行条例》120m 以下适飞空域分层'
};

// 恢复 V2 广受认可的高饱和宝石发光暗场色系（每篇唯一强主色 + 温暖/冰青对比辅色）
export const CHAPTERS = [
  {
    id: 0,
    key: 'overview',
    fileStem: '00_宣传海报_全域数字孪生总图谱_A3',
    sealChar: '总',
    code: '00',
    shortLabel: '00 总',
    title: '总 — 瓶步·青云',
    subtitle: '青岛金沙滩啤酒低空智慧物流的视觉图谱',
    leftHeading: '全域叙事简介',
    leftEn: 'Introduction to Low-Altitude Atlas',
    rightHeading: '运力与效能分析',
    rightEn: 'Corridor & throughput analysis',
    // 普鲁士墨黑 + 琥珀麦金 + 翡翠绿
    bgTop: '#040910',
    bgMid: '#0A1D2B',
    bgBot: '#03060B',
    accent: '#F0B64B',
    secondary: '#2FD096',
    tertiary: '#EE6248',
    muted: '#8DA6B8',
    ink: '#F7F3EA',
    heroImg: './assets/heroes/s_00_risograph.jpg',
    heroMode: 'image',
    heroBlend: 'normal',
    heroScale: 1.0,
    heroAlt: [
      { label: '新Deco丝网印', src: './assets/heroes/s_00_risograph.jpg', blend: 'normal', hint: '海报风' },
      { label: '青绿泥金图谱', src: './assets/heroes/alt_00_qinglv.jpg', blend: 'normal', hint: '东方韵' },
      { label: '黑金点云山海', src: './assets/heroes/s_02_pointcloud.jpg', blend: 'screen', hint: '点云风' }
    ],
    lead: '从 1903 年登州路直饮、街头“塑料袋打散啤”的青岛追鲜记忆，到 2030 金沙滩百机冷链示范区——用一瓶活性原浆 5.8 分钟跨湾直达，讲清低空经济如何飞入人间烟火。',
    stories: [
      { n: '1', head: '追鲜执念：从散啤袋到冷链舱', body: '青岛原浆不过滤、不杀菌，7 天短保背后是对 0–4°C 活性酵母与绵密挂杯泡沫的分秒必争。' },
      { n: '2', head: '地面梗阻：节庆 30 万客流困局', body: '啤酒节高峰夜星光大道步行跌至 0.9 m/s，传统骑手往返长达 46 分钟，风味活性骤降至 51%。' },
      { n: '3', head: '升维破局：百机静音走廊直达', body: '百架纯电六旋翼沿 60–120m 分层走廊跨湾直飞，348 秒光纤索降取酒，激活 4.6× 夜间经济乘数。' }
    ],
    kpis: [
      { v: '5.8 min', l: '跨湾极速送达' },
      { v: '2.4°C', l: '恒温活性锁鲜' },
      { v: '12,800', l: '单夜峰值吞吐' }
    ],
    hotspots: [
      { id: 'h0', label: '① 啤酒节母港冷站', x: 50, y: 66, desc: '0–4°C 原浆自动灌装 · 6 座光储自动换电母港 · 日峰值备货 12,800 单' },
      { id: 'h1', label: '② 21齿皇冠雷达环', x: 50, y: 28, desc: '以啤酒皇冠瓶盖 21 齿几何重构全域航向与声学效能罗盘' },
      { id: 'h2', label: '③ 双向抛物航网', x: 76, y: 46, desc: '60–120m 适飞走廊 · 与 120–300m 夜间灯光秀物理隔离' },
      { id: 'h3', label: '④ 金沙滩海岸营地', x: 24, y: 74, desc: '沿 3.2km 月牙海岸布局 12 座恒温索降自提微枢纽塔' }
    ],
    callouts: [
      { ax: 50, ay: 27, lx: 8, ly: 25, tag: 'RADAR-21', title: '21齿皇冠空域环', desc: '航向与声学度量基准' },
      { ax: 22, ay: 40, lx: 8, ly: 49, tag: 'SWARM-100', title: '百机冷链飞控网', desc: '纯电直飞 15m/s 巡航' },
      { ax: 79, ay: 72, lx: 76, ly: 50, tag: 'LIGHTHOUSE', title: '海岸灯塔避障标', desc: 'SE 七级海风实时补偿' }
    ],
    polarTitle: '全域运行综合效能指数',
    polarCenter: { value: '94.0', label: '综合效能指数' },
    polarLabels: ['鲜度锁定', '跨湾提速', '风场韧性', '静音合规', '潮汐调度', '绿电低碳'],
    isoBars: [
      { lbl: '1903', v: 96, c: '#F0B64B' },
      { lbl: '1980s', v: 68, c: '#2FD096' },
      { lbl: '2015', v: 51, c: '#EE6248' },
      { lbl: '2030', v: 99.2, c: '#5AE8B5' }
    ],
    nestedRings: [
      { r: 100, label: '99.2% 低空冷链鲜度', c: '#2FD096' },
      { r: 78, label: '68% 塑料袋散啤步行', c: '#F0B64B' },
      { r: 58, label: '51% 高峰地面骑手', c: '#EE6248' },
      { r: 40, label: '5.8min 跨湾极速圈', c: '#5ACCF0' }
    ],
    bubbleTitle: '2027–2030 单夜吞吐与减碳泡谱（单/夜）',
    bubbleAxis: ['2027Q2', '2027Q4', '2028Q2', '2028Q4', '2029Q2', '2029Q4', '2030Q2', '2030Q4'],
    bubblePeak: [4200, 5100, 6900, 7800, 9600, 10800, 11900, 12800],
    bubbleLabels: ['4.2k', '5.1k', '6.9k', '7.8k', '9.6k', '10.8k', '11.9k', '12.8k']
  },
  {
    id: 1,
    key: 'bottle',
    fileStem: '01_瓶_鲜酿锁鲜与相变冷链飞舱_A3',
    sealChar: '瓶',
    code: '01',
    shortLabel: '01 瓶',
    title: '瓶 — 鲜酿·锁鲜',
    subtitle: '百年追鲜执念与 0–4°C 相变冷链飞舱',
    leftHeading: '锁鲜工艺简介',
    leftEn: 'Introduction to Cold-Chain Pod',
    rightHeading: '锁鲜数据分析',
    rightEn: 'Freshness telemetry analysis',
    // 完全呼应 V2 截图的标志性翡翠绿 + 暖琥珀麦金
    bgTop: '#020906',
    bgMid: '#072217',
    bgBot: '#020604',
    accent: '#27E093',
    secondary: '#E6D658',
    tertiary: '#58E4C8',
    muted: '#7FA396',
    ink: '#F3F7F4',
    heroImg: './assets/heroes/s_01_glassvec.jpg',
    heroMode: 'image',
    heroBlend: 'screen',
    heroScale: 1.02,
    heroAlt: [
      { label: '发光玻璃矢量', src: './assets/heroes/s_01_glassvec.jpg', blend: 'screen', hint: '风格化' },
      { label: '工业爆炸图', src: './assets/heroes/alt_01_exploded.jpg', blend: 'screen', hint: '精密解剖' }
    ],
    lead: '围绕经典绿玻瓶解构 2.8kg 轻量化相变冷链空投舱，封存原浆出桶瞬间的活性酵母与绵密挂杯泡沫。',
    stories: [
      { n: '1', head: '原浆执念：7 天活性生死线', body: '青岛原浆不过滤、不稀释、不杀菌，富含活性酵母与麦芽酯香。但离开酿酒桶超过 15 分钟即开始升温消泡，传统塑料袋步行 1km 鲜度仅余 68%。' },
      { n: '2', head: '相变冷链：六棱气凝胶冰晶舱', body: '围绕经典绿玻瓶打造 2.8kg 轻量化空投舱，内嵌 2.2°C 相变 PCM 冰晶内胆与气凝胶隔热壳，零外接功耗实现 60 分钟被动稳温锁鲜，原浆酒体占 62% 载荷。' },
      { n: '3', head: '陀螺抑振：护航绵密挂杯泡沫', body: '底部三轴陀螺阻尼悬架与双层硅胶 21 齿气密瓶盖协同，将飞行峰值加速度压制在 ≤0.08g，防止高空微压泄压喷涌，五维风味保持率达 99.2%。' }
    ],
    kpis: [
      { v: '99.2%', l: '五维风味活性' },
      { v: '2.8 kg', l: '空投舱总载荷' },
      { v: '≤0.08g', l: '抑振加速度' }
    ],
    hotspots: [
      { id: 'b0', label: '① 21齿气密锁鲜顶盖', x: 50, y: 17, desc: '双层硅胶微压平衡阀 · 抵消 120m 气压差 · 杜绝高空开盖喷涌' },
      { id: 'b1', label: '② 螺旋恒温导流管', x: 50, y: 39, desc: '2.2°C 相变 PCM 冰晶换热循环 · 零外接功耗被动稳温 60 min' },
      { id: 'b2', label: '③ 酿造冷却与测温舱', x: 50, y: 63, desc: '双组不锈钢恒温储罐 + 活性酵母在线测温与泡沫检测' },
      { id: 'b3', label: '④ 自动化控温基座', x: 50, y: 83, desc: '等轴测透明玻璃控温工作室 · 全链路 ±0.5°C NFC 激光溯源' }
    ],
    callouts: [
      { ax: 50, ay: 18, lx: 8, ly: 22, tag: 'CAP-21', title: '21齿微压锁鲜盖', desc: '自适应 120m 气压差防喷' },
      { ax: 51, ay: 38, lx: 76, ly: 32, tag: 'PCM-2.2', title: '螺旋相变蓄冷芯', desc: '零外接功耗锁冷 60 min' },
      { ax: 36, ay: 60, lx: 8, ly: 53, tag: 'GYRO-3X', title: '三轴陀螺抑振舱', desc: '抑振 94.6% · 峰值 ≤0.08g' },
      { ax: 64, ay: 82, lx: 76, ly: 66, tag: 'NFC-HUD', title: '激光测温质检门', desc: '全链路 ±0.5°C 实时溯源' }
    ],
    polarTitle: '五维风味保持率',
    polarCenter: { value: '99.2%', label: '五维风味保持率' },
    polarLabels: ['活性酵母', '挂杯泡沫', '麦芽酯香', 'CO₂ 杀口', '抗振防溢'],
    isoBars: [
      { lbl: '原浆酒', v: 62, c: '#27E093' },
      { lbl: 'PCM芯', v: 18, c: '#E6D658' },
      { lbl: '气凝胶', v: 13, c: '#58E4C8' },
      { lbl: '陀螺壳', v: 7, c: '#86B6FF' }
    ],
    nestedRings: [
      { r: 100, label: '2.80kg 起飞总重', c: '#27E093' },
      { r: 78, label: '1.74kg 双瓶原浆', c: '#E6D658' },
      { r: 54, label: '0.50kg PCM冰晶', c: '#58E4C8' },
      { r: 36, label: '0.36kg 气凝胶壳', c: '#489E96' }
    ],
    bubbleTitle: '0–60 min 原浆风味活性衰减与泡沫气泡粒径谱',
    bubbleAxis: ['0m', '5m', '10m', '15m', '20m', '30m', '40m', '50m', '60m'],
    bubblePeak: [100, 99.2, 98.4, 97.5, 96.3, 94.0, 91.5, 88.6, 85.4],
    bubbleLabels: ['2.2°C', '2.4°C', '2.5°C', '2.7°C', '2.9°C', '3.3°C', '3.7°C', '4.1°C', '4.5°C']
  },
  {
    id: 2,
    key: 'step',
    fileStem: '02_步_咫尺破堵与沙滩索降微枢纽_A3',
    sealChar: '步',
    code: '02',
    shortLabel: '02 步',
    title: '步 — 咫尺·破堵',
    subtitle: '三十万人潮三维时空折叠与沙滩索降微枢纽',
    leftHeading: '破堵履约简介',
    leftEn: 'Introduction to Micro-Hub Drop',
    rightHeading: '时效与可达分析',
    rightEn: 'Delivery latency & coverage data',
    // 完全呼应 V2 截图的深海电蓝 + 冰金 + 翡翠点缀
    bgTop: '#030812',
    bgMid: '#071B34',
    bgBot: '#02050A',
    accent: '#28C2FF',
    secondary: '#F5B848',
    tertiary: '#3CE8B0',
    muted: '#849CB8',
    ink: '#F1F6FA',
    heroImg: './assets/heroes/s_02_pointcloud.jpg',
    heroMode: 'image',
    heroBlend: 'screen',
    heroScale: 1.0,
    heroAlt: [
      { label: '黑金点云航网', src: './assets/heroes/s_02_pointcloud.jpg', blend: 'screen', hint: '点云风' },
      { label: '实时3D六旋翼', src: '__3D_DRONE__', blend: 'normal', hint: '可旋转' }
    ],
    lead: '用 35m 无沙光纤索降折叠 30 万夜高峰人潮，将 46 分钟地面梗阻压缩为 348 秒跨湾直达。',
    stories: [
      { n: '1', head: '人潮梗阻：二维步行的物理极限', body: '啤酒节单夜 30 万+客流让星光大道密度突破 4.2 人/㎡，地面 6 分钟仅能挪动 320m，传统外卖骑手绕行往返耗时 46 分钟，体验断崖下滑。' },
      { n: '2', head: '空中折叠：348 秒一步跨湾', body: '六旋翼载机直线飞越人海与照明灯杆：AGV 装舱 38s → 垂直爬升 32s → 高速巡航 195s → 视觉引导光纤索降 58s → 扫码开柜取酒 25s，较地面提速 7.9×。' },
      { n: '3', head: '无沙索降：12 座六边形微枢纽', body: '35m 安全悬停高差避免桨叶下洗气流扬起海沙，配合底部光学靶心引导环与恒温自提格口，形成覆盖 3.2km 月牙海岸的无接触即时取酒网。' }
    ],
    kpis: [
      { v: '348 s', l: '全链路履约耗时' },
      { v: '7.9×', l: '较地面高峰提速' },
      { v: '12 座', l: '沙滩智能微枢纽' }
    ],
    hotspots: [
      { id: 's0', label: '① 顶层天文风向罗盘', x: 66, y: 24, desc: '实时解算 16 方位海陆风与 348 秒全自动航线时间窗' },
      { id: 's1', label: '② 跨湾抛物光纤航道', x: 48, y: 48, desc: '点云等高线之上多条抛物线航道 · 朱砂光点标记活跃货机' },
      { id: 's2', label: '③ 海岸灯塔微枢纽', x: 26, y: 57, desc: '光学引导环 ±8cm 纠偏 · 35m 无沙悬停安全索降入柜' },
      { id: 's3', label: '④ 沙滩穹顶自提站', x: 82, y: 78, desc: '沿 3.2km 海岸布置 12 座 · 单塔峰值 168 单/h 核销吞吐' }
    ],
    callouts: [
      { ax: 66, ay: 24, lx: 76, ly: 22, tag: 'DIAL-348', title: '全域时效导航盘', desc: '全自动履约 348 秒闭环' },
      { ax: 44, ay: 44, lx: 8, ly: 32, tag: 'ARC-OPT', title: '跨湾抛物飞行走廊', desc: '直线折叠 3.2km 拥堵' },
      { ax: 26, ay: 57, lx: 8, ly: 58, tag: 'WINCH-35', title: '灯塔光学引导微站', desc: '35m 悬停无沙精准索降' },
      { ax: 82, ay: 78, lx: 76, ly: 66, tag: 'HUB-12', title: '沙滩穹顶自提集群', desc: '单塔峰值 168 单/h' }
    ],
    polarTitle: '6 分钟等时可达半径',
    polarCenter: { value: '348s', label: '全自动履约总耗时' },
    polarLabels: ['青啤1号棚', '中心舞台', '慕尼黑棚', '星光南口', '露营沙滩'],
    isoBars: [
      { lbl: 'AGV', v: 38, c: '#28C2FF' },
      { lbl: '爬升', v: 32, c: '#3CE8B0' },
      { lbl: '巡航', v: 195, c: '#F5B848' },
      { lbl: '索降', v: 58, c: '#6C9CFF' },
      { lbl: '取酒', v: 25, c: '#22D69A' }
    ],
    nestedRings: [
      { r: 100, label: '3.2km 低空6分钟半径', c: '#28C2FF' },
      { r: 75, label: '2.2km 常规配送圈', c: '#3CE8B0' },
      { r: 54, label: '1.3km 核心大棚群', c: '#F5B848' },
      { r: 34, label: '320m 地面人潮圈', c: '#6C7D96' }
    ],
    bubbleTitle: '12 座金沙滩微枢纽单塔峰值核销速率（单/h）',
    bubbleAxis: ['H01', 'H02', 'H03', 'H04', 'H05', 'H06', 'H07', 'H08', 'H09', 'H11'],
    bubblePeak: [168, 156, 142, 128, 138, 96, 112, 94, 84, 134],
    bubbleLabels: ['168', '156', '142', '128', '138', '96', '112', '94', '84', '134']
  },
  {
    id: 3,
    key: 'qing',
    fileStem: '03_青_山海驭风与合规立体空域走廊_A3',
    sealChar: '青',
    code: '03',
    shortLabel: '03 青',
    title: '青 — 山海·驭风',
    subtitle: '西海岸海风流场与 0–300m 合规立体空域走廊',
    leftHeading: '空域规制简介',
    leftEn: 'Introduction to Airspace Layers',
    rightHeading: '风场与避障分析',
    rightEn: 'Wind vector & obstacle sensing',
    // 完全呼应 V2 截图的星云靛紫 + 薄荷荧光绿 + 冰青
    bgTop: '#06030D',
    bgMid: '#180B2B',
    bgBot: '#040209',
    accent: '#C44BFF',
    secondary: '#4AF29A',
    tertiary: '#5AD6F0',
    muted: '#9A8DB2',
    ink: '#F5F1FA',
    heroImg: './assets/heroes/s_03_strata.jpg',
    heroMode: 'image',
    heroBlend: 'screen',
    heroScale: 1.0,
    heroAlt: [
      { label: '多层透明叠层', src: './assets/heroes/s_03_strata.jpg', blend: 'screen', hint: '叠层风' },
      { label: '青绿泥金图谱', src: './assets/heroes/alt_00_qinglv.jpg', blend: 'normal', hint: '东方韵' }
    ],
    lead: '紧扣《无人驾驶航空器飞行管理暂行条例》，以四层透明拓扑切片隔离 60–120m 静音走廊与夜间灯光秀。',
    stories: [
      { n: '1', head: '合规分层：严守低空安全条例', body: '紧扣《无人驾驶航空器飞行管理暂行条例》，将 0–300m 垂直空域精细切分为净空层、索降缓冲层、60–120m 鲜啤静音走廊与 120–300m 灯光秀隔离穹顶。' },
      { n: '2', head: '山海驭风：七级阵风前馈补偿', body: '青岛夏季盛行 SE/SSE 海陆风，飞控接入超声风速矢量场，毫秒级动态倾角补偿，实现满载 13.8 m/s 七级抗风稳态巡航，无惧海岸切变阵风。' },
      { n: '3', head: '静音融合：46 dB 融入海浪声景', body: '在 60–120m 走廊采用低噪声折叶桨型，地面等效声级仅 46 dB，远低于海浪与啤酒节环境声（78 dB）；四源传感器融合确保海雾夜航置信度 ≥99.6%。' }
    ],
    kpis: [
      { v: '13.8 m/s', l: '七级抗风裕度' },
      { v: '46 dB', l: '地面等效声级' },
      { v: '99.6%', l: '海雾避障置信' }
    ],
    hotspots: [
      { id: 'q0', label: '① 60–120m 飞行走廊层', x: 50, y: 24, desc: '流量占比 76% · 对向分层错峰航道 · 地面声级仅 46 dB' },
      { id: 'q1', label: '② 人潮热力与声学层', x: 50, y: 44, desc: '映射 4.2 人/㎡ 拥堵峰谷与温度/风场叠加衰减带' },
      { id: 'q2', label: '③ 海岸沙丘与微枢纽层', x: 50, y: 63, desc: '12 座智能微枢纽坐标锚点 · 实时回传 SE/SSE 阵风切变' },
      { id: 'q3', label: '④ 海湾水深与净空基座', x: 50, y: 80, desc: '0–30m 海岸线等深线与地面人潮安全净空保护带' }
    ],
    callouts: [
      { ax: 50, ay: 22, lx: 8, ly: 20, tag: 'L3 · 60–120m', title: '鲜啤双向静音走廊', desc: '46 dB 融入海浪背景声' },
      { ax: 62, ay: 42, lx: 76, ly: 32, tag: 'HEATMAP', title: '人潮热力缓冲层', desc: '实时耦合温度与声学包络' },
      { ax: 36, ay: 62, lx: 8, ly: 56, tag: 'HUB-MESH', title: '沙丘等高微枢纽层', desc: 'SE 13.8m/s 抗风补偿' },
      { ax: 64, ay: 78, lx: 76, ly: 66, tag: 'L1 · 0–30m', title: '海湾水深净空基座', desc: '非起降严禁水平穿越' }
    ],
    polarTitle: '海风风向包络',
    polarCenter: { value: '13.8', label: 'm/s 满载抗风' },
    polarLabels: ['ESE风', 'SE海风', 'SSE阵风', 'S向风', 'NE微风'],
    isoBars: [
      { lbl: 'L4隔离', v: 31, c: '#C44BFF' },
      { lbl: 'L3静音', v: 46, c: '#4AF29A' },
      { lbl: 'L2缓冲', v: 54, c: '#5AD6F0' },
      { lbl: 'L1背景', v: 78, c: '#9B7BFF' }
    ],
    nestedRings: [
      { r: 100, label: '78dB 啤酒节背景声', c: '#C44BFF' },
      { r: 75, label: '54dB 索降过渡层', c: '#5AD6F0' },
      { r: 54, label: '46dB 走廊地面等效', c: '#4AF29A' },
      { r: 34, label: '31dB 隔离穹顶外逸', c: '#8B79B8' }
    ],
    bubbleTitle: '多工况四源传感器卡尔曼融合避障置信度',
    bubbleAxis: ['晴朗', '微风', '海雾', '阵风', '强光', '夜航', '湿冷', '突降', '综合'],
    bubblePeak: [99.9, 99.8, 99.6, 99.2, 99.6, 99.5, 98.9, 97.8, 99.6],
    bubbleLabels: ['99.9', '99.8', '99.6', '99.2', '99.6', '99.5', '98.9', '97.8', '99.6']
  },
  {
    id: 4,
    key: 'cloud',
    fileStem: '04_云_智调夜宴与零碳微醺夜经济_A3',
    sealChar: '云',
    code: '04',
    shortLabel: '04 云',
    title: '云 — 智调·夜宴',
    subtitle: '2030 数字孪生蜂群调度与零碳微醺夜经济',
    leftHeading: '蜂群调度简介',
    leftEn: 'Introduction to Swarm Dispatch',
    rightHeading: '夜经济与碳减排',
    rightEn: 'Night economy & carbon data',
    // 完全呼应 V2 截图的深绯红酒黑 + 玫瑰粉红 + 琥珀橙金
    bgTop: '#0E0306',
    bgMid: '#260812',
    bgBot: '#080204',
    accent: '#FF4685',
    secondary: '#F5B041',
    tertiary: '#5AE0D8',
    muted: '#B28C96',
    ink: '#FBF2F4',
    heroImg: './assets/heroes/s_04_linehub.jpg',
    heroMode: 'image',
    heroBlend: 'screen',
    heroScale: 1.0,
    heroAlt: [
      { label: '精绘线稿微站', src: './assets/heroes/s_04_linehub.jpg', blend: 'screen', hint: '风格化' },
      { label: '写实玻璃穹顶', src: './assets/heroes/alt_04_3dhub.jpg', blend: 'screen', hint: '棚拍感' }
    ],
    lead: '双波峰 AI 毫秒级削峰填谷，6 座光储母港 18 秒无感换电，激活 4.6× 零碳低空生态复用乘数。',
    stories: [
      { n: '1', head: '双波峰潮汐：AI 毫秒削峰填谷', body: '每晚 19:30 开幕干杯潮与 21:30 狂欢返场迎来双波峰（1,960 单/h）。云端孪生调度核实时统筹百机防碰撞共识与 4D 航迹重规划，波峰预测准确率达 96.4%。' },
      { n: '2', head: '18 秒无感换电：6 座光储母港', body: '6 座全自动光储直供换电母港内，机械臂 18 秒同步完成电池包与 PCM 冰晶舱热插拔，支撑纯电蜂群跨夜不间断高频周转。' },
      { n: '3', head: '一瓶酒激活一座城：4.6× 复用乘数', body: '纯电低空单单能耗较燃油冷链骤降 74%，单季累计减碳 61.5 吨；非节庆时段复用于海鲜冷链、海岛 AED 急救与海岸巡检，释放 4.6× 综合产业乘数。' }
    ],
    kpis: [
      { v: '100 架', l: '纯电智能蜂群' },
      { v: '-74%', l: '单单能耗降幅' },
      { v: '18 s', l: '自动换电补冷' }
    ],
    hotspots: [
      { id: 'y0', label: '① 光储换电指挥塔', x: 59, y: 31, desc: '太阳能微网直供 · 统筹百机充换电与 4D 航迹共识' },
      { id: 'y1', label: '② 螺旋起降机坪环', x: 24, y: 45, desc: '6 组悬挑自动起降坪 · 支撑 18 秒电池与冷舱同步热插拔' },
      { id: 'y2', label: '③ 核心冰酿储冷舱', x: 47, y: 57, desc: '三组恒温原浆核心罐体 + 自动分拣出舱滚筒线' },
      { id: 'y3', label: '④ 鎏金点云海岸基座', x: 50, y: 78, desc: '鲜啤 44% · 海鲜 24% · 巡检 18% · 海岛急救 14%' }
    ],
    callouts: [
      { ax: 59, ay: 30, lx: 76, ly: 22, tag: 'PV-TOWER', title: '光储直供换电塔', desc: '18s 电池与冷舱热插拔' },
      { ax: 24, ay: 45, lx: 8, ly: 35, tag: 'PAD-6', title: '悬挑螺旋起降坪', desc: '百机错峰起降零拥堵' },
      { ax: 47, ay: 57, lx: 8, ly: 60, tag: 'KEG-CORE', title: '恒温原浆储冷芯', desc: '双波峰 AI 毫秒级削峰' },
      { ax: 65, ay: 78, lx: 76, ly: 67, tag: 'ECO-4.6X', title: '零碳复用点云基', desc: '单季减碳 61.5 吨 CO₂' }
    ],
    polarTitle: '24 小时微醺潮汐钟',
    polarCenter: { value: '1,960', label: '19:30 干杯峰' },
    polarLabels: ['00h', '03h', '06h', '12h', '18h', '21h'],
    isoBars: [
      { lbl: '鲜啤配', v: 44, c: '#FF4685' },
      { lbl: '海鲜链', v: 24, c: '#5AE0D8' },
      { lbl: '夜巡检', v: 18, c: '#F5B041' },
      { lbl: '急救网', v: 14, c: '#B87BFF' }
    ],
    nestedRings: [
      { r: 100, label: '4.6× 全生态综合乘数', c: '#FF4685' },
      { r: 76, label: '1.8× 节庆鲜啤零售', c: '#F5B041' },
      { r: 54, label: '1.1× 海鲜冷链复用', c: '#5AE0D8' },
      { r: 36, label: '0.9× 急救绿色通道', c: '#A86CF0' }
    ],
    bubbleTitle: '24 小时微醺潮汐与零碳减排跃升（单/h）',
    bubbleAxis: ['04h', '08h', '12h', '16h', '18h', '19h', '20h', '21h', '23h'],
    bubblePeak: [30, 130, 580, 690, 1400, 1960, 1780, 1890, 560],
    bubbleLabels: ['30', '130', '580', '690', '1.4k', '1.96k', '1.78k', '1.89k', '560']
  }
];

export const TELEMETRY_SPECTRUM = [
  0.72, 0.91, 0.64, 0.48, 0.82, 0.56, 0.44, 0.66, 0.78, 0.86, 0.52, 0.74,
  0.88, 0.61, 0.45, 0.79, 0.94, 0.68, 0.58, 0.83, 0.71, 0.62, 0.85, 0.69
];

export function computeSimState(hour, windMs) {
  const p1 = Math.exp(-Math.pow((hour - 19.5) / 1.45, 2));
  const p2 = Math.exp(-Math.pow((hour - 21.5) / 1.15, 2)) * 0.94;
  const demandRatio = Math.min(1, Math.max(0.2, 0.22 + p1 * 0.78 + p2 * 0.72));
  const ordersPerHour = Math.round(1960 * demandRatio);
  const windRatio = Math.min(1, Math.max(0, (windMs - 3) / (13.8 - 3)));
  const etaSec = Math.round(322 + windRatio * 48 + demandRatio * 14);
  const tempC = (2.18 + windRatio * 0.24 + demandRatio * 0.16).toFixed(1);
  return {
    hour,
    windMs: Number(windMs.toFixed(1)),
    demandRatio,
    ordersPerHour,
    etaSec,
    etaMin: (etaSec / 60).toFixed(1),
    tempC,
    timeStr: `${String(Math.floor(hour)).padStart(2, '0')}:${hour % 1 >= 0.5 ? '30' : '00'}`
  };
}

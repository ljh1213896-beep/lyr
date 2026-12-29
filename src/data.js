// 《瓶步青云——青岛金沙滩啤酒低空智慧物流的数据可视化》V4 A类竞赛典藏版数据架构
// 审美基准：Information is Beautiful Awards × 瑞士极简编辑风 × 深曜矿石暗幕 × 克制语义专色
// 严守合规红线：零院校/作者/指导教师标识，零中国/省市行政区划地图

export const PROJECT_META = {
  brand: '瓶步青云',
  seriesTag: '青岛金沙滩啤酒低空智慧物流 · 2027–2030 数字孪生图谱',
  competitionTag: '2027 低空经济创意设计专题赛 · 选题 D',
  footerEn: 'PINGBU QINGYUN  ·  GOLDEN BEACH LOW-ALTITUDE COLD-CHAIN ATLAS',
  disclaimer: '口径说明：基于公开工艺基准与 2027–2030 示范区仿真推演 · 仅绘局部月牙湾地形等高线（无行政区划地图）',
  regulation: '依据《无人驾驶航空器飞行管理暂行条例》120m 以下适飞空域分层'
};

export const CHAPTERS = [
  {
    id: 0,
    key: 'overview',
    fileStem: '00_宣传海报_全域数字孪生总图谱_A3',
    sealChar: '总',
    code: '00',
    shortLabel: '00 总图',
    title: '瓶步青云',
    subtitle: '青岛金沙滩啤酒低空智慧物流全域数字孪生图谱',
    enLabel: 'MASTER OVERVIEW · DIGITAL TWIN ATLAS',
    // 黑曜石底 + 暖麦金（唯一主强调）+ 辅以克制海青绿
    bgTop: '#07090C',
    bgMid: '#0D1318',
    bgBot: '#050709',
    accent: '#DFB468',
    secondary: '#4EA889',
    muted: '#7B8B99',
    ink: '#F3EFE6',
    lead: '从 1903 年登州路直饮、街头“塑料袋打散啤”的城市追鲜记忆，到 2030 金沙滩百机冷链示范区——以一瓶活性原浆 5.8 分钟跨湾直达，诠释低空新质生产力如何飞入人间烟火。',
    stories: [
      { n: '01', head: '追鲜执念', body: '青岛原浆不过滤、不杀菌，7 天短保背后是对 0–4℃ 活性酵母与绵密泡沫的分秒必争。' },
      { n: '02', head: '地面梗阻', body: '啤酒节单夜 30 万+客流下步行跌至 0.9 m/s，传统骑手往返长达 46 分钟，风味严重失活。' },
      { n: '03', head: '升维破局', body: '百架纯电六旋翼沿 60–120m 静音走廊直飞，5.8 分钟索降取酒，重塑西海岸夜经济半径。' }
    ],
    kpis: [
      { v: '5.8', u: 'min', l: '跨湾极速送达' },
      { v: '2.4°C', u: '±0.5', l: '恒温活性锁鲜' },
      { v: '12,800', u: '单/夜', l: '2030 峰值吞吐' },
      { v: '60–120', u: 'm', l: '合规静音走廊' }
    ],
    hotspots: [
      { id: 'h0', label: '前置冷站母港', target: [-2.1, 1.35, -1.3], zoom: 1.5, desc: '0–4℃ 原浆自动灌装 · AGV 接驳 6 号装舱位 · 日峰值备货 12,800 单' },
      { id: 'h1', label: '月牙湾大棚群', target: [0.3, 1.1, 0.0], zoom: 1.44, desc: '啤酒节核心消费热力域 · 12 座沙滩微枢纽覆盖 3.2km 海岸线' },
      { id: 'h2', label: '抛物航网走廊', target: [0.0, 2.95, 0.0], zoom: 1.4, desc: '60–120m 双向分层适飞走廊 · 避让 120–300m 灯光秀管制穹顶' },
      { id: 'h3', label: '21齿空域基准环', target: [0.0, 4.35, 0.0], zoom: 1.48, desc: '以啤酒皇冠瓶盖 21 齿几何重构全域航向与效能度量罗盘' }
    ],
    callouts: [
      { anchor: [-2.1, 1.65, -1.3], x: 7, y: 31, align: 'left', tag: 'HUB-00', title: '前置锁鲜冷站', desc: '0–4°C 自动化灌装装舱' },
      { anchor: [1.5, 1.3, 0.6], x: 74, y: 33, align: 'right', tag: 'COAST', title: '金沙滩微枢纽群', desc: '12 座恒温索降自提塔' },
      { anchor: [0.0, 4.35, 0.0], x: 74, y: 50, align: 'right', tag: 'CAP-21', title: '21齿皇冠空域环', desc: '全域航向与声学基准' }
    ],
    polarTitle: '全域运行综合效能指数',
    polarSub: '21 齿皇冠罗盘 · 2030 稳态仿真 (0–100)',
    polarCenter: { value: '94.0', label: '综合效能指数' },
    leftChartTitle: '青岛百年“追鲜半径 × 鲜度保持”四代跃迁',
    leftChartSub: '1903 厂区直饮 → 1980s 塑料袋散啤 → 2015 地面骑手 → 2030 低空蜂群',
    rightChartTitle: '“瓶·步·青·云”全链路运力与订单桑基图',
    rightChartSub: '12,800 单/夜经母港、三条分层走廊与终端集群的拓扑分配'
  },
  {
    id: 1,
    key: 'bottle',
    fileStem: '01_瓶_鲜酿锁鲜与相变冷链飞舱_A3',
    sealChar: '瓶',
    code: '01',
    shortLabel: '01 瓶·锁鲜',
    title: '瓶 · 鲜酿锁鲜',
    subtitle: '百年追鲜执念与 0–4°C 相变冷链飞舱解构',
    enLabel: 'CHAPTER 01 · THERMAL & VIBRATION ENGINEERING',
    // 深森曜石 + 经典青啤玻瓶翡翠绿 + 暖麦金
    bgTop: '#060A08',
    bgMid: '#0A1712',
    bgBot: '#040706',
    accent: '#3DB887',
    secondary: '#DFB468',
    muted: '#7B9087',
    ink: '#F2F0E9',
    lead: '原浆的灵魂在于活性酵母与绵密挂杯泡沫。一旦脱离 0–4°C 或遭遇剧烈晃动，15 分钟内即开始升温消泡。我们为经典绿玻瓶量身解构 2.8kg 轻量化相变冷链空投舱，封存出桶瞬间的极致鲜度。',
    stories: [
      { n: '01', head: '短保痛点', body: '街头塑料袋散啤步行 1km 鲜度仅剩 68%，节庆常温箱拥堵配送更是跌至 51%。' },
      { n: '02', head: '相变蓄冷', body: '六棱气凝胶隔热壳内嵌 2.2°C PCM 相变冰晶内胆，零外接功耗实现 60 分钟被动稳温。' },
      { n: '03', head: '微压抑振', body: '21 齿硅胶微压平衡瓶盖 + 三轴陀螺阻尼双环，飞行峰值加速度压至 ≤0.08g，防溢防喷。' }
    ],
    kpis: [
      { v: '99.2', u: '%', l: '五维风味保持' },
      { v: '2.80', u: 'kg', l: '空投舱总载荷' },
      { v: '≤0.08', u: 'g', l: '飞行抑振峰值' },
      { v: '60', u: 'min', l: '零耗电被动锁冷' }
    ],
    hotspots: [
      { id: 'b0', label: '21齿微压瓶盖', target: [0.0, 5.2, 0.0], zoom: 1.56, desc: '双层硅胶微压平衡阀 · 抵消 120m 气压差 · 杜绝高空开盖喷涌' },
      { id: 'b1', label: 'PCM 相变双半壳', target: [-1.25, 2.75, 0.1], zoom: 1.5, desc: '相变点 2.2°C · 导热系数 λ=0.015 W/(m·K) · 仅重 0.50kg' },
      { id: 'b2', label: '三轴陀螺阻尼环', target: [1.5, 2.7, 0.2], zoom: 1.48, desc: '抑振效率 94.6% · 保护活性酵母与 CO₂ 绵密杀口感' },
      { id: 'b3', label: '酿造与测温底座', target: [-0.8, 0.7, 0.8], zoom: 1.46, desc: '糖化发酵罐群 + 滚动绿玻瓶质检线 + NFC 激光测温门' }
    ],
    callouts: [
      { anchor: [0.0, 5.25, 0.0], x: 7, y: 29, align: 'left', tag: 'CAP-21', title: '21齿微压平衡盖', desc: '自适应 120m 气压差防喷涌' },
      { anchor: [-1.2, 3.0, 0.1], x: 7, y: 47, align: 'left', tag: 'PCM-2.2', title: '六棱气凝胶冷链舱', desc: '被动零耗电锁冷 60 min' },
      { anchor: [1.65, 2.8, 0.2], x: 74, y: 31, align: 'right', tag: 'GYRO-3X', title: '三轴陀螺阻尼环', desc: '抑振 94.6% · 峰值 ≤0.08g' },
      { anchor: [0.6, 0.9, 0.4], x: 74, y: 50, align: 'right', tag: 'NFC-HUD', title: '激光测温质检门', desc: '全链路 ±0.5°C 实时溯源' }
    ],
    polarTitle: '原浆五维风味活性保持率',
    polarSub: '2.4°C 低空相变舱 vs 塑料袋散啤 vs 常温箱',
    polarCenter: { value: '99.2%', label: '风味活性' },
    leftChartTitle: '0–60 min 温度上升与泡沫活性衰减双轴曲线',
    leftChartSub: '高亮 0–6 min 低空黄金锁鲜区，标出 15 min 升温消泡失活拐点',
    rightChartTitle: '2.80 kg 冷链空投舱载荷与热工学分解',
    rightChartSub: '双瓶原浆酒体占比高达 62%，隔热与抑振结构仅占 25%'
  },
  {
    id: 2,
    key: 'step',
    fileStem: '02_步_咫尺破堵与沙滩索降微枢纽_A3',
    sealChar: '步',
    code: '02',
    shortLabel: '02 步·破堵',
    title: '步 · 咫尺破堵',
    subtitle: '三十万人潮三维时空折叠与沙滩索降微枢纽',
    enLabel: 'CHAPTER 02 · SPATIAL FOLDING & WINCH MICRO-HUB',
    // 深海岩蓝底 + 克制海岸天青 + 暖麦金
    bgTop: '#060A0F',
    bgMid: '#0A1520',
    bgBot: '#04070B',
    accent: '#4CB8D9',
    secondary: '#DFB468',
    muted: '#7E8E9E',
    ink: '#F2F0EA',
    lead: '盛夏啤酒节高峰夜，星光大道人流密度突破 4.2 人/㎡，地面 6 分钟仅能挪动 320 米。六旋翼载机将二维拥堵升维折叠：悬停 35 米光纤索降双瓶冷链胶囊，348 秒完成从扫码到冰爽启封。',
    stories: [
      { n: '01', head: '二维瘫痪', body: '地面骑手在密集人潮与临时围挡间绕行，单程往返平均耗时 46 分钟（2,760 秒）。' },
      { n: '02', head: '无沙索降', body: '35m 安全悬停高差避免下洗气流扬沙，视觉靶心闭环纠偏精度 ±8cm 稳准入柜。' },
      { n: '03', head: '十二微塔', body: '沿 3.2km 月牙海岸布局 12 座六边形恒温取酒塔，单塔最高 168 单/小时核销吞吐。' }
    ],
    kpis: [
      { v: '348', u: 's', l: '全自动履约耗时' },
      { v: '7.9×', u: '提速', l: '较地面高峰骑手' },
      { v: '35', u: 'm', l: '无沙悬停索降' },
      { v: '12', u: '座', l: '沙滩智能微枢纽' }
    ],
    hotspots: [
      { id: 's0', label: '六旋翼冷链载机', target: [0.0, 4.75, 0.0], zoom: 1.48, desc: '双余度飞控 + 双 RTK 天线 · 实时感知下方人员安全净空' },
      { id: 's1', label: '双瓶索降冷链胶囊', target: [0.0, 2.95, 0.0], zoom: 1.56, desc: '透明可视舱内并排双瓶原浆 · 恒速光纤垂降杜绝晃动' },
      { id: 's2', label: '六边形微枢纽塔', target: [0.0, 1.35, 0.0], zoom: 1.5, desc: '靶心光学引导环 · 恒温自提格口 · 扫码 25s 无接触取酒' },
      { id: 's3', label: '金沙滩人潮热力带', target: [-1.8, 0.65, 1.1], zoom: 1.44, desc: '沙丘等高线 + 帐篷营地 + 4.2 人/㎡ 拥堵热力起伏' }
    ],
    callouts: [
      { anchor: [-1.5, 4.75, 0.0], x: 7, y: 29, align: 'left', tag: 'UAV-HEX', title: '工业六旋翼载机', desc: '双余度飞控 · 15m/s 巡航' },
      { anchor: [0.7, 3.0, 0.0], x: 74, y: 31, align: 'right', tag: 'WINCH-35', title: '光纤双瓶冷链胶囊', desc: '35m 悬停 · ±8cm 纠偏' },
      { anchor: [1.1, 1.45, 0.0], x: 74, y: 49, align: 'right', tag: 'HUB-HEX', title: '六边形自提微枢纽', desc: '12 座 · 峰值 168 单/h' },
      { anchor: [-2.0, 0.85, 1.1], x: 7, y: 49, align: 'left', tag: 'CROWD', title: '人潮梗阻热力区', desc: '4.2 人/㎡ · 地面仅 320m' }
    ],
    polarTitle: '6 分钟等时可达域靶盘',
    polarSub: '低空直线 3.2km 全域覆盖 vs 地面人潮 320m',
    polarCenter: { value: '3.2km', label: '6min可达' },
    leftChartTitle: '348 秒全自动空投瀑布甘特图 vs 地面 46 min 梗阻',
    leftChartSub: '拆解 AGV 装舱 → 垂直爬升 → 跨湾巡航 → 光纤索降 → 扫码取酒',
    rightChartTitle: '12 座沙滩微枢纽航距 × 核销峰值泡沫分布',
    rightChartSub: '气泡面积映射单塔储冷格口容量（核心大棚 / 主干轴线 / 滨海休闲）'
  },
  {
    id: 3,
    key: 'qing',
    fileStem: '03_青_山海驭风与合规立体空域走廊_A3',
    sealChar: '青',
    code: '03',
    shortLabel: '03 青·驭风',
    title: '青 · 山海驭风',
    subtitle: '西海岸海风流场感知与 0–300m 合规立体空域走廊',
    enLabel: 'CHAPTER 03 · COASTAL WIND & COMPLIANT AIRSPACE',
    // 深空青灰曜石 + 冷银雾青 + 信号暖金
    bgTop: '#07090D',
    bgMid: '#101620',
    bgBot: '#050609',
    accent: '#78B4CE',
    secondary: '#DFB468',
    muted: '#81909C',
    ink: '#F2F1EC',
    lead: '低空飞行必须读懂海风与规矩。依据《无人驾驶航空器飞行管理暂行条例》，我们将 0–300m 垂直空域精细切分四层，严控 60–120m 为鲜啤双向静音走廊，与 120–300m 灯光秀空域物理隔离。',
    stories: [
      { n: '01', head: '物理隔离', body: '四层全息空域切片严禁跨层越界，顶部动态电子围栏穹顶完整避让夜间无人机灯光秀。' },
      { n: '02', head: '七级抗风', body: '接入西海岸夏季 SE/SSE 主导海风矢量场，飞控前馈侧倾补偿实现 13.8 m/s 稳态巡航。' },
      { n: '03', head: '静音融海', body: '低噪声折叶桨型在 60–120m 地面等效仅 46 dB，彻底融入 78 dB 海岸浪声与节庆氛围。' }
    ],
    kpis: [
      { v: '13.8', u: 'm/s', l: '七级抗风裕度' },
      { v: '46', u: 'dB', l: '地面等效声级' },
      { v: '99.6', u: '%', l: '海雾避障置信' },
      { v: '18', u: 'm', l: '双向安全间隔' }
    ],
    hotspots: [
      { id: 'q0', label: '120–300m 隔离穹顶', target: [0.0, 4.95, 0.0], zoom: 1.44, desc: '夜间灯光秀表演管制区 · 电子围栏与物流走廊绝对隔离' },
      { id: 'q1', label: '60–120m 静音走廊', target: [-0.8, 3.35, 0.5], zoom: 1.5, desc: '流量占比 76% · 对向分层错峰航道 · 地面声级仅 46 dB' },
      { id: 'q2', label: '海陆风流线与雷达', target: [1.85, 3.2, -1.3], zoom: 1.54, desc: '超声测风气象塔实时回传 SE/SSE 阵风切变矢量' },
      { id: 'q3', label: '海岸灯塔与礁石基座', target: [-1.8, 0.85, 1.0], zoom: 1.46, desc: '礁石等高线、滨海灯塔与 0–30m 净空保护带' }
    ],
    callouts: [
      { anchor: [-1.2, 4.95, 0.0], x: 7, y: 28, align: 'left', tag: 'L4 · 120–300m', title: '灯光秀隔离穹顶', desc: '电子围栏物理高度隔离' },
      { anchor: [1.3, 3.35, 0.5], x: 74, y: 31, align: 'right', tag: 'L3 · 60–120m', title: '鲜啤双向静音走廊', desc: '46 dB 融入海浪背景声' },
      { anchor: [1.85, 3.4, -1.3], x: 74, y: 48, align: 'right', tag: 'RADAR', title: '超声测风气象站', desc: '稳抗 13.8 m/s 七级阵风' },
      { anchor: [-1.9, 1.0, 1.0], x: 7, y: 48, align: 'left', tag: 'L1 · 0–30m', title: '海岸灯塔与净空层', desc: '非起降时段严禁水平穿越' }
    ],
    polarTitle: '青岛西海岸夏季 16 方位海风玫瑰图',
    polarSub: '盛行 SE/SSE 海风频次分布与抗风包络',
    polarCenter: { value: 'SE', label: '主导海风' },
    leftChartTitle: '0–300m 垂直空域合规分层流量与声学剖面',
    leftChartSub: '对照 78 dB 啤酒节环境背景声，鲜啤走廊仅 46 dB',
    rightChartTitle: '复杂海况 × 四源传感器融合避障置信度矩阵',
    rightChartSub: 'RTK-GNSS / 4D 毫米波 / 双目红外 / 超声风速计协同决策'
  },
  {
    id: 4,
    key: 'cloud',
    fileStem: '04_云_智调夜宴与零碳微醺夜经济_A3',
    sealChar: '云',
    code: '04',
    shortLabel: '04 云·夜宴',
    title: '云 · 智调夜宴',
    subtitle: '2030 数字孪生蜂群调度与零碳微醺夜经济乘数',
    enLabel: 'CHAPTER 04 · SWARM DISPATCH & ZERO-CARBON ECONOMY',
    // 深暖黑曜石 + 香槟琥珀金 + 陶土珊瑚赤
    bgTop: '#0B0808',
    bgMid: '#18100F',
    bgBot: '#070505',
    accent: '#E2AD58',
    secondary: '#D46D53',
    muted: '#998A82',
    ink: '#F5EFE6',
    lead: '当 19:30 开幕干杯潮与 21:30 狂欢返场双波峰骤至，云端 AI 孪生算力核实时统筹百架纯电蜂群与 6 座光储自动换电母港。一瓶飞越海湾的原浆，在非节庆季复用至海鲜与急救，激活 4.6× 产业乘数。',
    stories: [
      { n: '01', head: '潮汐调度', body: 'AI 需求预测准确率 96.4%，毫秒级 4D 航迹重规划削峰填谷应对 1,960 单/h 峰值。' },
      { n: '02', head: '光储换电', body: '6 座绿电直供自动换电母港，机械臂 18 秒同步完成电池包与 PCM 冰晶舱热插拔。' },
      { n: '03', head: '零碳复用', body: '单单能耗较燃油冷链骤降 74%，单季减碳 61.5 吨，全天候复用海鲜冷链与海岛急救。' }
    ],
    kpis: [
      { v: '100', u: '架', l: '纯电智能蜂群' },
      { v: '-74', u: '%', l: '单单能耗降幅' },
      { v: '18', u: 's', l: '自动换电补冷' },
      { v: '4.6×', u: '乘数', l: '低空生态复用' }
    ],
    hotspots: [
      { id: 'y0', label: 'AI 蜂群算力晶核', target: [0.0, 3.65, 0.0], zoom: 1.54, desc: '实时仿真 100 架飞行态 · 多智能体防碰撞共识 96.4%' },
      { id: 'y1', label: '三维倾斜调度轨道', target: [-1.7, 3.65, 1.0], zoom: 1.44, desc: '28 组动态光点映射夜高峰调度波次与备用机位切入' },
      { id: 'y2', label: '光伏换电母港阵列', target: [2.1, 0.9, 0.6], zoom: 1.5, desc: '6 座六棱母港 + 倾斜光伏板阵 · 18 秒热插拔补能' },
      { id: 'y3', label: '夜经济同心涟漪', target: [0.0, 0.5, 1.8], zoom: 1.42, desc: '鲜啤 44% · 海鲜 24% · 巡检 18% · 海岛急救 14%' }
    ],
    callouts: [
      { anchor: [-0.9, 3.7, 0.0], x: 7, y: 29, align: 'left', tag: 'AI-CORE', title: '孪生蜂群算力核', desc: '毫秒级 4D 航迹重规划' },
      { anchor: [2.1, 3.85, 0.2], x: 74, y: 31, align: 'right', tag: 'SWARM-100', title: '百机分布式轨道环', desc: '双波峰 AI 削峰填谷' },
      { anchor: [2.0, 1.0, 0.8], x: 74, y: 49, align: 'right', tag: 'SWAP-18S', title: '光储自动换电母港', desc: '电池与冷舱同步热插拔' },
      { anchor: [-2.0, 0.9, 0.6], x: 7, y: 49, align: 'left', tag: 'PV-GRID', title: '光伏绿电微网阵列', desc: '单单能耗降 74% 零碳闭环' }
    ],
    polarTitle: '24 小时微醺订单潮汐耦合钟',
    polarSub: '19:30 开幕与 21:30 返场双波峰动态响应',
    polarCenter: { value: '1,960', label: '峰值单/h' },
    leftChartTitle: '2027–2030 单夜吞吐演进与累计零碳减排',
    leftChartSub: '柱体：单夜订单规模（单/夜） · 折线：较传统冷链累计减碳（吨 CO₂）',
    rightChartTitle: '“一瓶酒激活一座城”西海岸低空生态复用矩阵',
    rightChartSub: '跨时段复用同一套百机蜂群与母港，释放 4.6× 产业乘数'
  }
];

export const CHART_DATA = {
  overviewPolar: [
    { label: '鲜度锁定', val: 99 },
    { label: '跨湾提速', val: 94 },
    { label: '风场韧性', val: 91 },
    { label: '静音合规', val: 96 },
    { label: '潮汐调度', val: 95 },
    { label: '绿电低碳', val: 89 }
  ],
  overviewEras: [
    { year: '1903', era: '厂区直饮', radius: 0.4, time: 8, fresh: 96 },
    { year: '1980s', era: '塑料袋散啤', radius: 1.0, time: 18, fresh: 68 },
    { year: '2015', era: '地面骑手', radius: 2.2, time: 46, fresh: 51 },
    { year: '2030', era: '低空蜂群', radius: 5.0, time: 5.8, fresh: 99.2 }
  ],
  overviewSankey: {
    nodes: [
      { id: 'n0', col: 0, label: '前置鲜啤冷站', sub: '12,800 单/夜', y: 0.06, h: 0.56, accent: true },
      { id: 'n1', col: 0, label: '光储换电母港', sub: '6座 · 18s', y: 0.68, h: 0.25 },
      { id: 'n2', col: 1, label: '北线快航走廊', sub: '6,100 · 75m', y: 0.05, h: 0.36, accent: true },
      { id: 'n3', col: 1, label: '滨海静音走廊', sub: '4,800 · 95m', y: 0.46, h: 0.28 },
      { id: 'n4', col: 1, label: '应急机动备线', sub: '1,900 · 115m', y: 0.79, h: 0.16 },
      { id: 'n5', col: 2, label: '啤酒大棚集群', sub: '6,400 单', y: 0.05, h: 0.36, accent: true },
      { id: 'n6', col: 2, label: '沙滩露营营地', sub: '4,200 单', y: 0.46, h: 0.27 },
      { id: 'n7', col: 2, label: '跨区文旅接驳', sub: '2,200 单', y: 0.78, h: 0.17 }
    ],
    links: [
      { from: 'n0', to: 'n2', w: 0.48 }, { from: 'n0', to: 'n3', w: 0.37 }, { from: 'n0', to: 'n4', w: 0.15 },
      { from: 'n1', to: 'n2', w: 0.35 }, { from: 'n1', to: 'n3', w: 0.38 }, { from: 'n1', to: 'n4', w: 0.27 },
      { from: 'n2', to: 'n5', w: 0.62 }, { from: 'n2', to: 'n6', w: 0.24 }, { from: 'n2', to: 'n7', w: 0.14 },
      { from: 'n3', to: 'n5', w: 0.32 }, { from: 'n3', to: 'n6', w: 0.48 }, { from: 'n3', to: 'n7', w: 0.2 },
      { from: 'n4', to: 'n5', w: 0.45 }, { from: 'n4', to: 'n6', w: 0.22 }, { from: 'n4', to: 'n7', w: 0.33 }
    ]
  },
  bottleRadar: {
    axes: ['活性酵母', '泡沫挂杯', '麦芽酯香', 'CO₂ 杀口', '抗振防溢'],
    drone: [99, 98, 99, 99.5, 99.5],
    bag: [72, 62, 74, 65, 67],
    box: [54, 42, 58, 48, 53]
  },
  bottleDecay: {
    t: [0, 5, 10, 15, 20, 30, 40, 50, 60],
    dTemp: [2.2, 2.4, 2.5, 2.7, 2.9, 3.3, 3.7, 4.1, 4.5],
    bTemp: [2.2, 4.3, 6.8, 9.2, 11.4, 15.1, 18.0, 20.3, 21.8],
    dFoam: [100, 99.2, 98.4, 97.5, 96.3, 94.0, 91.5, 88.6, 85.4],
    bFoam: [100, 91.2, 81.0, 68.5, 57.4, 41.2, 29.8, 22.0, 16.5]
  },
  bottleMass: [
    { name: '原浆酒体 (2×850mL)', kg: 1.74, pct: 62, note: '独立防撞卡槽 · 活性酵母完整' },
    { name: 'PCM 相变冰晶内胆', kg: 0.50, pct: 18, note: '2.2°C 相变潜热 · 零外接功耗' },
    { name: '六棱气凝胶隔热壳', kg: 0.36, pct: 13, note: 'λ=0.015 W/(m·K) 超低导热' },
    { name: '陀螺阻尼与 NFC 芯片', kg: 0.20, pct: 7, note: '峰值振动 ≤0.08g · 实时溯源' }
  ],
  stepHubs: [
    { id: 'H01', dist: 1.35, rate: 168, cap: 36, g: '核心' },
    { id: 'H02', dist: 1.85, rate: 156, cap: 32, g: '核心' },
    { id: 'H03', dist: 1.52, rate: 142, cap: 30, g: '核心' },
    { id: 'H04', dist: 0.92, rate: 128, cap: 28, g: '主轴' },
    { id: 'H05', dist: 2.15, rate: 138, cap: 28, g: '主轴' },
    { id: 'H06', dist: 1.18, rate: 96, cap: 24, g: '主轴' },
    { id: 'H07', dist: 2.85, rate: 112, cap: 26, g: '滨海' },
    { id: 'H08', dist: 3.12, rate: 94, cap: 24, g: '滨海' },
    { id: 'H09', dist: 2.68, rate: 84, cap: 20, g: '滨海' },
    { id: 'H10', dist: 2.38, rate: 76, cap: 20, g: '滨海' },
    { id: 'H11', dist: 1.72, rate: 134, cap: 30, g: '核心' },
    { id: 'H12', dist: 2.54, rate: 102, cap: 22, g: '滨海' }
  ],
  stepWaterfall: [
    { phase: '下单 & AGV 装舱', start: 0, dur: 38 },
    { phase: '垂直爬升 85m', start: 38, dur: 32 },
    { phase: '跨湾巡航 15m/s', start: 70, dur: 195 },
    { phase: '光纤引导索降', start: 265, dur: 58 },
    { phase: '扫码开柜取酒', start: 323, dur: 25 }
  ],
  windRose: [
    { d: 'N', a: 1.8, b: 1.1, c: 0.2 }, { d: 'NNE', a: 1.6, b: 1.0, c: 0.1 },
    { d: 'NE', a: 2.1, b: 1.2, c: 0.2 }, { d: 'ENE', a: 2.8, b: 1.6, c: 0.3 },
    { d: 'E', a: 4.5, b: 2.8, c: 0.7 }, { d: 'ESE', a: 6.2, b: 4.4, c: 1.4 },
    { d: 'SE', a: 8.6, b: 7.4, c: 2.8 }, { d: 'SSE', a: 7.8, b: 6.8, c: 2.4 },
    { d: 'S', a: 6.1, b: 4.6, c: 1.5 }, { d: 'SSW', a: 3.9, b: 2.5, c: 0.6 },
    { d: 'SW', a: 2.6, b: 1.5, c: 0.3 }, { d: 'WSW', a: 2.0, b: 1.1, c: 0.2 },
    { d: 'W', a: 1.8, b: 0.9, c: 0.1 }, { d: 'WNW', a: 1.6, b: 0.8, c: 0.1 },
    { d: 'NW', a: 2.2, b: 1.3, c: 0.3 }, { d: 'NNW', a: 2.0, b: 1.2, c: 0.2 }
  ],
  airLayers: [
    { band: '120–300m', name: '灯光秀管制穹顶', flow: 4, db: 31, note: '电子围栏物理隔离' },
    { band: '60–120m', name: '鲜啤双向静音走廊', flow: 76, db: 46, note: '适飞主航道 · 18m 间隔' },
    { band: '30–60m', name: '视觉索降缓冲层', flow: 18, db: 54, note: '仅限进出塔垂直升降' },
    { band: '0–30m', name: '地面人潮净空层', flow: 2, db: 78, note: '非起降严禁水平穿越' }
  ],
  sensorMatrix: {
    rows: ['晴朗微风', '海雾低能见', '7级阵风切变', '夜航强光', '暴雨备降'],
    cols: ['RTK-GNSS', '4D毫米波', '双目红外', '超声风速', '融合决策'],
    vals: [
      [99.6, 98.4, 96.2, 97.5, 99.9],
      [98.1, 97.8, 94.6, 96.4, 99.6],
      [96.8, 95.4, 93.8, 99.2, 99.2],
      [99.2, 98.6, 97.1, 96.8, 99.6],
      [92.4, 93.2, 88.5, 95.6, 97.8]
    ]
  },
  cloudHourly: [
    140, 90, 55, 35, 30, 42, 68, 95, 130, 195, 290, 460,
    580, 520, 430, 510, 690, 940, 1380, 1960, 1780, 1890, 1280, 560
  ],
  cloudYearly: [
    { y: '2027', o: 4200, c: 18.4, f: '36架·6塔' },
    { y: '2028', o: 6900, c: 31.2, f: '58架·8塔' },
    { y: '2029', o: 9600, c: 44.8, f: '80架·10塔' },
    { y: '2030', o: 12800, c: 61.5, f: '100架·12塔' }
  ],
  cloudReuse: [
    { name: '节庆鲜啤即时配送', share: 44, win: '17:00–23:30', mult: '1.8×' },
    { name: '西海岸海鲜冷链', share: 24, win: '05:30–11:00', mult: '1.1×' },
    { name: '海岸线夜航巡检', share: 18, win: '23:30–05:00', mult: '0.8×' },
    { name: '海岛 AED 医疗急救', share: 14, win: '7×24h 优先', mult: '0.9×' }
  ]
};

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

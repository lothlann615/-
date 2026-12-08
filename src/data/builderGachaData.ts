import { ProbabilityCurveConfig } from './gachaData';

export type BuilderEraId = 'b_era1' | 'b_era2' | 'b_era3';

export interface BuilderEraInfo {
  id: BuilderEraId;
  indexLabel: string;
  title: string;
  years: string;
  representatives: string;
  summary: string;
  keyShift: string;
}

export interface BuilderGachaGame {
  id: string;
  name: string;
  englishName: string;
  developer: string;
  releaseDate: string;
  eraId: BuilderEraId;
  eraLabel: string;
  genreLabel: string;
  // Unit acquisition (Builder / Low-friction Gacha)
  unitAcqModel: string;
  unitRarityLabel: string;
  unitBaseRatePct: number;
  unitPityRule: string;
  expectedUnitPulls: number; // 0 if pure resource builder with no paid pull counter
  freePullsMonthlyLabel: string;
  freePullsMonthlyNumeric: number; // estimated equivalent monthly unit rolls/builds
  f2pFullDexDifficulty: '极易 (零氪全图鉴)' | '较易 (活跃可全图)' | '低门槛 (可稳拿主力)';
  // Skin / Appearance Monetization (The true revenue engine)
  skinModelType: '无皮肤(卖船坞/婚戒)' | '直售换装/L2D' | '盲盒采购池+黑卡' | '高互动L2D+情景直售';
  skinPriceRangeLabel: string;
  normalSkinRmb: number; // 0 if no skins
  topSkinRmb: number; // top L2D / black card / interactive skin RMB cost
  oathRingRmb: number; // 0 if not applicable
  dockOrSlotCostNote: string;
  // Annual collector spend baseline (12 months: monthly pass/convenience + ~6 top/normal skins + ring/slots)
  annualLightSpendRmb: number;
  annualCollectorRmb: number;
  // Cycle & standard entry
  bannerCycleDays: number;
  bannerCycleLabel: string;
  standardEntryRule: string;
  skinReissueRule: string;
  // Highlights
  comparisonNote: string;
  mechanismHighlights: string[];
  // Curve config (for unit acquisition curve lab)
  curve: ProbabilityCurveConfig;
  unitCurveMaxPulls: number;
}

export const BUILDER_ERAS: BuilderEraInfo[] = [
  {
    id: 'b_era1',
    indexLabel: '第一阶段',
    title: '四项资源建造与母港基建付费雏形',
    years: '2013 – 2016',
    representatives: '舰队Collection · 战舰少女R · 少女前线',
    summary:
      '起源于 2013 年页游《舰队Collection》的“油弹钢铝四项资源远征 + 定时建造”体系，彻底绕开了当时尚未规范的付费十连抽卡，将角色变成可肝可造的常规资产。《战舰少女R》将这套架构移植到国内手游并加入皮肤直售；《少女前线》则进一步创造性发明“人形建造全免费、皮肤进采购盲盒池（黑卡保底）”的营收倒置结构。',
    keyShift: '角色获取去氪金化，付费锚点转向船坞/梯队格、婚戒与高单价换装盲盒。',
  },
  {
    id: 'b_era2',
    indexLabel: '第二阶段',
    title: '简化魔方与明码直售 L2D 皮肤工业化',
    years: '2017 – 2021',
    representatives: '碧蓝航线 · Last Origin',
    summary:
      '《碧蓝航线》砍掉复杂四项资源配比，简化为“心智魔方 + 金币”并以 7% SSR 爆率配免费彩布里满破，把角色抽卡门槛压到零氪全图鉴水平，同时放弃了《少前》容易引起舆情的皮肤盲盒，改采“780–1280 钻明码直售 L2D 换装”。韩国《Last Origin》甚至走得更极端，直接取消付费抽卡，99% 收入来自可大破动态皮肤与仓库/出击栏位。',
    keyShift: '确立“高福利送抽/捞船保证 DAU + 高产能明码直售 L2D 换装收割流水”的黄金范式。',
  },
  {
    id: 'b_era3',
    indexLabel: '第三阶段',
    title: '后米池时代的“轻抽卡 + 3D互动皮肤”返祖',
    years: '2023 – 2026',
    representatives: '交错战线 · 尘白禁区（2024转型后）',
    summary:
      '在《原神》确立高门槛米池后，部分无法在工业化大世界内卷的中腰部/差异化产品重新拾起“碧蓝路线”：《交错战线》以 2%/50小保底配大量动态变身皮肤维持低门槛；《尘白禁区》更是在 2024 年果断新增“100抽100%不歪池”大幅削弱卡池焦虑，把研发产能和消费核心全面转入 ¥68–128 互动情景换装，成为 3D 化的现代《碧蓝航线》接班人。',
    keyShift: '以“角色不歪低门槛获客”换取极高玩家粘性，用高频高质量 3D 互动皮肤完成二次变现。',
  },
];

export const BUILDER_GACHA_GAMES: BuilderGachaGame[] = [
  {
    id: 'kancolle',
    name: '舰队Collection',
    englishName: 'Kantai Collection',
    developer: '角川Games / C2机关',
    releaseDate: '2013.04',
    eraId: 'b_era1',
    eraLabel: '第一阶段 · 建造制绝对鼻祖',
    genreLabel: 'C-Like 四资源页游',
    unitAcqModel: '油弹钢铝远征配方建造 + 活动捞船（零付费抽卡）',
    unitRarityLabel: '稀有舰娘 (如长门/大和等)',
    unitBaseRatePct: 4.0,
    unitPityRule: '无付费抽卡池与抽数保底；依靠调整四项资源配方（常规/大型建造）筛选池子并靠日常远征无限刷建',
    expectedUnitPulls: 25,
    freePullsMonthlyLabel: '远征自产约 60–120 次常规建造',
    freePullsMonthlyNumeric: 90,
    f2pFullDexDifficulty: '极易 (零氪全图鉴)',
    skinModelType: '无皮肤(卖船坞/婚戒)',
    skinPriceRangeLabel: '无付费换装（季节限定立绘免费实装）',
    normalSkinRmb: 0,
    topSkinRmb: 0,
    oathRingRmb: 35,
    dockOrSlotCostNote: '母港船位 1000 日元（约 ¥50）/10船位+40装备位；婚礼戒指 700 日元（约 ¥35）；修理渠约 ¥50/槽',
    annualLightSpendRmb: 260,
    annualCollectorRmb: 650,
    bannerCycleDays: 90,
    bannerCycleLabel: '约每季度 1 次大型海域活动（捞船/通关奖励）',
    standardEntryRule: '常规舰娘靠日常建造/捞图常驻获取；活动新船通关即送或限期打捞，后续轮替进大型建造或活动复刻打捞',
    skinReissueRule: '所有立绘差分（泳装/节日）全部免费随季节更新实装，不单独售卖皮肤',
    comparisonNote:
      '一切“C-Like 建造与低抽卡变现”游戏的源头：首次证明了不靠卖数值抽卡，仅靠“扩建母港仓库 + 婚戒羁绊 + 周边谷子联动”也能跑通长青二次元商业化。',
    mechanismHighlights: [
      '彻底没有“付费十连抽卡”入口，玩家付费只为购买船坞格子、婚戒与修理渠等体验优化项。',
      '确立了“油弹钢铝四项资源配比决定出货池”的建造哲学，直接被《战舰少女R》《少女前线》照搬。',
      '限定季节立绘全员免费实装，把变现压力留给线下实体联动与周边生态。',
    ],
    curve: {
      baseRate: 0.04,
      softPityStart: 0,
      softPityStep: 0,
      hardPity: 0,
      upWinRate: 1.0,
      guaranteeAfterLoss: false,
    },
    unitCurveMaxPulls: 120,
  },
  {
    id: 'warship_girls_r',
    name: '战舰少女R',
    englishName: 'Warship Girls R',
    developer: '幻萌网络',
    releaseDate: '2014.09',
    eraId: 'b_era1',
    eraLabel: '第一阶段 · 国产C-Like本土化',
    genreLabel: '四资源建造 + 换装',
    unitAcqModel: '四项资源 + 建造图纸（零氪白嫖圣建）',
    unitRarityLabel: '6星 0.6% / 5星 10.39%',
    unitBaseRatePct: 10.39,
    unitPityRule: '无抽数硬保底（部分圣建活动设建造次数保底/任务自选），但 5 星综合出率高达 10.39% 且图纸全靠远征掉落',
    expectedUnitPulls: 10,
    freePullsMonthlyLabel: '远征+任务月均约 90–150 次建造',
    freePullsMonthlyNumeric: 120,
    f2pFullDexDifficulty: '极易 (零氪全图鉴)',
    skinModelType: '直售换装/L2D',
    skinPriceRangeLabel: '300–600 钻（折约 ¥30–60/件，部分含动态）',
    normalSkinRmb: 35,
    topSkinRmb: 68,
    oathRingRmb: 60,
    dockOrSlotCostNote: '初始 120 船位，扩容 200 钻/10 船位（全图鉴常需扩至 600–800 位，约 ¥400–600）；婚戒单买 600 钻/礼包 1000 钻 2 个',
    annualLightSpendRmb: 320,
    annualCollectorRmb: 980,
    bannerCycleDays: 60,
    bannerCycleLabel: '约 45–60 天一期圣建 / 推图活动',
    standardEntryRule: '绝大多数新船在圣建活动结束后不久直接加入常规建造公式或打捞掉落，全图鉴门槛极低',
    skinReissueRule: '绝大多数换装常驻或节日定期返场直售，部分战利品皮肤可通过活动肝取',
    comparisonNote:
      '国内最早把《舰C》机制手游化的标杆：在 10.39% 极高五星率下几乎无人买资源抽卡，率先跑通“船坞扩容刚需 + 平价皮肤直售 + 婚戒”的本土长青闭环。',
    mechanismHighlights: [
      '5星建造率高达 10.39%（6星仅占极少部分 0.6%），配合每日远征积攒图纸，零氪极易实现全图鉴。',
      '确立了国产二次元“600 钻婚戒 + 船坞扩容刚需 + 皮肤明码直售”的早期标准定价体系。',
      '皮肤部分支持战利品免费肝换，兼顾微氪收藏与零氪活跃生态。',
    ],
    curve: {
      baseRate: 0.1039,
      softPityStart: 0,
      softPityStep: 0,
      hardPity: 0,
      upWinRate: 1.0,
      guaranteeAfterLoss: false,
    },
    unitCurveMaxPulls: 80,
  },
  {
    id: 'girls_frontline',
    name: '少女前线',
    englishName: 'Girls\' Frontline',
    developer: '散爆网络',
    releaseDate: '2016.05',
    eraId: 'b_era1',
    eraLabel: '第一阶段 · 皮肤盲盒商业转折点',
    genreLabel: '人形白嫖 + 皮肤池重氪',
    unitAcqModel: '四项资源 + 制造契约（重造 5 星 15–25%）',
    unitRarityLabel: '5星战术人形 (3.0%)',
    unitBaseRatePct: 3.0,
    unitPityRule: '人形本体无付费硬保底，但靠后勤远征四项资源与契约白嫖即可 100% 拿全；核心重氪转移至“采购币皮肤池”',
    expectedUnitPulls: 33,
    freePullsMonthlyLabel: '后勤+日常契约月均 120–180 发建造',
    freePullsMonthlyNumeric: 150,
    f2pFullDexDifficulty: '极易 (零氪全图鉴)',
    skinModelType: '盲盒采购池+黑卡',
    skinPriceRangeLabel: '采购池 2% 皮肤率 · 600券硬换 / 8张黑卡强娶',
    normalSkinRmb: 300,
    topSkinRmb: 980,
    oathRingRmb: 58,
    dockOrSlotCostNote: '人形床位/梯队/基建宿舍扩展约 ¥200–400 一次性刚需；婚戒 580 钻/枚',
    annualLightSpendRmb: 680,
    annualCollectorRmb: 4200,
    bannerCycleDays: 30,
    bannerCycleLabel: '约每月 1 期主题采购皮肤池（5–7 套换装）',
    standardEntryRule: '常规枪娘随实装即常驻四项资源公式；大型活动限定打捞枪后续定期进入常驻或活动复刻池',
    skinReissueRule: '当期皮肤下架后进入“黑卡商店”，需靠重复抽出已拥有皮肤转换的 3/5/8 张黑卡兑换（8黑 L2D 门槛极高）',
    comparisonNote:
      '二次元历史上极具戏剧性的结构倒置：本体角色白嫖到“跟不要钱一样”，但把全部概率焦虑、兑换券天井（600券）与重复分解（黑卡）全塞进了换装皮肤池，诞生了“角色零元、一套L2D皮肤上千元”的独特生态。',
    mechanismHighlights: [
      '正式把“抽卡核心收益”从战力角色剥离给外观皮肤：战术人形 3% 白嫖造满，但皮肤采购池仅 2% 概率且与家具混池。',
      '发明了“重复皮肤转黑卡（8黑换顶级L2D）”机制，使重氪大户通过拉满当期池子攒黑卡，构成皮肤阶梯溢价。',
      '反面验证了皮肤盲盒高随机带来的挫败感，促使后来的《碧蓝航线》全面转向明码直售。',
    ],
    curve: {
      baseRate: 0.03,
      softPityStart: 0,
      softPityStep: 0,
      hardPity: 0,
      upWinRate: 1.0,
      guaranteeAfterLoss: false,
    },
    unitCurveMaxPulls: 120,
  },
  {
    id: 'azurlane_builder',
    name: '碧蓝航线',
    englishName: 'Azur Lane',
    developer: '蛮啾网络 / 勇仕网络',
    releaseDate: '2017.05',
    eraId: 'b_era2',
    eraLabel: '第二阶段 · 明码L2D皮肤商业巅峰',
    genreLabel: '简化建造 + 直售L2D',
    unitAcqModel: '2魔方+金币（SSR 7% / UR 1.2% · 200抽天井）',
    unitRarityLabel: 'SSR 7.0% / UR 1.2%',
    unitBaseRatePct: 7.0,
    unitPityRule: '常规金船 7% 极易出货；季度 UR 彩船设 200 抽硬天井保底（期望约 78 抽），且全员可用免费金/彩布里满破',
    expectedUnitPulls: 78,
    freePullsMonthlyLabel: '委托+日常魔方月均约 78 抽（UR 90天期约234抽）',
    freePullsMonthlyNumeric: 78,
    f2pFullDexDifficulty: '极易 (零氪全图鉴)',
    skinModelType: '直售换装/L2D',
    skinPriceRangeLabel: '静态 780–880 钻 · 顶级 L2D 1180–1280 钻',
    normalSkinRmb: 48,
    topSkinRmb: 82,
    oathRingRmb: 38,
    dockOrSlotCostNote: '船坞扩容（200钻/10位，长线玩家需扩至 700–900 位 ≈ ¥300–500）；婚戒单买 600 钻 / 双戒礼盒 980 钻',
    annualLightSpendRmb: 580,
    annualCollectorRmb: 2400,
    bannerCycleDays: 21,
    bannerCycleLabel: '约每 21–28 天一期新船+换装大活（年4期UR彩船）',
    standardEntryRule: '非联动活动船在经历 1 次复刻后（约 1–1.5 年）直接并入常驻建造或勋章商店',
    skinReissueRule: '换装全部明码直售无盲盒抽卡，黑色星期五及周年庆全皮肤大批量返场直购',
    comparisonNote:
      '建造+皮肤变现路线的集大成者：删繁就简用魔方替代四资源，用零氪也能全图鉴的高爆率留住极高活度，再以单件 ¥50–85 极高性价比直售 L2D 薄利多销，靠百万级玩家基数实现十年长青。',
    mechanismHighlights: [
      '全面放弃皮肤抽卡，坚持 ¥50–85 明码直售 L2D/动态换装，成为全行业皮肤口碑与产出效率的天花板。',
      '“彩布里免费满破 + 每期 234 抽免费魔方覆盖 200 抽 UR 天井”，把玩家精力与预算彻底让渡给皮肤消费。',
      '联动船之外全员延迟进常驻，零氪党几乎没有“错过人权永久残废”的抽卡焦虑。',
    ],
    curve: {
      baseRate: 0.012,
      softPityStart: 0,
      softPityStep: 0,
      hardPity: 200,
      upWinRate: 1.0,
      guaranteeAfterLoss: false,
    },
    unitCurveMaxPulls: 200,
  },
  {
    id: 'last_origin',
    name: 'Last Origin',
    englishName: 'Last Origin (最后的起源)',
    developer: 'SmartJoy / VALOFE',
    releaseDate: '2019.01',
    eraId: 'b_era2',
    eraLabel: '第二阶段 · 极致零抽卡挂机捞船',
    genreLabel: '纯建造捞图 + 重度皮肤',
    unitAcqModel: '零件/营养/电力建造 + 关卡挂机全自动打捞',
    unitRarityLabel: 'SS级生化人 (建造/掉落)',
    unitBaseRatePct: 4.0,
    unitPityRule: '根本不存在付费抽卡卡池！所有角色靠日常远征三项资源制造或反复挂机关卡“捞船”获取，100%零抽卡门槛',
    expectedUnitPulls: 25,
    freePullsMonthlyLabel: '挂机资源自产无限建造 + 免费图鉴送罐头',
    freePullsMonthlyNumeric: 160,
    f2pFullDexDifficulty: '极易 (零氪全图鉴)',
    skinModelType: '直售换装/L2D',
    skinPriceRangeLabel: '91–182 罐头（折约 ¥55–115/件，含大破与动态）',
    normalSkinRmb: 55,
    topSkinRmb: 115,
    oathRingRmb: 45,
    dockOrSlotCostNote: '初期必买出击编队栏位与角色/装备仓库扩充（可用白嫖图鉴首通罐头覆盖大半）',
    annualLightSpendRmb: 480,
    annualCollectorRmb: 2100,
    bannerCycleDays: 28,
    bannerCycleLabel: '约每 2–4 周实装新角色、常驻关卡打捞与系列换装',
    standardEntryRule: '全部新角色实装后常驻建造池且在活动/主线关卡开放高效率挂机捞取',
    skinReissueRule: '绝大多数皮肤永久常驻商城使用“罐头”明码直售，几乎不搞饥饿营销绝版',
    comparisonNote:
      '把《舰C》与《碧蓝航线》推向极限的韩国黑马：完全拔除付费抽卡营收模块，逼迫运营团队只能靠极高美术精度、大破差分与直售皮肤诚意直接向玩家收钱。',
    mechanismHighlights: [
      '真·零抽卡手游极限样本：连付费卡池按钮都不存在，角色获取 100% 依赖资源配方建造与挂机打捞。',
      '首次获得新角色进图鉴、关卡星级首通均赠送高级货币“罐头”，微氪玩家甚至能白嫖买入多件皮肤。',
      '营收 99% 依靠带大破立绘、L2D 与背景特效的直售换装及仓库扩容，玩家口碑极佳。',
    ],
    curve: {
      baseRate: 0.04,
      softPityStart: 0,
      softPityStep: 0,
      hardPity: 0,
      upWinRate: 1.0,
      guaranteeAfterLoss: false,
    },
    unitCurveMaxPulls: 100,
  },
  {
    id: 'crosscore',
    name: '交错战线',
    englishName: 'CrossCore',
    developer: '米茄游戏',
    releaseDate: '2024.01',
    eraId: 'b_era3',
    eraLabel: '第三阶段 · 后米池低门槛皮肤路线',
    genreLabel: '低保底抽卡 + 动态换装',
    unitAcqModel: '钻石抽卡（2%基础 · 50小保底 / 150大保底）',
    unitRarityLabel: '6星队员 (2.0%)',
    unitBaseRatePct: 2.0,
    unitPityRule: '每 50 抽必出 6 星（50% UP），连歪 2 次后第 3 轮总计 150 抽必中当期 UP；高基础率+低水位明显缓于米池',
    expectedUnitPulls: 62,
    freePullsMonthlyLabel: '日常周常+活动+开服福利月均约 65–80 抽',
    freePullsMonthlyNumeric: 72,
    f2pFullDexDifficulty: '较易 (活跃可全图)',
    skinModelType: '直售换装/L2D',
    skinPriceRangeLabel: '980–1280 粲晶（¥68–128直售 + ¥68通行证皮）',
    normalSkinRmb: 68,
    topSkinRmb: 128,
    oathRingRmb: 0,
    dockOrSlotCostNote: '无船坞扩充强制付费，核心附加消费为月卡与进阶通行证皮肤',
    annualLightSpendRmb: 660,
    annualCollectorRmb: 2300,
    bannerCycleDays: 21,
    bannerCycleLabel: '约每 21–28 天一期新 6 星与配套主题皮肤',
    standardEntryRule: '绝大多数常规 6 星角色在活动周期结束后并入常规构建池或后续复刻轮换',
    skinReissueRule: '换装主要通过限时商城直售与季度返场，暂无盲盒抽奖皮肤池',
    comparisonNote:
      '2024 年中腰部二游在“卷不过米池大世界”后的清醒选择：直接用 2%/50小保底和高送抽量降低卡池阻滞感，将商业化重心切回机甲/美少女一阶二阶动态变身皮肤直售。',
    mechanismHighlights: [
      '保留了传统二次元 2% 出金率与 50 抽低保底，零氪月均约 70 抽基本能跟上单 UP 节奏。',
      '重点投入在二阶动态、同调动态与变身动态等多形态皮肤演出，直售 ¥68–128 承接主要充值。',
      '证明即使不采用建造制资源模式，“低门槛卡池 + 皮肤主力变现”在 2024 年依然有独立生态位。',
    ],
    curve: {
      baseRate: 0.02,
      softPityStart: 0,
      softPityStep: 0,
      hardPity: 50,
      upWinRate: 0.5,
      guaranteeAfterLoss: true,
      singleCycleCap: 150,
    },
    unitCurveMaxPulls: 160,
  },
  {
    id: 'snowbreak',
    name: '尘白禁区（2024转型后）',
    englishName: 'Snowbreak: Containment Zone',
    developer: '西山居 / 狸花猫',
    releaseDate: '2024.05 (改版)',
    eraId: 'b_era3',
    eraLabel: '第三阶段 · 3D化“不歪+互动皮肤”继任',
    genreLabel: '100%不歪 + 3D互动情景皮',
    unitAcqModel: '双池可选：100抽100%不歪角色池 + 80抽不歪专武',
    unitRarityLabel: '限定5星角色 (100%不歪)',
    unitBaseRatePct: 0.1,
    unitPityRule: '“百池”基础仅 0.1% 但 100 抽硬保底 100% 为当期限定（完全不歪且继承）；高福利版本常直接白送当期 5 星本体',
    expectedUnitPulls: 88,
    freePullsMonthlyLabel: '版本活动+日常+高额福利月均约 70–90 抽',
    freePullsMonthlyNumeric: 80,
    f2pFullDexDifficulty: '低门槛 (可稳拿主力)',
    skinModelType: '高互动L2D+情景直售',
    skinPriceRangeLabel: '基础 ¥68–98 · 含互动情景顶配 ¥128–198',
    normalSkinRmb: 98,
    topSkinRmb: 168,
    oathRingRmb: 0,
    dockOrSlotCostNote: '无仓库格子付费；基地疗愈/互动情景常作为独立模块与皮肤打包或单独直售（部分版本送自选）',
    annualLightSpendRmb: 880,
    annualCollectorRmb: 3200,
    bannerCycleDays: 42,
    bannerCycleLabel: '约 35–42 天一版本（部分双限版本白送1名限定5星）',
    standardEntryRule: '限定角色通过版本复刻轮换，但日常送抽+100不歪+直接送本体大幅削弱了角色缺口',
    skinReissueRule: '皮肤全部明码直售（含自选复刻箱与大月卡皮肤），严控“绝版盲盒”争议',
    comparisonNote:
      '把《碧蓝航线》“轻卡池、重陪伴皮肤”商业逻辑成功翻译到 3D TPS 赛道的典型转折：角色 100 抽不歪甚至直接送本体，营收大头靠高质量 3D 换装与专属互动情景拉动。',
    mechanismHighlights: [
      '2024 年首创在原米池框架下并联“100抽100%不歪角色池 + 80抽100%不歪专武池”，彻底消灭歪常驻痛点。',
      '多个大版本直接免费赠送新限定 5 星，本质上是把“角色变成皮肤的载体”（与《碧蓝航线》高度同构）。',
      '通过基地房间、专属大厅互动情景把 3D 换装单价顺滑拉升至 ¥98–168 并维持高付费率。',
    ],
    curve: {
      baseRate: 0.001,
      softPityStart: 75,
      softPityStep: 0.03,
      hardPity: 100,
      upWinRate: 1.0,
      guaranteeAfterLoss: false,
    },
    unitCurveMaxPulls: 120,
  },
];

export const BUILDER_CORE_DIFFERENCES = [
  {
    index: '01',
    title: '收入倒置定律：角色几乎免费送，真金白银买“立绘/互动/格子”',
    body: '传统二游收入 80%–90% 来自付费抽取角色与专武重复命座；而“舰C→战舰少女R→碧蓝航线→Last Origin”谱系把角色获取交给远征四项资源或 7% 超高爆率免费魔方，将卡池沦为“留存工具”，营收全盘转交明码皮肤、婚戒与船坞扩容。',
  },
  {
    index: '02',
    title: '“皮肤盲盒黑卡池” vs “明码直售薄利多销”的历史分叉',
    body: '《少女前线》证明了“本体免费+皮肤进 2% 盲盒（600券/8黑卡）”能榨出极高单套流水（动辄 ¥600–1,200+），但极易激化玩家方差怨气；《碧蓝航线》随即反其道而行，用 ¥48–85 明码直售 L2D 换来海量购买转化率，成为后续 3D 皮肤向产品（如《尘白禁区》）模仿的主流。',
  },
  {
    index: '03',
    title: '隐性刚需底座：船坞/仓库格子与“誓约之戒”的长线税',
    body: '虽然零氪能造齐 400–600 艘船，但初始 100–150 船位会迅速爆仓——《舰C》《战少R》《碧蓝》《Last Origin》均将“扩容格子”做成不可替代的微氪硬通货，叠加“婚戒”情感消费，共同托住最低 ARPU 底线。',
  },
  {
    index: '04',
    title: '3D 时代的复兴：为什么 2024–2026 的《尘白》又走回碧蓝路？',
    body: '纯建造制在 3D 高成本游戏上难以完全复制（研发成本太高不能零元送），于是《尘白禁区》演化出折中解：用“100抽不歪 + 版本白送本体”模拟建造制的低抽卡焦虑，再用带专属运镜与触摸的“¥98–168 3D互动情景皮肤”替代平价 2D L2D，在存量时代重新跑通了外观驱动商业化。',
  },
];

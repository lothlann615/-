export type IdolGenreFilter = 'all' | 'rhythm' | 'raising';
export type IdolEraId = 'i_era1' | 'i_era2' | 'i_era3';
export type IdolPricingScenario = 'regular' | 'paidDaily' | 'guaranteeBag' | 'direct';

export interface IdolEraItem {
  id: IdolEraId;
  indexLabel: string;
  period: string;
  title: string;
  representatives: string;
  idolModel: string;
  contrastRef: string;
  summary: string;
  painPointsSolved: string;
}

export interface IdolGachaGame {
  id: string;
  eraId: IdolEraId;
  eraLabel: string;
  name: string;
  englishName: string;
  developer: string;
  releaseDate: string;
  genre: Exclude<IdolGenreFilter, 'all'>;
  genreLabel: string;
  rarityLabel: string;
  baseRatePct: number;
  fesRatePct: number | null;
  singleUpRatePct: number;
  pityType: string;
  sparkPulls: number | null;
  effectiveSparkNote: string;
  softPityRule: string;
  expectedSingleGoldPulls: number;
  expectedTargetPulls: number; // Expected pulls to obtain 1 specific UP card
  targetLabel: string;
  maxBreakSpecLabel: string; // e.g. '满破5张SCR' / 'SSR支援卡4破(5张)'
  expectedFullBuildPulls: number;
  dupeOrSupportSummary: string;
  ticketCurrency: string;
  rmbPerPullRegular: number; // 9800 JPY / 648 highest top-up
  rmbPerPullDirect: number; // Small direct purchase
  rmbPerPullPaidDaily: number; // Paid-gem daily 1-pull (50-60 paid gems)
  rmbPerPullBag: number; // Step-up / paid guaranteed ticket amortized
  freePullsWeekly: number;
  freePullsMonthly: number;
  monthlyPassBonusPulls: number;
  freeIncomeSummary: string;
  bannerCycleDays: number;
  bannerCycleLabel: string;
  oshiCycleDays: number;
  oshiCycleLabel: string;
  newCardPace: string;
  limitedType: string;
  standardEntryRule: string;
  comparisonNote: string;
  mechanismHighlights: string[];
}

export const IDOL_ERAS: IdolEraItem[] = [
  {
    id: 'i_era1',
    indexLabel: '第一阶段',
    period: '2013 – 2016',
    title: '“保底SR”无底洞与“300抽天井+每日有偿60”确立',
    representatives: 'LoveLive! SIF · 偶像大师 CGSS',
    idolModel: '十连保底1张SR（UR无保底） → 300抽硬币自选天井 + 有偿每日单抽 + Fes双倍6%',
    contrastRef: '同期二游：《阴阳师》《FGO》正处于早期纯无保底黑盒；米池尚未诞生',
    summary:
      '2013 年《LoveLive! SIF》以“50 心十连必出 1 张 SR、但 1% UR 毫无上限”开启日本偶像音游商业模式；直到 2015–2016 年《偶像大师 CGSS》（伴随行业著名的碧蓝幻想猴妹事件）正式实装“300 抽招募印章自选（即‘天井’本词的行业标准）”，并搭配每月 6% 概率翻倍的灰姑娘 Fes 与每日一次 60 有偿钻单抽，成为此后十年日系偶像音游的共同模板。',
    painPointsSolved: '终结了音游“氪数单 648 零 UP”的无限沉船风险，并用 60 有偿单抽大幅拉高微氪玩家的日活付费率。',
  },
  {
    id: 'i_era2',
    indexLabel: '第二阶段',
    period: '2017 – 2020',
    title: '高爆率低单UP占率、90天常驻制与双卡育成原型',
    representatives: 'BanG Dream! · 偶像大师闪耀色彩 · 世界计划 PJSK · 偶像梦幻祭2',
    idolModel: '3%/6%高出率但单UP仅0.4%–1.0% · 300井→递减井(300/200/100) · P卡+S卡双轨原型',
    contrastRef: '同期二游：《明日方舟》发明51抽软保底，《原神》确立0.6%低基率+90/180大小保底继承',
    summary:
      '与国产二游同期全力钻研“动态概率递增函数”不同，日系偶像音游几乎全体停留在“无软保底纯几何分布”——3% 最高稀有度看似友好，但因混池角色多，单卡 UP 只有 0.4%–0.5%（PJSK/邦邦），导致实际不吃井极难狙击单卡。与此同时，《闪耀色彩》确立 P 偶像+S 支援卡双卡框架，《偶像梦幻祭2》确立 90 天常规进常驻，《PJSK》与《邦邦》后续则进化出“跨池贴纸券将 300 井缩减至 200 抽”的混合机制。',
    painPointsSolved: '在多达 20–50 位成员的超大型偶像企划中，依靠“跨池通用贴纸减井”与“90天入常驻”缓解单推人攒井 5–6 个月的压力。',
  },
  {
    id: 'i_era3',
    indexLabel: '第三阶段',
    period: '2021 – 2026',
    title: '200抽降井普及与“马娘式支援卡满破”双轨深氪革命',
    representatives: '赛马娘 Pretty Derby · 学园偶像大师',
    idolModel: '行业天井下调至200抽 · 高福利零氪月产(45–75抽) · 强制SSR支援卡4破(5张)质感绑架',
    contrastRef: '同期二游：《星铁》《鸣潮》《蓝色星原》经历“米池→武器不歪→角色100%不歪”减负',
    summary:
      '2021 年《赛马娘》做出了一次震撼日系的反直觉商业实验：主动把行业标配 300 井砍到 **200 抽**，把零氪月产拉到 **70 抽上下**，并且常规新马/新卡结束后 **几乎全部进常驻**——但把真正的付费深度彻底转移到「SSR 支援卡 3–4 破（共 5 张）」上！0 破支援卡在育成玩法中数值残缺，玩家被迫为单张人权支援卡吃 2–3 井（400–600 抽）。2024 年《学园偶像大师》继承这套双卡育成骨架，把 SSR 综合概率进一步提到 5%，成为最新一代日系育成天花板。',
    painPointsSolved: '把传统音游“仅靠纯厨力抽1张即可解锁服装”的单薄 ARPU，升级为“育成数值刚需多破支援卡”的超长尾重度氪金深度。',
  },
];

export const IDOL_GACHA_GAMES: IdolGachaGame[] = [
  {
    id: 'sif',
    eraId: 'i_era1',
    eraLabel: '第一阶段 · 2013',
    name: 'LoveLive! 学园偶像祭 (SIF)',
    englishName: 'School Idol Festival',
    developer: 'KLab / Bushiroad',
    releaseDate: '2013.04',
    genre: 'rhythm',
    genreLabel: '日系音游鼻祖',
    rarityLabel: 'UR',
    baseRatePct: 1.0,
    fesRatePct: null,
    singleUpRatePct: 0.5,
    pityType: '早年仅保底SR · 后期BT补助券/STEP/盒蛋',
    sparkPulls: null,
    effectiveSparkNote: '早期全无天井上限，后期靠 5 张 BT 补助券抽 20% UR 专属池与限定盒蛋池兜底',
    softPityRule: '经典前期每十连仅保底至少 1 张 SR，1% UR 全程无任何次数递增概率补偿；后期引入 Step-up 阶梯折扣与盒蛋抽空模式。',
    expectedSingleGoldPulls: 100,
    expectedTargetPulls: 200,
    targetLabel: '1张指定当期UR（早期无天井估算）',
    maxBreakSpecLabel: '技能8级+觉醒需同卡与贴纸',
    expectedFullBuildPulls: 400,
    dupeOrSupportSummary: '两张同名卡即可特别练习（觉醒），也可用多余稀有度贴纸觉醒；早期核心氪点主要来自冲活动排名碎心与强捞 1 张封面 UR。',
    ticketCurrency: '50爱心十连（5心/抽）',
    rmbPerPullRegular: 16.0,
    rmbPerPullDirect: 19.0,
    rmbPerPullPaidDaily: 10.0,
    rmbPerPullBag: 7.5,
    freePullsWeekly: 8,
    freePullsMonthly: 35,
    monthlyPassBonusPulls: 12,
    freeIncomeSummary: '日常打歌、成员羁绊满级与每期活动奖励月产约 170–190 爱心（合 34–38 抽），外加 BT 券兑换稳定产 UR 碎片。',
    bannerCycleDays: 10,
    bannerCycleLabel: '约 10–15天伴随活动交替更新新 UR（每月初/月中）',
    oshiCycleDays: 90,
    oshiCycleLabel: '18人单推约90天/期',
    newCardPace: 'μ’s / Aqours 轮替每月 2 张主 UR',
    limitedType: '多数常规入普池 + 盒蛋/生日真限定',
    standardEntryRule: '常规新 UR 在当期活动池结束后一般很快并入常驻“特待生招募”及 BT 补助券池；生日限与盒蛋为期间限定。',
    comparisonNote: '早于《阴阳师》三年确立了“十连保底低一阶 SR”的抽卡弹窗心理结构，以及用多余废卡贴纸换高概率 BT 券的副产物消纳雏形。',
    mechanismHighlights: [
      '确立了后续所有日系音游“十连至少 1 张紫卡/SR，金卡 UR 仍靠纯概率”的基础体验。',
      '发明了 Step-up（第一发 30 心、第二发 40 心、第三发必出 SR+/高UR）折扣阶梯招募。',
      '1 代已于 2023 年关服，但其 BT 券与盒蛋基因深刻影响了整个音游品类的演化。',
    ],
  },
  {
    id: 'cgss',
    eraId: 'i_era1',
    eraLabel: '第一阶段 · 2015',
    name: '偶像大师 灰姑娘女孩 (CGSS)',
    englishName: 'The Idolmaster Cinderella Girls: Starlight Stage',
    developer: 'Cygames / 万代南梦宫',
    releaseDate: '2015.09',
    genre: 'rhythm',
    genreLabel: '日系音游标准奠基',
    rarityLabel: 'SSR',
    baseRatePct: 3.0,
    fesRatePct: 6.0,
    singleUpRatePct: 0.4,
    pityType: '无软保底 · 300抽硬币天井 + 有偿每日60',
    sparkPulls: 300,
    effectiveSparkNote: '300 抽直接自选兑换当期任意 UP；月末灰姑娘 Fes 期间 SSR 总率翻倍至 6%',
    softPityRule: '无任何过程软保底递增；常规池 SSR 3%（当期多 UP 时单卡仅约 0.4%），Fes 池提升至 6%（但当期及往期 Fes 分流后单 UP 仍约 0.75%）。',
    expectedSingleGoldPulls: 33.3,
    expectedTargetPulls: 175,
    targetLabel: '1张指定当期UP SSR（含300井截断）',
    maxBreakSpecLabel: '特训1张即可 · 叠星靠勋章/多张',
    expectedFullBuildPulls: 300,
    dupeOrSupportSummary: '音游本体只需 1 张卡即可觉醒并拥有全套 3D 舞台服装，多张只用于高难凹分榜“星阶（Star Rank）”及双色属性微调。',
    ticketCurrency: '2500钻十连 · 有偿每日单抽60钻',
    rmbPerPullRegular: 15.0,
    rmbPerPullDirect: 18.0,
    rmbPerPullPaidDaily: 3.6,
    rmbPerPullBag: 7.0,
    freePullsWeekly: 10,
    freePullsMonthly: 42,
    monthlyPassBonusPulls: 15,
    freeIncomeSummary: '每日签到、巡演活动分数线与 Live 歌曲全连挑战月产约 10,000+ 星钻（约 40–45 抽），周年期间常附送每日免费十连。',
    bannerCycleDays: 10,
    bannerCycleLabel: '极高密度：常规限/普池 10天轮换 + 月底 3–4天 Fes',
    oshiCycleDays: 180,
    oshiCycleLabel: '190人单推约180天+/期',
    newCardPace: '约 190 位偶像轮替，每旬均有多位新 SSR 登场',
    limitedType: '恒常(常驻) · 期间限定 · 灰姑娘Fes(月末) · Noir/Dominant',
    standardEntryRule: '月头常规新 SSR 立即进常驻池；期间限定仅年度按期复刻一次；Fes 限定仅在后续 Fes 池可歪或攒 300 井顺带兑换。',
    comparisonNote: '真正将“300 抽天井（Spark）”与“有偿每日 60 钻半价单抽”固化成行业圣经的作品，完美服务于近 200 位角色的长期单推生态。',
    mechanismHighlights: [
      '发明了极高效的“有偿每日 60 钻（折约¥3.6）”机制，用超低日单价培养了极强的中轻度玩家付费惯性。',
      '确立“月初普池 + 月末6%双倍Fes”双节奏，玩家只会在 Fes 集中倾泻免费钻或 300 抽吃井。',
      '只抽 1 张即可解锁完整 3D 打歌服（不同步绑定武器或叠卡才能穿），核心痛点纯粹来自单 UP 率极低。',
    ],
  },
  {
    id: 'bandori',
    eraId: 'i_era2',
    eraLabel: '第二阶段 · 2017',
    name: 'BanG Dream! 少女乐团派对',
    englishName: 'BanG Dream! Girls Band Party!',
    developer: 'Craft Egg / Bushiroad',
    releaseDate: '2017.03',
    genre: 'rhythm',
    genreLabel: '日系音游',
    rarityLabel: '5星(早期4星)',
    baseRatePct: 3.0,
    fesRatePct: 6.0,
    singleUpRatePct: 0.5,
    pityType: '300井 + 跨池星光贴纸减至200抽',
    sparkPulls: 300,
    effectiveSparkNote: '原 300 抽满井；后期实装星光贴纸系统，可用旧池残余贴纸最多抵扣 100 抽 → 实付 200 抽下井',
    softPityRule: '无软保底，常规池最高星总率 3%（单 UP 0.5%），梦幻 Fes / KiraFes 期间总率翻倍为 6%。',
    expectedSingleGoldPulls: 33.3,
    expectedTargetPulls: 152,
    targetLabel: '1张指定UP（按200–300井截断）',
    maxBreakSpecLabel: '1张解锁服装与剧情（特训靠材料）',
    expectedFullBuildPulls: 200,
    dupeOrSupportSummary: '无需重复叠卡才能开启核心技能或 2D 服装，重复卡自动转化为音色水晶/大师方块，是纯正“1 张即完全体”的低深度音游模型。',
    ticketCurrency: '2500星石十连（250星石/抽）',
    rmbPerPullRegular: 14.5,
    rmbPerPullDirect: 17.0,
    rmbPerPullPaidDaily: 3.8,
    rmbPerPullBag: 6.5,
    freePullsWeekly: 11,
    freePullsMonthly: 48,
    monthlyPassBonusPulls: 16,
    freeIncomeSummary: '每期活动榜/积分奖励、日常登录与乐曲全连月产约 11,000–14,000 星石（折合 44–56 抽），纯白嫖约 4 个月凑足缩井。',
    bannerCycleDays: 9,
    bannerCycleLabel: '超短频快：每 7–10天切换一期活动及对应新卡池',
    oshiCycleDays: 105,
    oshiCycleLabel: '40人单推约105天/期',
    newCardPace: '约每周 1 轮主题乐团活动与新卡池，月中/月末穿插 3–5 天 Fes',
    limitedType: '常驻(池后入普) · 期间限定 · DreamFes/KiraFes',
    standardEntryRule: '非限定常规活动池卡结束后直接并入常驻；期间限定必须等年度同名复刻；Fes 卡平时不进常驻，仅在后续 Fes 池混歪或用 Fes 贴纸兑换。',
    comparisonNote: '相比 CGSS 把轮换压缩到了 7–10 天一轮，并在 6.0 大版本率先引入“旧池废弃贴纸转化成下期抵扣券（300→200）”，缓解长期垫池浪费。',
    mechanismHighlights: [
      '以 7–10 天极高频更新制造持续话题，靠“非限定直入常驻 + 限定年度复刻”分层控制稀缺性。',
      '星光贴纸最多抵 100 抽的设计，让平时手痒下几发十连的玩家不至于血本无归。',
      '全角色仅靠 1 张本体即可完整使用 3D/2D 演出与特训立绘，零叠卡剥削。',
    ],
  },
  {
    id: 'shiny_colors',
    eraId: 'i_era2',
    eraLabel: '第二阶段 · 2018',
    name: '偶像大师 闪耀色彩 (SC)',
    englishName: 'The Idolmaster Shiny Colors',
    developer: 'BXD / 万代南梦宫',
    releaseDate: '2018.04',
    genre: 'raising',
    genreLabel: '育成支援双轨先行者',
    rarityLabel: 'pSSR / sSSR',
    baseRatePct: 2.5,
    fesRatePct: 5.0,
    singleUpRatePct: 0.75,
    pityType: 'P卡(2%) + S卡(3%) 混池300抽天井',
    sparkPulls: 300,
    effectiveSparkNote: '同时需要抽「演出偶像 pSSR」与「支援训练 sSSR」，300 抽硬币可兑换当期 UP',
    softPityRule: '无软保底，常规池 pSSR 2% + sSSR 3% 合并同池共 5% SSR 出率；但想针对性狙击某张支援卡满破需面对混池分母稀释。',
    expectedSingleGoldPulls: 20,
    expectedTargetPulls: 118,
    targetLabel: '1张指定当期pSSR / sSSR',
    maxBreakSpecLabel: '4破满凸（共需 5 张，尤其S卡刚需）',
    expectedFullBuildPulls: 480,
    dupeOrSupportSummary: '奠定后来《赛马娘》的双卡结构：pSSR（偶像本体）仅 1 张即可玩剧情，但决定育成数值上限与关键被动技能的 sSSR（支援卡）需要 4 破（1+4=5 张）。',
    ticketCurrency: '3000钻十连（300钻/抽）',
    rmbPerPullRegular: 16.5,
    rmbPerPullDirect: 19.0,
    rmbPerPullPaidDaily: 5.0,
    rmbPerPullBag: 7.5,
    freePullsWeekly: 12,
    freePullsMonthly: 50,
    monthlyPassBonusPulls: 15,
    freeIncomeSummary: '日常、Fes 竞技结算与活动育成奖励月产约 15,000 钻（约 50 抽），并常设通用“白羽/虹碎”突破替代道具。',
    bannerCycleDays: 10,
    bannerCycleLabel: '约 10天一期（P+S 卡混合同期推出）',
    oshiCycleDays: 90,
    oshiCycleLabel: '28人单推/主P约90天/期',
    newCardPace: '每月 3 期双卡池，穿插高强度限定“トワコレ”池',
    limitedType: '恒常 · 期间限定 · TowaColle（不进常驻极稀限定）',
    standardEntryRule: '常规偶像与支援卡池后直接并入普池；期间限定与顶配 TowaColle 限定不进常驻，且依赖通用突破结晶补全 4 破。',
    comparisonNote: '把“偶像抽卡”从纯粹音游打歌皮肤首次改造成“肉鸽育成+辅助卡满破数值验证”，是三年后《赛马娘》横扫市场的技术直系前身。',
    mechanismHighlights: [
      '开创性地将卡池拆成“P卡（主角）”与“S卡（养成支援装备）”，完美对应泛向二游 0+1 概念。',
      '通用突破结晶（はづきさん）拯救了无氪党无法在卡池连抽 5 张同名 sSSR 的绝望。',
      '衍生出顶配限定池“TowaColle”，专门服务重氪竞技场排行玩家。',
    ],
  },
  {
    id: 'pjsk',
    eraId: 'i_era2',
    eraLabel: '第二阶段 · 2020',
    name: '世界计划 缤纷舞台！(PJSK)',
    englishName: 'Project SEKAI: Colorful Stage!',
    developer: 'Colorful Palette / SEGA',
    releaseDate: '2020.09',
    genre: 'rhythm',
    genreLabel: 'Z世代日系音游标杆',
    rarityLabel: '4星',
    baseRatePct: 3.0,
    fesRatePct: 6.0,
    singleUpRatePct: 0.4,
    pityType: '300抽天井 · 限定券最多抵100抽(200+10券)',
    sparkPulls: 300,
    effectiveSparkNote: '常规 300 抽井；每十连送 1 张限定/常驻井票，下期最多用 10 张抵扣 100 抽，实抽仅需 200 抽',
    softPityRule: '无软保底，常规池 4★ 总率 3%（每期常同时 UP 3 张新卡，单张 UP 仅 0.4%！），Fes 双倍期总率升至 6%。部分纯常驻池带 100/200 进度条必出 4★。',
    expectedSingleGoldPulls: 33.3,
    expectedTargetPulls: 162,
    targetLabel: '1张指定当期UP 4★（200+10券截断）',
    maxBreakSpecLabel: '1张即全服+MV（大师阶级仅加分/换色）',
    expectedFullBuildPulls: 200,
    dupeOrSupportSummary: '1 张即可解锁完整 3D 打歌演出服装与剧情；若想给服装解锁全部异色（Master Rank 2）或堆活动加成，仅需消耗音符碎片即可养成，不必强抽多张同卡。',
    ticketCurrency: '3000水晶十连（300水晶/抽）',
    rmbPerPullRegular: 16.0,
    rmbPerPullDirect: 19.0,
    rmbPerPullPaidDaily: 5.2,
    rmbPerPullBag: 7.5,
    freePullsWeekly: 5,
    freePullsMonthly: 20,
    monthlyPassBonusPulls: 12,
    freeIncomeSummary: '老玩家开荒矿（主线/FC/角色等级）挖空后，稳态日常与活动月产偏低，约 4,000–6,000 水晶（15–22 抽/月）；攒 1 井常需 5–8 个月。',
    bannerCycleDays: 9,
    bannerCycleLabel: '每 7–10天随箱活切换新卡池（月约 3 期+月末Fes）',
    oshiCycleDays: 95,
    oshiCycleLabel: '26人单推约95天/期',
    newCardPace: '6 大团体约 26 位角色高频率箱活轮替',
    limitedType: '常驻(立刻入普) · 限定(发型限定不进常驻) · Colorful Fes',
    standardEntryRule: '普通箱活非限定卡池结束后立刻进入常驻池（30张常驻绿票可直接兑换旧常驻4★）；附带专属发型的限定池及 Fes 卡永不进常驻，仅限复刻。',
    comparisonNote: '当前全球年轻受众最广的音游天花板：极低单 UP（0.4%）加上极低稳态月产（~20 抽），使其“200 抽+10 券”规则成为全玩家必须精确算计的生命线。',
    mechanismHighlights: [
      '三卡同池导致单 UP 低至 0.4%，不攒够井几乎极难精准捞出特定本命。',
      '首创“10 张跨池井票抵 100 抽”，允许玩家将零散抽卡遗产精确积蓄成下次吃井资本。',
      '限卡独有“限定发型（Hair Style）”，成为核心厨力与周年 Fes 消费爆发点。',
    ],
  },
  {
    id: 'es2_idol',
    eraId: 'i_era2',
    eraLabel: '第二阶段 · 2020',
    name: '偶像梦幻祭2 (ES2)',
    englishName: 'Ensemble Stars!! Music',
    developer: 'Happy Elements (乐元素)',
    releaseDate: '2020.11',
    genre: 'rhythm',
    genreLabel: '女性向×日系天井交汇作',
    rarityLabel: '5星',
    baseRatePct: 3.0,
    fesRatePct: null,
    singleUpRatePct: 1.0,
    pityType: '无软保底 · 300→200→100 阶梯递减天井',
    sparkPulls: 300,
    effectiveSparkNote: '第 1 井 300 抽硬币兑 UP，但为鼓励满破，第 2 井降至 200 抽、第 3 井起仅 100 抽',
    softPityRule: '全程 3.0% 5★率（当期主 UP 占 1.0%），无软保底递增与小保底保护，抽数清零不跨池继承。',
    expectedSingleGoldPulls: 33.3,
    expectedTargetPulls: 95,
    targetLabel: '1张当期UP 5★（300井截断）',
    maxBreakSpecLabel: '满破 5 张解锁 SCR 异色打歌服',
    expectedFullBuildPulls: 380,
    dupeOrSupportSummary: '普通 1 张即可用常规 3D 打歌服；但真正刺激氪金的是 5 张满破解锁专属“SCR（Secret Color）异色服装”，利用 300→200→100 阶梯井精准锚定满破单推厨。',
    ticketCurrency: '350钻/抽（十连3500钻）',
    rmbPerPullRegular: 15.0,
    rmbPerPullDirect: 18.0,
    rmbPerPullPaidDaily: 6.0,
    rmbPerPullBag: 8.0,
    freePullsWeekly: 7,
    freePullsMonthly: 30,
    monthlyPassBonusPulls: 18,
    freeIncomeSummary: '日常、打歌活动积分与巡演月产约 25–35 抽；因近 50 位偶像轮换跨度极长，单推零氪攒 3–4 个月即可吃井甚至冲多破。',
    bannerCycleDays: 14,
    bannerCycleLabel: '严格 14天双周轮换主题招募与活动招募',
    oshiCycleDays: 135,
    oshiCycleLabel: '50人单推约135天/期',
    newCardPace: '约 50 名角色双周轮替，每位男主半年轮转约 1–2 次中心池',
    limitedType: '90天固定入常驻 · 特殊FES/联动真限定',
    standardEntryRule: '极其友好的 90 天常驻条款：常规主题池 5★ 均在卡池下架整 3 个月后自动进入常驻普池；仅特殊 FES 周年卡与跨界联动卡绝版。',
    comparisonNote: '完美架起第 3 卷（女性向）与第 4 卷（日系音游）的桥梁：保留了日系无软保底、90天进常驻和单UP 1.0%，同时融入国乙的 SCR 异色与活动微氪特惠券。',
    mechanismHighlights: [
      '独有“300 → 200 → 100”递减天井算法，显著压低单张 UP 满破（5张）的顶部灾难方差。',
      '90 天定时入常驻，使非厨力卡可以无心理负担跳池。',
      '同时存在“活动冲榜碎片拿卡”与“卡池招募”双路径，活动卡碎钻比直接下井更便宜。',
    ],
  },
  {
    id: 'umamusume',
    eraId: 'i_era3',
    eraLabel: '第三阶段 · 2021',
    name: '赛马娘 Pretty Derby',
    englishName: 'Umamusume: Pretty Derby',
    developer: 'Cygames',
    releaseDate: '2021.02',
    genre: 'raising',
    genreLabel: '育成支援双轨革命作',
    rarityLabel: '3★马娘 / SSR支援卡',
    baseRatePct: 3.0,
    fesRatePct: null,
    singleUpRatePct: 0.75,
    pityType: '无软保底 · 200抽硬币天井 + 双池分家',
    sparkPulls: 200,
    effectiveSparkNote: '主动把老式 300 井直接砍到 200 抽（不继承），且 1 抽仅 150 萝卜',
    softPityRule: '无软保底，3★/SSR 总率 3.0%，单 UP 仅 0.75%（双支援卡 UP 合占 1.5%）；200 抽积攒交换 pt 直接兑当期 UP，过期清零化为四叶草。',
    expectedSingleGoldPulls: 33.3,
    expectedTargetPulls: 112,
    targetLabel: '1张本体马娘 / 单张SSR',
    maxBreakSpecLabel: 'SSR支援卡4破(5张) · 实战至少2–3井',
    expectedFullBuildPulls: 430,
    dupeOrSupportSummary: '商业模式的核心刀刃：赛马娘本体仅需 1 张即可玩全剧情与比赛；但育成系统强制带 6 张「SSR 支援卡」，绝大多数人权 S 卡 0 破完全残废，必须 3–4 破（共 5 张）才能启用完整金技能与训练加成！配合后期虹突晶，满破一张顶级人权 S 卡均值仍达 400–480 抽（2–2.5 井）。',
    ticketCurrency: '1500萝卜十连 · 有偿每日单抽50钻',
    rmbPerPullRegular: 10.0,
    rmbPerPullDirect: 13.5,
    rmbPerPullPaidDaily: 3.3,
    rmbPerPullBag: 5.5,
    freePullsWeekly: 17,
    freePullsMonthly: 72,
    monthlyPassBonusPulls: 15,
    freeIncomeSummary: '全行业顶尖送抽：日常、竞技场保级、月度大赛（CM）及版本邮件月均产出高达 10,000–12,000 萝卜（合 65–80 抽/月），周年另赠百连免费抽。',
    bannerCycleDays: 10,
    bannerCycleLabel: '约 10–14天同步刷新「马娘池 + 支援卡池」双卡池',
    oshiCycleDays: 60,
    oshiCycleLabel: '抓核心人权/本命约60天/期',
    newCardPace: '约每旬 1 位新马娘（含换装皮）与 1–2 张新 SSR 支援卡',
    limitedType: '几乎全进常驻（仅极少数联动除外）',
    standardEntryRule: '极其震撼的常规化入池：所有新登场赛马娘与强力人权 SSR 支援卡，在当期卡池结束后**全部并入常驻卡池**；玩家下井 purely 是为“当期趁早吃 200 井凑齐 4 破”以及规避大池歪卡稀释。',
    comparisonNote: '用“降井到200+全进常驻+月送75抽”做足表面善意，实则把真正的高额税率埋在“5张满破支援卡刚需”与“每4–6个月换剧本洗牌支援卡体系”中，吸金力稳居全球榜首梯队。',
    mechanismHighlights: [
      '2021 年以一己之力将日系天井基准线从 300 抽压低到 200 抽。',
      '单抽仅 150 萝卜（最高档折算约 ¥10），但支援卡 4 破（5 张）让单卡完全体成本飙升至 ¥4,000+。',
      '即使当期全部进入常驻，由于常驻分母急速膨胀，人权 S 卡仍只能趁 UP 或周年自选福袋精准补破。',
    ],
  },
  {
    id: 'gakuen_imas',
    eraId: 'i_era3',
    eraLabel: '第三阶段 · 2024',
    name: '学园偶像大师',
    englishName: 'Gakuen Idolmaster',
    developer: 'QualiArts / 万代南梦宫',
    releaseDate: '2024.05',
    genre: 'raising',
    genreLabel: '次世代肉鸽育成偶像',
    rarityLabel: 'P偶像 / S支援卡 SSR',
    baseRatePct: 5.0,
    fesRatePct: null,
    singleUpRatePct: 0.75,
    pityType: '无软保底 · P+S混池200抽天井 + 虹突',
    sparkPulls: 200,
    effectiveSparkNote: 'SSR 总率拔高至 5.0%，但 P 偶像与 S 支援卡同池混出（P卡 UP 0.75%、S卡 UP 1.0%），200 抽硬井自选',
    softPityRule: '无《原神》式保底递增，全程维持高基础 5% SSR 出率，但 P/S 双卡混出使得单狙特定 P-Idol 仍常靠 200 抽天井保底。',
    expectedSingleGoldPulls: 20,
    expectedTargetPulls: 110,
    targetLabel: '1张指定当期P偶像（200井截断）',
    maxBreakSpecLabel: 'P偶像才能开花 + S支援卡4破(5张)',
    expectedFullBuildPulls: 400,
    dupeOrSupportSummary: '继承《赛马娘》+《闪耀色彩》双基因：P 偶像 1 张即可玩全部 Live 与肉鸽卡牌剧情（重复可升才能开花强化初始牌），而 6 张槽位的 SSR 支援卡仍以 4 破（5 张）+ 虹色突破券为核心战力追求。',
    ticketCurrency: '2500钻十连（250钻/抽 · 200井=5万钻）',
    rmbPerPullRegular: 15.0,
    rmbPerPullDirect: 17.5,
    rmbPerPullPaidDaily: 4.5,
    rmbPerPullBag: 7.0,
    freePullsWeekly: 10,
    freePullsMonthly: 42,
    monthlyPassBonusPulls: 15,
    freeIncomeSummary: '日常课题、大赛结算与新学季活动月均产出约 35–50 抽；虽高于 PJSK，但对比《赛马娘》仍需合理取舍并善用通行证奖励。',
    bannerCycleDays: 10,
    bannerCycleLabel: '约 10天一期（主题P偶像与对应支援卡同步轮替）',
    oshiCycleDays: 60,
    oshiCycleLabel: '10人单推约60天/期',
    newCardPace: '固定 10 名初期学员高频换皮出新 P 卡与对应主题 S 卡',
    limitedType: '常规P/S进常驻 · 季节/生日真限定',
    standardEntryRule: '普通活动主题 P-Idol 与支援卡在卡池结束后依次加入常驻招募池；季节限定（泳装/万圣等）与限定祭不进常驻，等待特定返场复刻。',
    comparisonNote: '2024 年最新一代日系偶像样本：放弃早期纯音游点击，转向“肉鸽爬塔打牌+高品质 3D Live”，用 5% 高表面 SSR 率对冲同池 P/S 混抽门槛，保持 200 抽井。',
    mechanismHighlights: [
      '把基础 SSR 概率提至 5.0%（行业最高之一），营造十连高频出金爽感，掩盖 P/S 分母竞争。',
      '与泛向 2024“角色/武器双不歪”完全相反，继续验证“高产+200井+5张支援卡深度”在日系市场的可持续性。',
      '极重度绑定肉鸽牌库技能，使得强力 S 支援卡的保值周期甚至高于部分早期角色卡。',
    ],
  },
];

export const IDOL_CORE_DIFFERENCES = [
  {
    index: '01',
    title: '表面概率高（3%–6%）但“单 UP 极低（0.4%–0.75%）”+ 拒绝软保底递增',
    body: '与国产二游（《明日方舟》51 抽+2%、米池 74 抽+6%）完全不同，日系偶像与育成二游哪怕到 2026 年仍几乎全部使用“纯几何分布+固定天井”。虽然总出金率高达 3% 甚至 Fes 6%，但单期多卡混出导致目标 UP 往往只有 0.4%–0.75%（大池歪卡率超 75%–86%），数学上极易连歪 5–6 个金仍吃井。',
  },
  {
    index: '02',
    title: '“有偿石每日单抽半价 + 有偿必得福袋”构成日系特有付费漏斗',
    body: '国产乙游靠“原价¥18 vs 限时礼包¥6”促活，泛向二游靠“大小月卡+648直充”，而日系偶像/育成系最核心的微氪抓手是「每天限定 1 次的有偿 50–60 钻单抽」（仅花费 ¥3.3–6/抽）以及周年/半周年的「有偿 2500/3000 钻必得指定 SSR 自选福袋（Step-up/Select Ticket）」。',
  },
  {
    index: '03',
    title: '音游本体“1张即穿衣毕业” vs 育成支援卡“5张满破才算及格”的两极分裂',
    body: '同一谱系内部出现极端分裂：纯音游分支（《CGSS》《邦邦》《PJSK》）几乎毫无叠卡压迫，1 张卡就能穿全套 3D 舞台打歌服；但育成向分支（《闪耀色彩》《赛马娘》《学园偶像大师》）把真正决定竞技场强度的数值装进 6 槽位「SSR 支援卡」，0 破无法上场、必须 3–4 破（共 5 张），付费深度瞬间反超泛向 6+5。',
  },
  {
    index: '04',
    title: '7–14 天超快卡池轮换 + 大规模“活动后立刻或 90 天进常驻”',
    body: '泛向二游普遍把单 UP 排期拉长到 21–42 天且几乎全员“真限定永不进常驻”；而日系偶像与育成游戏因为角色库动辄 30–200 人，采用 7–14 天超短周期，并且大部分常规新卡与马娘/支援卡在当期结束立刻（或像 ES2 在 90 天后）直接进入常驻普池，靠常驻分母庞大来逼迫单推当期吃井。',
  },
];

export interface IdolCurveSpec {
  id: string;
  name: string;
  shortLabel: string;
  color: string;
  baseTotalPct: number;
  singleUpPct: number;
  sparkCap: number;
  effectiveSparkCap: number; // e.g. 200 with 10 tickets
  summary: string;
}

export const IDOL_CURVE_SPECS: IdolCurveSpec[] = [
  {
    id: 'es2_curve',
    name: '偶像梦幻祭2（3% · 单UP 1.0% · 300井）',
    shortLabel: 'ES2 (UP 1.0% / 300井)',
    color: '#4338CA',
    baseTotalPct: 3.0,
    singleUpPct: 1.0,
    sparkCap: 300,
    effectiveSparkCap: 300,
    summary: '无软保底，每次出 5★ 1/3 为当期 UP（即每抽 1.0% 直接中 UP），300 抽硬币满井。',
  },
  {
    id: 'uma_curve',
    name: '赛马娘（3% · 单UP 0.75% · 200抽硬井）',
    shortLabel: '赛马娘 (UP 0.75% / 200井)',
    color: '#14532D',
    baseTotalPct: 3.0,
    singleUpPct: 0.75,
    sparkCap: 200,
    effectiveSparkCap: 200,
    summary: '无软保底，单 UP 仅 0.75%（出金时仅 25% 概率中 UP！），第 200 抽 100% 截断吃井。',
  },
  {
    id: 'gaku_imas_curve',
    name: '学园偶像大师（5% · S卡UP 1.0% / P卡 0.75% · 200井）',
    shortLabel: '学偶 (总5% · UP 0.75% / 200井)',
    color: '#B45309',
    baseTotalPct: 5.0,
    singleUpPct: 0.75,
    sparkCap: 200,
    effectiveSparkCap: 200,
    summary: '总 SSR 出率 5% 极大提高出金爽感，但单张 P 卡 UP 仍为 0.75%，与赛马娘分享同一 200 井曲线。',
  },
  {
    id: 'pjsk_curve',
    name: 'PJSK / 邦邦（3% · 单UP 0.4% · 200抽+10券缩井）',
    shortLabel: 'PJSK (UP 0.4% / 200+10券)',
    color: '#1E3A8A',
    baseTotalPct: 3.0,
    singleUpPct: 0.4,
    sparkCap: 300,
    effectiveSparkCap: 200,
    summary: '三UP分母使单 UP 低至 0.4%（前 199 抽自然歪中率仅 55%！），全靠 10 张跨池井票把吃井线缩到 200 抽。',
  },
  {
    id: 'cgss_curve',
    name: 'CGSS / 早期300井（3% · 单UP 0.4% · 300抽硬井）',
    shortLabel: 'CGSS (UP 0.4% / 300硬井)',
    color: '#9A3412',
    baseTotalPct: 3.0,
    singleUpPct: 0.4,
    sparkCap: 300,
    effectiveSparkCap: 300,
    summary: '最严酷的老派日系天井：前 299 抽不靠井票仅约 70% 概率自然摸到 UP，剩余近三成玩家必须氪满 300 抽。',
  },
  {
    id: 'genshin_idol_ref',
    name: '[同期泛向对照] 原神标准米池（0.6% + 74软 + 180大保底）',
    shortLabel: '[对照] 原神标准米池',
    color: '#78716C',
    baseTotalPct: 0.6,
    singleUpPct: 0.3,
    sparkCap: 180,
    effectiveSparkCap: 180,
    summary: '前 73 抽平缓但 74 抽起急剧收敛，160 抽时已接近 99%，显著比无软保底的 0.4% UP 日系池更早锁定目标。',
  },
];

export interface IdolCurvePoint {
  pull: number;
  cdfGold: number;
  cdfTarget: number;
}

export function buildIdolSingleUpCurve(specId: string, maxPull = 300): IdolCurvePoint[] {
  const points: IdolCurvePoint[] = [];

  if (specId === 'genshin_idol_ref') {
    // Exact Genshin 90/180 50/50 Markov chain up to maxPull
    let noGold = new Array<number>(91).fill(0);
    let oneLose = new Array<number>(91).fill(0);
    noGold[0] = 1;
    let gotUp = 0;
    let survGold = 1;

    for (let pull = 1; pull <= maxPull; pull++) {
      const r1 = pull >= 90 ? 1 : pull <= 73 ? 0.006 : Math.min(1, 0.006 + (pull - 73) * 0.06);
      if (pull <= 90) survGold *= 1 - r1;
      else survGold = 0;

      const nextNo = new Array<number>(91).fill(0);
      const nextLose = new Array<number>(91).fill(0);
      for (let p = 0; p < 90; p++) {
        const s = p + 1;
        const r = s >= 90 ? 1 : s <= 73 ? 0.006 : Math.min(1, 0.006 + (s - 73) * 0.06);
        if (noGold[p] > 0) {
          const m = noGold[p];
          if (s < 90) nextNo[s] += m * (1 - r);
          gotUp += m * r * 0.5;
          nextLose[0] += m * r * 0.5;
        }
        if (oneLose[p] > 0) {
          const m = oneLose[p];
          if (s < 90) nextLose[s] += m * (1 - r);
          gotUp += m * r;
        }
      }
      noGold = nextNo;
      oneLose = nextLose;

      points.push({
        pull,
        cdfGold: Number(((1 - survGold) * 100).toFixed(2)),
        cdfTarget: Number((Math.min(1, gotUp) * 100).toFixed(2)),
      });
    }
    return points;
  }

  const spec = IDOL_CURVE_SPECS.find((s) => s.id === specId) ?? IDOL_CURVE_SPECS[0];
  const pGold = spec.baseTotalPct / 100;
  const pUp = spec.singleUpPct / 100;
  const cap = spec.effectiveSparkCap;

  for (let pull = 1; pull <= maxPull; pull++) {
    const cdfGold = 1 - Math.pow(1 - pGold, pull);
    const cdfTarget = pull >= cap ? 1 : 1 - Math.pow(1 - pUp, pull);
    points.push({
      pull,
      cdfGold: Number((cdfGold * 100).toFixed(2)),
      cdfTarget: Number((cdfTarget * 100).toFixed(2)),
    });
  }

  return points;
}

export interface MultiCopyCurveSpec {
  id: string;
  label: string;
  color: string;
  upRatePct: number;
  firstSpark: number;
  subsequentSpark: number;
  targetCopies: number; // e.g. 5 copies for MLB
  summary: string;
}

export const IDOL_MULTICOPY_SPECS: MultiCopyCurveSpec[] = [
  {
    id: 'uma_5copies',
    label: '赛马娘 / 学偶：支援卡 4 破（共 5 张 · 每次 200 井）',
    color: '#14532D',
    upRatePct: 0.75,
    firstSpark: 200,
    subsequentSpark: 200,
    targetCopies: 5,
    summary: '在无虹突晶辅助下纯粹抽齐 5 张（4破满破），通常需要 2–3 井（400–600 抽）才有高把握毕业，极端黑鬼最多吃 5 井（1000 抽，图表展示前 600 抽）。',
  },
  {
    id: 'uma_3copies',
    label: '赛马娘：支援卡 2 破起跑门槛（共 3 张）',
    color: '#1E3A8A',
    upRatePct: 0.75,
    firstSpark: 200,
    subsequentSpark: 200,
    targetCopies: 3,
    summary: '多张人权卡在 1–2 破外加赠送的 1–2 颗虹突即可凑齐 3–4 破，绝大多数玩家选择在 2 井（400 抽）内收手。',
  },
  {
    id: 'es2_5copies',
    label: 'ES2 偶像梦幻祭2：SCR 满破（5 张 · 300→200→100 递减井）',
    color: '#4338CA',
    upRatePct: 1.0,
    firstSpark: 300,
    subsequentSpark: 200,
    targetCopies: 5,
    summary: '前 1 井 300 抽、第 2 井 200 抽、第 3–5 井仅 100 抽，叠加 1.0% 单 UP 率，通常 350–450 抽即极稳满破。',
  },
];

export interface MultiCopyPoint {
  pull: number;
  mlbPct: number;
}

export function buildIdolMultiCopyCurve(specId: string, maxPull = 600): MultiCopyPoint[] {
  const spec = IDOL_MULTICOPY_SPECS.find((s) => s.id === specId) ?? IDOL_MULTICOPY_SPECS[0];
  const p = spec.upRatePct / 100;
  const K = spec.targetCopies;

  // Deterministic spark milestone tracker:
  // Track distribution over copies c in 0..K as pulls advance. At each spark threshold, +1 copy!
  const sparkThresholds: number[] = [];
  if (spec.id === 'es2_5copies') {
    sparkThresholds.push(300, 500, 600);
  } else {
    sparkThresholds.push(200, 400, 600);
  }

  let dist = new Array<number>(K + 1).fill(0);
  dist[0] = 1;
  const points: MultiCopyPoint[] = [];

  for (let pull = 1; pull <= maxPull; pull++) {
    const next = new Array<number>(K + 1).fill(0);
    for (let c = 0; c <= K; c++) {
      if (dist[c] === 0) continue;
      if (c === K) {
        next[K] += dist[K];
      } else {
        next[c] += dist[c] * (1 - p);
        next[c + 1] += dist[c] * p;
      }
    }
    if (sparkThresholds.includes(pull)) {
      const shifted = new Array<number>(K + 1).fill(0);
      for (let c = 0; c <= K; c++) {
        shifted[Math.min(K, c + 1)] += next[c];
      }
      dist = shifted;
    } else {
      dist = next;
    }
    points.push({
      pull,
      mlbPct: Number((dist[K] * 100).toFixed(2)),
    });
  }

  return points;
}

export type MonetizationCategory =
  | 'single_char'
  | 'char_weapon'
  | 'free_unit_skin'
  | 'outfit_set';

export type HistoricalPeriod = 'p_early' | 'p_mid' | 'p_modern';

export interface CategoryMeta {
  id: MonetizationCategory;
  shortTitle: string;
  fullTitle: string;
  accentColor: string;
  coreRevenueEngine: string;
  targetDefinition: string;
  summary: string;
  playerPainPoint: string;
}

export interface PeriodMeta {
  id: HistoricalPeriod;
  label: string;
  years: string;
  subtitle: string;
}

export interface PanoramaRepresentative {
  id: string;
  category: MonetizationCategory;
  period: HistoricalPeriod;
  name: string;
  englishName: string;
  developer: string;
  releaseDate: string;
  // Core Mechanics
  baseRateSummary: string;
  pitySummary: string;
  targetExperienceLabel: string; // e.g., "1名UP角色", "0+1完整毕业", "角色全图+1套顶配L2D", "1套完整15散件+复苏"
  expectedPullsForCore: number; // numeric pulls (for skin-driven games: skin/unit pulls needed for core target)
  hardCapPulls: number | null; // null if uncapped
  // Financial & Free Income
  rmbPerPullStandard: number;
  rmbPerPullOptimal: number; // pack / first-topup / direct skin pricing
  coreTargetRmbStandard: number; // RMB using standard 648 or normal blindbox
  coreTargetRmbOptimal: number; // RMB using packs / direct skin price
  freePullsMonthly: number;
  f2pMonthsToCore: number; // expectedPullsForCore / freePullsMonthly (0 if F2P covers unit and target is skin)
  annualMainstreamRmb: number; // realistic annual light/dolphins spend to stay comfortable
  annualMaxCollectorRmb: number; // whale / full-max / full-skin collector annual baseline
  // Qualitative
  dupeOrCompletionRule: string;
  standardEntryRule: string;
  eraBreakthrough: string;
}

export const MONETIZATION_CATEGORIES: CategoryMeta[] = [
  {
    id: 'single_char',
    shortTitle: '一、抽单角色型',
    fullTitle: '纯抽单角色型（无武器池 / 装备刷本或免费）',
    accentColor: '#1E3A8A',
    coreRevenueEngine: '只抽本体角色；武器/御魂/心相全靠游戏内体力刷本或活动获取',
    targetDefinition: '拿下 1 名当期 UP 高稀有角色即算核心毕业',
    summary:
      '资源与注意力高度集中在“角色本体”单卡池，没有专武二道门锁死机制，零氪与月卡党靠日常攒抽即可稳定追新或全图鉴；商业化深度主要靠高频新卡、周年真限定或重复潜能数值。',
    playerPainPoint: '早期无保底时期沉船风险大；现代痛点集中在“抽新速度”与全图鉴特权分化。',
  },
  {
    id: 'char_weapon',
    shortTitle: '二、角色 + 武器双池型',
    fullTitle: '抽角色 + 武器双池绑定型（0+1 / 6+5 工业化模板）',
    accentColor: '#9A3412',
    coreRevenueEngine: '角色池与专武/圣痕/光锥池双轨抽卡，关键机制或外观常拆分在专武与1–2命',
    targetDefinition: '拿下 1 名当期 UP 角色 + 1 把专属武器（0+1 完整机制体验）',
    summary:
      '3D 高研发成本动作/开放世界二游的主流变现模具。单看角色期望不算极高，但叠加专武池后完整体验（0+1）总抽数常翻近一倍；2024–2026 的竞争核心正是砍掉专武歪率与角色双100%不歪。',
    playerPainPoint: '“0+0 机制残缺、专武双UP定轨连歪”曾长期压榨中微氪体验，6+5 满配天花板极高。',
  },
  {
    id: 'free_unit_skin',
    shortTitle: '三、免费角色 + 抽/买皮肤型',
    fullTitle: '角色免费或极低门槛 + 皮肤/基建变现型',
    accentColor: '#14532D',
    coreRevenueEngine: '角色靠免费远征/高爆率/100%不歪低价获取；营收主力转交 L2D 换装、黑卡池与船坞婚戒',
    targetDefinition: '零氪拿齐当期新角色 + 购置 1 套当期顶配 L2D / 互动换装皮肤',
    summary:
      '把传统二游的营收漏斗彻底倒置：用“抽卡极爽快、零氪也能全图鉴”做大留存盘子，再分成“皮肤进盲盒黑卡池（高溢价）”与“明码直售 L2D/3D互动情景（高转化率）”两条分支变现。',
    playerPainPoint: '若采用《少前》采购币盲盒，单套顶配皮肤反而贵过别家角色；若直售则依赖极高美术产能与船坞格子刚需。',
  },
  {
    id: 'outfit_set',
    shortTitle: '四、抽套装 / 散件齐套型',
    fullTitle: '散件拼图凑套装型（单个散件残缺，齐套才完整）',
    accentColor: '#6D28D9',
    coreRevenueEngine: '把 1 个角色/造型拆成 8–16 个发型/连衣裙/鞋袜/饰品散件，逐件抽取凑整套',
    targetDefinition: '抽齐 1 整套主题 5 星/闪耀服饰（含核心部件与套装能力/复苏）',
    summary:
      '女性向与换装赛道专属的独特语法：虽然“每 20–25 抽必出 1 个新散件”看似出金很快、正反馈密集，但想凑齐完整 1 套往往需要吃满 128–225 抽，且大阁期间容易产生“抽到一半不敢停手”的强沉没成本锁定。',
    playerPainPoint: '单次十连很难直接毕业，半套散件实战或视觉完整性低，齐套总抽数常对标甚至超过双池 0+1。',
  },
];

export const HISTORICAL_PERIODS: PeriodMeta[] = [
  {
    id: 'p_early',
    label: '第一时期 · 早期无序与原型确立',
    years: '2013 – 2018',
    subtitle: '纯随机拼脸、四件套装备混池、黑卡皮肤盲盒与早期递增阁',
  },
  {
    id: 'p_mid',
    label: '第二时期 · 软保底与商业范式固化',
    years: '2019 – 2022',
    subtitle: '线性软保底、标准米池 0+1 锚定、明码 L2D 巅峰与 3D 双闪大阁',
  },
  {
    id: 'p_modern',
    label: '第三时期 · 存量内卷与降负重构',
    years: '2023 – 2026',
    subtitle: '去武器池、双 100% 不歪、3D 互动情景皮与 20 抽散件封顶',
  },
];

export const PANORAMA_REPRESENTATIVES: PanoramaRepresentative[] = [
  // Category 1: Single Character Only
  {
    id: 'pan_onmyoji',
    category: 'single_char',
    period: 'p_early',
    name: '阴阳师',
    englishName: 'Onmyoji',
    developer: '网易游戏',
    releaseDate: '2016.09',
    baseRateSummary: 'SSR 1% + SP 0.25%（无武器池）',
    pitySummary: '2016无保底 → 现行60随机金 / 450抽全图上限（非全图800上限）',
    targetExperienceLabel: '1名当期新SSR/SP（真全图口径）',
    expectedPullsForCore: 145,
    hardCapPulls: 450,
    rmbPerPullStandard: 10.0,
    rmbPerPullOptimal: 10.0,
    coreTargetRmbStandard: 1450,
    coreTargetRmbOptimal: 1450,
    freePullsMonthly: 42,
    f2pMonthsToCore: 3.45,
    annualMainstreamRmb: 1200,
    annualMaxCollectorRmb: 6500,
    dupeOrCompletionRule: '技能靠免费“黑蛋”替代，抽卡仅需 1 张本体；御魂全靠刷本',
    standardEntryRule: '非联动新式神活动后即刻进入常驻池，配合阴阳寮祈愿碎片（50天1只）维持生态',
    eraBreakthrough: '确立国产单角色“刷本御魂 + 黑蛋免叠卡”原型，但全图鉴与非全图鉴体验呈断层分化。',
  },
  {
    id: 'pan_arknights',
    category: 'single_char',
    period: 'p_mid',
    name: '明日方舟',
    englishName: 'Arknights',
    developer: '鹰角网络',
    releaseDate: '2019.05',
    baseRateSummary: '6星 2.0%（综合 2.89% · 无武器池）',
    pitySummary: '51抽起每抽+2%线性软保底；单UP 150抽防歪 / 限定300抽井',
    targetExperienceLabel: '1名当期 UP 6星干员',
    expectedPullsForCore: 61,
    hardCapPulls: 150,
    rmbPerPullStandard: 11.68,
    rmbPerPullOptimal: 8.31,
    coreTargetRmbStandard: 712,
    coreTargetRmbOptimal: 507,
    freePullsMonthly: 60,
    f2pMonthsToCore: 1.02,
    annualMainstreamRmb: 360,
    annualMaxCollectorRmb: 4800,
    dupeOrCompletionRule: '1潜即机制完整；满潜需6张，但数值增益克制且无武器卡池',
    standardEntryRule: '仅年均4期节日真限定不进常驻，其余常规6星结束后即刻入驻常驻歪率池',
    eraBreakthrough: '用“2%高基础 + 51抽线性软保底 + 月产60抽”让单卡游戏实现月卡党近似全图鉴。',
  },
  {
    id: 'pan_r1999',
    category: 'single_char',
    period: 'p_modern',
    name: '重返未来：1999',
    englishName: 'Reverse: 1999',
    developer: '深蓝互动',
    releaseDate: '2023.05',
    baseRateSummary: '6星 1.5%（综合 2.36% · 心相免费）',
    pitySummary: '60抽起+2.5%软保底；70小保底50% / 140大保底跨池继承',
    targetExperienceLabel: '1名当期 UP 6星（心相免费换）',
    expectedPullsForCore: 63.6,
    hardCapPulls: 140,
    rmbPerPullStandard: 14.44,
    rmbPerPullOptimal: 9.0,
    coreTargetRmbStandard: 918,
    coreTargetRmbOptimal: 572,
    freePullsMonthly: 48,
    f2pMonthsToCore: 1.33,
    annualMainstreamRmb: 450,
    annualMaxCollectorRmb: 5200,
    dupeOrCompletionRule: '满塑造需6张（无武器叠卡）；常规池3个版本（126天）后自动进常驻',
    standardEntryRule: '仅年均2–3名周年/新春真限定（200井）不入常驻，日常新6星3版本后全进常驻',
    eraBreakthrough: '在米池盛行期反向砍掉武器抽卡税并重启延迟进常驻，成为现代轻量化单角色代表。',
  },

  // Category 2: Character + Weapon Dual Pool
  {
    id: 'pan_honkai3',
    category: 'char_weapon',
    period: 'p_early',
    name: '崩坏3',
    englishName: 'Honkai Impact 3rd',
    developer: '米哈游',
    releaseDate: '2016.10',
    baseRateSummary: 'S级 1.5% + 精准武器圣痕池',
    pitySummary: '角色100(现90)抽不歪；第一部4件套无定轨200抽 → 第二部60抽不歪专武',
    targetExperienceLabel: '第二部 0+1 毕业（第一部 0+4 约160抽）',
    expectedPullsForCore: 96,
    hardCapPulls: 150,
    rmbPerPullStandard: 22.43,
    rmbPerPullOptimal: 14.0,
    coreTargetRmbStandard: 2153,
    coreTargetRmbOptimal: 1344,
    freePullsMonthly: 24,
    f2pMonthsToCore: 4.0,
    annualMainstreamRmb: 2400,
    annualMaxCollectorRmb: 16500,
    dupeOrCompletionRule: '280水晶(¥22.43/抽)超高单价；满阶SSS+3同调专武约504抽（破万元）',
    standardEntryRule: '新限定S级不进传统家园常驻池，需等待约1.5–2年后下放凭证或战场肝取',
    eraBreakthrough: '最早建立“角色不歪跨池继承 + 独立重度装备池”，第一部圣痕痛点直接催生后来《原神》武器改革。',
  },
  {
    id: 'pan_genshin',
    category: 'char_weapon',
    period: 'p_mid',
    name: '原神',
    englishName: 'Genshin Impact',
    developer: '米哈游',
    releaseDate: '2020.09',
    baseRateSummary: '5星角色 0.6% + 双UP武器 0.7%',
    pitySummary: '74抽+6%陡坡 · 90小保底/180大保底；武器1命定值上限160抽(5.0改)',
    targetExperienceLabel: '0+1 完整毕业（1限定5星 + 1把专武）',
    expectedPullsForCore: 174,
    hardCapPulls: 340,
    rmbPerPullStandard: 12.83,
    rmbPerPullOptimal: 8.0,
    coreTargetRmbStandard: 2232,
    coreTargetRmbOptimal: 1392,
    freePullsMonthly: 46,
    f2pMonthsToCore: 3.78,
    annualMainstreamRmb: 1600,
    annualMaxCollectorRmb: 18500,
    dupeOrCompletionRule: '经典“1+6命座 + 精5专武”共12金（约1,051抽，常规648约¥13,484）',
    standardEntryRule: '42天版本双半期轮换；95%以上新5星永不进常驻池，仅靠限定复刻',
    eraBreakthrough: '确立全球 3D 二游工业化定价基准（160代币/¥12.83抽）与双池 0+1/6+5 分层收割模具。',
  },
  {
    id: 'pan_azur_promilia',
    category: 'char_weapon',
    period: 'p_modern',
    name: '蓝色星原：旅谣',
    englishName: 'Azur Promilia',
    developer: '蛮啾网络',
    releaseDate: '2026',
    baseRateSummary: '角色 0.9% + 灵子 1.2%（双100%不歪）',
    pitySummary: '角色90抽100%不歪 + 灵子80抽100%不歪（均跨池继承）',
    targetExperienceLabel: '0+1 完整毕业（双池皆100%不歪）',
    expectedPullsForCore: 103,
    hardCapPulls: 170,
    rmbPerPullStandard: 12.83,
    rmbPerPullOptimal: 8.0,
    coreTargetRmbStandard: 1321,
    coreTargetRmbOptimal: 824,
    freePullsMonthly: 56,
    f2pMonthsToCore: 1.84,
    annualMainstreamRmb: 720,
    annualMaxCollectorRmb: 9800,
    dupeOrCompletionRule: '6+5满配期望仅约625抽（¥8,019），并将奇波宠物系统完全移出付费抽卡',
    standardEntryRule: '常驻含50抽自选与循环保底；限定角色与灵子不歪使零氪仅1个月即可稳拿1名角色',
    eraBreakthrough: '在维持 160 代币定价下靠“双池100%不歪+剥离宠物”把 0+1 成本较传统米池直接砍掉 40%+。',
  },

  // Category 3: Free/Low-Friction Unit + Skin Monetization
  {
    id: 'pan_gfl',
    category: 'free_unit_skin',
    period: 'p_early',
    name: '少女前线',
    englishName: 'Girls\' Frontline',
    developer: '散爆网络',
    releaseDate: '2016.05',
    baseRateSummary: '人形建造 3%（全免费）+ 采购皮肤池 2%',
    pitySummary: '人形本体零氪全图鉴；皮肤进盲盒池（600兑换券强换 / 8张黑卡换L2D）',
    targetExperienceLabel: '全人形图鉴(¥0) + 1套顶级 8 黑/600券 L2D 皮肤',
    expectedPullsForCore: 110,
    hardCapPulls: 110,
    rmbPerPullStandard: 8.9,
    rmbPerPullOptimal: 5.5,
    coreTargetRmbStandard: 980,
    coreTargetRmbOptimal: 605,
    freePullsMonthly: 150,
    f2pMonthsToCore: 0,
    annualMainstreamRmb: 680,
    annualMaxCollectorRmb: 4200,
    dupeOrCompletionRule: '枪娘本体无氪金命座；重复抽到已有皮肤自动转为“黑卡”兑换往期L2D',
    standardEntryRule: '常规人形随实装常驻四项资源公式；往期换装下架后永久进入黑卡商店',
    eraBreakthrough: '开创“角色免费造、皮肤进卡池抽奖”的收入倒置先河，单套顶级皮肤反超一般二游角色。',
  },
  {
    id: 'pan_azurlane',
    category: 'free_unit_skin',
    period: 'p_mid',
    name: '碧蓝航线',
    englishName: 'Azur Lane',
    developer: '蛮啾 / 勇仕',
    releaseDate: '2017.05',
    baseRateSummary: 'SSR 7% / UR 1.2%（免费魔方自足）',
    pitySummary: '季度UR 200抽硬天井 + 免费金/彩布里满破；换装放弃盲盒全面直售',
    targetExperienceLabel: '全船图鉴(¥0) + 1套顶级 L2D 换装（1180–1280钻）',
    expectedPullsForCore: 78,
    hardCapPulls: 200,
    rmbPerPullStandard: 4.38,
    rmbPerPullOptimal: 2.73,
    coreTargetRmbStandard: 82,
    coreTargetRmbOptimal: 68,
    freePullsMonthly: 78,
    f2pMonthsToCore: 0,
    annualMainstreamRmb: 580,
    annualMaxCollectorRmb: 2400,
    dupeOrCompletionRule: '布里100%替突破仅需1张本体；真实长线消费在船坞扩容（约¥300–500）与婚戒',
    standardEntryRule: '非联动船复刻后全进常驻；全皮肤黑五与周年大批量直售返场',
    eraBreakthrough: '彻底消灭皮肤盲盒焦虑，以“零氪全图鉴 + ¥50–85 高产能直售 L2D”成就十年长青奇迹。',
  },
  {
    id: 'pan_snowbreak',
    category: 'free_unit_skin',
    period: 'p_modern',
    name: '尘白禁区（2024转型后）',
    englishName: 'Snowbreak: Containment Zone',
    developer: '西山居 / 狸花猫',
    releaseDate: '2024.05 (改版)',
    baseRateSummary: '百池 0.1%（100%不歪）+ 频繁白送本体',
    pitySummary: '100抽100%不歪角色 + 80抽100%不歪专武；月均80抽基本保拿新卡',
    targetExperienceLabel: '稳拿限定角色(¥0–低补) + 1套3D互动情景顶配皮肤',
    expectedPullsForCore: 88,
    hardCapPulls: 100,
    rmbPerPullStandard: 12.83,
    rmbPerPullOptimal: 8.0,
    coreTargetRmbStandard: 168,
    coreTargetRmbOptimal: 128,
    freePullsMonthly: 80,
    f2pMonthsToCore: 1.1,
    annualMainstreamRmb: 880,
    annualMaxCollectorRmb: 3200,
    dupeOrCompletionRule: '多版本直接赠送新5星本体；商业核心转向带基地触摸与专属镜头的¥98–198互动换装',
    standardEntryRule: '高送抽与频繁白送将卡池压力降至最低，皮肤全部明码直售且有自选复刻箱',
    eraBreakthrough: '成功将《碧蓝航线》“轻卡池+重皮肤陪伴”思路翻译到 3D 射击赛道并实现逆转重生。',
  },

  // Category 4: Outfit Set / Piece-by-Piece Completion
  {
    id: 'pan_miracle_nikki',
    category: 'outfit_set',
    period: 'p_early',
    name: '奇迹暖暖',
    englishName: 'Love Nikki',
    developer: '叠纸网络',
    releaseDate: '2015.05',
    baseRateSummary: '阶段节点/阶梯保底出新部件',
    pitySummary: '活动大阁按阶段节点解锁套装（12–16散件不重复保底齐套）',
    targetExperienceLabel: '1套完整大活动限定套装（12–16部件）',
    expectedPullsForCore: 128,
    hardCapPulls: 175,
    rmbPerPullStandard: 12.0,
    rmbPerPullOptimal: 4.5,
    coreTargetRmbStandard: 1536,
    coreTargetRmbOptimal: 576,
    freePullsMonthly: 52,
    f2pMonthsToCore: 2.46,
    annualMainstreamRmb: 960,
    annualMaxCollectorRmb: 5800,
    dupeOrCompletionRule: '大阁整套拿完即毕业（无单卡命座，但需同时吃掉多档阶段档位拿心仪压轴套）',
    standardEntryRule: '多数限定套装经过1–2次复刻后上架服装店/设计图制作（常驻化）',
    eraBreakthrough: '开创“整套衣服拆成十几件散件、用阶段节点保底锁定齐套消费”的换装商业语法。',
  },
  {
    id: 'pan_shining_nikki',
    category: 'outfit_set',
    period: 'p_mid',
    name: '闪耀暖暖',
    englishName: 'Shining Nikki',
    developer: '叠纸网络',
    releaseDate: '2019.08',
    baseRateSummary: '闪耀部件 4.0%（13–16散件+真我影）',
    pitySummary: '每25抽必出1个未拥有闪耀部件；单套含复苏(抽重复影/球)需约225抽',
    targetExperienceLabel: '1套完整 3D 闪耀套装 + 复苏配色',
    expectedPullsForCore: 225,
    hardCapPulls: 360,
    rmbPerPullStandard: 10.79,
    rmbPerPullOptimal: 4.5,
    coreTargetRmbStandard: 2428,
    coreTargetRmbOptimal: 1013,
    freePullsMonthly: 26,
    f2pMonthsToCore: 8.65,
    annualMainstreamRmb: 1800,
    annualMaxCollectorRmb: 12500,
    dupeOrCompletionRule: '集齐散件后还需抽出重复“设计师之影”解锁“复苏”染色；双闪阁相互稀释池子',
    standardEntryRule: '闪耀限定套基本不进常驻幻之海，仅靠后续限时复刻；零氪单月仅26抽需极度取舍',
    eraBreakthrough: '用 3D 次世代精度+25抽高频正反馈掩盖“15散件+复苏=225抽”高门槛，创造高客单换装峰值。',
  },
  {
    id: 'pan_infinity_nikki',
    category: 'outfit_set',
    period: 'p_modern',
    name: '无限暖暖',
    englishName: 'Infinity Nikki',
    developer: '叠纸网络',
    releaseDate: '2024.12',
    baseRateSummary: '五星散件 1.5%（综合 6.06%）',
    pitySummary: '每20抽必出1个不重复五星部件；8–10件套最多180–200抽硬封顶',
    targetExperienceLabel: '1套完整大世界五星能力套（8–10件）',
    expectedPullsForCore: 158,
    hardCapPulls: 200,
    rmbPerPullStandard: 10.79,
    rmbPerPullOptimal: 4.5,
    coreTargetRmbStandard: 1705,
    coreTargetRmbOptimal: 711,
    freePullsMonthly: 74,
    f2pMonthsToCore: 2.14,
    annualMainstreamRmb: 900,
    annualMaxCollectorRmb: 7200,
    dupeOrCompletionRule: '180抽赠1套进化道具；取消传统设计师之影互歪，并大幅减少单套部件至8–10件',
    standardEntryRule: '限定五星不进常驻，但大幅提高大世界探索与版本免费抽（~74抽/月）至闪暖近3倍',
    eraBreakthrough: '大世界开放化促使换装赛道减负：缩减部件数+20抽封顶+高免费产出，将齐套月数从8.6月压回2.1月。',
  },
];

export const PANORAMA_CROSS_INSIGHTS = [
  {
    index: '01',
    title: '“表面高出率”最具有欺骗性：20 抽保金的换装套 vs 90 抽保金的单卡',
    body: '从《闪耀暖暖》4% / 25 抽出新部件到《无限暖暖》20 抽必出五星，散件抽卡看似“每二十抽就闪一次”，但由于需要集齐 8–16 个部位才能齐套，完整一套的期望抽数（158–225 抽）其实持平甚至超越“角色+武器 0+1”双池（103–174 抽）。',
  },
  {
    index: '02',
    title: '性价比最优解与极限溢价陷阱：同样 ¥1,000 在四个赛道买到完全不同的东西',
    body: '花约 ¥700–900 在《明日方舟》《蓝色星原》可稳拿主力 1 名或 0+1 毕业；在《碧蓝航线》能直接抱走 10+ 套顶级 L2D 换装加婚戒；但若在《少女前线》皮肤盲盒硬凑 8 张黑卡，或只够堪堪拿下 1 套顶级皮肤。',
  },
  {
    index: '03',
    title: '2023–2026 的惊人大合流：四大模式全部向“低门槛获取 + 外观/情感留存”妥协',
    body: '对比三时期演进可见：单角色系去武器化（1999）、双池系走向角色武器双100%不歪（蓝色星原）、动作TPS向轻抽卡互动皮肤转型（尘白禁区）、换装系砍掉一半散件并翻倍免费产出（无限暖暖）——全行业都在告别 2016–2021 年的高压方差收割。',
  },
  {
    index: '04',
    title: '满配“鲸鱼上限”依然由【双池 6+5】统治，而【皮肤党】消费更线性平滑',
    body: '当目标从“单套/0+1”拉升至“全年度深度收藏”：单角色或皮肤驱动作年化消费常控制在 ¥2,400–6,500 区间；而以《原神》《崩坏3》为代表的“角色+武器”双池，一旦追求角色满命与专武满精（12 金），单版本就能穿透万元壁垒。',
  },
];

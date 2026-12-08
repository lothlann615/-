export type EraId = 'era1' | 'era2' | 'era3' | 'era4';

export type PoolClassification =
  | '全限定体系'
  | '双轨(真限定+进常驻)'
  | '常驻为主(活动后入驻)'
  | '全角色进常驻(延迟入池)';

export interface EraInfo {
  id: EraId;
  indexLabel: string;
  title: string;
  years: string;
  subtitle: string;
  summary: string;
  keyInnovations: string[];
  painPointsSolved: string;
  dominantModel: string;
}

export interface ProbabilityCurveConfig {
  baseRate: number;
  softPityStart: number;
  softPityStep: number;
  hardPity: number;
  upWinRate: number;
  guaranteeAfterLoss: boolean;
  singleCycleCap?: number;
}

export interface VersionVariant {
  label: string;
  period: string;
  baseRate: string;
  pityRule: string;
  expectedUpPulls: string;
  expectedRmb648: string;
  note: string;
}

export interface GachaGame {
  id: string;
  name: string;
  englishName: string;
  developer: string;
  releaseDate: string;
  eraId: EraId;
  eraLabel: string;
  versionNote: string;
  subVariants?: VersionVariant[];
  // Core Rates
  rarityLabel: string;
  baseRatePct: number;
  consolidatedRatePct: number;
  // Pity Rules
  pityType: '无保底/后补天井' | '递增软保底' | '硬保底不歪' | '标准大小保底' | '双轨保底' | '单池截断井' | '全不歪软硬保底';
  softPityRule: string;
  hardPityPulls: number | null;
  upMechanism: string;
  pityCarryOver: boolean;
  carryOverNote: string;
  // Weapon Pool
  hasWeaponPool: boolean;
  weaponPoolSummary: string;
  weaponHardPity: number | null;
  weaponUpRate: string;
  // Expectations
  expectedSingleGoldPulls: number;
  expectedUpCharPulls: number;
  expectedZeroPlusOnePulls: number;
  worstCaseUpPulls: number | null;
  // Currency & RMB Conversion
  currencyName: string;
  costPerPullCurrency: number;
  standard648Pulls: number;
  firstTopUp648Pulls: number;
  rmbPerPullDirect: number;
  rmbPerPull648: number;
  rmbPerPullFirst648: number;
  expectedUpRmb648: number;
  expected01Rmb648: number;
  // New Dimensions: Free Income, Banner Frequency, Limited vs Standard Rules
  freePullsWeekly: number;
  freePullsMonthly: number;
  monthlyPassBonusPulls: number;
  freeIncomeSummary: string;
  bannerCycle: string;
  bannerCycleDays: number;
  bannerCycleShortLabel: string;
  newCharPace: string;
  poolClassification: PoolClassification;
  limitedFrequency: string;
  standardEntryRule: string;
  // Dupe / Limit Break Mechanics
  dupeMechanism: string;
  maxTotalCopies: number; // total copies needed to max out (1 if free items replace dupes)
  dupeSummary: string;
  maxDupeSpecLabel: string;
  expectedMaxCharPulls: number;
  expectedMaxWeaponPulls: number;
  maxDupeNote: string;
  // Editorial Analysis
  mechanismHighlights: string[];
  historicalRole: string;
  curve: ProbabilityCurveConfig;
}

export const ERAS: EraInfo[] = [
  {
    id: 'era1',
    indexLabel: '第一阶段',
    title: '混沌博弈与卡牌初兴期',
    years: '2014 – 2018',
    subtitle: '纯随机无保底原型、混池焦虑与早期皮肤/天井探索',
    dominantModel: '0.5%无保底纯概率 / 早期百抽不歪或长线天井',
    summary:
      '从2014年《魔灵召唤》确立“三系+光暗双轨、0.5%胎五无保底、刷本符文与每周恶魔怪”的商业原型开始，到2016–2017年《阴阳师》《FGO》《崩坏3》《碧蓝航线》集中爆发。早期卡池缺乏统一的数学保底规范，玩家面临极高的沉没成本与方差焦虑；同时《碧蓝航线》与《崩坏3》分别验证了“高爆率皮肤变现”与“独立硬保底+重度装备池”两条截然不同的商业化路径。',
    keyInnovations: [
      '《魔灵召唤》奠定“三系+光暗池、刷本符文取代武器池、免费技能怪替代抽重复”的养成母版（后为《阴阳师》直接继承）。',
      '建立角色稀有度分层（胎五 / SSR / S级）与基础出率强制公示规范（2017年落地）。',
      '《崩坏3》率先引入“100抽必出当期S级不歪”与继承制，《碧蓝航线》开辟“7%超高SSR爆率 + 皮肤付费”路线。',
    ],
    painPointsSolved: '完成了养成手游“刷本装备+抽卡本体”的核心框架搭建，但早期无保底机制导致沉船方差极大。',
  },
  {
    id: 'era2',
    indexLabel: '第二阶段',
    title: '软保底觉醒与递增模型确立',
    years: '2019 – 2020 上半叶',
    subtitle: '线性递增概率与低水位硬保底破局',
    dominantModel: '2%高基础+51抽递增 / 60抽低保底双轨制',
    summary:
      '随着竞争加剧，单纯的“无保底拼脸”已无法留住中轻度玩家。《明日方舟》引入了里程碑式的“51抽起每抽+2%线性软保底”，用数学曲线消除了极端非酋；《战双帕弥什》则首创“60抽100%不歪主题池”，在低保底与高周常产出之间建立起强口碑护城河。',
    keyInnovations: [
      '线性软保底函数进入主流视野，单金出货分布从长尾几何分布收敛为钟形正态分布。',
      '《战双帕弥什》提出“60抽低保底”与“浮动赌狗池”双轨选择，把风险偏好交还给玩家。',
      '“限定与常驻双轨”开始制度化：新角色大部分进入常驻，仅节庆少量真限定设300抽“井”。',
    ],
    painPointsSolved: '极大压缩了单金获取的方差，首次让月卡党可以通过“攒抽规划”稳定获取目标角色。',
  },
  {
    id: 'era3',
    indexLabel: '第三阶段',
    title: '“米池”标准化与工业化定价时代',
    years: '2020 下半叶 – 2023',
    subtitle: '0.6% + 90抽大小保底 + 武器定轨的行业范式',
    dominantModel: '74抽陡增软保底 + 90抽50%小保底 + 180抽大保底',
    summary:
      '《原神》以工业级开放世界树立了被称为“米池”的全球商业化标准：0.6%低基础率压低前期白嫖意外出货，74抽后+6%/抽陡峭软保底确保心理预期，50%小保底与180抽大保底将单UP角色价格精准锚定在1,200–2,300元区间。同时该阶段全面确立“42天版本周期 + 新5星几乎全限定、永不进常驻”的高频卡池节奏。',
    keyInnovations: [
      '确立“160原石/抽、648元=50.5抽（≈12.83元/抽）”与“42天双半期”的工业标准节奏。',
      '全角色限定化（不进常驻池）配合约45–58抽/月的免费产出，迫使零氪/微氪必须精确取舍。',
      '《崩坏：星穹铁道》将光锥池优化为75%单UP，《重返未来：1999》则保留3版本后进常驻机制。',
    ],
    painPointsSolved: '实现跨产品稳定的营收预期控制，但“全限定不进常驻+50%歪常驻+双UP武器池”累积了大量玩家倦怠。',
  },
  {
    id: 'era4',
    indexLabel: '第四阶段',
    title: '存量内卷与“不歪/降负”革新纪元',
    years: '2024 – 2026',
    subtitle: '武器必中、100%不歪池与养成剥离潮',
    dominantModel: '角色/武器全不歪（80–90抽） / 120抽截断井 / 高免费产出',
    summary:
      '进入存量博弈深水区，厂商开始在维持42天高频更新的前提下向“米池痛点”开刀。《鸣潮》率先实行“武器池80抽100%不歪”并拉高版本免费抽数；2026年的《明日方舟：终末地》尝试120抽单池截断井与武库联动，而《蓝色星原：旅谣》更是以“角色90抽不歪 + 灵子80抽不歪 + 奇波抓捕免费化 + 高额常驻自选”完成减负重构。',
    keyInnovations: [
      '专武“100%不歪”成为3D新游标配（鸣潮、蓝色星原），0+1期望抽数从174抽压缩至103–136抽。',
      '角色UP“100%不歪”（蓝色星原、异环）使零氪月均约55–60抽即可在1个月内稳吃保底，告别“攒3个月歪常驻”。',
      '次级养成模块剥离抽卡（蓝色星原奇波生态抓捕），并通过常驻50抽自选与循环赠送强化长线留存。',
    ],
    painPointsSolved: '在维持42天版本高频节奏的同时，通过不歪机制和稳定免费产出把零氪攒1名UP的周期从2个月缩短至1个月左右。',
  },
];

export const GACHA_GAMES: GachaGame[] = [
  {
    id: 'summoners_war',
    name: '魔灵召唤',
    englishName: 'Summoners War: Sky Arena',
    developer: 'Com2uS',
    releaseDate: '2014.06',
    eraId: 'era1',
    eraLabel: '第一阶段 · 原型祖师爷',
    versionNote: '神秘书 0.5% / 刻印3选1指定 600抽口径',
    subVariants: [
      {
        label: '神秘召唤书 / 红水召唤（任意胎五）',
        period: '2014 – 2026（基础通用池）',
        baseRate: '原生态5星 0.5%',
        pityRule: '纯伯努利无软硬保底；后期靠「辉煌的祝福」（重复分解换2选1）与周年「超越召唤书」缓释',
        expectedUpPulls: '任一胎五 200 抽',
        expectedRmb648: '常规648红水 ≈ ¥2,946（活动大礼包折合 ¥1,800–2,200）',
        note: '抽卡不歪单卡即可毕业，但无抽数保底计数器，连续300–500抽不出金属常态',
      },
      {
        label: '刻印召唤 / 召唤石（指定单只胎五）',
        period: '每周轮换 3 只胎五（本表主行指定口径）',
        baseRate: '总胎五 0.5%（单只占 1/3 ≈ 0.167%）',
        pityRule: '无保底与定轨；仅将池子缩小到本周轮换的 3 只胎五（其余全为四星/三星）',
        expectedUpPulls: '指定单只胎五 600 抽',
        expectedRmb648: '纯红水 ≈ ¥8,838（实际靠每周公会战/爬塔免费存石）',
        note: '是零氪/老玩家狙击特定人权三系胎五的核心方式，新魔灵实装期另有SP微幅加权',
      },
      {
        label: '光与暗召唤书（光暗胎五 L&D）',
        period: '独立高稀有稀缺池（2014–2026）',
        baseRate: '光暗胎五 0.35%（光暗胎四 6.0%）',
        pityRule: '完全无保底无祝福；光暗召唤书产出极稀缺（零氪月均仅约 3–5 张）',
        expectedUpPulls: '任一光暗胎五 ≈ 286 张光暗卷',
        expectedRmb648: '纯礼包折算 ¥15,000–35,000+（重氪溢价核心）',
        note: '直接启发了日后抽卡游戏中“极稀有暗池/顶奢身份象征”的商业化分层',
      },
    ],
    rarityLabel: '原生态5星 (胎五)',
    baseRatePct: 0.5,
    consolidatedRatePct: 0.5,
    pityType: '无保底/后补天井',
    softPityRule: '完全无抽数保底与概率递增软保底（每抽独立 0.5%）；后期仅通过“超越召唤书（必出胎五）”及“辉煌的祝福（2选1防重复）”兜底',
    hardPityPulls: null,
    upMechanism: '无传统单UP大保底概念：神秘书出任一胎五期望 200 抽；每周轮换“刻印召唤”含 3 只胎五（指定单只期望 600 抽）；重复胎五可分解换祝福',
    pityCarryOver: false,
    carryOverNote: '无保底计数器可继承；“辉煌的祝福”状态保留至下一次抽出胎五触发二选一后消耗',
    hasWeaponPool: false,
    weaponPoolSummary: '无武器池（全套“6件套符文+神器”通过巨人/龙/死亡地下城体力刷取，《阴阳师》御魂系统的直接原型）',
    weaponHardPity: null,
    weaponUpRate: '不适用（符文刷本）',
    expectedSingleGoldPulls: 200,
    expectedUpCharPulls: 600,
    expectedZeroPlusOnePulls: 600,
    worstCaseUpPulls: null,
    currencyName: '红水晶 / 神秘召唤书（750红水=11抽）',
    costPerPullCurrency: 68.18,
    standard648Pulls: 44.0,
    firstTopUp648Pulls: 65.0,
    rmbPerPullDirect: 19.5,
    rmbPerPull648: 14.73,
    rmbPerPullFirst648: 9.97,
    expectedUpRmb648: 8838,
    expected01Rmb648: 8838,
    freePullsWeekly: 21.0,
    freePullsMonthly: 90,
    monthlyPassBonusPulls: 15.0,
    freeIncomeSummary: '现行十年改版后双百层塔(N/H)+地下城掉落+公会战+活动，活跃零氪月均神秘书+红水折合约80–100抽（2014早期仅约25–35抽）',
    bannerCycle: '刻印每周 7 天轮换 · 新魔灵约 60–90 天一批',
    bannerCycleDays: 75,
    bannerCycleShortLabel: '75天/批新胎五',
    newCharPace: '每 2–3 个月实装 1 组（三系+光暗共5只）新魔灵',
    poolClassification: '全角色进常驻(延迟入池)',
    limitedFrequency: '本体魔灵全员永不绝版；IP联动期限定角色会在联动结束后转为原创同名常驻魔灵',
    standardEntryRule: '所有非联动三系/光暗新魔灵自实装首日起即直接进入常驻神秘/属性/光暗召唤池',
    mechanismHighlights: [
      '作为“无保底纯随机 + 刷本符文 + 每周恶魔怪”的祖师爷母版，其地下城符文与恶魔怪体系直接被《阴阳师》改造为御魂与黑蛋。',
      '神秘书 0.5% 与光暗书 0.35% 完全无抽数保底，后期靠高额日常送抽（月均约 90 抽）、“辉煌的祝福”2选1及周年超越卷缓解非酋方差。',
      '全角色首日起即入常驻且无绝版限定卡池，长线玩家靠每周刻印 3 选 1 轮换与高频活动囤卷也能逐步集齐主流三系胎五。',
    ],
    dupeMechanism: '恶魔怪替代技能升级（抽卡仅需1张本体）',
    maxTotalCopies: 1,
    dupeSummary: '满技能需升级约 10–15 次，但可用每周荣誉商店免费兑换的“恶魔怪”100%替代，抽卡只需 1 张本体；重复胎五可分解换祝福或光暗卷',
    maxDupeSpecLabel: '1张本体（恶魔怪替）',
    expectedMaxCharPulls: 600,
    expectedMaxWeaponPulls: 0,
    maxDupeNote: '恶魔怪免费升满技能，抽卡仅需1张本体；主行按刻印指定单只600抽计（任一胎五200抽），无武器池',
    historicalRole: '2014年开创“三系+光暗双轨、0.5%纯随机、刷本符文+每周恶魔怪”的商业母版，直接孵化了《阴阳师》等一代国产卡牌架构。',
    curve: {
      baseRate: 0.005,
      softPityStart: 0,
      softPityStep: 0,
      hardPity: 0,
      upWinRate: 0.333,
      guaranteeAfterLoss: false,
    },
  },
  {
    id: 'onmyoji',
    name: '阴阳师',
    englishName: 'Onmyoji',
    developer: '网易游戏',
    releaseDate: '2016.09',
    eraId: 'era1',
    eraLabel: '第一阶段 · 混沌初兴',
    versionNote: '现行旭华/瑶归·真全图鉴口径 (2023–2026)',
    subVariants: [
      {
        label: '2016–2017 早期纯池无保底期',
        period: '2016.09 – 2017末',
        baseRate: 'SSR 1.0%（无SP）',
        pityRule: '无任何保底、无定向UP、无心缘与未收录，全凭独立概率拼脸',
        expectedUpPulls: '任一SSR 100抽 · 指定SSR 500–1000+抽',
        expectedRmb648: '¥1,000（任意）～ ¥10,000+（强捞指定）',
        note: '“非酋成就”与初始号黑产的诞生期，沉船风险极高',
      },
      {
        label: '2018–2022 三次2.5倍UP + 心缘期',
        period: '2018 – 2022',
        baseRate: 'SSR 1.0% + SP 0.25%',
        pityRule: '3次2.5倍概率UP + 首次未收录 + 真全图鉴定向阶梯UP（500/700抽兜底）+ 心缘积分',
        expectedUpPulls: '全图鉴 120–160 抽 · 非全图鉴 300–400 抽',
        expectedRmb648: '¥1,200–1,600（全图） / ¥3,000–4,000（非全图）',
        note: '确立“全图鉴特权”生态，真全图与断图鉴体验开始剧烈分化',
      },
      {
        label: '2023–2026 现行旭华/瑶归 · 真全图鉴',
        period: '2023 – 2026（本表主行口径）',
        baseRate: 'SP/SSR 1.25%（出金初始10%为当期UP）',
        pityRule: '旭华(新)/瑶归(旧)双池共享抽数；60抽必出随机SP/SSR；40抽额外送随机金；新式神450抽硬保底',
        expectedUpPulls: '约 135–165 抽（基准取 145 抽）',
        expectedRmb648: '约 ¥1,450（最坏450抽封顶 ¥4,500）',
        note: '达成SSR全集赏即可享受10%初始定向与450抽封顶，是《阴阳师》稳态核心受众口径',
      },
      {
        label: '2023–2026 现行旭华/瑶归 · 非全图鉴',
        period: '2023 – 2026（未达成SSR全集赏）',
        baseRate: 'SP/SSR 1.25%（出金初始仅3%为当期UP）',
        pityRule: '同样享有60抽随机SP/SSR小保底与40抽赠金，但当期新式神硬保底高达800抽',
        expectedUpPulls: '约 320–420 抽（中位数约 360 抽）',
        expectedRmb648: '约 ¥3,600（最坏800抽封顶 ¥8,000）',
        note: '无SSR全集赏的新手或断图鉴玩家沉船成本极高，需靠心缘/活动拼碎补充',
      },
    ],
    rarityLabel: 'SSR / SP',
    baseRatePct: 1.0,
    consolidatedRatePct: 1.25,
    pityType: '双轨保底',
    softPityRule: '【现行旭华/瑶归双池(2023–2026)】60抽必出随机SP/SSR小保底 + 40抽额外赠随机金；定向UP随抽数阶梯递增（真全图10%起/非全图3%起）。【2016早期】完全无保底',
    hardPityPulls: 450,
    upMechanism: '主行按【现行全图鉴】计：初始10%定向，450抽必出当期UP（期望约145抽）；若为【现行非全图鉴】则初始仅3%，硬保底800抽（期望约360抽）；【2018–2022中期】为3次2.5倍UP+500/700兜底',
    pityCarryOver: false,
    carryOverNote: '旭华/瑶归两池共享当期抽数，但活动结束保底清零；心缘积分长期保留兑换往期',
    hasWeaponPool: false,
    weaponPoolSummary: '无武器池（御魂系统完全通过副本刷取与金币强化，不进抽卡池）',
    weaponHardPity: null,
    weaponUpRate: '不适用',
    expectedSingleGoldPulls: 45,
    expectedUpCharPulls: 145,
    expectedZeroPlusOnePulls: 145,
    worstCaseUpPulls: 450,
    currencyName: '勾玉 / 神秘的符咒',
    costPerPullCurrency: 100,
    standard648Pulls: 64.8,
    firstTopUp648Pulls: 64.8,
    rmbPerPullDirect: 10.0,
    rmbPerPull648: 10.0,
    rmbPerPullFirst648: 10.0,
    expectedUpRmb648: 1450,
    expected01Rmb648: 1450,
    freePullsWeekly: 10.0,
    freePullsMonthly: 42,
    monthlyPassBonusPulls: 11.0,
    freeIncomeSummary: '结界卡寄养+斗技+地域鬼王+版本活动商店搬空，月均约35–50抽（高肝度寮生态可达更高）',
    bannerCycle: '约 28–35 天一期（新式神周期）',
    bannerCycleDays: 32,
    bannerCycleShortLabel: '32天/新式神',
    newCharPace: '每 3–5 周 1 名新 SSR/SP',
    poolClassification: '全角色进常驻(延迟入池)',
    limitedFrequency: '本体式神均不绝版；联动限定角色约每年 1–2 次',
    standardEntryRule: '非联动新SSR/SP在当期召唤活动结束后立即进入常驻神秘召唤池（旭华/瑶归按年份分流）',
    mechanismHighlights: [
      '历经三代剧变：2016无保底纯池 → 2018–2022三次2.5倍UP+心缘 → 2023至今“旭华/瑶归双池+60抽随机保底+450/800定向上限”。',
      '全图鉴（SSR全集赏）与非全图鉴体验呈断层式分化：真全图期望仅约145抽（450上限），非全图高达360抽（800上限）。',
      '非联动新式神全员进常驻，配合祈愿碎片（一天1片）机制，老玩家可通过社交生态实现极低氪维持全图鉴。',
      '在总出率（1%/0.25%）合规框架下，通过池内不等权、回流保护与御魂多层随机权重构成了玩家体感上的“锁卡与仓检”生态。',
    ],
    dupeMechanism: '技能升级+多号机（黑蛋可替代）',
    maxTotalCopies: 1,
    dupeSummary: '无传统命座锁；满技能需1+11次升级，但99%可用免费“黑蛋（御行达摩）”替代，抽卡仅需 1 张本体（极少数速刷/斗技需二号机）',
    maxDupeSpecLabel: '1张本体（黑蛋替）',
    expectedMaxCharPulls: 145,
    expectedMaxWeaponPulls: 0,
    maxDupeNote: '黑蛋100%免费替代技能升级，抽卡仅需1张本体；无武器池',
    historicalRole: '中国二次元手游抽卡机制的活化石，完整经历了从“无保底纯随机”到“全图鉴分层阶梯保底”的十年演进。',
    curve: {
      baseRate: 0.0125,
      softPityStart: 45,
      softPityStep: 0.02,
      hardPity: 60,
      upWinRate: 0.35,
      guaranteeAfterLoss: false,
      singleCycleCap: 450,
    },
  },
  {
    id: 'fgo',
    name: 'Fate/Grand Order',
    englishName: 'Fate/Grand Order (CN)',
    developer: 'TYPE-MOON / Aniplex',
    releaseDate: '2016.10',
    eraId: 'era1',
    eraLabel: '第一阶段 · 混沌初兴',
    versionNote: '2022后330抽天井现行口径',
    subVariants: [
      {
        label: '2016–2021 早期无保底时期',
        period: '2016 – 2021',
        baseRate: '5星从者 0.7%→0.8%',
        pityRule: '完全无任何保底上限，仅纯伯努利独立随机',
        expectedUpPulls: '约 125–204 抽（方差无穷）',
        expectedRmb648: '约 ¥1,320–2,160（沉船无上限）',
        note: '早期单UP率仅0.49%（0.7%×70%），后提升至0.8%固定UP并改为11连',
      },
      {
        label: '2022–2026 330抽一次性天井口径',
        period: '2022 – 2026（本表主行口径）',
        baseRate: '5星从者 0.8%（单UP全占0.8%）',
        pityRule: '同卡池累计330次召唤（300付费次+赠送）必出1名当期UP（仅1次，不继承）',
        expectedUpPulls: '约 116 抽（含330抽截断）',
        expectedRmb648: '约 ¥1,228（330抽天井约 ¥3,495）',
        note: '终结了彻底沉船的可能，但二宝及以上仍无保底',
      },
    ],
    rarityLabel: '5星从者 (SSR)',
    baseRatePct: 0.8,
    consolidatedRatePct: 0.85,
    pityType: '无保底/后补天井',
    softPityRule: '无概率递增软保底机制，每一抽均为独立伯努利试验',
    hardPityPulls: 330,
    upMechanism: '2022年实装“330抽（300次召唤+11连赠送）必得1名当期UP 5星”；早期长达5年半完全无保底',
    pityCarryOver: false,
    carryOverNote: '330抽天井不跨池继承，且单池仅触发1次后失效',
    hasWeaponPool: false,
    weaponPoolSummary: '礼装混池制：5星概念礼装（4.0%）与从者共享卡池，无独立武器池但存在礼装污染',
    weaponHardPity: null,
    weaponUpRate: '混池 4.0%（5星礼装）',
    expectedSingleGoldPulls: 100,
    expectedUpCharPulls: 116,
    expectedZeroPlusOnePulls: 116,
    worstCaseUpPulls: 330,
    currencyName: '圣晶石',
    costPerPullCurrency: 3,
    standard648Pulls: 61.2,
    firstTopUp648Pulls: 61.2,
    rmbPerPullDirect: 15.0,
    rmbPerPull648: 10.59,
    rmbPerPullFirst648: 10.59,
    expectedUpRmb648: 1228,
    expected01Rmb648: 1228,
    freePullsWeekly: 4.5,
    freePullsMonthly: 20,
    monthlyPassBonusPulls: 0,
    freeIncomeSummary: '周常+连登+维护+常规活动折合约15–25抽/月（无月卡体系，主要靠周年等节点暴涨）',
    bannerCycle: '约 14–21 天一期新卡池',
    bannerCycleDays: 18,
    bannerCycleShortLabel: '18天/新卡池',
    newCharPace: '每 2–4 周 1–2 名新从者',
    poolClassification: '全限定体系',
    limitedFrequency: '极高（绝大多数新五星从者均为期间限定）',
    standardEntryRule: '90%以上五星新从者永不进常驻池（或仅进剧情池），只能等待后续复刻池或周年付费福袋',
    mechanismHighlights: [
      '从者与礼装混池且长达5年无保底，“十单沉船”直接推动了玩家对保底透明度的诉求。',
      '零氪日常圣晶石产出在全行业中偏低（约20抽/月），无月卡导致微氪积攒周期极其漫长。',
      '没有数值膨胀绑架与专武强制绑定，1宝（0命）即可完整体验角色剧情与核心技能。',
    ],
    dupeMechanism: '宝具等级（1宝–5宝）',
    maxTotalCopies: 5,
    dupeSummary: '1张本体（1宝）即解锁全部技能与机制；叠至满宝具（5宝）共需 1+4 = 5 张同名从者，主要提升宝具倍率',
    maxDupeSpecLabel: '5宝（5张从者）',
    expectedMaxCharPulls: 616,
    expectedMaxWeaponPulls: 0,
    maxDupeNote: '330天井仅首宝生效(116抽)，第2–5宝无保底按0.8%期望125抽/张计',
    historicalRole: '初代“无保底+全限定+低产出”厨力付费天花板，其高沉船风险成为国产二游改良的反面教材。',
    curve: {
      baseRate: 0.008,
      softPityStart: 0,
      softPityStep: 0,
      hardPity: 330,
      upWinRate: 0.8,
      guaranteeAfterLoss: false,
      singleCycleCap: 330,
    },
  },
  {
    id: 'honkai3',
    name: '崩坏3',
    englishName: 'Honkai Impact 3rd',
    developer: '米哈游',
    releaseDate: '2016.10',
    eraId: 'era1',
    eraLabel: '第一阶段 · 混沌初兴',
    versionNote: '第二部减负后现行口径 (2024–2026)',
    subVariants: [
      {
        label: '第一部传统体系 (2016–2023)',
        period: '2016 – 2023',
        baseRate: 'S级角色 1.5%',
        pityRule: '角色100抽不歪；武器+3圣痕4件套无定轨，每50抽保1未拥有但毕业上限达200抽',
        expectedUpPulls: '单S约58抽 · 毕业套约160–200抽',
        expectedRmb648: '单S约 ¥1,300 · 全毕业约 ¥3,590–4,480',
        note: '圣痕强制抽取导致角色没有全套装备几乎残废，总价极昂贵',
      },
      {
        label: '第二部减负体系 (2024–2026)',
        period: '2024 – 2026（本表主行口径）',
        baseRate: 'S级角色 1.5%',
        pityRule: '角色降至90抽不歪；60抽必出专武；圣痕全部开放免费肝取与锻造',
        expectedUpPulls: '单S约54抽 · 0+1毕业约96抽',
        expectedRmb648: '单S约 ¥1,211 · 0+1约 ¥2,153',
        note: '砍掉圣痕抽卡税，但280水晶单抽（¥22.43/抽）依然是行业最高面值',
      },
    ],
    rarityLabel: 'S级女武神',
    baseRatePct: 1.5,
    consolidatedRatePct: 1.85,
    pityType: '硬保底不歪',
    softPityRule: '第一部100抽硬保底（尾段微幅拉高）；第二部改为90抽硬保底，抽到S级100%为当期UP',
    hardPityPulls: 90,
    upMechanism: '扩充补给一旦出S级即为当期UP，不存在歪常驻机制（第二部90抽上限，第一部为100抽）',
    pityCarryOver: true,
    carryOverNote: '角色扩充池保底次数跨版本完全继承',
    hasWeaponPool: true,
    weaponPoolSummary: '独立精准补给（1把武器+3件圣痕共4部位）：第一部无定轨毕业常需150–200抽；第二部改革为60抽必出专武+圣痕全可锻造',
    weaponHardPity: 60,
    weaponUpRate: '第二部专武60抽100%不歪',
    expectedSingleGoldPulls: 54,
    expectedUpCharPulls: 54,
    expectedZeroPlusOnePulls: 96,
    worstCaseUpPulls: 90,
    currencyName: '水晶',
    costPerPullCurrency: 280,
    standard648Pulls: 28.89,
    firstTopUp648Pulls: 46.29,
    rmbPerPullDirect: 28.0,
    rmbPerPull648: 22.43,
    rmbPerPullFirst648: 14.0,
    expectedUpRmb648: 1211,
    expected01Rmb648: 2153,
    freePullsWeekly: 5.5,
    freePullsMonthly: 24,
    monthlyPassBonusPulls: 11.8,
    freeIncomeSummary: '苦痛/红莲深渊+记忆战场+往世乐土周常+版本活动，月均约20–28抽水晶（折合每版本35–45抽）',
    bannerCycle: '42 天一版本（部分版本35–49天）',
    bannerCycleDays: 42,
    bannerCycleShortLabel: '42天/版本单S',
    newCharPace: '每版本 1 名新 S 级角色',
    poolClassification: '全限定体系',
    limitedFrequency: '极高（几乎每个大版本均推出 1 名限定 S 级女武神）',
    standardEntryRule: '新S级基本不进入传统常驻家园池；通常在上线约1.5–2年后下放至作战凭证或战场宝库肝取',
    mechanismHighlights: [
      '单抽280水晶折合常规648约22.43元/抽，创下主流二游单抽人民币绝对价格巅峰。',
      '率先确立“角色池出S必不歪 + 保底跨池继承”，但第一部“武器+三圣痕”四件套毕业压力极重。',
      '2024年第二部彻底减负：角色90抽不歪、专武60抽不歪、圣痕可肝可换，完成自我革命。',
    ],
    dupeMechanism: '碎片升阶（S→SS→SSS）+ 同调Ⅲ',
    maxTotalCopies: 7,
    dupeSummary: '第二部初始S升SSS共需300碎片（1张本体+6张重复返50碎=7张）；专武满同调Ⅲ需 3 把（第一部部分老角色另计）',
    maxDupeSpecLabel: 'SSS+同调Ⅲ（7张+3武）',
    expectedMaxCharPulls: 378,
    expectedMaxWeaponPulls: 126,
    maxDupeNote: '7张角色(7×54抽) + 3把同调Ⅲ专武(3×42抽)，受280水高单价影响RMB飙升',
    historicalRole: '米哈游商业化实验室，其高单价、继承制与装备拆分经验直接孕育了后来的《原神》体系。',
    curve: {
      baseRate: 0.015,
      softPityStart: 75,
      softPityStep: 0.04,
      hardPity: 90,
      upWinRate: 1.0,
      guaranteeAfterLoss: false,
    },
  },
  {
    id: 'azurlane',
    name: '碧蓝航线',
    englishName: 'Azur Lane',
    developer: '蛮啾网络 / 勇仕网络',
    releaseDate: '2017.05',
    eraId: 'era1',
    eraLabel: '第一阶段 · 混沌初兴',
    versionNote: 'UR彩船200抽天井现行口径（详见第五卷：建造与皮肤系专题）',
    rarityLabel: 'UR彩船 / SSR金船',
    baseRatePct: 1.2,
    consolidatedRatePct: 7.0,
    pityType: '硬保底不歪',
    softPityRule: '无软保底；SSR基础高达7%（UP 2%），UR彩船基础1.2%',
    hardPityPulls: 200,
    upMechanism: '大型UR活动每累计建造200次直接赠送1艘当期UR（最多领4次）；日常SSR无保底但出率极高',
    pityCarryOver: false,
    carryOverNote: '200抽UR天井仅限当期活动池，不跨池继承',
    hasWeaponPool: false,
    weaponPoolSummary: '无武器抽卡池（装备通过科研图纸、箱子及活动图免费打捞合成）',
    weaponHardPity: null,
    weaponUpRate: '不适用',
    expectedSingleGoldPulls: 14.3,
    expectedUpCharPulls: 78,
    expectedZeroPlusOnePulls: 78,
    worstCaseUpPulls: 200,
    currencyName: '心智魔方（2个/抽）',
    costPerPullCurrency: 2,
    standard648Pulls: 148.0,
    firstTopUp648Pulls: 237.0,
    rmbPerPullDirect: 6.0,
    rmbPerPull648: 4.38,
    rmbPerPullFirst648: 2.73,
    expectedUpRmb648: 342,
    expected01Rmb648: 342,
    freePullsWeekly: 18.0,
    freePullsMonthly: 78,
    monthlyPassBonusPulls: 15.0,
    freeIncomeSummary: '每日建造+军事委托+周常任务产出极高，零氪月均稳定50–80+抽魔方，轻松实现零氪全图鉴',
    bannerCycle: '约 14–28 天一期活动池',
    bannerCycleDays: 90,
    bannerCycleShortLabel: '90天/UR季池',
    newCharPace: '每季度 1 期 UR 大活动（3–5艘新船）',
    poolClassification: '常驻为主(活动后入驻)',
    limitedFrequency: '每年固定 4 期限定彩船（UR）大活动；其余多为常规SSR过渡池',
    standardEntryRule: '非联动活动限定船在经历1次复刻后（约 1–1.5 年）直接并入常驻建造池或勋章商店',
    mechanismHighlights: [
      '极其罕见的“高免费抽卡产出 + 7%超高爆率 + 皮肤外观付费”模式，抽卡几乎不设付费门槛。',
      'UR彩船期望约78抽，单靠1个月免费积攒的78抽即可基本覆盖，真实消费重心集中在L2D皮肤。',
      '蛮啾网络在该作积累的“低抽卡摩擦”口碑，也延续到了2026年《蓝色星原》的不歪机制设计中。',
    ],
    dupeMechanism: '星级突破（布里100%可替代）',
    maxTotalCopies: 5,
    dupeSummary: '满破共需 1+4 = 5 张，但完全可用日常免费获取的“金布里/彩布里”替代，抽卡仅需 1 张本体即可毕业',
    maxDupeSpecLabel: '1张本体（布里满破）',
    expectedMaxCharPulls: 78,
    expectedMaxWeaponPulls: 0,
    maxDupeNote: '彩布里100%免费替代突破，无需在卡池重复抽取；无武器池',
    historicalRole: '第一卷中作为“反传统抽卡”的对比样本保留，完整谱系（舰C/战少R/少前/碧蓝/Last Origin/尘白）已单列至第五卷。',
    curve: {
      baseRate: 0.012,
      softPityStart: 0,
      softPityStep: 0,
      hardPity: 200,
      upWinRate: 1.0,
      guaranteeAfterLoss: false,
    },
  },
  {
    id: 'arknights',
    name: '明日方舟',
    englishName: 'Arknights',
    developer: '鹰角网络',
    releaseDate: '2019.05',
    eraId: 'era2',
    eraLabel: '第二阶段 · 软保底觉醒',
    versionNote: '含150抽单UP保底现行口径',
    rarityLabel: '6星干员',
    baseRatePct: 2.0,
    consolidatedRatePct: 2.89,
    pityType: '递增软保底',
    softPityRule: '前50抽恒定2%；第51抽起每抽+2%线性递增（第99抽达100%），连续出货方差极小',
    hardPityPulls: 99,
    upMechanism: '标准单UP占6星出率50%（后期新增150抽未中则下次必中UP）；限定双UP各占35%并设300抽直接兑换“井”',
    pityCarryOver: true,
    carryOverNote: '标准寻访50抽水位跨池继承；限定池水位独立且300井当期清零',
    hasWeaponPool: false,
    weaponPoolSummary: '无武器池（干员模组与技能专精完全消耗游戏内可刷资源，无额外付费卡池）',
    weaponHardPity: null,
    weaponUpRate: '不适用',
    expectedSingleGoldPulls: 34.6,
    expectedUpCharPulls: 61,
    expectedZeroPlusOnePulls: 61,
    worstCaseUpPulls: 300,
    currencyName: '合成玉（600/抽）',
    costPerPullCurrency: 600,
    standard648Pulls: 55.5,
    firstTopUp648Pulls: 78.0,
    rmbPerPullDirect: 16.0,
    rmbPerPull648: 11.68,
    rmbPerPullFirst648: 8.31,
    expectedUpRmb648: 712,
    expected01Rmb648: 712,
    freePullsWeekly: 14.0,
    freePullsMonthly: 60,
    monthlyPassBonusPulls: 11.8,
    freeIncomeSummary: '固定日常周常剿灭约30抽/月，加上绿票/黄票兑换与SS活动均摊，年均700+抽（约55–65抽/月）',
    bannerCycle: '常规 14 天一期；大活动 21 天',
    bannerCycleDays: 21,
    bannerCycleShortLabel: '21天/新6星',
    newCharPace: '每月 1–2 名新 6 星干员',
    poolClassification: '双轨(真限定+进常驻)',
    limitedFrequency: '每年固定 4 期真限定（春节/周年/夏活/半周年），其余均为常规进常驻池',
    standardEntryRule: '常规新6星在UP期结束后立即加入常驻池（约1年半后进中坚甄选）；4期真限定永不进常驻',
    mechanismHighlights: [
      '将“51抽+2%线性软保底”推广为全行业常识，任意6星期望仅34.6抽，月均60抽免费产出基本够吃下常规单UP。',
      '清晰划分“常规进常驻池”与“年均4次真限定”，既维持日常流水又避免所有角色绝版引发的囤积焦虑。',
      '无武器池且潜能提升极克制，单UP期望仅约61抽（常规直充约712元），零氪与月卡体验极佳。',
    ],
    dupeMechanism: '干员潜能（1潜–6潜）',
    maxTotalCopies: 6,
    dupeSummary: '满潜能（6潜）共需 1+5 = 6 张本体（可用信物替代）；1潜即机制完整，潜能仅微调部署费用与小额数值',
    maxDupeSpecLabel: '6潜（6张干员）',
    expectedMaxCharPulls: 407,
    expectedMaxWeaponPulls: 0,
    maxDupeNote: '单UP首张含150抽防歪(~61抽)，第2–6张按50%跨池大保底(~69.2抽/张)计；无武器池',
    historicalRole: '软保底数学机制的普及者，定义了“高基础率 + 线性爬坡 + 进常驻为主”的高性价比二游标杆。',
    curve: {
      baseRate: 0.02,
      softPityStart: 51,
      softPityStep: 0.02,
      hardPity: 99,
      upWinRate: 0.5,
      guaranteeAfterLoss: true,
    },
  },
  {
    id: 'pgr',
    name: '战双帕弥什',
    englishName: 'Punishing: Gray Raven',
    developer: '库洛游戏',
    releaseDate: '2019.12',
    eraId: 'era2',
    eraLabel: '第二阶段 · 软保底觉醒',
    versionNote: '60抽主题不歪池现行口径',
    rarityLabel: 'S级构造体',
    baseRatePct: 0.5,
    consolidatedRatePct: 1.9,
    pityType: '双轨保底',
    softPityRule: '主题池基础0.5%无软保底爬坡，到60抽直接触发硬保底；命运池基础1.5%但硬保底在80–100抽浮动',
    hardPityPulls: 60,
    upMechanism: '主题池60抽内出S级100%为当期UP（完全不歪）；部分版本另设“轮换70%池”',
    pityCarryOver: true,
    carryOverNote: '主题活动池与命运池保底次数各自独立跨版本永久继承',
    hasWeaponPool: true,
    weaponPoolSummary: '独立狙击武器池：30抽硬保底，出金时80%为选定专武（基础出率4.0%），且五星武器可直接过渡',
    weaponHardPity: 30,
    weaponUpRate: '30抽保底 · 80% UP',
    expectedSingleGoldPulls: 52.6,
    expectedUpCharPulls: 52.6,
    expectedZeroPlusOnePulls: 75,
    worstCaseUpPulls: 60,
    currencyName: '黑卡（250/抽）',
    costPerPullCurrency: 250,
    standard648Pulls: 25.92,
    firstTopUp648Pulls: 51.84,
    rmbPerPullDirect: 25.0,
    rmbPerPull648: 25.0,
    rmbPerPullFirst648: 12.5,
    expectedUpRmb648: 1315,
    expected01Rmb648: 1875,
    freePullsWeekly: 11.0,
    freePullsMonthly: 48,
    monthlyPassBonusPulls: 13.2,
    freeIncomeSummary: '战区+囚笼周常+版本活动，每个42天版本零氪稳定白嫖约60–68抽（足够全勤拿满每期新S级）',
    bannerCycle: '约 42 天（6周）一版本',
    bannerCycleDays: 42,
    bannerCycleShortLabel: '42天/版本单S',
    newCharPace: '每版本 1 名新 S 级（偶有免费S/A级交替）',
    poolClassification: '全角色进常驻(延迟入池)',
    limitedFrequency: '本体S级全部限时UP后进常驻；仅联动角色（尼尔等）为真限定',
    standardEntryRule: '常规新S级角色在当期版本结束并间隔约 2 个版本（约 84 天）后正式加入基准研发常驻池',
    mechanismHighlights: [
      '“60抽100%不歪 + 每版本免费产出约60+抽”构成完美闭环，零氪全勤党可实现本体角色全图鉴。',
      '虽单抽面值高达25元，但超低硬保底+30抽专武+新S延迟2版本进常驻，大幅降低了长期补票难度。',
      '“命运池”允许风险偏好玩家用80–100抽浮动上限换取3倍基础出率(1.5%)，是罕见的概率博弈设计。',
    ],
    dupeMechanism: '碎片升阶（S→SS→SSS→SSS+）',
    maxTotalCopies: 11,
    dupeSummary: 'S→SS（囚笼可白嫖1张量）→SSS（约+3张）→SSS+（约+6张），纯抽拉满SSS+需约 10–11 张本体；专武共鸣需另+3把',
    maxDupeSpecLabel: 'SSS++共鸣（10抽+4武）',
    expectedMaxCharPulls: 526,
    expectedMaxWeaponPulls: 72,
    maxDupeNote: '扣除囚笼白嫖1张SS后需抽10张(526抽) + 1把专武与3把6星共鸣武器(约72抽)',
    historicalRole: '3D动作二游“低保底不歪 + 产出覆盖保底”先驱，奠定了库洛系产品对玩家让利的口碑基石。',
    curve: {
      baseRate: 0.005,
      softPityStart: 0,
      softPityStep: 0,
      hardPity: 60,
      upWinRate: 1.0,
      guaranteeAfterLoss: false,
    },
  },
  {
    id: 'genshin',
    name: '原神',
    englishName: 'Genshin Impact',
    developer: '米哈游',
    releaseDate: '2020.09',
    eraId: 'era3',
    eraLabel: '第三阶段 · 米池标准化',
    versionNote: '5.0捕获明光与1命定值口径 (2024–2026)',
    subVariants: [
      {
        label: '1.0–4.8 经典米池期',
        period: '2020.09 – 2024.08',
        baseRate: '5星 0.6%（综合1.6%）',
        pityRule: '角色50%小保底（期望93.5抽）；2.0后武器池2命定值（上限240抽，期望约106抽）',
        expectedUpPulls: '单UP 93.5抽 · 0+1约 200抽',
        expectedRmb648: '单UP ¥1,200 · 0+1约 ¥2,566',
        note: '1.0开服武器池甚至完全没有定轨机制（可无限歪另一把）',
      },
      {
        label: '5.0+ 捕获明光与1命定值期',
        period: '2024.08 – 2026（本表主行口径）',
        baseRate: '5星 0.6%（捕获明光后综合UP约55%）',
        pityRule: '连续歪2–3次后触发捕获明光必中UP；武器池改为1命定值（上限160抽，期望约84抽）',
        expectedUpPulls: '单UP 90.3抽 · 0+1约 174抽',
        expectedRmb648: '单UP ¥1,159 · 0+1约 ¥2,232',
        note: '防连歪与减定轨使0+1成本下降约330元',
      },
    ],
    rarityLabel: '5星角色',
    baseRatePct: 0.6,
    consolidatedRatePct: 1.6,
    pityType: '标准大小保底',
    softPityRule: '1–73抽恒定0.6%；第74抽起每抽+6%陡峭爬坡，77抽单抽概率已达24.6%，极少触及90抽',
    hardPityPulls: 90,
    upMechanism: '90抽小保底50%为当期UP；歪常驻后下个5星100%必中（180抽大保底）。5.0版本实装“捕获明光”防连歪，综合UP胜率升至约55%',
    pityCarryOver: true,
    carryOverNote: '角色池大小保底及水位跨卡池永久继承；武器定轨命定值不继承',
    hasWeaponPool: true,
    weaponPoolSummary: '神铸赋形双UP池：80抽硬保底(63抽软保底)，75%为双UP武器之一；早期2命定值最多240抽，5.0改为1命定值最多160抽',
    weaponHardPity: 80,
    weaponUpRate: '双UP 75% · 1命定值(上限160抽)',
    expectedSingleGoldPulls: 62.3,
    expectedUpCharPulls: 90.3,
    expectedZeroPlusOnePulls: 174,
    worstCaseUpPulls: 180,
    currencyName: '原石（160/抽）',
    costPerPullCurrency: 160,
    standard648Pulls: 50.5,
    firstTopUp648Pulls: 81.0,
    rmbPerPullDirect: 16.0,
    rmbPerPull648: 12.83,
    rmbPerPullFirst648: 8.0,
    expectedUpRmb648: 1159,
    expected01Rmb648: 2232,
    freePullsWeekly: 10.5,
    freePullsMonthly: 46,
    monthlyPassBonusPulls: 18.75,
    freeIncomeSummary: '无新图版本约60–75抽/42天，大地图/海岛版本90–110+抽，全年均摊约45–48抽/月',
    bannerCycle: '42 天一版本 · 上下半各 21 天',
    bannerCycleDays: 28,
    bannerCycleShortLabel: '28天/均摊新UP',
    newCharPace: '每版本 1–2 名新 5 星角色',
    poolClassification: '全限定体系',
    limitedFrequency: '几乎全员真限定（开服至今仅极少数如提纳里/迪希雅等转入常驻）',
    standardEntryRule: '95%以上新5星永不进常驻池，仅能通过限定复刻池或集录祈愿（混池）获取',
    mechanismHighlights: [
      '确立了统治行业数年的“标准米池”数学模具：0.6%基础率 + 74抽+6%软保底 + 50%大小保底。',
      '确立“42天一版本 + 全员限定永不进常驻 + 46抽/月产出”的资源紧缺模型，零氪约需2个月攒够1个单UP期望。',
      '早期武器池“双UP+2命定值(最高240抽)”饱受争议，历经两次改革后于5.0降至1命定值（160抽封顶）。',
    ],
    dupeMechanism: '命之座（0–6命）+ 精炼（1–5精）',
    maxTotalCopies: 7,
    dupeSummary: '经典“1+6”命座结构：满命需 7 张同名角色，满精专武需 5 把（俗称6+5共12金）；部分角色关键机制锁在1–2命',
    maxDupeSpecLabel: '6+5（7张+5精武）',
    expectedMaxCharPulls: 632,
    expectedMaxWeaponPulls: 419,
    maxDupeNote: '按5.0捕获明光(7×90.3=632抽) + 1命定值精5专武(5×83.7=419抽)计',
    historicalRole: '工业化二游商业模型的绝对分水岭，“米池”与“42天全限定周期”成为此后3D二游的通用参照系。',
    curve: {
      baseRate: 0.006,
      softPityStart: 74,
      softPityStep: 0.06,
      hardPity: 90,
      upWinRate: 0.55,
      guaranteeAfterLoss: true,
    },
  },
  {
    id: 'hsr',
    name: '崩坏：星穹铁道',
    englishName: 'Honkai: Star Rail',
    developer: '米哈游',
    releaseDate: '2023.04',
    eraId: 'era3',
    eraLabel: '第三阶段 · 米池标准化',
    versionNote: '现行标准口径 (2023–2026)',
    rarityLabel: '5星角色',
    baseRatePct: 0.6,
    consolidatedRatePct: 1.6,
    pityType: '标准大小保底',
    softPityRule: '角色池74抽起+6%软保底；光锥池66抽起+7%软保底，曲线几乎复刻标准米池',
    hardPityPulls: 90,
    upMechanism: '角色池90抽50%大小保底（180抽必出，跨池继承）；光锥池大幅优化为单UP 75%胜率（160抽大保底）',
    pityCarryOver: true,
    carryOverNote: '角色池与光锥池的大小保底及抽数水位均跨卡池永久继承',
    hasWeaponPool: true,
    weaponPoolSummary: '光锥活动跃迁：基础0.8%，80抽硬保底，单UP光锥胜率75%（歪后必中且大保底可继承至下期）',
    weaponHardPity: 80,
    weaponUpRate: '单UP 75% · 大保底继承',
    expectedSingleGoldPulls: 62.3,
    expectedUpCharPulls: 93.5,
    expectedZeroPlusOnePulls: 162,
    worstCaseUpPulls: 180,
    currencyName: '星琼（160/抽）',
    costPerPullCurrency: 160,
    standard648Pulls: 50.5,
    firstTopUp648Pulls: 81.0,
    rmbPerPullDirect: 16.0,
    rmbPerPull648: 12.83,
    rmbPerPullFirst648: 8.0,
    expectedUpRmb648: 1200,
    expected01Rmb648: 2078,
    freePullsWeekly: 13.0,
    freePullsMonthly: 56,
    monthlyPassBonusPulls: 18.75,
    freeIncomeSummary: '三大深渊轮换+模拟宇宙周常+版本活动，常态版本约80–95抽/42天，月均约55–62抽',
    bannerCycle: '42 天一版本 · 上下半各 21 天',
    bannerCycleDays: 21,
    bannerCycleShortLabel: '21天/半期新UP',
    newCharPace: '每版本固定 2 名新 5 星（高频双UP）',
    poolClassification: '全限定体系',
    limitedFrequency: '极高（几乎每6周版本固定推出2名新限定5星，极少纯复刻长草）',
    standardEntryRule: '常规新限定5星永不进传统常驻跃迁池（部分极早期老限定于后续周年商店/特定渠道返场）',
    mechanismHighlights: [
      '虽将免费产出提升至约56抽/月且光锥池改为75%单UP，但每版本固定2个新限定5星导致收集缺口依然较大。',
      '0+1综合期望从《原神》早期的约200抽降至162抽，使“月卡党规划0+1主力”成为常态策略。',
      '高频新角色轮换配合强机制专武，放大了玩家在“抽新不抽旧”下的资源规划焦虑。',
    ],
    dupeMechanism: '星魂（0–6魂）+ 叠影（1–5叠）',
    maxTotalCopies: 7,
    dupeSummary: '沿用“1+6”星魂结构：满魂需 7 张同名角色，满叠光锥需 5 张（6+5共12金）；主流强度停手点多在0+1或2+1',
    maxDupeSpecLabel: '6+5（7张+5光锥）',
    expectedMaxCharPulls: 655,
    expectedMaxWeaponPulls: 343,
    maxDupeNote: '7张角色(7×93.5=655抽) + 75%单UP满叠光锥(5×68.5=343抽)',
    historicalRole: '“高产出+高频双限定”改良米池模板，确立了75%单UP武器池在2023–2024年的过渡标准。',
    curve: {
      baseRate: 0.006,
      softPityStart: 74,
      softPityStep: 0.06,
      hardPity: 90,
      upWinRate: 0.5,
      guaranteeAfterLoss: true,
    },
  },
  {
    id: 'r1999',
    name: '重返未来：1999',
    englishName: 'Reverse: 1999',
    developer: '深蓝互动',
    releaseDate: '2023.05',
    eraId: 'era3',
    eraLabel: '第三阶段 · 米池标准化',
    versionNote: '常规UP池现行口径 (2023–2026)',
    rarityLabel: '6星角色',
    baseRatePct: 1.5,
    consolidatedRatePct: 2.36,
    pityType: '标准大小保底',
    softPityRule: '前59抽恒定1.5%；第60抽起每抽+2.5%软保底递增，第70抽硬保底必出6星',
    hardPityPulls: 70,
    upMechanism: '70抽小保底50%概率为当期UP；歪常驻后下个6星必为当期UP（140抽硬上限）',
    pityCarryOver: true,
    carryOverNote: '常规UP池70抽大小保底跨池继承；真限定池200抽可额外兑换塑造',
    hasWeaponPool: false,
    weaponPoolSummary: '无武器抽卡池（“心相”系统通过免费日常副本与商店兑换获取，零抽卡负担）',
    weaponHardPity: null,
    weaponUpRate: '不适用',
    expectedSingleGoldPulls: 42.4,
    expectedUpCharPulls: 63.6,
    expectedZeroPlusOnePulls: 63.6,
    worstCaseUpPulls: 140,
    currencyName: '纯雨滴（180/抽）',
    costPerPullCurrency: 180,
    standard648Pulls: 44.89,
    firstTopUp648Pulls: 72.0,
    rmbPerPullDirect: 18.0,
    rmbPerPull648: 14.44,
    rmbPerPullFirst648: 9.0,
    expectedUpRmb648: 918,
    expected01Rmb648: 918,
    freePullsWeekly: 11.0,
    freePullsMonthly: 48,
    monthlyPassBonusPulls: 16.7,
    freeIncomeSummary: '日常+深眠域+版本活动商店与签到，42天版本约60–75抽，月均约45–52抽',
    bannerCycle: '42 天一版本 · 上下半各 21 天',
    bannerCycleDays: 21,
    bannerCycleShortLabel: '21天/半期新6星',
    newCharPace: '每版本固定 2 名新 6 星',
    poolClassification: '双轨(真限定+进常驻)',
    limitedFrequency: '每年 2–3 名真限定（新春、周年庆、半周年）；其余均为过渡入常驻池',
    standardEntryRule: '常规UP新6星在经过 3 个版本（约 126 天）后自动加入常驻池及歪率池；真限定永不进常驻',
    mechanismHighlights: [
      '保留“3个版本后进常驻”的良性循环，叠加70抽保底与无武器池，使单UP期望仅63.6抽（月均免费产出约1.3个月即可凑齐）。',
      '单抽定价180雨滴（常规14.44元/抽）高于160标准，但凭借1.5%高基础率，总毕业成本反而大幅低于传统米池。',
      '真限定（200抽可兑换塑造）与常规角色进常驻双轨并行，兼顾了庆典营收爆发与平时抽卡松弛感。',
    ],
    dupeMechanism: '角色塑造（0–5塑，无武器叠卡）',
    maxTotalCopies: 6,
    dupeSummary: '满塑造（5塑）共需 1+5 = 6 张同名角色，且无武器池叠卡负担，满配整体成本远低于“6+5”双池游戏',
    maxDupeSpecLabel: '5塑（6张角色）',
    expectedMaxCharPulls: 382,
    expectedMaxWeaponPulls: 0,
    maxDupeNote: '常规UP 6张(6×63.6=382抽)满塑，无武器叠卡；真限定池200抽再赠1塑更省',
    historicalRole: '“米池时代”卡牌二游的优雅变体，展示出不绑架武器池与延迟进常驻的平衡之道。',
    curve: {
      baseRate: 0.015,
      softPityStart: 60,
      softPityStep: 0.025,
      hardPity: 70,
      upWinRate: 0.5,
      guaranteeAfterLoss: true,
    },
  },
  {
    id: 'wuwa',
    name: '鸣潮',
    englishName: 'Wuthering Waves',
    developer: '库洛游戏',
    releaseDate: '2024.05',
    eraId: 'era4',
    eraLabel: '第四阶段 · 降负与不歪纪元',
    versionNote: '现行标准口径 (2024–2026)',
    rarityLabel: '5星共鸣者',
    baseRatePct: 0.8,
    consolidatedRatePct: 1.85,
    pityType: '标准大小保底',
    softPityRule: '角色与武器均为66抽起软保底递增，80抽硬保底（较传统90抽缩短10抽）',
    hardPityPulls: 80,
    upMechanism: '角色池80抽小保底50%UP（160抽大保底继承），但副产物“余波珊瑚”可直接兑换当期UP角色2个共鸣链（命座）',
    pityCarryOver: true,
    carryOverNote: '角色池与武器池保底次数均跨期永久继承',
    hasWeaponPool: true,
    weaponPoolSummary: '限定武器池80抽硬保底 100%必出当期专武（完全不歪！），基础概率0.8%，66抽软保底',
    weaponHardPity: 80,
    weaponUpRate: '100% 不歪（80抽必中）',
    expectedSingleGoldPulls: 54.5,
    expectedUpCharPulls: 81.8,
    expectedZeroPlusOnePulls: 136.3,
    worstCaseUpPulls: 160,
    currencyName: '星声（160/抽）',
    costPerPullCurrency: 160,
    standard648Pulls: 50.5,
    firstTopUp648Pulls: 81.0,
    rmbPerPullDirect: 16.0,
    rmbPerPull648: 12.83,
    rmbPerPullFirst648: 8.0,
    expectedUpRmb648: 1049,
    expected01Rmb648: 1749,
    freePullsWeekly: 13.5,
    freePullsMonthly: 58,
    monthlyPassBonusPulls: 18.75,
    freeIncomeSummary: '深塔+海墟+日常+珊瑚商店兑换+活动，常态42天版本约75–95抽，大地图版本100–120抽（月均约55–62抽）',
    bannerCycle: '42 天一版本 · 上下半各 21 天',
    bannerCycleDays: 28,
    bannerCycleShortLabel: '28天/均摊新UP',
    newCharPace: '每版本 1–2 名新 5 星共鸣者',
    poolClassification: '全限定体系',
    limitedFrequency: '除开服常驻外，后续新5星共鸣者基本全部为限定角色',
    standardEntryRule: '限定5星共鸣者不加入常驻唤取池，需等待后续复刻卡池抽取',
    mechanismHighlights: [
      '以“限定专武80抽100%不歪”正面击穿传统3D二游武器池痛点，将0+1期望抽数压低至136.3抽（常规约1,749元）。',
      '常态月均约58抽的较高免费产出配合18.75抽小月卡，月卡党每个版本基本可稳保1名新角色。',
      '副产物直接兑换当期UP 2个共鸣链的机制，显著降低了中高氪玩家的补链成本。',
    ],
    dupeMechanism: '共鸣链（0–6链）+ 谐振（1–5阶）',
    maxTotalCopies: 7,
    dupeSummary: '“1+6”共鸣链共需 7 张本体（余波珊瑚可直接换2个命座，实际仅需抽5张）；专武不歪满谐振需 5 把',
    maxDupeSpecLabel: '6+5（5抽+2换+5武）',
    expectedMaxCharPulls: 409,
    expectedMaxWeaponPulls: 273,
    maxDupeNote: '珊瑚商店直换2链仅需抽5张(5×81.8=409抽)，100%不歪专武5把约273抽',
    historicalRole: '2024年掀开“武器不歪+高产出内卷”序幕的关键节点产品，迫使后续新游全面让渡武器池收益。',
    curve: {
      baseRate: 0.008,
      softPityStart: 66,
      softPityStep: 0.055,
      hardPity: 80,
      upWinRate: 0.5,
      guaranteeAfterLoss: true,
    },
  },
  {
    id: 'endfield',
    name: '明日方舟：终末地',
    englishName: 'Arknights: Endfield',
    developer: '鹰角网络',
    releaseDate: '2026',
    eraId: 'era4',
    eraLabel: '第四阶段 · 降负与不歪纪元',
    versionNote: '公测120抽截断井口径 (2026)',
    rarityLabel: '6星干员',
    baseRatePct: 0.8,
    consolidatedRatePct: 1.8,
    pityType: '单池截断井',
    softPityRule: '66抽起触发软保底递增，80抽必出6星（50%为当期UP）',
    hardPityPulls: 80,
    upMechanism: '取消传统跨池继承的大保底循环，改设“单池120抽硬性截断保底”——当期卡池满120抽必出UP（仅限1次，不继承）',
    pityCarryOver: false,
    carryOverNote: '80抽小保底水位继承，但120抽单池必中UP大保底不继承到下一卡池',
    hasWeaponPool: true,
    weaponPoolSummary: '独立武器申领池（40抽小保底4%概率25%UP，80抽硬保底），且抽角色池副产物可联动兑换武器抽卡资源',
    weaponHardPity: 80,
    weaponUpRate: '80抽硬保底 · 角色副产物联动',
    expectedSingleGoldPulls: 55.5,
    expectedUpCharPulls: 79,
    expectedZeroPlusOnePulls: 118,
    worstCaseUpPulls: 120,
    currencyName: '嵌晶玉（500/抽等价标准）',
    costPerPullCurrency: 500,
    standard648Pulls: 50.5,
    firstTopUp648Pulls: 81.0,
    rmbPerPullDirect: 16.0,
    rmbPerPull648: 12.83,
    rmbPerPullFirst648: 8.0,
    expectedUpRmb648: 1014,
    expected01Rmb648: 1514,
    freePullsWeekly: 12.5,
    freePullsMonthly: 54,
    monthlyPassBonusPulls: 18.75,
    freeIncomeSummary: '开服期送抽极多（含签送常驻6星），长线版本通过日常周常及活动均摊约50–58抽/月',
    bannerCycle: '约 42 天一版本（上下半轮换）',
    bannerCycleDays: 28,
    bannerCycleShortLabel: '28天/均摊新UP',
    newCharPace: '每版本 1–2 名新 6 星干员',
    poolClassification: '双轨(真限定+进常驻)',
    limitedFrequency: '大版本/庆典推限定干员；常规特许寻访按版本轮换推出新角色',
    standardEntryRule: '常规特许寻访新6星在若干轮换周期后可并入常驻歪率体系；特殊节点限定干员不进常驻',
    mechanismHighlights: [
      '用“120抽单池封顶”替代“180抽大保底”，最坏黑脸成本直接砍掉60抽（省下约770元），对攒抽规划党极其友好。',
      '首创“抽角色赠送武器池代币”的资源联动闭环，大幅削减专武的独立付费抽卡消耗。',
      '120抽不跨池继承的设定要求玩家最好攒够至少100+抽再下池，避免“沉没水位浪费”。',
    ],
    dupeMechanism: '干员潜能（0–5潜）+ 武器潜能（1–6阶）',
    maxTotalCopies: 6,
    dupeSummary: '角色满潜（5潜）共需 1+5 = 6 张同名角色（含240抽赠1信物）；武器最高 6 阶（1+5），满配俗称“5+6”共12金',
    maxDupeSpecLabel: '5+6（6张+6武）',
    expectedMaxCharPulls: 430,
    expectedMaxWeaponPulls: 110,
    maxDupeNote: '计入首抽120井+240抽赠信物约430抽满潜；角色副产物配额大幅抵扣武器池仅净增约110抽',
    historicalRole: '用“120截断井+武库联动”重构米池框架的独特变体，为规划型玩家提供极低的单UP最坏上限。',
    curve: {
      baseRate: 0.008,
      softPityStart: 66,
      softPityStep: 0.055,
      hardPity: 80,
      upWinRate: 0.5,
      guaranteeAfterLoss: false,
      singleCycleCap: 120,
    },
  },
  {
    id: 'azur_promilia',
    name: '蓝色星原：旅谣',
    englishName: 'Azur Promilia',
    developer: '蛮啾网络',
    releaseDate: '2026',
    eraId: 'era4',
    eraLabel: '第四阶段 · 降负与不歪纪元',
    versionNote: '公测双全不歪口径 (2026)',
    rarityLabel: '5星角色',
    baseRatePct: 0.9,
    consolidatedRatePct: 1.95,
    pityType: '全不歪软硬保底',
    softPityRule: '70抽左右进入软保底概率爬坡，90抽硬保底必出5星；出金即100%为当期UP限定',
    hardPityPulls: 90,
    upMechanism: '限定角色池“100%不歪”：最高90抽必出当期UP角色，彻底取消50%歪常驻惩罚；新手保底+常驻50抽自选',
    pityCarryOver: true,
    carryOverNote: '角色池90抽不歪进度与灵子池80抽不歪进度均跨卡池永久继承',
    hasWeaponPool: true,
    weaponPoolSummary: '灵子（武器）池同样实行“100%不歪”：基础约1.2%，80抽硬保底必出当期限定灵子；奇波宠物剥离出付费池',
    weaponHardPity: 80,
    weaponUpRate: '100% 不歪（80抽必中）',
    expectedSingleGoldPulls: 55.0,
    expectedUpCharPulls: 55.0,
    expectedZeroPlusOnePulls: 103.0,
    worstCaseUpPulls: 90,
    currencyName: '星原石 / 寻访券',
    costPerPullCurrency: 160,
    standard648Pulls: 50.5,
    firstTopUp648Pulls: 81.0,
    rmbPerPullDirect: 16.0,
    rmbPerPull648: 12.83,
    rmbPerPullFirst648: 8.0,
    expectedUpRmb648: 706,
    expected01Rmb648: 1321,
    freePullsWeekly: 13.0,
    freePullsMonthly: 56,
    monthlyPassBonusPulls: 18.75,
    freeIncomeSummary: '开服大世界探索与福利极丰厚；长线42天版本预计70–90抽，月均约52–60抽（几乎刚好覆盖1个UP期望）',
    bannerCycle: '约 42 天一版本 · 双半期轮换',
    bannerCycleDays: 28,
    bannerCycleShortLabel: '28天/均摊新UP',
    newCharPace: '每版本 1–2 名新 5 星角色',
    poolClassification: '双轨(真限定+进常驻)',
    limitedFrequency: '首发即开启当期限定UP（不歪），后续维持主流开放世界每版本轮换节奏',
    standardEntryRule: '常驻池配备新手保底、50抽自选及每200抽循环赠送机制；限定角色主要通过复刻轮换获取',
    mechanismHighlights: [
      '“角色90抽不歪 + 灵子80抽不歪 + 进度继承”使得单UP期望仅55抽——与零氪月均约56抽的免费产出几乎1:1持平！',
      '将原本极易成为重度氪金点的“奇波（伴侣宠物）”彻底剥离出抽卡池，改为大世界捕获与孵化。',
      '0+1毕业期望仅约103抽（常规648约1,321元），较第三阶段标准米池成本直接降幅超40%。',
    ],
    dupeMechanism: '定弦命座（0–6命）+ 灵子精炼',
    maxTotalCopies: 7,
    dupeSummary: '“1+6”定弦命座体系：满定弦需 7 张同名角色，满精灵子需 5 把；受益于双100%不歪，6+5成本较传统米池大降',
    maxDupeSpecLabel: '6+5（7张+5灵子）',
    expectedMaxCharPulls: 385,
    expectedMaxWeaponPulls: 240,
    maxDupeNote: '双100%不歪体系：7张角色(7×55=385抽) + 5把灵子(5×48=240抽)',
    historicalRole: '2026年“后米池降负革命”的集大成者，让零氪1个月攒抽≈稳拿1个限定UP，重塑开放世界二游体验。',
    curve: {
      baseRate: 0.009,
      softPityStart: 70,
      softPityStep: 0.05,
      hardPity: 90,
      upWinRate: 1.0,
      guaranteeAfterLoss: false,
    },
  },
];

export interface HiddenRuleNote {
  index: string;
  layer: string;
  title: string;
  summary: string;
}

export const ONMYOJI_HIDDEN_RULES: HiddenRuleNote[] = [
  {
    index: '01',
    layer: '明面制度级锁卡',
    title: '“真全图 vs 非全图”定向权重断层',
    summary:
      '现行旭华/瑶归双池总出金率虽同为1.25%，但出金后转化为当期新式神的初始权重被规则写死：SSR全集赏从10%起步（450抽封顶），非全图鉴仅从3%起步（800抽封顶），97%出金流入上百只老式神池，用合法分层替代粗暴锁卡。',
  },
  {
    index: '02',
    layer: '灰盒权重与概率学',
    title: '“总概率合规下的池内不等权”与时间聚簇',
    summary:
      '法规强制公示总稀有度出率（SSR 1%/SP 0.25%），但常规普池内上百张老卡之间并不强制等权公示；且伪随机（PRNG）在短时窗易出现局部聚集，导致老卡反复歪出，放大“系统针对性锁卡/仓检”的体感。',
  },
  {
    index: '03',
    layer: '生命周期与社交留存',
    title: '新号/回流甜头保护与“祈愿碎片”社交绑定',
    summary:
      '业内普遍采用新手期与流失召回期（思归召唤等）独立保护权重，防止前期劝退或提升回流留存；同时非全图鉴的高抽取门槛与“阴阳寮每日1片祈愿碎片（50天拼出本体）”强绑定，以抽卡难度倒逼日常社交活跃。',
  },
  {
    index: '04',
    layer: '真正的数值深水区',
    title: '御魂“多层独立随机”与第四代不歪池的终结',
    summary:
      '式神抽卡因大样本监督较难暗改，网易系真正的数值卡点在无同等公示细度的御魂系统（部位×主属性×副属性×强化命中偏置权重）。而2024–2026《蓝色星原》等第四代“90抽100%不歪”新游，直接从机制上消除了歪老卡与池内锁卡的土壤。',
  },
];

export function computeSingleGoldDistribution(curve: ProbabilityCurveConfig, maxPulls = 120) {
  const cap = curve.hardPity > 0 ? Math.min(curve.hardPity, maxPulls) : maxPulls;
  const pdf: number[] = [];
  const cdf: number[] = [];
  const instantRate: number[] = [];

  let survival = 1.0;
  let expectedPulls = 0;

  for (let i = 1; i <= maxPulls; i++) {
    let p = curve.baseRate;
    if (curve.softPityStart > 0 && i >= curve.softPityStart) {
      p = curve.baseRate + (i - curve.softPityStart + 1) * curve.softPityStep;
    }
    if (curve.hardPity > 0 && i >= curve.hardPity) {
      p = 1.0;
    }
    p = Math.min(1.0, Math.max(0.0, p));

    const hitAtI = i <= cap || curve.hardPity === 0 ? survival * p : 0;
    survival = survival * (1 - p);

    instantRate.push(p);
    pdf.push(hitAtI);
    cdf.push(1 - survival);
    expectedPulls += i * hitAtI;
  }

  if (curve.hardPity === 0 && survival > 0.0001) {
    expectedPulls += survival * (maxPulls + 1 / Math.max(curve.baseRate, 0.001));
  }

  return { instantRate, pdf, cdf, expectedPulls };
}

export function computeUpCdf(curve: ProbabilityCurveConfig, maxPulls = 180): number[] {
  const single = computeSingleGoldDistribution(curve, maxPulls);
  const upCdf: number[] = [];

  if (curve.upWinRate >= 0.999) {
    for (let n = 1; n <= maxPulls; n++) {
      upCdf.push(single.cdf[n - 1]);
    }
    return upCdf;
  }

  if (curve.guaranteeAfterLoss) {
    for (let n = 1; n <= maxPulls; n++) {
      let prob = 0;
      for (let k = 1; k <= n; k++) {
        const pk = single.pdf[k - 1];
        const rem = n - k;
        const secondHit = rem > 0 ? single.cdf[rem - 1] : 0;
        prob += pk * (curve.upWinRate + (1 - curve.upWinRate) * secondHit);
      }
      upCdf.push(Math.min(1, prob));
    }
    return upCdf;
  }

  const hard = curve.hardPity > 0 ? curve.hardPity : 9999;
  let stateNoUp = new Array<number>(Math.min(hard, maxPulls) + 2).fill(0);
  stateNoUp[0] = 1.0;

  for (let n = 1; n <= maxPulls; n++) {
    if (curve.singleCycleCap && n >= curve.singleCycleCap) {
      upCdf.push(1.0);
      continue;
    }
    const next = new Array<number>(stateNoUp.length).fill(0);
    for (let s = 0; s < stateNoUp.length - 1; s++) {
      const mass = stateNoUp[s];
      if (mass <= 1e-12) continue;
      const pullIdx = s + 1;
      let p = curve.baseRate;
      if (curve.softPityStart > 0 && pullIdx >= curve.softPityStart) {
        p = curve.baseRate + (pullIdx - curve.softPityStart + 1) * curve.softPityStep;
      }
      if (curve.hardPity > 0 && pullIdx >= curve.hardPity) {
        p = 1.0;
      }
      p = Math.min(1.0, p);
      next[Math.min(s + 1, next.length - 1)] += mass * (1 - p);
      next[0] += mass * p * (1 - curve.upWinRate);
    }
    stateNoUp = next;
    const totalFail = stateNoUp.reduce((acc, v) => acc + v, 0);
    upCdf.push(Math.min(1, Math.max(0, 1 - totalFail)));
  }

  return upCdf;
}

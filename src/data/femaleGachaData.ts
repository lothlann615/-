export type FemaleGenreFilter = 'all' | 'otome' | 'dressup' | 'card';
export type FemaleEraId = 'f_era1' | 'f_era2' | 'f_era3';
export type FemalePricingScenario = 'regular648' | 'direct' | 'first648' | 'pack';

export interface FemaleEraItem {
  id: FemaleEraId;
  indexLabel: string;
  period: string;
  title: string;
  representatives: string;
  femaleModel: string;
  contemporaryRef: string;
  summary: string;
  painPointsSolved: string;
}

export interface FemaleGachaGame {
  id: string;
  eraId: FemaleEraId;
  eraLabel: string;
  name: string;
  englishName: string;
  developer: string;
  releaseDate: string;
  genre: Exclude<FemaleGenreFilter, 'all'>;
  genreLabel: string;
  rarityLabel: string;
  baseRatePct: number;
  consolidatedRatePct: number;
  pityType: string;
  hardPityPulls: number | null;
  softPityRule: string;
  upAndCarryOverRule: string;
  expectedSingleGoldPulls: number;
  expectedTargetPulls: number; // Single UP SSR/UR or single complete dress-up set
  targetLabel: string; // e.g. '单当期SSR' / '单套齐套'
  maxDupeSpecLabel: string; // e.g. '5花(6张)' / '成对日卡3阶(8张)' / '2套全进化'
  expectedFullBuildPulls: number;
  dupeOrSetSummary: string;
  ticketCurrency: string;
  rmbPerPullDirect: number;
  rmbPerPull648: number;
  rmbPerPullFirst648: number;
  rmbPerPullPack: number;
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

export const FEMALE_ERAS: FemaleEraItem[] = [
  {
    id: 'f_era1',
    indexLabel: '第一阶段',
    period: '2015 – 2019',
    title: '节点大阁、许愿树代币硬换与万能替身启蒙',
    representatives: '奇迹暖暖 · 恋与制作人 · 闪耀暖暖 · 食物语',
    femaleModel: '固定抽数节点送整套 / 144抽代币强娶 / 25抽不重复散件 / 万能调料替代高叠花',
    contemporaryRef: '同期泛向二游：《阴阳师》《FGO》《崩坏3》《明日方舟》（从无保底走向51抽软保底）',
    summary:
      '早期女性向赛道并没有统一模具：《奇迹暖暖》以超低单价（¥4.5–5/抽）+ 固定抽数节点解锁整套建立大阁模型；《恋与制作人》借鉴早期日系无过程保底许愿树，靠 144 抽代币强换兜底；2019 年《闪耀暖暖》开辟“每 25 抽必出未拥有散件 + 设计师之影复苏”的 3D 换装语法；《食物语》则复用《阴阳师》黑蛋逻辑，允许用万能“调料”代替 11 张满花重复卡。',
    painPointsSolved: '首次将换装赛道从“赌散件无底洞”转为“节点/部件计数可预期”，并为早期高叠卡卡牌引入免费替身减压。',
  },
  {
    id: 'f_era2',
    indexLabel: '第二阶段',
    period: '2020 – 2023',
    title: '准米池化分流、日语天井与低折限时礼包经济确立',
    representatives: '未定事件簿 · 时空中的绘旅人 · 偶像梦幻祭2 · 光与夜之恋 · 花亦山心之月',
    femaleModel: '100抽继承 / 80保底+160自选井 / 300抽纯井+90天常驻 / ¥18原价+¥6限时礼包',
    contemporaryRef: '同期泛向二游：《原神》《崩坏：星穹铁道》（确立 12.83元锚点 + 90/180米池 + 武器定轨）',
    summary:
      '在泛向二游被《原神》统一成“¥12.83/抽 + 武器双池”的时期，女性向赛道演化出三条高度分化的路径：《未定》《绘旅人》引入百抽继承与 160 自选井；《偶像梦幻祭2》坚守 3% 高爆率但无软保底、300 抽硬井及 90 天准常驻的经典日系天井派；《光与夜之恋》则故意把直充原价拔高到 ¥18/抽、同时高频投放 ¥6/抽限时十连礼包，重塑玩家“微氪囤礼包、绝不直接原价买抽”的消费心智；《花亦山》则结合软保底与 8 张 UR 重度满破。',
    painPointsSolved: '解决了早期乙游无继承、保底全靠硬换的不透明问题，并用低折限时礼包在保留高客单天花板的同时显著抬升了微氪付费率。',
  },
  {
    id: 'f_era3',
    indexLabel: '第三阶段',
    period: '2023 – 2026',
    title: '混池定轨与成对日卡、分层涨价争议与换装封顶革命',
    representatives: '以闪亮之名 · 如鸢 / 代号鸢 · 世界之外 · 恋与深空 · 无限暖暖',
    femaleModel: '40抽超短保底+快速入常驻 / 混池选3定1+成对日卡 / 300→400涨价 / 20抽不重复180封顶',
    contemporaryRef: '同期泛向二游：《鸣潮》《终末地》《蓝色星原》（全面转向 80–90 抽 100% 不歪降负）',
    summary:
      '2023–2026 年出现了极为鲜明的商业分化：《如鸢》用 40 抽超短硬保底 + 限期后快速入常驻跑出超高卡池轮换弹性；《以闪亮之名》在 25 抽新散件外以自由千幻染色深度与拆解风向标拉长单套复抽价值；《恋与深空》在 3D 乙游首次落地“70/140 继承 + 混池选 3 定 1 心愿值 + 成对日卡”，把乙游营收拉上行业峰值；《世界之外》则因推出涨价 33% 的 400 时之华“刹那”池引发分层定价争议；而《无限暖暖》顺应去黑盒浪潮，彻底取消回响捆绑，用 20 抽必出新散件实现 180 抽封顶齐套。',
    painPointsSolved: '在多男主赛道解决单推人“混池怕歪非本命”的核心焦虑，并以明确封顶的 180 抽套装计算器消除换装盲盒不确定性。',
  },
];

export const FEMALE_GACHA_GAMES: FemaleGachaGame[] = [
  {
    id: 'miracle_nikki',
    eraId: 'f_era1',
    eraLabel: '第一阶段 · 2015',
    name: '奇迹暖暖',
    englishName: 'Miracle Nikki',
    developer: '叠纸游戏',
    releaseDate: '2015.05',
    genre: 'dressup',
    genreLabel: '换装先驱',
    rarityLabel: '大阁套装',
    baseRatePct: 2.5,
    consolidatedRatePct: 3.2,
    pityType: '固定抽数节点解锁整套',
    hardPityPulls: 360,
    softPityRule: '大型“四战/四绝/四神”节点阁按累计抽数（如 60 / 120 / 240 / 360 抽）直接必出一整套主题套装，非纯单件计数。',
    upAndCarryOverRule: '大阁通常按随机顺序解锁主套，前序节点必不重复整套；复刻时多继承节点进度。',
    expectedSingleGoldPulls: 40,
    expectedTargetPulls: 120,
    targetLabel: '单核心主套(前2节点)',
    maxDupeSpecLabel: '四大阁4套全齐+动态背景',
    expectedFullBuildPulls: 360,
    dupeOrSetSummary: '早期大阁核心魅力在“低单抽票价+高总抽数”，拿齐 1 套核心大套约 90–140 抽，全毕业整阁约 300–400 抽。',
    ticketCurrency: '45–50钻/抽（大阁十连450钻）',
    rmbPerPullDirect: 5.0,
    rmbPerPull648: 4.5,
    rmbPerPullFirst648: 2.5,
    rmbPerPullPack: 3.0,
    freePullsWeekly: 12,
    freePullsMonthly: 52,
    monthlyPassBonusPulls: 38,
    freeIncomeSummary: '每日任务、搭配竞技场结算、联盟与签到月产约 2,300–2,600 钻（按45–50钻/抽折约52抽）；30元月卡每日60钻再增约38抽。',
    bannerCycleDays: 14,
    bannerCycleLabel: '常规阁 7–14天 · 节点大阁约 60–90天/期',
    oshiCycleDays: 75,
    oshiCycleLabel: '核心大阁约75天/期',
    newCardPace: '高频小套穿插季度超级大阁',
    limitedType: '限时大阁（不进常驻谜之屋）',
    standardEntryRule: '绝大多数活动大阁绝不并入常驻“谜之屋”；早期大阁后续开放“心愿之门”常驻门票解锁，其余约 1–2 年限时复刻。',
    comparisonNote: '与《阴阳师》同代但走了完全相反的“低单价（¥4.5/抽）+高抽数节点买整套”模式，奠定暖暖系大阁高囤钻生态。',
    mechanismHighlights: [
      '单抽面值仅 45–50 钻（¥4.5–5），大幅降低单次点击心理门槛。',
      '首创“节点阁”制度，彻底改写“单件概率”为“整套阶梯门槛”。',
      '零氪月产抽数配合 30 元月卡极高，是早期女性向最友好的囤钻养老模型之一。',
    ],
  },
  {
    id: 'mlqc',
    eraId: 'f_era1',
    eraLabel: '第一阶段 · 2017',
    name: '恋与制作人',
    englishName: 'Mr Love: Queen’s Choice',
    developer: '叠纸游戏',
    releaseDate: '2017.12',
    genre: 'otome',
    genreLabel: '乙女鼻祖',
    rarityLabel: 'SSR / SP',
    baseRatePct: 1.0,
    consolidatedRatePct: 1.0,
    pityType: '无过程软保底 + 144抽代币硬换',
    hardPityPulls: 144,
    softPityRule: '早期许愿树无抽卡次数递增软保底，单抽恒定 1% SSR 率；靠抽卡附赠心绽之花在活动商店硬换当期限定 SSR。',
    upAndCarryOverRule: '许愿树活动一般需攒 144 抽代币强娶自选当期 SSR；非许愿树活动多采用翻牌/累消直买形态。',
    expectedSingleGoldPulls: 100,
    expectedTargetPulls: 115,
    targetLabel: '1张当期限定SSR',
    maxDupeSpecLabel: '叠花满阶约 5 张（SP更高）',
    expectedFullBuildPulls: 560,
    dupeOrSetSummary: '单卡重剧情与数值羁绊升阶，叠卡约需 5 张（后期 SP/UR 上限更高），但普通玩家多停留在 1 张解锁全部约会剧情。',
    ticketCurrency: '200钻/抽（十连1800钻）',
    rmbPerPullDirect: 18.0,
    rmbPerPull648: 14.4,
    rmbPerPullFirst648: 9.0,
    rmbPerPullPack: 7.5,
    freePullsWeekly: 4,
    freePullsMonthly: 16,
    monthlyPassBonusPulls: 16,
    freeIncomeSummary: '日常、票房争夺战与 24 小时挑战月产约 2,000–2,500 钻+零星券（约16抽）；30元月卡每天100钻再增约 16–18 抽。',
    bannerCycleDays: 14,
    bannerCycleLabel: '约 14天一期（单人/混池/生日无缝接档）',
    oshiCycleDays: 45,
    oshiCycleLabel: '5男主单推约45天/期',
    newCardPace: '5位男主高频轮换与节日大型混池',
    limitedType: '限时活动限定（不进常驻星河池）',
    standardEntryRule: '开服基础 SSR 常驻于星河许愿池；所有活动限定 SSR/SP/UR 绝不进常驻，通常约 1 年后进循环复刻或往期小屋商店。',
    comparisonNote: '与 2017 年《FGO》同期，同为 1% 无过程保底，但率先用“144 抽代币强换”确立了国乙最初的兜底心理防线。',
    mechanismHighlights: [
      '国乙初代现象级作品，奠定“许愿树+约会羁绊”核心商业模板。',
      '零氪免费月产仅约 16 抽，迫使玩家精准聚焦单推男主或长期跳池。',
      '确立了国乙高面值（180–200 钻/抽）与限时特惠礼包分离的早期雏形。',
    ],
  },
  {
    id: 'shining_nikki',
    eraId: 'f_era1',
    eraLabel: '第一阶段 · 2019',
    name: '闪耀暖暖',
    englishName: 'Shining Nikki',
    developer: '叠纸游戏',
    releaseDate: '2019.04',
    genre: 'dressup',
    genreLabel: '3D 换装',
    rarityLabel: '闪耀(UR)',
    baseRatePct: 2.0,
    consolidatedRatePct: 4.0,
    pityType: '25抽不重复散件 + 影与回响',
    hardPityPulls: 300,
    softPityRule: '限时闪耀感应每 25 抽必定产出一件未拥有的限定闪耀部件，直至散件全部集齐。',
    upAndCarryOverRule: '除抽齐 10–14 件服装散件外，还必须同时抽出配套「设计师之影」与至少 1 个「回响球」才能完成真我复苏异色。',
    expectedSingleGoldPulls: 19,
    expectedTargetPulls: 225,
    targetLabel: '单闪齐套 + 真我复苏',
    maxDupeSpecLabel: '双闪阁双齐套 + 满复苏(约380抽)',
    expectedFullBuildPulls: 380,
    dupeOrSetSummary: '单闪齐套加复苏平均约 200–260 抽；遇春节/周年双闪阁（同时双闪耀），全齐套常达 320–400 抽。',
    ticketCurrency: '120粉钻/抽',
    rmbPerPullDirect: 12.0,
    rmbPerPull648: 9.9,
    rmbPerPullFirst648: 6.0,
    rmbPerPullPack: 6.5,
    freePullsWeekly: 6,
    freePullsMonthly: 25,
    monthlyPassBonusPulls: 25,
    freeIncomeSummary: '日常、钻石竞技场、联盟与活动月产约 2,500–3,000 粉钻（约25抽）；双卡（特权+钻石）月再增约25–30抽。',
    bannerCycleDays: 21,
    bannerCycleLabel: '常规非凡约 14天 · 闪耀大阁 14–21天（约60–75天一大期）',
    oshiCycleDays: 65,
    oshiCycleLabel: '闪耀大阁约65天/期',
    newCardPace: '约每2个月一档闪耀阁，中间穿插非凡阁',
    limitedType: '限时感应阁（不进常驻幻之海）',
    standardEntryRule: '所有限时闪耀阁永不进常驻幻之海；一般于首发约 1–1.5 年后开启限时复刻并继承上期部件收集进度。',
    comparisonNote: '开创 3D 换装散件防重保底，单闪 225 抽实际消耗量已相当于同期《原神》0+1（154 抽）乃至更重，靠“双月卡+极长复刻周期”平衡。',
    mechanismHighlights: [
      '每 25 抽必出未拥有散件，彻底消除“缺最后一件袜子抽破产”的噩梦。',
      '用“设计师之影+回响球真我复苏”创造了换装赛道的专属二段付费税。',
      '复刻继承历史部件与感应次数，玩家可跨年分期付款补齐套装。',
    ],
  },
  {
    id: 'food_fantasy',
    eraId: 'f_era1',
    eraLabel: '第一阶段 · 2019',
    name: '食物语',
    englishName: 'The Tale of Food',
    developer: '天梯互娱 / 腾讯',
    releaseDate: '2019.09',
    genre: 'card',
    genreLabel: '女性向群像卡牌',
    rarityLabel: '御品(SSR)',
    baseRatePct: 2.0,
    consolidatedRatePct: 2.3,
    pityType: '80–100抽保底 + 万能调料替身',
    hardPityPulls: 100,
    softPityRule: '早期无明确硬保底，后期迭代出 80–100 抽必出御品与部分双UP池 160 抽偏心保底规则。',
    upAndCarryOverRule: '常驻与常规限时混用魂芯，限时双 UP 往往共享保底计数。',
    expectedSingleGoldPulls: 43,
    expectedTargetPulls: 68,
    targetLabel: '1张当期御品UP',
    maxDupeSpecLabel: '7花满花 11张（调料100%可替）',
    expectedFullBuildPulls: 748,
    dupeOrSetSummary: '名义 7 花满花需要 1+10=11 张极高，但游戏内可通过周常/活动稳定白嫖万能「调料」替代重复本体，实操仅需抽 1 张图鉴即能慢慢养满。',
    ticketCurrency: '180金玉/魂芯',
    rmbPerPullDirect: 18.0,
    rmbPerPull648: 14.4,
    rmbPerPullFirst648: 9.0,
    rmbPerPullPack: 6.0,
    freePullsWeekly: 10,
    freePullsMonthly: 42,
    monthlyPassBonusPulls: 20,
    freeIncomeSummary: '日常、厨艺大赛与版本活动月产约 38–45 抽（且高福利赠魂芯与调料）；月卡再增约 20 抽。',
    bannerCycleDays: 21,
    bannerCycleLabel: '约 21天一期版本活动卡池',
    oshiCycleDays: 42,
    oshiCycleLabel: '群像抓核心约42天/期',
    newCardPace: '每 3 周约 1–2 位新御品食魂',
    limitedType: '常规入常驻 + 天品/节日真限定（国服已于2024停运）',
    standardEntryRule: '多数普通活动御品会在活动结束若干版本后并入常驻召唤池；极少数节日/天品食魂不进常驻。国服已于 2024 年 6 月停服。',
    comparisonNote: '叠花要求 11 张看似恐怖，但“调料替身”机制与《阴阳师》黑蛋高度同源，实质属于女性向中最友好的图鉴养老向群像卡牌。',
    mechanismHighlights: [
      '用免费万能材料（调料）彻底把“叠卡付费”转变成“长线留存时间兑换”。',
      '高基础出率（2%）与高月产魂芯使图鉴收集门槛极低。',
      '曾是国风女性向群像卡牌营收标杆，2024 年国服停运成为赛道转型分水岭。',
    ],
  },
  {
    id: 'tears_of_themis',
    eraId: 'f_era2',
    eraLabel: '第二阶段 · 2020',
    name: '未定事件簿',
    englishName: 'Tears of Themis',
    developer: '米哈游',
    releaseDate: '2020.07',
    genre: 'otome',
    genreLabel: '乙女向',
    rarityLabel: 'SSR / SSS',
    baseRatePct: 1.6,
    consolidatedRatePct: 2.1,
    pityType: '100抽跨池继承硬保底',
    hardPityPulls: 100,
    softPityRule: '无《原神》式 74 抽陡坡递增，维持 1.6% 平直概率至第 100 抽触发硬保底（综合出率约 2.1%）。',
    upAndCarryOverRule: '单人/轮替/常规活动池保底水位跨期继承；大型 4 人活动池若出未拥有 SSR 即锁定目标，单人池 100 抽必不歪当期 UP。',
    expectedSingleGoldPulls: 48,
    expectedTargetPulls: 65,
    targetLabel: '1张当期目标SSR',
    maxDupeSpecLabel: '叠星满阶 5 张（1+4）',
    expectedFullBuildPulls: 325,
    dupeOrSetSummary: '每张重复 SSR 转为 100 残影，叠至 5 星满配共需 5 张相同卡，主要提升说服力数值与部分养成奖励。',
    ticketCurrency: '180晶片/抽',
    rmbPerPullDirect: 18.0,
    rmbPerPull648: 14.4,
    rmbPerPullFirst648: 9.0,
    rmbPerPullPack: 6.5,
    freePullsWeekly: 7,
    freePullsMonthly: 28,
    monthlyPassBonusPulls: 16,
    freeIncomeSummary: '每日/周常、女神之试炼与外勤每月稳定产出约 25–30 抽未名晶片；30元月卡额外增约 16 抽。',
    bannerCycleDays: 14,
    bannerCycleLabel: '单人/轮替 10–14天 · 大活动/SSS 14–20天',
    oshiCycleDays: 45,
    oshiCycleLabel: '4男主单推约45天/期',
    newCardPace: '4位男主双周轮替，每季度大型节日全员池',
    limitedType: '轮替半限定 + 周年/SSS专属复刻限定',
    standardEntryRule: '常规单人活动 SSR 后续会进入“轮替卡池”；大型周年、春节限定及 SSS 思绪不进常驻，按专属复刻池排期返场并保留继承水位。',
    comparisonNote: '米哈游早于《原神》2 个月发布，虽然没有用 0.6%+74 抽模型，却率先将“100抽硬保底跨池继承”带进混乱的早期乙游市场。',
    mechanismHighlights: [
      '率先在国乙落实同类型活动池保底水位跨期继承，大幅降低沉船断档焦虑。',
      '大型四人混池提供“优先必出未拥有”的防重机制，保护全图鉴收集。',
      '单推人若只追特定 1 位男主，凭借 100 抽保底与继承可极稳健规划零氪/月卡排期。',
    ],
  },
  {
    id: 'for_all_time',
    eraId: 'f_era2',
    eraLabel: '第二阶段 · 2020',
    name: '时空中的绘旅人',
    englishName: 'For All Time',
    developer: '网易游戏',
    releaseDate: '2020.10',
    genre: 'otome',
    genreLabel: '乙女向',
    rarityLabel: 'SSR画灵',
    baseRatePct: 2.0,
    consolidatedRatePct: 2.67,
    pityType: '50软保底 + 80硬保底 + 160自选井',
    hardPityPulls: 80,
    softPityRule: '前 50 抽 2%；第 50–70 抽每抽递增 2%；第 70–80 抽大幅跳涨（每抽+5.8%以上），第 80 抽必出 SSR。',
    upAndCarryOverRule: '进池先许愿指定角色；前两张歪出其他SSR后第三张必出UP，且任意大型活动池累计达 160 抽必送当期 SSR 自选（吃井）。',
    expectedSingleGoldPulls: 37.5,
    expectedTargetPulls: 62,
    targetLabel: '1张许愿当期SSR',
    maxDupeSpecLabel: '满特技 6 张（1+5）',
    expectedFullBuildPulls: 372,
    dupeOrSetSummary: '重复卡用于升级大招特技，满特共需 6 张（也可利用“觉悟”等通用养成材料替代部分特技升级），强度与剧情在 1 张即可完整体验。',
    ticketCurrency: '150钻/抽（月卡每周1200钻=10抽）',
    rmbPerPullDirect: 15.0,
    rmbPerPull648: 12.0,
    rmbPerPullFirst648: 7.5,
    rmbPerPullPack: 6.0,
    freePullsWeekly: 6,
    freePullsMonthly: 26,
    monthlyPassBonusPulls: 18,
    freeIncomeSummary: '日常、画廊与活动月产约 24–28 抽；核心在于购买月卡后解锁“每周 1200 钻打折买 10 颜料”，实际折合月卡党每月 35–45 抽。',
    bannerCycleDays: 21,
    bannerCycleLabel: '大活动 14–21天 · 日常小型活动约10天',
    oshiCycleDays: 45,
    oshiCycleLabel: '5男主单推约45天/期',
    newCardPace: '5位男主约每 2–3 周一轮活动，重大世界主线齐出',
    limitedType: '绝大多数大型主题限定（不进常驻）',
    standardEntryRule: '仅开服 15 张典藏 SSR 及极少数常规轮替画廊卡常驻；周年、异界主线、节日大型限定 SSR 结束即绝版，等待极长复刻期。',
    comparisonNote: '将《明日方舟》式 51 抽软保底与日系 160 抽累抽自选井结合，并用“月卡赋予每周钻换颜料 8 折权”锁住极高月卡留存。',
    mechanismHighlights: [
      '同时具备“50起软保底 + 80硬保底 + 160抽自选井”三重保险，下限与上限俱佳。',
      '月卡核心价值不仅是每日送钻，更是每周省 300 钻折扣购颜料的特权凭证。',
      '绘卷辅助系统多靠活动与日常刷取，未演变成高氪武器池。',
    ],
  },
  {
    id: 'ensemble_stars_2',
    eraId: 'f_era2',
    eraLabel: '第二阶段 · 2020',
    name: '偶像梦幻祭2',
    englishName: 'Ensemble Stars!! Music',
    developer: '乐元素',
    releaseDate: '2020.11',
    genre: 'card',
    genreLabel: '女性向偶像音游',
    rarityLabel: '5星(SSR)',
    baseRatePct: 3.0,
    consolidatedRatePct: 3.0,
    pityType: '无过程软保底 · 300抽硬币天井',
    hardPityPulls: 300,
    softPityRule: '纯日系几何分布黑盒：全程没有任何概率递增与小保底！基础 5★ 率 3.0% 中，当期限定 UP 仅占 1.0%，歪常驻率高达 2/3。',
    upAndCarryOverRule: '每 1 抽获得 1 枚招募硬币，凑满 300 枚直接强换当期 UP 5★（吃第一井）；此后第二井降为 200 抽、第三井起仅 100 抽，进度绝不跨池继承。',
    expectedSingleGoldPulls: 33.3,
    expectedTargetPulls: 95,
    targetLabel: '1张当期UP 5星',
    maxDupeSpecLabel: '满破 5 张解锁 SCR 异色 MV 服',
    expectedFullBuildPulls: 380,
    dupeOrSetSummary: '每张卡共需 5 张（1+4）达到满破上限；满破 5★ 除解锁最高分歌姬数值外，核心卖点是解锁专属 SCR（Secret Color）特殊配色打歌服。',
    ticketCurrency: '350钻/抽',
    rmbPerPullDirect: 18.0,
    rmbPerPull648: 15.0,
    rmbPerPullFirst648: 9.0,
    rmbPerPullPack: 8.0,
    freePullsWeekly: 7,
    freePullsMonthly: 30,
    monthlyPassBonusPulls: 18,
    freeIncomeSummary: '日常打歌、演唱会活动与巡演月产约 25–35 抽等值钻券（大型周年福利更多）；月卡党月产可达 45–50 抽，但通常需憋 3–4 个月才能攒出一次 300 井。',
    bannerCycleDays: 14,
    bannerCycleLabel: '严格 14天双周轮换（主题池与活动同步）',
    oshiCycleDays: 135,
    oshiCycleLabel: '50人单推约135天/期',
    newCardPace: '近 50 位偶像双周轮替出卡，单推等待周期极长但排期极明确',
    limitedType: '90天准常驻制（除FES/联动外全入常驻）',
    standardEntryRule: '日系行业典范规则：所有常规主题卡池 5★ 卡会在卡池结束整 90 天（3 个月）后自动加入常驻普池；仅特殊 FES、周年与外部联动为真限定。',
    comparisonNote: '与同月《原神》彻底背道而驰的“日系老派天井活化石”：单抽贵至 ¥15–18、无小保底可连续 200 抽零 UP，但 90 天进常驻与近 50 位角色的低频率单推救了玩家钱包。',
    mechanismHighlights: [
      '保留了最原汁原味的 300 抽纯硬币天井，以及独有的 300→200→100 阶梯递减多井机制。',
      '因角色多达约 50 名，单推人往往半年才轮到 1 次本命 UP，容许极长周期零氪攒井。',
      '90 天透明进常驻机制使其常驻普池含金量极高，完全不同于现代“全限定不进常驻”体系。',
    ],
  },
  {
    id: 'light_and_night',
    eraId: 'f_era2',
    eraLabel: '第二阶段 · 2021',
    name: '光与夜之恋',
    englishName: 'Light and Night',
    developer: '腾讯北极光',
    releaseDate: '2021.06',
    genre: 'otome',
    genreLabel: '乙女向',
    rarityLabel: '6星灵犀',
    baseRatePct: 2.0,
    consolidatedRatePct: 2.86,
    pityType: '61起+10%陡坡 / 70不继承 + 140书简换',
    hardPityPulls: 70,
    softPityRule: '前 60 抽 2%，第 61 抽起每抽暴增 10%，第 70 抽必出 6★；单抽平均期望 40.5 抽，但每次限定池保底均独立清空不跨池继承。',
    upAndCarryOverRule: '限定池保底不继承；但每抽积累 1 枚心迹书简，140 抽可直接兑换当期指定限定 6★；多男主混池常搭配自选/定向规则。',
    expectedSingleGoldPulls: 40.5,
    expectedTargetPulls: 56,
    targetLabel: '1张指定当期UP 6星',
    maxDupeSpecLabel: '5花满配 6 张（1+5）',
    expectedFullBuildPulls: 336,
    dupeOrSetSummary: '每重复 1 张转化 1 朵勿忘（5花共需 6 张）；1花解锁基础二段光影突破，高花在卡面动效细节及战斗数值上收益明显。',
    ticketCurrency: '300小熊星座 = 6北极星（直充¥18 / 礼包¥6）',
    rmbPerPullDirect: 18.0,
    rmbPerPull648: 18.0,
    rmbPerPullFirst648: 9.0,
    rmbPerPullPack: 6.0,
    freePullsWeekly: 8,
    freePullsMonthly: 32,
    monthlyPassBonusPulls: 16,
    freeIncomeSummary: '日常、星座研究馆与研习兑换月产约 30–35 抽（小熊星座+羽毛笔）；月卡每日增钻使月均可达 45–50 抽。',
    bannerCycleDays: 14,
    bannerCycleLabel: '高节奏 10–14天一期（生日/单人/大混池轮番上阵）',
    oshiCycleDays: 45,
    oshiCycleLabel: '5男主单推约45天/期',
    newCardPace: '5位男主几乎每两周就有新限时卡池',
    limitedType: '部分常驻轮替 + 大量节日/周年/生日真限定',
    standardEntryRule: '明确公告周年庆、Bday 生日卡及大型节日限定绝不加入常驻《浮世同行》，主要依靠后期“羁梦花事”等限时复刻池返场。',
    comparisonNote: '定义了国乙最具威力的“双轨定价心理学”：原价 6 北极星=¥18/抽贵绝全行，逼迫玩家每期抢购 ¥6/抽 的 20 北极星限时十连礼包，3 倍价差锁死微氪留存。',
    mechanismHighlights: [
      '61 抽起每抽+10% 陡坡极为爽快，绝大多数出金落在 62–66 抽，很少磨到 70 抽。',
      '保底不跨池继承，严惩“垫池子”投机行为，倒逼攒够 70/140 抽再下池。',
      '原价 ¥18 与礼包 ¥6 形成高达 300% 的折扣落差，把大额直充转化成高频十连礼包消费。',
    ],
  },
  {
    id: 'huayishan',
    eraId: 'f_era2',
    eraLabel: '第二阶段 · 2021',
    name: '花亦山心之月',
    englishName: 'Promise of Lingyun',
    developer: '朝夕光年',
    releaseDate: '2021.11',
    genre: 'card',
    genreLabel: '女性向群像卡牌',
    rarityLabel: 'UR名士',
    baseRatePct: 1.5,
    consolidatedRatePct: 2.08,
    pityType: '51起递增 + 80硬保底 + 8张满破',
    hardPityPulls: 80,
    softPityRule: '借鉴《明日方舟》函数：前 50 抽 1.5%，51 抽起每抽显著递增，第 80 抽必出 UR；部分活动额外附加“60抽直赠当期SSR”。',
    upAndCarryOverRule: '限定池歪 1 次后必出当期 UP（即最多 160 抽大保底必中当期限定 UR）。',
    expectedSingleGoldPulls: 48,
    expectedTargetPulls: 72,
    targetLabel: '1张当期UP UR',
    maxDupeSpecLabel: '满破 8 张（累计 960 碎片）',
    expectedFullBuildPulls: 576,
    dupeOrSetSummary: '重度数值卡牌满破模型：每次重复得 120 碎片，5/6 破满配总计需要 960 碎片 = 8 张同名 UR（虽有金玉碎片兜底，但核心 PVP/高难副本对高破极其敏感）。',
    ticketCurrency: '180金叶子/花诏令',
    rmbPerPullDirect: 18.0,
    rmbPerPull648: 14.4,
    rmbPerPullFirst648: 9.0,
    rmbPerPullPack: 6.5,
    freePullsWeekly: 6,
    freePullsMonthly: 24,
    monthlyPassBonusPulls: 20,
    freeIncomeSummary: '日常、社团与版本活动月产约 20–26 抽等值金叶子/花诏令；大小月卡党综合可达 40–50 抽/月。',
    bannerCycleDays: 28,
    bannerCycleLabel: '约 28天一轮大版本新 UR 名士',
    oshiCycleDays: 42,
    oshiCycleLabel: '群像抓人权约42天/期',
    newCardPace: '每月 1 档核心 UR（偶有双 UR 大版本）',
    limitedType: '开服/常规进常驻 · 限定UR半年至一年复刻',
    standardEntryRule: '非限定常规 UR 后续进入常驻花诏寻访；绝大多数版本活动限定 UR 不即时入普池，待半年至一年后安排返场复刻。',
    comparisonNote: '包装着女性向国风书院题材与无 CP 群像外衣，但底层抽卡数学是“方舟软保底 + 传统国产数值卡牌 8 张满破”的高氪深度模型。',
    mechanismHighlights: [
      '兼顾“前 50 抽线性软保底不拖拉”与“60 抽赠送 SSR”降低非酋挫败感。',
      '单张本体仅 ¥1,037（648档），但 8 张满破成本陡增至 ¥8,294，付费深度远超纯恋爱乙游。',
      '四艺（类似御魂/圣遗物）+ 高破名士的强度结构使其受众带有鲜明的数值养成偏好。',
    ],
  },
  {
    id: 'life_makeover',
    eraId: 'f_era3',
    eraLabel: '第三阶段 · 2023',
    name: '以闪亮之名',
    englishName: 'Life Makeover',
    developer: '祖龙娱乐',
    releaseDate: '2023.03',
    genre: 'dressup',
    genreLabel: '3D 换装',
    rarityLabel: '6星套装',
    baseRatePct: 6.86,
    consolidatedRatePct: 6.86,
    pityType: '25抽必出新6★件 + 拆解染色税',
    hardPityPulls: 275,
    softPityRule: '限时追光每 25 抽必得 1 件未拥有 6★ 时装部件；十连必出 5★ 及以上限定件或 SR 羁绊；抽出裙子/上衣后同套其他部件隐性提权。',
    upAndCarryOverRule: '6★ 主套共约 11 个散件，不需绑设计师之影即可穿全套；但同池 SSR 羁绊独立约百抽掉率且自由染色依赖重复拆解材料与色卡。',
    expectedSingleGoldPulls: 15,
    expectedTargetPulls: 205,
    targetLabel: '1套11件6★齐套',
    maxDupeSpecLabel: '齐套 + 全分区千幻扩色材料(约245抽)',
    expectedFullBuildPulls: 245,
    dupeOrSetSummary: '平均 200–210 抽可集齐一套 6★ 全部部件；若要解锁最高阶「千幻色域 / 流光」及兑换分解商店限定散件与拍照背景，通常需再追 1–2 个十连并分解重复部件换风向标。',
    ticketCurrency: '118钻/抽',
    rmbPerPullDirect: 11.8,
    rmbPerPull648: 9.8,
    rmbPerPullFirst648: 5.9,
    rmbPerPullPack: 5.8,
    freePullsWeekly: 8,
    freePullsMonthly: 32,
    monthlyPassBonusPulls: 16,
    freeIncomeSummary: '日常日程、时尚对决、思绪漫步与协会月产约 3,000–4,000 钻（折约 28–34 抽）；甄选小月卡每日 60 钻月再增约 15–16 抽。',
    bannerCycleDays: 21,
    bannerCycleLabel: '严格 21天三周轮换一档限时追光阁',
    oshiCycleDays: 42,
    oshiCycleLabel: '6★大阁约42天/期',
    newCardPace: '每 3 周双5星或单6星+5星套交替上新',
    limitedType: '限时追光（永不进常驻，定时复刻）',
    standardEntryRule: '所有限时追光 6★/5★ 阁均不进常驻；官方高频排期开启「复刻追光」，保留玩家上期部件进度及复刻分解商店。',
    comparisonNote: '与《闪耀暖暖》正面竞争，去掉了“强制绑死影与回响”的门槛，把复抽驱动力巧妙转化成了“全分区自由染色色盘 + 分解换绝版大件/背景”。',
    mechanismHighlights: [
      '明面 6★ 部件综合概率达 6.86%，配合 25 抽保底新部件，约 205 抽即达 11 件全齐。',
      '首创将“染色色盘拓展”与“分解商店兑换限定背景/散件”绑定为主要重复抽卡消纳出口。',
      '单抽 118 钻配高频三周限时追光，节奏极其稳定且可预期。',
    ],
  },
  {
    id: 'ruyuan',
    eraId: 'f_era3',
    eraLabel: '第三阶段 · 2023/2024',
    name: '如鸢 / 代号鸢',
    englishName: 'Ashes of the Kingdom',
    developer: '灵犀互娱',
    releaseDate: '2023.03 / 2024.09',
    genre: 'card',
    genreLabel: '女性向群像卡牌',
    rarityLabel: '绝密(SSR)',
    baseRatePct: 3.0,
    consolidatedRatePct: 3.85,
    pityType: '40抽超短硬保底（当期不继承）',
    hardPityPulls: 40,
    softPityRule: '行业内极罕见的 3% 超高基础率 + 每 40 抽必出绝密密探的极短硬保底；但所有限定初见池的保底计数均随卡池结束清零，互不继承。',
    upAndCarryOverRule: '通常单人限定 UP 占出金率的 40%–50%，由于没有跨池大保底继承规则，脸黑存在连歪风险，建议攒 80–120 抽再下池。',
    expectedSingleGoldPulls: 23.5,
    expectedTargetPulls: 42,
    targetLabel: '1张当期绝密UP',
    maxDupeSpecLabel: '5星满星 6 张（2星质变约2–3张）',
    expectedFullBuildPulls: 252,
    dupeOrSetSummary: '叠星满配共需约 6 张，但核心输出/人权密探多在「2星」即解锁关键命盘质变（约95抽可达成），平民与微氪止损线极清晰。',
    ticketCurrency: '200白金币/抽（月卡1600十连/基金极廉价）',
    rmbPerPullDirect: 20.0,
    rmbPerPull648: 16.0,
    rmbPerPullFirst648: 10.0,
    rmbPerPullPack: 4.5,
    freePullsWeekly: 9,
    freePullsMonthly: 38,
    monthlyPassBonusPulls: 22,
    freeIncomeSummary: '日常、兰台爬塔、据点派遣与维护补偿月产约 35–42 抽（含大量赠送常驻/限定符传）；月卡加 68 元基金使微氪成本低至 ¥3–5/抽。',
    bannerCycleDays: 21,
    bannerCycleLabel: '约 14–21天轮换限定UP密探池',
    oshiCycleDays: 42,
    oshiCycleLabel: '群像抓人权约42天/期',
    newCardPace: '每 2–3 周上新 1–2 位绝密/机密密探',
    limitedType: '限时初见UP · 迅速并入常驻「绣衣天下」',
    standardEntryRule: '极具玩家口碑的循环生态：当期限定绝密密探多在卡池结束数周后自动并入常驻池「绣衣天下」，并常配「300抽自选常驻」活动。',
    comparisonNote: '用“3%高爆率+40抽超短硬保底+速进常驻”对冲掉“进度不继承”的痛点，搭配 2 星质变设计成为近两年最热门的女性向策略卡牌范式。',
    mechanismHighlights: [
      '40 抽就能出一金（期望仅 23.5 抽），正反馈极密，彻底告别《原神》式七八十抽漫长煎熬。',
      '新卡快速并入常驻池，使得非人权卡可以安心跳过，靠后续歪出或常驻自选补齐。',
      '直充原价高达 ¥20/抽，但月卡、68 基金与 1600 白金币折扣十连直接将其压到 ¥4–5 级别。',
    ],
  },
  {
    id: 'beyond_the_world',
    eraId: 'f_era3',
    eraLabel: '第三阶段 · 2024',
    name: '世界之外',
    englishName: 'Beyond the World',
    developer: '网易游戏',
    releaseDate: '2024.01',
    genre: 'otome',
    genreLabel: '无限流乙女向',
    rarityLabel: '世界 / 刹那',
    baseRatePct: 1.5,
    consolidatedRatePct: 2.1,
    pityType: '70小保底 / 140兑换 · 300→400双档票价',
    hardPityPulls: 70,
    softPityRule: '接近 60 抽概率递增，70 抽必出高品级侧影；首次出金 50% 概率为当期 UP，歪后下次必中，配合 140–180 抽空间晶石强换。',
    upAndCarryOverRule: '极具代表性的分层风波：常规“世界”池耗 300 时之华（12 紫钻=¥18），后续高阶“刹那”池单抽涨价 33% 至 400 时之华（16 紫钻=¥24），且高价池仍可能歪出普通世界卡。',
    expectedSingleGoldPulls: 47.6,
    expectedTargetPulls: 68,
    targetLabel: '1张当期限定侧影',
    maxDupeSpecLabel: '满花养成约 5 张（约340抽）',
    expectedFullBuildPulls: 340,
    dupeOrSetSummary: '按常规“世界”品级测算（若按 400 刹那品级池则 RMB 成本整体上浮 33%）；高阶叠花提升属性及解锁部分契约专属互动动作。',
    ticketCurrency: '12紫钻(¥18) · 刹那16紫钻(¥24)',
    rmbPerPullDirect: 18.0,
    rmbPerPull648: 18.0,
    rmbPerPullFirst648: 9.0,
    rmbPerPullPack: 8.0,
    freePullsWeekly: 7,
    freePullsMonthly: 30,
    monthlyPassBonusPulls: 15,
    freeIncomeSummary: '每日 50 黄钻、崩坍之界挑战与周常维护月产约 24–32 抽常规抽数；30 元小月卡每日 150 黄钻约增 15 抽。',
    bannerCycleDays: 21,
    bannerCycleLabel: '约 15–24天一期限时世界之间',
    oshiCycleDays: 42,
    oshiCycleLabel: '4男主单推约42天/期',
    newCardPace: '4位男主每 3 周左右轮开副本主题池',
    limitedType: '限时后快速并入常驻「岁月恒长」',
    standardEntryRule: '绝大多数副本主题限定在活动结束约 2 周后直接并入常驻「岁月恒长」（部分高阶特殊刹那或联动视当期规则复刻）。',
    comparisonNote: '一方面用“两周极速进常驻”降低集卡焦虑，另一方面因率先突破“固定单抽价格契约”将新品质涨价至 400 时之华（¥24/抽）而成为行业教材级争议案例。',
    mechanismHighlights: [
      '与常规二游死守单抽锚点不同，公测后按卡牌品级拆分 300 与 400 紫钻两档票价。',
      '主行按常规世界池（648=432紫钻→¥18/抽）计；若抽刹那池成本直接跃升 33% 至 ¥24/抽。',
      '常规副本卡活动结束两周即进常驻，对微氪单卡收集党反而比永久绝版更宽容。',
    ],
  },
  {
    id: 'lads',
    eraId: 'f_era3',
    eraLabel: '第三阶段 · 2024',
    name: '恋与深空',
    englishName: 'Love and Deepspace',
    developer: '叠纸游戏',
    releaseDate: '2024.01',
    genre: 'otome',
    genreLabel: '3D 动作乙女向',
    rarityLabel: '5星思念 / 成对日卡',
    baseRatePct: 1.0,
    consolidatedRatePct: 2.08,
    pityType: '61软/70小/140大保底 + 选3定1心愿值 + 日卡盒',
    hardPityPulls: 70,
    softPityRule: '前 60 抽 1.0%，第 61 抽起每抽+10% 陡坡，第 70 抽必出 5★（综合约 2.08%）；70 抽小保底 50% 当期 UP，歪后第 2 金 100% 必中，且保底跨同类限定池继承。',
    upAndCarryOverRule: '针对单推痛点设两套独家定轨：① 多男主混池“选 3 名定 1 张”，歪出非目标攒 1 点心愿值下金必中；② 成对日卡池第 150 抽直接赠送「日卡自选盒子」，两张互锁平均仅需 ~128 抽齐套！',
    expectedSingleGoldPulls: 48,
    expectedTargetPulls: 76,
    targetLabel: '单UP 5★（成对日卡约128抽）',
    maxDupeSpecLabel: '成对日卡双3阶拉满 8 张(约540抽)',
    expectedFullBuildPulls: 540,
    dupeOrSetSummary: '单卡 3 阶满叠需 4 张；而搭档作战必需的「限定日卡」成对推出（共 2 张不同卡），叠满 3 阶需 4+4=8 张（含 150 抽盒子及 1–2 阶幻色战衣，全满约 520–560 抽）。',
    ticketCurrency: '150星钻/抽（648常规¥12.04 · 礼包¥4.8）',
    rmbPerPullDirect: 15.0,
    rmbPerPull648: 12.04,
    rmbPerPullFirst648: 7.5,
    rmbPerPullPack: 4.8,
    freePullsWeekly: 6,
    freePullsMonthly: 24,
    monthlyPassBonusPulls: 20,
    freeIncomeSummary: '日常、猎人锦标赛与版本活动月产约 20–26 抽（深空试炼属一次性矿，日常稳态偏紧）；30元月卡每日100钻再增 20 抽。',
    bannerCycleDays: 18,
    bannerCycleLabel: '14–21天高密度无缝轮替（单人/混池/成对日卡）',
    oshiCycleDays: 48,
    oshiCycleLabel: '5男主单推约48天/期',
    newCardPace: '多男主单推月卡与混池穿插，各男主轮流推年度限定成对日卡',
    limitedType: '全部限定（永不进常驻极空回响）',
    standardEntryRule: '官方明确所有限定 5★ 月卡、混池卡及限定成对日卡均绝不加入常驻池「极空回响」，仅在后续以专属限时复刻池返场。',
    comparisonNote: '在 2024 泛向二游被迫“去米池”的同年，反向在 3D 乙游跑通“70/140 继承 + 混池定轨 + 成对日卡 0+1 等效税 + 低折限时礼包”的商业化巅峰。',
    mechanismHighlights: [
      '完美解决乙游多年痛点：混池“选3定1+心愿值”防歪，“成对日卡+150盒”固定齐套止损。',
      '日卡 1 阶（双卡各抽 2 张）往往带有充能加速及专属幻色战衣，构成强中氪付费节点。',
      '与泛向二游相比，无武器池却用“成对日卡”拿回完全等效的 0+1 绑定收益。',
    ],
  },
  {
    id: 'infinity_nikki',
    eraId: 'f_era3',
    eraLabel: '第三阶段 · 2024',
    name: '无限暖暖',
    englishName: 'Infinity Nikki',
    developer: '叠纸游戏',
    releaseDate: '2024.12',
    genre: 'dressup',
    genreLabel: '开放世界换装',
    rarityLabel: '5星套装',
    baseRatePct: 1.5,
    consolidatedRatePct: 6.06,
    pityType: '20抽必出新5★件 · 180抽齐套封顶',
    hardPityPulls: 180,
    softPityRule: '共鸣池每 20 抽必出 1 件未拥有的当期限定 5★ 散件（含保底综合出率高达 6.06%）；9 件套在算术上绝对封顶 180 抽必定集齐！',
    upAndCarryOverRule: '历史性减负：彻底删除《闪耀暖暖》的“设计师之影与回响球”捆绑；首轮集齐全部 9 件即完整解锁能力套装，期间穿插共鸣次数送基础进化材料。',
    expectedSingleGoldPulls: 16.5,
    expectedTargetPulls: 158,
    targetLabel: '1套9件5★齐套',
    maxDupeSpecLabel: '2套全进化异色(约330抽 · 封顶360)',
    expectedFullBuildPulls: 330,
    dupeOrSetSummary: '抽取第 1 套（期望约 158 抽，上限 180 抽）即可畅玩及解锁初阶进化；若要解锁全套终极进化异色与动作特效，必须完整重抽第 2 套（约 320–360 抽）。',
    ticketCurrency: '120钻/抽',
    rmbPerPullDirect: 12.0,
    rmbPerPull648: 9.9,
    rmbPerPullFirst648: 6.0,
    rmbPerPullPack: 5.5,
    freePullsWeekly: 13,
    freePullsMonthly: 55,
    monthlyPassBonusPulls: 23,
    freeIncomeSummary: '42 天大版本全勤常驻活动与探索约产 80–90 抽（折合约 50–60 抽/月）；30 元月卡每日 90 钻月再增 22.5 抽，合计约 78 抽/月。',
    bannerCycleDays: 21,
    bannerCycleLabel: '限定5★大套约 21天（半版本轮换）· 中间穿插10天4★小套',
    oshiCycleDays: 42,
    oshiCycleLabel: '42天版本主推1套',
    newCardPace: '约每 3–6 周一套核心限定 5★（1.5个月大版本）',
    limitedType: '限时共鸣（绝不进常驻遥远之海）',
    standardEntryRule: '所有限定 5★/4★ 服装阁绝不进常驻池「遥远之海」；复刻周期未固定，但遵循叠纸复刻保留历史部件进度传统。',
    comparisonNote: '与同期《蓝色星原》“90 抽全不歪”在底层商业哲学上完全同步：砍掉不透明黑盒捆绑，将付费清晰切分为“180 齐套体验”与“360 全进化重氪外观”。',
    mechanismHighlights: [
      '把散件防重门槛从 25 抽压缩至 20 抽，9 件套封顶降至 180 抽，数学复杂度接近米池 1 大保底。',
      '零氪月产高达 ~55 抽（配合月卡 ~78 抽），大约 2–3 个月即可无痛白嫖整套限定 5★。',
      '取消独立“影+回响”二阶段盲盒，进化变成纯粹的“第 2 套重抽”，玩家心理预期极度透明。',
    ],
  },
];

export const FEMALE_CORE_DIFFERENCES = [
  {
    index: '01',
    title: '定价结构：放弃“¥12.83单一锚点”，转为“高面值原价 + 低折限时礼包”双轨漏斗',
    body: '以《原神》为代表的泛向二游把常规 648 单抽锚定在 ¥12.83 且很少打折；而《光与夜之恋》《如鸢》《世界之外》《恋与深空》等女性向游戏往往把直充原价拔高至 ¥15–24/抽，同时在每个卡池上线大量 ¥3–6.5/抽 的限时十连礼包与月卡特权折扣（比如绘旅人每周 8 折颜料、光夜 20 北极星十连）。它严厉惩罚冲动硬氪，却培养出极高黏性的定期微氪礼包购买习惯。',
  },
  {
    index: '02',
    title: '连带消费替代品：没有“武器池”，但有“散件齐套 / 成对日卡 / 染色拆解”等效税',
    body: '乙游与换装虽不像 ARPG/RPG 那样拆出独立“0+1 武器池”，但商业深度毫不逊色：《闪耀暖暖》《以闪亮之名》《无限暖暖》用“9–14 件散件齐套 + 复苏/进化”替代武器池，《恋与深空》则用“成对日卡必须拿齐 2 张才解锁新搭档形态 + 150 抽自选盒”完成对泛向 0+1 绑定成本的精准平移。',
  },
  {
    index: '03',
    title: '歪卡痛点偏移：从“歪常驻强度废卡”变成“混池怕歪非本命男主”',
    body: '泛向二游玩家多围绕配队强度规划，“50% 歪常驻老角色”是最大怨气来源；但在多男主乙游与偶像游戏中，“单推党”对其他男主的当期限定卡同样毫无消费意愿甚至极其排斥。因此促生了《绘旅人》“许愿定角+160井”、《恋与深空》“混池选 3 定 1 心愿值”、《如鸢》“数周后速进常驻”等精准疏导规则。',
  },
  {
    index: '04',
    title: '高叠卡驱动与入常驻分化：外观异色情绪溢价 vs 90天/两周极速进常驻',
    body: '除《花亦山》等重度数值卡牌仍走 8 张满破强度路线外，主流乙游与换装的高叠卡高度绑定“情绪与审美溢价”——《偶像梦幻祭2》5 破的 SCR 变色打歌服、《暖暖》的真我复苏与进化异色、《深空》日卡 1–2 阶幻色战衣、《光夜》二段光影。同时在进常驻规则上，女性向赛道比同期泛向“全限定绝不进常驻”更包容，《偶像梦幻祭2》（90天）、《世界之外》（约2周）与《如鸢》（数周）仍保留着高频入常驻生态。',
  },
];

export interface FemaleCurveModelSpec {
  id: string;
  name: string;
  shortLabel: string;
  color: string;
  maxPulls: number;
  expectedSinglePull: number;
  hardCapPulls: number;
  summary: string;
}

export const FEMALE_CARD_CURVE_SPECS: FemaleCurveModelSpec[] = [
  {
    id: 'ruyuan_curve',
    name: '如鸢 / 代号鸢（3% + 40抽硬保底）',
    shortLabel: '如鸢 (40抽硬顶)',
    color: '#14532D',
    maxPulls: 180,
    expectedSinglePull: 23.5,
    hardCapPulls: 40,
    summary: '全程基础 3%，第 40 抽必定触发绝密保底（单金期望约 23.5 抽）；极短周期带来密集正反馈。',
  },
  {
    id: 'light_night_curve',
    name: '光与夜之恋（2% + 61起+10% · 70顶）',
    shortLabel: '光与夜 (61软/70顶)',
    color: '#9A3412',
    maxPulls: 180,
    expectedSinglePull: 40.5,
    hardCapPulls: 70,
    summary: '前 60 抽 2%，61 抽起每抽暴增 10% 至 70 抽封顶（不继承），出金尖峰极其集中于 62–67 抽。',
  },
  {
    id: 'for_all_time_curve',
    name: '时空中的绘旅人（2% + 50软 · 80顶）',
    shortLabel: '绘旅人 (50软/80顶)',
    color: '#1E3A8A',
    maxPulls: 180,
    expectedSinglePull: 37.5,
    hardCapPulls: 80,
    summary: '前 50 抽 2%，51 抽起每抽+2%（71抽起加速至+5.8%+），80 抽封顶；兼顾 160 抽许愿自选。',
  },
  {
    id: 'huayishan_curve',
    name: '花亦山心之月（1.5% + 51软 · 80顶）',
    shortLabel: '花亦山 (51软/80顶)',
    color: '#B45309',
    maxPulls: 180,
    expectedSinglePull: 48.0,
    hardCapPulls: 80,
    summary: '仿《明日方舟》51 抽起软保底递增至 80 抽硬保底 UR；单 UR 期望约 48 抽，歪 1 后下次必中 UP。',
  },
  {
    id: 'lads_curve',
    name: '恋与深空（1% + 61起+10% · 70小/140大）',
    shortLabel: '恋与深空 (61软/70小)',
    color: '#7C2D12',
    maxPulls: 180,
    expectedSinglePull: 48.0,
    hardCapPulls: 70,
    summary: '基础率 1%，61 抽起每抽+10% 于 70 抽必出 5★（期望 48 抽）；跨池继承 50% 小保底与 140 抽必中大保底。',
  },
  {
    id: 'tears_curve',
    name: '未定事件簿（1.6%平直 · 100硬保底）',
    shortLabel: '未定 (100抽平直硬顶)',
    color: '#0F766E',
    maxPulls: 180,
    expectedSinglePull: 48.0,
    hardCapPulls: 100,
    summary: '无过程软保底递增，前 99 抽恒定 1.6%，第 100 抽直接跳变至 100% 硬保底且跨期继承。',
  },
  {
    id: 'es2_curve',
    name: '偶像梦幻祭2（3%无软保底 · 300纯井）',
    shortLabel: 'ES2 (无软保底/300井)',
    color: '#4338CA',
    maxPulls: 300,
    expectedSinglePull: 33.3,
    hardCapPulls: 300,
    summary: '日系纯几何分布：单 5★ 基础率 3% 虽高（期望 33.3 抽），但因无过程保底，当期 UP 1% 需靠 300 抽硬币天井封顶。',
  },
  {
    id: 'genshin_ref_curve',
    name: '[同期对照] 原神标准米池（0.6%+74软+90顶）',
    shortLabel: '[对照] 原神标准米池',
    color: '#78716C',
    maxPulls: 180,
    expectedSinglePull: 62.5,
    hardCapPulls: 90,
    summary: '用于与女性向模型直接参照：0.6% 极低基率压低前期出金，到 74–82 抽产生全行业最陡峭的 6%/抽斜率。',
  },
];

export interface CurvePoint {
  pull: number;
  p: number; // per-pull probability (%)
  cdfSingle: number; // cumulative probability of >= 1 target/gold by pull N (%)
  cdfUp: number; // cumulative probability of obtaining target UP by pull N (%)
}

function getCardSingleRateAtPull(modelId: string, n: number): number {
  switch (modelId) {
    case 'ruyuan_curve': {
      if (n >= 40) return 1.0;
      return 0.03;
    }
    case 'light_night_curve': {
      if (n >= 70) return 1.0;
      if (n <= 60) return 0.02;
      return Math.min(1.0, 0.02 + (n - 60) * 0.1);
    }
    case 'for_all_time_curve': {
      if (n >= 80) return 1.0;
      if (n <= 50) return 0.02;
      if (n <= 70) return Math.min(1.0, 0.02 + (n - 50) * 0.02);
      return Math.min(1.0, 0.42 + (n - 70) * 0.058);
    }
    case 'huayishan_curve': {
      if (n >= 80) return 1.0;
      if (n <= 50) return 0.015;
      return Math.min(1.0, 0.015 + (n - 50) * 0.033);
    }
    case 'lads_curve': {
      if (n >= 70) return 1.0;
      if (n <= 60) return 0.01;
      return Math.min(1.0, 0.01 + (n - 60) * 0.1);
    }
    case 'tears_curve': {
      if (n >= 100) return 1.0;
      return 0.016;
    }
    case 'es2_curve': {
      if (n >= 300) return 1.0;
      return 0.03;
    }
    case 'genshin_ref_curve': {
      if (n >= 90) return 1.0;
      if (n <= 73) return 0.006;
      return Math.min(1.0, 0.006 + (n - 73) * 0.06);
    }
    default:
      return 0.01;
  }
}

export function buildFemaleCardCurve(modelId: string, maxHorizon = 180): CurvePoint[] {
  const points: CurvePoint[] = [];
  // Track state for first gold & second gold (UP guarantee) via discrete Markov chain
  // State: [0 golds yet with pity k, 1 non-UP gold with pity k, got UP]
  const cap =
    modelId === 'ruyuan_curve'
      ? 40
      : modelId === 'light_night_curve' || modelId === 'lads_curve'
        ? 70
        : modelId === 'for_all_time_curve' || modelId === 'huayishan_curve'
          ? 80
          : modelId === 'genshin_ref_curve'
            ? 90
            : modelId === 'tears_curve'
              ? 100
              : 300;

  let probNoGold = new Array<number>(cap + 1).fill(0);
  let probOneLose = new Array<number>(cap + 1).fill(0);
  probNoGold[0] = 1;
  let gotUp = 0;

  // Approximate first-gold UP win rate
  const upWinShare =
    modelId === 'tears_curve'
      ? 1.0 // single-LI 100-pity UP guarantee (for single UP pool comparison)
      : modelId === 'es2_curve'
        ? 1 / 3 // 1.0% UP out of 3.0%
        : modelId === 'ruyuan_curve'
          ? 0.45
          : modelId === 'for_all_time_curve'
            ? 0.5
            : 0.5;

  // For single-gold CDF independent tracking
  let survivalSingle = 1;

  for (let pull = 1; pull <= maxHorizon; pull++) {
    const rateN = getCardSingleRateAtPull(modelId, pull);
    if (pull <= cap) {
      survivalSingle *= 1 - rateN;
    } else {
      survivalSingle = 0;
    }

    const nextNoGold = new Array<number>(cap + 1).fill(0);
    const nextOneLose = new Array<number>(cap + 1).fill(0);

    for (let pity = 0; pity < cap; pity++) {
      const stepN = pity + 1;
      const r = getCardSingleRateAtPull(modelId, stepN);

      if (probNoGold[pity] > 0) {
        const mass = probNoGold[pity];
        const miss = mass * (1 - r);
        const hit = mass * r;
        if (stepN < cap) {
          nextNoGold[stepN] += miss;
        }
        gotUp += hit * upWinShare;
        nextOneLose[0] += hit * (1 - upWinShare);
      }

      if (probOneLose[pity] > 0) {
        const mass = probOneLose[pity];
        const miss = mass * (1 - r);
        const hit = mass * r;
        if (stepN < cap) {
          nextOneLose[stepN] += miss;
        }
        if (modelId === 'es2_curve') {
          // ES2: 3% per pull with 1/3 UP share until 300 hard exchange well
          gotUp += hit * upWinShare;
          nextOneLose[0] += hit * (1 - upWinShare);
        } else if (modelId === 'ruyuan_curve') {
          // Ruyuan has no 50/50 -> 100% guarantee carryover inside same pool, each gold stays 45% UP
          gotUp += hit * upWinShare;
          nextOneLose[0] += hit * (1 - upWinShare);
        } else {
          // Guaranteed UP on 2nd gold!
          gotUp += hit;
        }
      }
    }

    // Hard well / coin exchange overrides
    if (modelId === 'light_night_curve' && pull === 140) {
      gotUp = 1.0;
    } else if (modelId === 'for_all_time_curve' && pull === 160) {
      gotUp = 1.0;
    } else if (modelId === 'es2_curve' && pull >= 300) {
      gotUp = 1.0;
    }

    probNoGold = nextNoGold;
    probOneLose = nextOneLose;

    points.push({
      pull,
      p: Number(((pull <= cap ? rateN : 0) * 100).toFixed(2)),
      cdfSingle: Number(((1 - survivalSingle) * 100).toFixed(2)),
      cdfUp: Number((Math.min(1, gotUp) * 100).toFixed(2)),
    });
  }

  return points;
}

export interface DressupCurveSpec {
  id: string;
  name: string;
  shortLabel: string;
  color: string;
  pieces: number;
  pityPerPiece: number;
  hardCap: number;
  expectedPulls: number;
  summary: string;
}

export const DRESSUP_CURVE_SPECS: DressupCurveSpec[] = [
  {
    id: 'inf_nikki_set',
    name: '无限暖暖（9件套 · 每20抽必出新件）',
    shortLabel: '无限暖暖 (180封顶)',
    color: '#1E3A8A',
    pieces: 9,
    pityPerPiece: 20,
    hardCap: 180,
    expectedPulls: 158,
    summary: '无影与回响捆绑，每 20 抽必出 1 件未拥有 5★，期望 ~158 抽、硬上限 180 抽必定整套毕业。',
  },
  {
    id: 'life_makeover_set',
    name: '以闪亮之名（11件套 · 每25抽必出新件）',
    shortLabel: '以闪亮之名 (275封顶)',
    color: '#14532D',
    pieces: 11,
    pityPerPiece: 25,
    hardCap: 275,
    expectedPulls: 205,
    summary: '6★ 基础散件率较高（6.86%）配合 25 抽防重保底，实测多在 195–220 抽集齐全套 11 件。',
  },
  {
    id: 'shining_nikki_set',
    name: '闪耀暖暖（单闪12件+影与复苏回响）',
    shortLabel: '闪耀暖暖 (单闪+复苏)',
    color: '#9A3412',
    pieces: 12,
    pityPerPiece: 25,
    hardCap: 300,
    expectedPulls: 225,
    summary: '除 25 抽不重复散件保底外，真我复苏需同步抽到设计师之影与 1 个回响，尾部波动显著拉宽。',
  },
  {
    id: 'miracle_nikki_node',
    name: '奇迹暖暖（4套节点大阁阶梯解锁）',
    shortLabel: '奇迹暖暖 (大阁节点)',
    color: '#78716C',
    pieces: 4,
    pityPerPiece: 90,
    hardCap: 360,
    expectedPulls: 360,
    summary: '非散件随机，而是按 60 / 120 / 240 / 360 抽固定节点整套解锁，呈现绝对阶梯跳跃形态。',
  },
];

export interface DressupCurvePoint {
  pull: number;
  completionPct: number; // % chance of full set completion by pull N
}

export function buildDressupCompletionCurve(specId: string, maxPull = 380): DressupCurvePoint[] {
  const points: DressupCurvePoint[] = [];

  if (specId === 'miracle_nikki_node') {
    for (let pull = 1; pull <= maxPull; pull++) {
      // Staircase milestones at 60, 120, 240, 360
      let pct = 0;
      if (pull >= 360) pct = 100;
      else if (pull >= 240) pct = 75;
      else if (pull >= 120) pct = 50;
      else if (pull >= 60) pct = 25;
      points.push({ pull, completionPct: pct });
    }
    return points;
  }

  // Exact DP for collecting `pieces` distinct items with guaranteed new item every `pity` pulls!
  const spec = DRESSUP_CURVE_SPECS.find((s) => s.id === specId) ?? DRESSUP_CURVE_SPECS[0];
  const K = spec.pieces;
  const P = spec.pityPerPiece;
  // Base new-piece probability per non-pity pull calibrated to observed expected pulls
  const pNewBase =
    specId === 'inf_nikki_set'
      ? 0.022
      : specId === 'life_makeover_set'
        ? 0.028
        : 0.024; // shining nikki (+ extra tail weight for echo)

  // State dp[collected][pityCounter] (collected: 0..K, pityCounter: 0..P-1)
  let dp: number[][] = Array.from({ length: K + 1 }, () => new Array<number>(P).fill(0));
  dp[0][0] = 1;

  for (let pull = 1; pull <= maxPull; pull++) {
    const next: number[][] = Array.from({ length: K + 1 }, () => new Array<number>(P).fill(0));
    next[K][0] += dp[K][0];

    for (let c = 0; c < K; c++) {
      for (let t = 0; t < P; t++) {
        const mass = dp[c][t];
        if (mass === 0) continue;
        const stepPity = t + 1;
        if (stepPity >= P) {
          // Guaranteed new piece!
          if (c + 1 === K) next[K][0] += mass;
          else next[c + 1][0] += mass;
        } else {
          // Probability of hitting an unowned piece scales lightly or holds steady
          const pHit = pNewBase;
          if (c + 1 === K) next[K][0] += mass * pHit;
          else next[c + 1][0] += mass * pHit;
          next[c][stepPity] += mass * (1 - pHit);
        }
      }
    }
    dp = next;
    // For Shining Nikki, apply echo awakening tail factor (~88% chance echo+1 copy already dropped by set completion, reaching 100% by 320)
    let rawComplete = dp[K][0];
    if (specId === 'shining_nikki_set' && pull < 320) {
      const echoReadyFactor = Math.min(1, 0.55 + Math.max(0, pull - 150) / 360);
      rawComplete = rawComplete * echoReadyFactor;
    }
    points.push({
      pull,
      completionPct: Number((Math.min(1, rawComplete) * 100).toFixed(2)),
    });
  }

  return points;
}

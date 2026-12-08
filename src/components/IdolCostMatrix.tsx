import React, { useMemo, useState } from 'react';
import {
  IDOL_GACHA_GAMES,
  IdolGachaGame,
  IdolGenreFilter,
  IdolPricingScenario,
} from '../data/idolGachaData';

interface IdolCostMatrixProps {
  onSelectGame: (game: IdolGachaGame) => void;
}

type IdolPullChartMode = 'oshi_cycle' | 'server_cycle' | 'pulls_tier' | 'f2p_months';

const IDOL_SCENARIO_LABELS: Record<
  IdolPricingScenario,
  { title: string; subtitle: string; badge: string }
> = {
  regular: {
    title: '常规大额档位（9800日元 / 648直充）',
    subtitle: '以日服最高档 9,800 日元或国服 648 元直充折算单抽成本（约 ¥10–16/抽）',
    badge: '大额直充',
  },
  paidDaily: {
    title: '每日有偿单抽（50/60付费石微氪流）',
    subtitle: '模拟日系招牌微氪方式：每天限定 1 次 50–60 有偿石抽卡（约 ¥3.3–6/抽，吃井周期长）',
    badge: '有偿半价',
  },
  guaranteeBag: {
    title: '必得福袋 / Step-up 特惠包口径',
    subtitle: '模拟周年必得 SSR 自选券与阶梯折扣招募包的折算均价（约 ¥5.5–8/抽）',
    badge: '福袋/特惠',
  },
  direct: {
    title: '零散小额原价直充',
    subtitle: '无大额加赠与折扣下的零散直充单抽价格（约 ¥13.5–19/抽）',
    badge: '零散直充',
  },
};

function getIdolPrice(g: IdolGachaGame, scenario: IdolPricingScenario): number {
  switch (scenario) {
    case 'paidDaily':
      return g.rmbPerPullPaidDaily;
    case 'guaranteeBag':
      return g.rmbPerPullBag;
    case 'direct':
      return g.rmbPerPullDirect;
    case 'regular':
    default:
      return g.rmbPerPullRegular;
  }
}

export const IdolCostMatrix: React.FC<IdolCostMatrixProps> = ({ onSelectGame }) => {
  const [genreFilter, setGenreFilter] = useState<IdolGenreFilter>('all');
  const [scenario, setScenario] = useState<IdolPricingScenario>('regular');
  const [pullChartMode, setPullChartMode] = useState<IdolPullChartMode>('oshi_cycle');

  // Spark Simulator
  const [calcGameId, setCalcGameId] = useState<string>('umamusume');
  const [calcTargetTier, setCalcTargetTier] = useState<'singleUp' | 'spark' | 'full'>('spark');
  const [calcSavedPulls, setCalcSavedPulls] = useState<number>(60);
  const [calcUsePass, setCalcUsePass] = useState<boolean>(false);
  const [calcIncludeOshiCycle, setCalcIncludeOshiCycle] = useState<boolean>(true);

  const filteredGames = useMemo(
    () =>
      genreFilter === 'all'
        ? IDOL_GACHA_GAMES
        : IDOL_GACHA_GAMES.filter((g) => g.genre === genreFilter),
    [genreFilter]
  );

  const calcGame = useMemo(
    () => IDOL_GACHA_GAMES.find((g) => g.id === calcGameId) ?? IDOL_GACHA_GAMES[0],
    [calcGameId]
  );

  const calcMonthlyGain =
    calcGame.freePullsMonthly + (calcUsePass ? calcGame.monthlyPassBonusPulls : 0);
  const calcOshiFree = Math.round((calcMonthlyGain * calcGame.oshiCycleDays) / 30);

  const calcNeededPulls =
    calcTargetTier === 'singleUp'
      ? calcGame.expectedTargetPulls
      : calcTargetTier === 'spark'
        ? (calcGame.sparkPulls ?? calcGame.expectedTargetPulls)
        : calcGame.expectedFullBuildPulls;

  const effectiveSaved = calcSavedPulls + (calcIncludeOshiCycle ? calcOshiFree : 0);
  const calcGapPulls = Math.max(0, calcNeededPulls - effectiveSaved);
  const calcUnitPrice = getIdolPrice(calcGame, scenario);
  const calcGapRmb = Math.round(calcGapPulls * calcUnitPrice);
  const calcMonthsToSave = (
    Math.max(0, calcNeededPulls - calcSavedPulls) / Math.max(1, calcMonthlyGain)
  ).toFixed(1);

  const maxPullScale = useMemo(() => {
    return Math.max(
      ...filteredGames.map((g) =>
        Math.max(
          g.sparkPulls ?? g.expectedTargetPulls,
          Math.round(((g.freePullsMonthly + g.monthlyPassBonusPulls) * g.oshiCycleDays) / 30)
        )
      ),
      300
    );
  }, [filteredGames]);

  const maxFullPullsScale = useMemo(
    () => Math.max(...filteredGames.map((g) => g.expectedFullBuildPulls), 450),
    [filteredGames]
  );

  const maxMonthsScale = useMemo(
    () =>
      Math.max(
        ...filteredGames.map(
          (g) => (g.sparkPulls ?? g.expectedTargetPulls) / Math.max(1, g.freePullsMonthly)
        ),
        10
      ),
    [filteredGames]
  );

  const maxFullRmb = useMemo(() => {
    return Math.max(
      ...filteredGames.map((g) => Math.round(g.expectedFullBuildPulls * getIdolPrice(g, scenario))),
      100
    );
  }, [filteredGames, scenario]);

  return (
    <section id="idol-cost-matrix" className="py-12 border-b border-[#E5DFD3] space-y-10">
      {/* Section Header & Filter */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            三、日系偶像音游与育成支援系成本总表、单推等待周期与入常驻规律
          </p>
          <h3 className="text-2xl font-semibold text-[#1C1917]">
            单 UP 占率、吃井成本、全服 7–14 天短周期 vs 单推轮替周期总表
          </h3>
          <p className="text-sm text-[#44403C] mt-1.5 max-w-2xl">
            偶像企划成员高达 26–190 名，单推玩家在两次本命池之间拥有 60–180+ 天的超长自然攒井期——这解释了为什么即便无软保底且吃井昂贵，日系音游零氪单推仍能长线运转。点击行看详细档案。
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
          {(
            [
              { id: 'all', label: '全部 8 款' },
              { id: 'rhythm', label: '偶像音游 (5)' },
              { id: 'raising', label: '育成支援卡双轨 (3)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setGenreFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                genreFilter === tab.id
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Pricing Scenario Switcher */}
      <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
          <div className="text-xs font-semibold text-[#1C1917]">
            切换测算氪金方式（当前：{IDOL_SCENARIO_LABELS[scenario].title}）
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(IDOL_SCENARIO_LABELS) as IdolPricingScenario[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setScenario(key)}
                className={`px-3 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                  scenario === key
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-white text-[#57534E] border-[#D6CEBE] hover:border-[#1C1917]'
                }`}
              >
                {IDOL_SCENARIO_LABELS[key].title}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-[#57534E]">{IDOL_SCENARIO_LABELS[scenario].subtitle}</p>
      </div>

      {/* Table 1: Rates, Single-UP Share, Spark Cap & RMB Costs */}
      <div>
        <div className="mb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h4 className="text-lg font-semibold text-[#1C1917]">
            表 1：日系偶像与育成系概率、单 UP 占率、吃井门槛与成本总表
          </h4>
          <span className="text-xs text-[#78716C]">
            注：无软保底产品虽总率高达 3%–6%，但因单 UP 率低至 0.4%–0.75%，最坏吃井成本决定实际预算
          </span>
        </div>

        <div className="bg-white border border-[#E5DFD3] overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm min-w-[1060px]">
            <thead>
              <tr className="border-b border-[#E5DFD3] bg-[#FBF9F5] text-xs font-semibold text-[#57534E]">
                <th className="py-3.5 px-4">作品 / 谱系 / 上线</th>
                <th className="py-3.5 px-4">总率 / Fes · 单UP占率</th>
                <th className="py-3.5 px-4">天井 / 缩井与双卡规则</th>
                <th className="py-3.5 px-4">期望 (金 → 单UP / 吃井)</th>
                <th className="py-3.5 px-4">单抽 ({IDOL_SCENARIO_LABELS[scenario].badge})</th>
                <th className="py-3.5 px-4">单UP期望成本 (vs 最坏满井)</th>
                <th className="py-3.5 px-4">满破 / 支援卡4破成本</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DD] text-xs leading-relaxed">
              {filteredGames.map((g) => {
                const unitPrice = getIdolPrice(g, scenario);
                const targetRmb = Math.round(g.expectedTargetPulls * unitPrice);
                const sparkRmb = g.sparkPulls ? Math.round(g.sparkPulls * unitPrice) : null;
                const fullRmb = Math.round(g.expectedFullBuildPulls * unitPrice);
                return (
                  <tr
                    key={g.id}
                    onClick={() => onSelectGame(g)}
                    className="hover:bg-[#FBF9F5] transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4 align-top whitespace-nowrap">
                      <div className="font-semibold text-[#1C1917] text-sm">{g.name}</div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">
                        {g.releaseDate} · {g.developer}
                      </div>
                      <div className="text-[11px] text-[#1E3A8A] font-medium mt-0.5">
                        {g.genreLabel}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#1C1917]">
                        总 {g.baseRatePct}%
                        {g.fesRatePct ? ` (Fes ${g.fesRatePct}%)` : ''}
                      </div>
                      <div className="text-[11px] text-[#9A3412] font-medium mt-0.5">
                        单 UP 仅 {g.singleUpRatePct}%
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-[#44403C] max-w-[215px]">
                      <div className="font-medium text-[#1C1917]">{g.pityType}</div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">{g.ticketCurrency}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="text-[#1C1917]">
                        金 {g.expectedSingleGoldPulls} ·{' '}
                        <strong className="text-[#1E3A8A]">{g.expectedTargetPulls} 抽</strong>
                      </div>
                      <div className="text-[11px] text-[#57534E] mt-0.5">
                        {g.sparkPulls ? `硬井 ${g.sparkPulls} 抽` : '早期无井'} · 满配{' '}
                        {g.expectedFullBuildPulls}抽
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#1C1917]">
                        ¥{unitPrice.toFixed(1)}/抽
                      </div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">
                        常规 ¥{g.rmbPerPullRegular.toFixed(1)} · 有偿每日 ¥
                        {g.rmbPerPullPaidDaily.toFixed(1)}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#1E3A8A] text-sm">
                        ¥{targetRmb.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">
                        {sparkRmb ? `吃井封顶 ¥${sparkRmb.toLocaleString()}` : '早期无硬封顶'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[205px]">
                      <div className="font-mono tabular-nums font-semibold text-[#9A3412]">
                        ¥{fullRmb.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-[#57534E] mt-0.5">
                        {g.maxBreakSpecLabel}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Table 2: Detailed Cadence, Single-Oshi Cycle & Standard Entry */}
      <div>
        <div className="mb-3">
          <h4 className="text-lg font-semibold text-[#1C1917]">
            表 2：日系周期性总表 — 零氪周/月攒抽、7–14天短周期、单推等待周期与入常驻规则
          </h4>
          <p className="text-xs text-[#57534E] mt-1">
            对比全服 7–14 天超快卡池轮换与单推实际 60–180 天本命轮替周期下的自然攒井覆盖率。
          </p>
        </div>

        <div className="bg-white border border-[#E5DFD3] overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm min-w-[1100px]">
            <thead>
              <tr className="border-b border-[#E5DFD3] bg-[#FBF9F5] text-xs font-semibold text-[#57534E]">
                <th className="py-3.5 px-4">作品</th>
                <th className="py-3.5 px-4">零氪周 / 月产出</th>
                <th className="py-3.5 px-4">月卡增幅与纯白嫖攒井</th>
                <th className="py-3.5 px-4">全服卡池轮换频率</th>
                <th className="py-3.5 px-4">单推平均轮替周期</th>
                <th className="py-3.5 px-4">单推周期内自产 vs 吃井</th>
                <th className="py-3.5 px-4">限定 / Fes 与进常驻规则</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DD] text-xs leading-relaxed">
              {filteredGames.map((g) => {
                const sparkCount = g.sparkPulls ?? g.expectedTargetPulls;
                const monthsSparkF2p = (sparkCount / Math.max(1, g.freePullsMonthly)).toFixed(1);
                const monthsSparkPass = (
                  sparkCount / Math.max(1, g.freePullsMonthly + g.monthlyPassBonusPulls)
                ).toFixed(1);
                const oshiF2p = Math.round((g.freePullsMonthly * g.oshiCycleDays) / 30);
                const oshiPass = Math.round(
                  ((g.freePullsMonthly + g.monthlyPassBonusPulls) * g.oshiCycleDays) / 30
                );
                const oshiCoverPct = Math.round((oshiF2p / Math.max(1, sparkCount)) * 100);
                return (
                  <tr
                    key={g.id}
                    onClick={() => onSelectGame(g)}
                    className="hover:bg-[#FBF9F5] transition-colors cursor-pointer"
                  >
                    <td className="py-3.5 px-4 align-top whitespace-nowrap">
                      <div className="font-semibold text-[#1C1917] text-sm">{g.name}</div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">{g.genreLabel}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#14532D]">
                        {g.freePullsMonthly} 抽 / 月
                      </div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">
                        约 {g.freePullsWeekly} 抽 / 周
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="text-[#1C1917] font-medium">
                        月卡 +{g.monthlyPassBonusPulls} 抽（合{' '}
                        {g.freePullsMonthly + g.monthlyPassBonusPulls} 抽/月）
                      </div>
                      <div className="text-[11px] text-[#57534E] mt-0.5">
                        零氪 {monthsSparkF2p}月 · 月卡 {monthsSparkPass}月
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[190px]">
                      <div className="font-medium text-[#1C1917]">{g.bannerCycleLabel}</div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">{g.newCardPace}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top whitespace-nowrap">
                      <div className="font-mono tabular-nums font-semibold text-[#1E3A8A]">
                        约 {g.oshiCycleDays} 天 / 期
                      </div>
                      <div className="text-[11px] text-[#57534E] mt-0.5">{g.oshiCycleLabel}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#14532D]">
                        零氪 {oshiF2p}抽（覆井{oshiCoverPct}%）
                      </div>
                      <div className="text-[11px] text-[#1E3A8A] mt-0.5">
                        月卡 {oshiPass}抽 vs {sparkCount}井
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-[#44403C] max-w-[235px]">
                      <div className="font-medium text-[#9A3412]">{g.limitedType}</div>
                      <div className="text-[11px] mt-0.5">{g.standardEntryRule}</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Full-Width Chart A: TrendSynthesis Style */}
      <div className="bg-white border border-[#E5DFD3] p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
          <div>
            <h3 className="text-lg font-semibold text-[#1C1917]">
              图 4A · 抽数维度与单推轮替周期对比（吃井压力 vs 多角色周期自产）
            </h3>
            <p className="text-xs text-[#78716C] mt-1">
              {pullChartMode === 'oshi_cycle'
                ? '深蓝：单UP期望抽数 · 浅赤陶延伸：吃满天井抽数 · 墨绿实心：单推平均轮替期零氪自产（浅绿延伸：叠加月卡）'
                : pullChartMode === 'server_cycle'
                  ? '深蓝：单UP期望 · 浅赤陶：吃满天井 · 墨绿：全服每 9–14 天活动期免费自产抽数'
                  : pullChartMode === 'pulls_tier'
                    ? '浅蓝：出任意金期望 · 深蓝：单UP期望 · 赤陶：完全体/支援卡4破5张期望'
                    : '计算公式：吃井所需抽数 ÷ 零氪月均免费产出抽数（纯白嫖攒够 1 井的等待月数）'}
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
            {(
              [
                { id: 'oshi_cycle', label: '单推周期 vs 吃井上限' },
                { id: 'server_cycle', label: '全服活动期 vs 天井' },
                { id: 'pulls_tier', label: '金 / UP / 满破抽数' },
                { id: 'f2p_months', label: '零氪攒1井月数' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPullChartMode(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  pullChartMode === tab.id
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5">
          {filteredGames.map((g) => {
            if (pullChartMode === 'oshi_cycle' || pullChartMode === 'server_cycle') {
              const days = pullChartMode === 'oshi_cycle' ? g.oshiCycleDays : g.bannerCycleDays;
              const cycleF2p = Math.round((g.freePullsMonthly * days) / 30);
              const cyclePass = Math.round(
                ((g.freePullsMonthly + g.monthlyPassBonusPulls) * days) / 30
              );
              const cap = g.sparkPulls ?? g.expectedTargetPulls;
              const exp = g.expectedTargetPulls;
              const scale = Math.max(maxPullScale, exp, cap);

              const capPct = Math.min(100, (cap / scale) * 100);
              const expPct = Math.min(100, (exp / scale) * 100);
              const f2pPct = Math.min(100, (cycleF2p / scale) * 100);
              const passPct = Math.min(100, (cyclePass / scale) * 100);
              const coverPct = Math.round((cycleF2p / Math.max(1, cap)) * 100);

              return (
                <div key={g.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-4 sm:col-span-3 md:col-span-2 min-w-0">
                    <div className="font-medium text-[#1C1917] truncate">{g.name}</div>
                    <div className="text-[11px] text-[#78716C] truncate">
                      {pullChartMode === 'oshi_cycle'
                        ? g.oshiCycleLabel
                        : `全服 ${g.bannerCycleDays}天/期`}
                    </div>
                  </div>
                  <div className="col-span-4 sm:col-span-5 md:col-span-6 space-y-1">
                    <div className="w-full h-2.5 bg-[#F7F4EE] relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#9A3412]/50"
                        style={{ width: `${capPct}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                        style={{ width: `${expPct}%` }}
                      />
                    </div>
                    <div className="w-full h-2.5 bg-[#F7F4EE] relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#14532D]/35"
                        style={{ width: `${passPct}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 bg-[#14532D]"
                        style={{ width: `${f2pPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-4 md:col-span-4 text-right font-mono tabular-nums leading-tight">
                    <div className="whitespace-nowrap">
                      <span className="font-semibold text-[#1E3A8A]">期望 {exp}</span>
                      <span className="text-[#A8A29E] mx-1">/</span>
                      <span className="text-[#9A3412]">井 {cap}抽</span>
                    </div>
                    <div className="whitespace-nowrap mt-0.5">
                      <span className="font-semibold text-[#14532D]">
                        零氪产 {cycleF2p}抽 (覆井{coverPct}%)
                      </span>
                      <span className="text-[#78716C] ml-1.5 hidden sm:inline">
                        · 月卡 {cyclePass}抽
                      </span>
                    </div>
                  </div>
                </div>
              );
            }

            if (pullChartMode === 'pulls_tier') {
              const goldPct = (g.expectedSingleGoldPulls / maxFullPullsScale) * 100;
              const upPct = (g.expectedTargetPulls / maxFullPullsScale) * 100;
              const fullPct = (g.expectedFullBuildPulls / maxFullPullsScale) * 100;
              return (
                <div key={g.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-4 sm:col-span-3 md:col-span-2 min-w-0">
                    <div className="font-medium text-[#1C1917] truncate">{g.name}</div>
                    <div className="text-[11px] text-[#78716C] truncate">{g.maxBreakSpecLabel}</div>
                  </div>
                  <div className="col-span-5 sm:col-span-6 md:col-span-7">
                    <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                        style={{ width: `${fullPct}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                        style={{ width: `${upPct}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 bg-[#93C5FD]/65"
                        style={{ width: `${goldPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                    <span className="text-[#57534E]">{g.expectedSingleGoldPulls}</span>
                    <span className="text-[#A8A29E] mx-1">/</span>
                    <span className="font-semibold text-[#1E3A8A]">{g.expectedTargetPulls}</span>
                    <span className="text-[#A8A29E] mx-1">/</span>
                    <span className="font-semibold text-[#9A3412]">
                      {g.expectedFullBuildPulls} 抽
                    </span>
                  </div>
                </div>
              );
            }

            const sparkCount = g.sparkPulls ?? g.expectedTargetPulls;
            const months = sparkCount / Math.max(1, g.freePullsMonthly);
            const monthsPct = (months / maxMonthsScale) * 100;
            return (
              <div key={g.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                <div className="col-span-4 sm:col-span-3 md:col-span-2 font-medium text-[#1C1917] truncate">
                  {g.name}
                </div>
                <div className="col-span-5 sm:col-span-6 md:col-span-7">
                  <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-[#14532D]"
                      style={{ width: `${monthsPct}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                  <span className="font-semibold text-[#14532D]">{months.toFixed(1)} 个月</span>
                  <span className="text-[#78716C] ml-1.5 hidden sm:inline">
                    ({sparkCount}÷{g.freePullsMonthly})
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 pt-3 border-t border-[#ECE7DD] text-xs text-[#78716C]">
          口径注释：单推平均轮替期按各作活跃角色库均摊估算——《CGSS》（约190人）单推周期常超 180 天；《ES2》（~50人）约 135 天；《邦邦》（40人）约 105 天；《PJSK》（26人）约 95 天；《SIF》《闪耀色彩》约 90 天；而《学园偶像大师》（10人）与《赛马娘》（人权 S 卡/本命约每两月抓核心）单推周期约 60 天。
        </p>
      </div>

      {/* Full-Width Chart B: Single UP vs Full Break RMB Cost */}
      <div className="bg-white border border-[#E5DFD3] p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
          <div>
            <h3 className="text-lg font-semibold text-[#1C1917]">
              图 4B · 单 UP 期望 vs 满破/4破支援卡人民币成本（当前口径：{IDOL_SCENARIO_LABELS[scenario].title}）
            </h3>
            <p className="text-xs text-[#78716C] mt-1">
              深蓝：获取 1 张当期 UP 期望成本 · 赤陶：拉满星/支援卡 4 破（5 张）完全体期望成本
            </p>
          </div>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
            {(Object.keys(IDOL_SCENARIO_LABELS) as IdolPricingScenario[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setScenario(key)}
                className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  scenario === key
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {IDOL_SCENARIO_LABELS[key].badge}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5">
          {filteredGames.map((g) => {
            const unitPrice = getIdolPrice(g, scenario);
            const upRmb = Math.round(g.expectedTargetPulls * unitPrice);
            const fullRmb = Math.round(g.expectedFullBuildPulls * unitPrice);
            const upPct = Math.max(2, (upRmb / maxFullRmb) * 100);
            const fullPct = Math.max(3, (fullRmb / maxFullRmb) * 100);
            return (
              <div key={g.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                <div className="col-span-4 sm:col-span-3 md:col-span-2 min-w-0">
                  <div className="font-medium text-[#1C1917] truncate">{g.name}</div>
                  <div className="text-[11px] text-[#78716C] truncate">{g.maxBreakSpecLabel}</div>
                </div>
                <div className="col-span-5 sm:col-span-6 md:col-span-7">
                  <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                      style={{ width: `${fullPct}%` }}
                    />
                    <div
                      className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                      style={{ width: `${upPct}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                  <span className="font-semibold text-[#1E3A8A]">¥{upRmb.toLocaleString()}</span>
                  <span className="text-[#A8A29E] mx-1">/</span>
                  <span className="font-semibold text-[#9A3412]">
                    ¥{fullRmb.toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full-Width Interactive Spark Budget Simulator */}
      <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-6 md:p-8">
        <div className="pb-4 mb-6 border-b border-[#E5DFD3]">
          <h4 className="text-lg font-semibold text-[#1C1917]">
            交互式日系“单推等井期 + 支援卡满破”预算试算器
          </h4>
          <p className="text-xs text-[#57534E] mt-1">
            核算在单推等待本命或抓重点人权卡的周期内，自然存钻后吃井或硬冲 4 破支援卡的实际资金缺口
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-[#1C1917] mb-1.5">1. 选择目标游戏</label>
                <select
                  value={calcGameId}
                  onChange={(e) => setCalcGameId(e.target.value)}
                  className="w-full bg-white border border-[#D6CEBE] px-3 py-2 text-xs text-[#1C1917]"
                >
                  {IDOL_GACHA_GAMES.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}（{g.oshiCycleLabel}）
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#1C1917] mb-1.5">2. 目标规格</label>
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setCalcTargetTier('singleUp')}
                    className={`p-2 border text-left transition-colors cursor-pointer ${
                      calcTargetTier === 'singleUp'
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-white text-[#1C1917] border-[#D6CEBE]'
                    }`}
                  >
                    期望单UP ({calcGame.expectedTargetPulls})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcTargetTier('spark')}
                    className={`p-2 border text-left transition-colors cursor-pointer ${
                      calcTargetTier === 'spark'
                        ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                        : 'bg-white text-[#1C1917] border-[#D6CEBE]'
                    }`}
                  >
                    稳吃1井 ({calcGame.sparkPulls ?? calcGame.expectedTargetPulls})
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcTargetTier('full')}
                    className={`p-2 border text-left transition-colors cursor-pointer ${
                      calcTargetTier === 'full'
                        ? 'bg-[#9A3412] text-white border-[#9A3412]'
                        : 'bg-white text-[#1C1917] border-[#D6CEBE]'
                    }`}
                  >
                    满破/4破 ({calcGame.expectedFullBuildPulls})
                  </button>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-semibold text-[#1C1917] mb-1">
                <span>3. 现有已囤抽数</span>
                <span className="font-mono tabular-nums text-[#1E3A8A]">{calcSavedPulls} 抽</span>
              </div>
              <input
                type="range"
                min={0}
                max={480}
                step={10}
                value={calcSavedPulls}
                onChange={(e) => setCalcSavedPulls(Number(e.target.value))}
                className="w-full accent-[#1C1917] cursor-pointer"
              />
            </div>

            <div className="flex flex-wrap gap-5 pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={calcUsePass}
                  onChange={(e) => setCalcUsePass(e.target.checked)}
                  className="accent-[#1C1917]"
                />
                <span className="text-[#1C1917]">
                  计入月卡/通行证（每月多攒 +{calcGame.monthlyPassBonusPulls} 抽）
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={calcIncludeOshiCycle}
                  onChange={(e) => setCalcIncludeOshiCycle(e.target.checked)}
                  className="accent-[#1C1917]"
                />
                <span className="text-[#1C1917]">
                  计入 1 轮单推等井期自然攒抽（{calcGame.oshiCycleDays}天期可攒 +{calcOshiFree} 抽）
                </span>
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5DFD3] p-5 space-y-3">
            <div className="flex justify-between items-baseline text-xs">
              <span className="text-[#57534E]">目标所需总抽数</span>
              <span className="font-mono tabular-nums font-semibold text-[#1C1917]">
                {calcNeededPulls} 抽
              </span>
            </div>
            <div className="flex justify-between items-baseline text-xs">
              <span className="text-[#57534E]">存货 + 单推期自产</span>
              <span className="font-mono tabular-nums font-semibold text-[#14532D]">
                {effectiveSaved} 抽（差 <span className="text-[#9A3412]">{calcGapPulls} 抽</span>）
              </span>
            </div>
            <div className="flex justify-between items-baseline text-xs">
              <span className="text-[#57534E]">纯靠现存继续白嫖等</span>
              <span className="font-mono tabular-nums text-[#57534E]">
                约 {calcMonthsToSave} 个月（月产 {calcMonthlyGain} 抽）
              </span>
            </div>
            <div className="pt-3 border-t border-[#ECE7DD] flex justify-between items-baseline">
              <span className="text-xs font-semibold text-[#1C1917]">
                按「{IDOL_SCENARIO_LABELS[scenario].badge}」补齐缺口
              </span>
              <span className="text-2xl font-mono tabular-nums font-semibold text-[#1E3A8A]">
                ¥{calcGapRmb.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

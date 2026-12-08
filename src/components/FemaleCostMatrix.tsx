import React, { useMemo, useState } from 'react';
import {
  FEMALE_GACHA_GAMES,
  FemaleGachaGame,
  FemaleGenreFilter,
  FemalePricingScenario,
} from '../data/femaleGachaData';

interface FemaleCostMatrixProps {
  onSelectGame: (game: FemaleGachaGame) => void;
}

type FemalePullChartMode = 'oshi_cycle' | 'server_cycle' | 'pulls_tier' | 'f2p_months';

const SCENARIO_LABELS: Record<
  FemalePricingScenario,
  { title: string; subtitle: string; badge: string }
> = {
  pack: {
    title: '限时礼包 / 月卡实付档',
    subtitle: '模拟女性向玩家主流玩法：囤限时十连礼包、密约/战令与优惠直购包（通常 ¥3–8/抽）',
    badge: '礼包实付',
  },
  regular648: {
    title: '常规 648 元直充档',
    subtitle: '不含首充双倍与限时礼包，纯按常规最高充值档位折算单抽价格（¥4.5–18/抽）',
    badge: '常规648',
  },
  direct: {
    title: '无优惠零散直充原价',
    subtitle: '直接按商店原价钻石/北极星/紫钻兑换抽取（《世界之外》刹那池达 ¥24/抽）',
    badge: '直充原价',
  },
  first648: {
    title: '年度首充双倍 648 档',
    subtitle: '含一年一度重置的首充双倍赠送额度折算单抽成本',
    badge: '首充双倍',
  },
};

function getPricePerPull(g: FemaleGachaGame, scenario: FemalePricingScenario): number {
  switch (scenario) {
    case 'pack':
      return g.rmbPerPullPack;
    case 'direct':
      return g.rmbPerPullDirect;
    case 'first648':
      return g.rmbPerPullFirst648;
    case 'regular648':
    default:
      return g.rmbPerPull648;
  }
}

function getEffectiveCap(g: FemaleGachaGame): number {
  if (g.id === 'lads') return 140;
  if (g.id === 'light_and_night') return 140;
  if (g.id === 'for_all_time') return 160;
  if (g.id === 'huayishan') return 160;
  if (g.id === 'beyond_the_world') return 140;
  if (g.id === 'ruyuan') return 80;
  return g.hardPityPulls ?? 180;
}

export const FemaleCostMatrix: React.FC<FemaleCostMatrixProps> = ({ onSelectGame }) => {
  const [genreFilter, setGenreFilter] = useState<FemaleGenreFilter>('all');
  const [scenario, setScenario] = useState<FemalePricingScenario>('pack');
  const [pullChartMode, setPullChartMode] = useState<FemalePullChartMode>('oshi_cycle');

  // Budget simulator state
  const [calcGameId, setCalcGameId] = useState<string>('lads');
  const [calcTargetTier, setCalcTargetTier] = useState<'single' | 'full'>('single');
  const [calcSavedPulls, setCalcSavedPulls] = useState<number>(40);
  const [calcUseMonthlyPass, setCalcUseMonthlyPass] = useState<boolean>(true);
  const [calcIncludeOshiCycle, setCalcIncludeOshiCycle] = useState<boolean>(true);

  const filteredGames = useMemo(
    () =>
      genreFilter === 'all'
        ? FEMALE_GACHA_GAMES
        : FEMALE_GACHA_GAMES.filter((g) => g.genre === genreFilter),
    [genreFilter]
  );

  const calcGame = useMemo(
    () => FEMALE_GACHA_GAMES.find((g) => g.id === calcGameId) ?? FEMALE_GACHA_GAMES[0],
    [calcGameId]
  );

  const calcMonthlyGain =
    calcGame.freePullsMonthly + (calcUseMonthlyPass ? calcGame.monthlyPassBonusPulls : 0);
  const calcOshiCycleFree = Math.round((calcMonthlyGain * calcGame.oshiCycleDays) / 30);
  const calcNeededPulls =
    calcTargetTier === 'single' ? calcGame.expectedTargetPulls : calcGame.expectedFullBuildPulls;
  const effectiveAvailablePulls =
    calcSavedPulls + (calcIncludeOshiCycle ? calcOshiCycleFree : 0);
  const calcGapPulls = Math.max(0, calcNeededPulls - effectiveAvailablePulls);
  const calcUnitPrice = getPricePerPull(calcGame, scenario);
  const calcGapRmbSelected = Math.round(calcGapPulls * calcUnitPrice);
  const calcGapRmbDirect = Math.round(calcGapPulls * calcGame.rmbPerPullDirect);
  const calcMonthsToSave = (
    Math.max(0, calcNeededPulls - calcSavedPulls) / Math.max(1, calcMonthlyGain)
  ).toFixed(1);

  const maxPullScale = useMemo(() => {
    return Math.max(
      ...filteredGames.map((g) =>
        Math.max(
          getEffectiveCap(g),
          Math.round(
            ((g.freePullsMonthly + g.monthlyPassBonusPulls) * g.oshiCycleDays) / 30
          )
        )
      ),
      300
    );
  }, [filteredGames]);

  const maxFullTierPulls = useMemo(
    () => Math.max(...filteredGames.map((g) => g.expectedFullBuildPulls), 400),
    [filteredGames]
  );

  const maxMonthsScale = useMemo(
    () =>
      Math.max(
        ...filteredGames.map((g) => g.expectedTargetPulls / Math.max(1, g.freePullsMonthly)),
        5
      ),
    [filteredGames]
  );

  const maxFullBuildRmb = useMemo(() => {
    return Math.max(
      ...filteredGames.map((g) =>
        Math.round(g.expectedFullBuildPulls * getPricePerPull(g, scenario))
      ),
      100
    );
  }, [filteredGames, scenario]);

  return (
    <section id="female-cost-matrix" className="py-12 border-b border-[#E5DFD3] space-y-10">
      {/* Header & Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            三、十四款女性向代表作成本总表、单推周期对比与试算模型
          </p>
          <h3 className="text-2xl font-semibold text-[#1C1917]">
            概率期望、四情境 RMB 成本、全服 vs 单推周期与进常驻对照总表
          </h3>
          <p className="text-sm text-[#44403C] mt-1.5 max-w-2xl">
            乙女与多偶像游戏的关键生存逻辑在于“单推跳池”：虽然全服每 14–21 天换池，但聚焦单男主的实际下池周期约 42–48 天（《ES2》约 135 天）。点击任意表格行可查看单作深度档案。
          </p>
        </div>

        <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
          {(
            [
              { id: 'all', label: '全部 14 款' },
              { id: 'otome', label: '乙女向 (6)' },
              { id: 'dressup', label: '换装向 (4)' },
              { id: 'card', label: '群像/偶像 (4)' },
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
            切换测算氪金口径（当前：{SCENARIO_LABELS[scenario].title}）
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(SCENARIO_LABELS) as FemalePricingScenario[]).map((key) => (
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
                {SCENARIO_LABELS[key].title}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs text-[#57534E]">{SCENARIO_LABELS[scenario].subtitle}</p>
      </div>

      {/* Table 1: Probability, Expected Pulls & Multi-Scenario RMB Cost */}
      <div>
        <div className="mb-3 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h4 className="text-lg font-semibold text-[#1C1917]">
            表 1：女性向抽卡概率、单目标 / 满配期望与四情境人民币成本总表
          </h4>
          <span className="text-xs text-[#78716C]">
            注：《世界之外》主行按常规 300 时之华（¥18）计，刹那 400 池再 +33%；《食物语》7花可用免费调料替代
          </span>
        </div>

        <div className="bg-white border border-[#E5DFD3] overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm min-w-[1060px]">
            <thead>
              <tr className="border-b border-[#E5DFD3] bg-[#FBF9F5] text-xs font-semibold text-[#57534E]">
                <th className="py-3.5 px-4">作品 / 分支 / 上线</th>
                <th className="py-3.5 px-4">基础与综合率</th>
                <th className="py-3.5 px-4">核心保底 / 齐套机制</th>
                <th className="py-3.5 px-4">目标期望 (金 → 目标 / 满配)</th>
                <th className="py-3.5 px-4">单抽成本 ({SCENARIO_LABELS[scenario].badge})</th>
                <th className="py-3.5 px-4">单目标实付成本 (对比原价)</th>
                <th className="py-3.5 px-4">满叠 / 全进化成本</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DD] text-xs leading-relaxed">
              {filteredGames.map((g) => {
                const unitPrice = getPricePerPull(g, scenario);
                const targetRmb = Math.round(g.expectedTargetPulls * unitPrice);
                const targetDirectRmb = Math.round(g.expectedTargetPulls * g.rmbPerPullDirect);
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
                      <div className="text-[11px] text-[#9A3412] font-medium mt-0.5">
                        {g.genreLabel}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#1C1917]">
                        {g.rarityLabel} {g.baseRatePct}%
                      </div>
                      <div className="text-[11px] text-[#78716C]">
                        综合 {g.consolidatedRatePct}%
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-[#44403C] max-w-[210px]">
                      <div className="font-medium text-[#1C1917]">{g.pityType}</div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">
                        {g.hardPityPulls ? `单阶/齐套封顶 ${g.hardPityPulls} 抽` : '无固定上限'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="text-[#1C1917]">
                        金 {g.expectedSingleGoldPulls} ·{' '}
                        <strong className="text-[#1E3A8A]">
                          {g.expectedTargetPulls} 抽
                        </strong>
                      </div>
                      <div className="text-[11px] text-[#57534E] mt-0.5">
                        {g.targetLabel} · 满配 {g.expectedFullBuildPulls}抽
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#1C1917]">
                        ¥{unitPrice.toFixed(2)}/抽
                      </div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">
                        原价 ¥{g.rmbPerPullDirect.toFixed(0)} · 礼包 ¥{g.rmbPerPullPack.toFixed(1)}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#1E3A8A] text-sm">
                        ¥{targetRmb.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">
                        纯原价需 ¥{targetDirectRmb.toLocaleString()}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[190px]">
                      <div className="font-mono tabular-nums font-semibold text-[#9A3412]">
                        ¥{fullRmb.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-[#57534E] mt-0.5">
                        {g.maxDupeSpecLabel}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Table 2: Detailed Cadence, Single-Oshi Cycle & Standard Pool Entry */}
      <div>
        <div className="mb-3">
          <h4 className="text-lg font-semibold text-[#1C1917]">
            表 2：女性向详细周期性总表 — 周/月零氪产出、单推平均本命周期与进常驻/复刻规则
          </h4>
          <p className="text-xs text-[#57534E] mt-1">
            同时核算「全服每次池周期（14–28天）」与「单推只追本命男主/核心大阁平均周期（42–135天）」，展现乙游单推党与换装党迥异的资源囤积余裕。
          </p>
        </div>

        <div className="bg-white border border-[#E5DFD3] overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm min-w-[1100px]">
            <thead>
              <tr className="border-b border-[#E5DFD3] bg-[#FBF9F5] text-xs font-semibold text-[#57534E]">
                <th className="py-3.5 px-4">作品</th>
                <th className="py-3.5 px-4">零氪周 / 月免费产出</th>
                <th className="py-3.5 px-4">月卡增幅与攒 1 目标耗时</th>
                <th className="py-3.5 px-4">全服卡池开放周期</th>
                <th className="py-3.5 px-4">单推平均周期（本命轮替）</th>
                <th className="py-3.5 px-4">单推周期内自产 vs 目标</th>
                <th className="py-3.5 px-4">限定与进常驻 / 复刻规则</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DD] text-xs leading-relaxed">
              {filteredGames.map((g) => {
                const monthsF2p = (g.expectedTargetPulls / Math.max(1, g.freePullsMonthly)).toFixed(1);
                const monthsPass = (
                  g.expectedTargetPulls / Math.max(1, g.freePullsMonthly + g.monthlyPassBonusPulls)
                ).toFixed(1);
                const oshiF2p = Math.round((g.freePullsMonthly * g.oshiCycleDays) / 30);
                const oshiPass = Math.round(
                  ((g.freePullsMonthly + g.monthlyPassBonusPulls) * g.oshiCycleDays) / 30
                );
                const oshiCoverF2p = Math.round(
                  (oshiF2p / Math.max(1, g.expectedTargetPulls)) * 100
                );
                const oshiCoverPass = Math.round(
                  (oshiPass / Math.max(1, g.expectedTargetPulls)) * 100
                );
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
                        零氪 {monthsF2p}月 · 月卡 {monthsPass}月
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[190px]">
                      <div className="font-medium text-[#1C1917]">{g.bannerCycleLabel}</div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">{g.newCardPace}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top whitespace-nowrap">
                      <div className="font-mono tabular-nums font-semibold text-[#1E3A8A]">
                        平均 {g.oshiCycleDays} 天 / 期
                      </div>
                      <div className="text-[11px] text-[#57534E] mt-0.5">{g.oshiCycleLabel}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#14532D]">
                        零氪 {oshiF2p}抽（覆{oshiCoverF2p}%）
                      </div>
                      <div className="text-[11px] text-[#1E3A8A] mt-0.5">
                        月卡 {oshiPass}抽（覆{oshiCoverPass}%）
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

      {/* Full-Width Chart A: Pull Counts, Single-Oshi Cycle vs Full-Server Cycle (TrendSynthesis Style) */}
      <div className="bg-white border border-[#E5DFD3] p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
          <div>
            <h3 className="text-lg font-semibold text-[#1C1917]">
              图 3A · 抽数维度与单推本命周期对比（全服出卡期 vs 单男主轮替周期产出）
            </h3>
            <p className="text-xs text-[#78716C] mt-1">
              {pullChartMode === 'oshi_cycle'
                ? '深蓝：单目标期望抽数 · 浅赤陶延伸：最坏/吃井上限 · 墨绿实心：单推周期内零氪免费产出（浅绿延伸：叠加小月卡）'
                : pullChartMode === 'server_cycle'
                  ? '深蓝：单目标期望抽数 · 浅赤陶延伸：最坏上限 · 墨绿：全服每次卡池期间（14–28天）内免费自产抽数'
                  : pullChartMode === 'pulls_tier'
                    ? '浅蓝：单金期望 · 深蓝：单目标期望（1UP / 单套齐套） · 赤陶：完全体满配期望（满花/满破/全进化/成对8张）'
                    : '计算公式：单目标期望抽数 ÷ 零氪月均免费产出抽数（纯白嫖攒齐 1 次目标所需自然月数）'}
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
            {(
              [
                { id: 'oshi_cycle', label: '单推周期 vs 目标上限' },
                { id: 'server_cycle', label: '全服卡池期 vs 目标' },
                { id: 'pulls_tier', label: '金 / 目标 / 满配抽数' },
                { id: 'f2p_months', label: '零氪攒1目标月数' },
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
              const cap = getEffectiveCap(g);
              const exp = g.expectedTargetPulls;
              const scale = Math.max(maxPullScale, exp, cap);

              const capPct = Math.min(100, (cap / scale) * 100);
              const expPct = Math.min(100, (exp / scale) * 100);
              const f2pPct = Math.min(100, (cycleF2p / scale) * 100);
              const passPct = Math.min(100, (cyclePass / scale) * 100);
              const coverF2pPct = Math.round((cycleF2p / Math.max(1, exp)) * 100);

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
                      <span className="text-[#9A3412]">上限 {cap}抽</span>
                    </div>
                    <div className="whitespace-nowrap mt-0.5">
                      <span className="font-semibold text-[#14532D]">
                        零氪产 {cycleF2p}抽 (覆{coverF2pPct}%)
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
              const goldPct = (g.expectedSingleGoldPulls / maxFullTierPulls) * 100;
              const targetPct = (g.expectedTargetPulls / maxFullTierPulls) * 100;
              const fullPct = (g.expectedFullBuildPulls / maxFullTierPulls) * 100;
              return (
                <div key={g.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-4 sm:col-span-3 md:col-span-2 min-w-0">
                    <div className="font-medium text-[#1C1917] truncate">{g.name}</div>
                    <div className="text-[11px] text-[#78716C] truncate">{g.maxDupeSpecLabel}</div>
                  </div>
                  <div className="col-span-5 sm:col-span-6 md:col-span-7">
                    <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                        style={{ width: `${fullPct}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                        style={{ width: `${targetPct}%` }}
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

            const months = g.expectedTargetPulls / Math.max(1, g.freePullsMonthly);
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
                    ({g.expectedTargetPulls}÷{g.freePullsMonthly})
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-5 pt-3 border-t border-[#ECE7DD] text-xs text-[#78716C]">
          口径注释：单推平均周期定义——《恋与深空》《光与夜之恋》《时空中的绘旅人》《恋与制作人》按 5 位男主轮换+混池/日卡均摊，取单推平均约 45–48 天下池 1 次；《未定事件簿》《世界之外》按 4 男主取约 42–45 天；《偶像梦幻祭2》近 50 名角色轮替取单推约 135 天；换装系按核心限定大阁间隔（42–75 天）测算；群像卡牌按跳池追版本核心人权（42 天）测算。
        </p>
      </div>

      {/* Full-Width Chart B: Single Target vs Full Build RMB Cost */}
      <div className="bg-white border border-[#E5DFD3] p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
          <div>
            <h3 className="text-lg font-semibold text-[#1C1917]">
              图 3B · 单目标 vs 满叠 / 全进化完全体人民币成本对比（当前口径：{SCENARIO_LABELS[scenario].title}）
            </h3>
            <p className="text-xs text-[#78716C] mt-1">
              深蓝：获取 1 张当期 UP / 1 套齐套成本 · 赤陶：叠加满花（5–11张）/ 满破（8张）/ 全进化 2 套 / 成对日卡 3 阶（8张）完全体总成本
            </p>
          </div>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
            {(Object.keys(SCENARIO_LABELS) as FemalePricingScenario[]).map((key) => (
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
                {SCENARIO_LABELS[key].badge}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5">
          {filteredGames.map((g) => {
            const unitPrice = getPricePerPull(g, scenario);
            const targetRmb = Math.round(g.expectedTargetPulls * unitPrice);
            const fullRmb = Math.round(g.expectedFullBuildPulls * unitPrice);
            const targetPct = Math.max(2, (targetRmb / maxFullBuildRmb) * 100);
            const fullPct = Math.max(3, (fullRmb / maxFullBuildRmb) * 100);
            return (
              <div key={g.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                <div className="col-span-4 sm:col-span-3 md:col-span-2 min-w-0">
                  <div className="font-medium text-[#1C1917] truncate">{g.name}</div>
                  <div className="text-[11px] text-[#78716C] truncate">{g.maxDupeSpecLabel}</div>
                </div>
                <div className="col-span-5 sm:col-span-6 md:col-span-7">
                  <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                      style={{ width: `${fullPct}%` }}
                    />
                    <div
                      className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                      style={{ width: `${targetPct}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                  <span className="font-semibold text-[#1E3A8A]">
                    ¥{targetRmb.toLocaleString()}
                  </span>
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

      {/* Full-Width Interactive Budget & Pack Gap Simulator */}
      <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-6 md:p-8">
        <div className="pb-4 mb-6 border-b border-[#E5DFD3]">
          <h4 className="text-lg font-semibold text-[#1C1917]">
            交互式女性向“单推等待期 + 限时礼包补差”预算试算器
          </h4>
          <p className="text-xs text-[#57534E] mt-1">
            计算当你只抽本命男主（跳过其他角色周期）或等待下一期大阁时，扣除自然积累后真实需要补多少钱礼包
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
                  {FEMALE_GACHA_GAMES.map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.name}（{g.oshiCycleLabel}）
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#1C1917] mb-1.5">2. 目标规格</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setCalcTargetTier('single')}
                    className={`px-3 py-2 border text-left transition-colors cursor-pointer ${
                      calcTargetTier === 'single'
                        ? 'bg-[#1C1917] text-white border-[#1C1917]'
                        : 'bg-white text-[#1C1917] border-[#D6CEBE]'
                    }`}
                  >
                    单目标（{calcGame.expectedTargetPulls}抽）
                  </button>
                  <button
                    type="button"
                    onClick={() => setCalcTargetTier('full')}
                    className={`px-3 py-2 border text-left transition-colors cursor-pointer ${
                      calcTargetTier === 'full'
                        ? 'bg-[#9A3412] text-white border-[#9A3412]'
                        : 'bg-white text-[#1C1917] border-[#D6CEBE]'
                    }`}
                  >
                    完全体（{calcGame.expectedFullBuildPulls}抽）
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
                max={400}
                step={5}
                value={calcSavedPulls}
                onChange={(e) => setCalcSavedPulls(Number(e.target.value))}
                className="w-full accent-[#1C1917] cursor-pointer"
              />
            </div>

            <div className="flex flex-wrap gap-5 pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={calcUseMonthlyPass}
                  onChange={(e) => setCalcUseMonthlyPass(e.target.checked)}
                  className="accent-[#1C1917]"
                />
                <span className="text-[#1C1917]">
                  计入月卡/特权卡（每月额外 +{calcGame.monthlyPassBonusPulls} 抽）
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
                  计入 1 轮单推跳过攒抽（{calcGame.oshiCycleDays}天期可免费攒 +{calcOshiCycleFree}{' '}
                  抽）
                </span>
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5DFD3] p-5 space-y-3">
            <div className="flex justify-between items-baseline text-xs">
              <span className="text-[#57534E]">目标需求 ({calcTargetTier === 'single' ? calcGame.targetLabel : calcGame.maxDupeSpecLabel})</span>
              <span className="font-mono tabular-nums font-semibold text-[#1C1917]">
                {calcNeededPulls} 抽
              </span>
            </div>
            <div className="flex justify-between items-baseline text-xs">
              <span className="text-[#57534E]">现有存货 + 单推期自产</span>
              <span className="font-mono tabular-nums font-semibold text-[#14532D]">
                {effectiveAvailablePulls} 抽（差{' '}
                <span className="text-[#9A3412]">{calcGapPulls} 抽</span>）
              </span>
            </div>
            <div className="flex justify-between items-baseline text-xs">
              <span className="text-[#57534E]">纯靠现存继续自然白嫖等</span>
              <span className="font-mono tabular-nums text-[#57534E]">
                约 {calcMonthsToSave} 个月（月产 {calcMonthlyGain} 抽）
              </span>
            </div>
            <div className="pt-3 border-t border-[#ECE7DD] flex justify-between items-baseline">
              <span className="text-xs font-semibold text-[#1C1917]">
                按「{SCENARIO_LABELS[scenario].badge}」补齐缺口
              </span>
              <span className="text-2xl font-mono tabular-nums font-semibold text-[#1E3A8A]">
                ¥{calcGapRmbSelected.toLocaleString()}
              </span>
            </div>
            {scenario !== 'direct' && calcGapRmbDirect > calcGapRmbSelected && (
              <div className="text-[11px] text-[#78716C]">
                对比直接原价硬氪（¥{calcGapRmbDirect.toLocaleString()}），单推规划+礼包共省下{' '}
                <strong className="text-[#14532D]">
                  ¥{(calcGapRmbDirect - calcGapRmbSelected).toLocaleString()}
                </strong>
                。
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

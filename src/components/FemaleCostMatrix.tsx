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

export const FemaleCostMatrix: React.FC<FemaleCostMatrixProps> = ({ onSelectGame }) => {
  const [genreFilter, setGenreFilter] = useState<FemaleGenreFilter>('all');
  const [scenario, setScenario] = useState<FemalePricingScenario>('pack');
  const [chartMode, setChartMode] = useState<'target_vs_full' | 'cycle_income'>('target_vs_full');

  // Budget simulator state
  const [calcGameId, setCalcGameId] = useState<string>('lads');
  const [calcTargetTier, setCalcTargetTier] = useState<'single' | 'full'>('single');
  const [calcSavedPulls, setCalcSavedPulls] = useState<number>(40);
  const [calcUseMonthlyPass, setCalcUseMonthlyPass] = useState<boolean>(true);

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

  const calcNeededPulls =
    calcTargetTier === 'single' ? calcGame.expectedTargetPulls : calcGame.expectedFullBuildPulls;
  const calcGapPulls = Math.max(0, calcNeededPulls - calcSavedPulls);
  const calcUnitPrice = getPricePerPull(calcGame, scenario);
  const calcGapRmbSelected = Math.round(calcGapPulls * calcUnitPrice);
  const calcGapRmbDirect = Math.round(calcGapPulls * calcGame.rmbPerPullDirect);
  const calcMonthlyGain =
    calcGame.freePullsMonthly + (calcUseMonthlyPass ? calcGame.monthlyPassBonusPulls : 0);
  const calcMonthsToSave = (calcGapPulls / Math.max(1, calcMonthlyGain)).toFixed(1);

  const maxFullBuildRmb = useMemo(() => {
    return Math.max(
      ...filteredGames.map((g) => Math.round(g.expectedFullBuildPulls * getPricePerPull(g, scenario))),
      1
    );
  }, [filteredGames, scenario]);

  return (
    <section id="female-cost-matrix" className="py-12 border-b border-[#E5DFD3] space-y-12">
      {/* Header & Filter Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            三、十四款女性向代表作成本总表、完整周期性与试算模型
          </p>
          <h3 className="text-2xl font-semibold text-[#1C1917]">
            概率期望、四情境 RMB 成本、卡池周期与进常驻对照总表
          </h3>
          <p className="text-sm text-[#44403C] mt-1.5 max-w-2xl">
            女性向二游最显著的财务特征是“原价高企但限时礼包低至 2.5–4 折”。切换下方充值口径即可看到从“零散硬氪”到“礼包+月卡实付”最高 4 倍的真实成本差。点击任意行可查看单作深度档案。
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
                        {g.hardPityPulls ? `封顶 ${g.hardPityPulls} 抽` : '无固定上限'}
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

      {/* Table 2: Detailed Cadence, Weekly/Monthly Income & Standard Pool Entry */}
      <div>
        <div className="mb-3">
          <h4 className="text-lg font-semibold text-[#1C1917]">
            表 2：女性向详细周期性总表 — 周/月零氪产出、卡池排期频率与进常驻/复刻规则
          </h4>
          <p className="text-xs text-[#57534E] mt-1">
            将每月零氪/月卡抽数折算到单期卡池天数周期内，直观评估“单推零氪党能否在不花钱情况下追平单推更新节奏”。
          </p>
        </div>

        <div className="bg-white border border-[#E5DFD3] overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm min-w-[1060px]">
            <thead>
              <tr className="border-b border-[#E5DFD3] bg-[#FBF9F5] text-xs font-semibold text-[#57534E]">
                <th className="py-3.5 px-4">作品</th>
                <th className="py-3.5 px-4">零氪周 / 月免费产出</th>
                <th className="py-3.5 px-4">月卡增幅与攒 1 目标周期</th>
                <th className="py-3.5 px-4">卡池开放周期与上新密度</th>
                <th className="py-3.5 px-4">单期卡池内免费自产</th>
                <th className="py-3.5 px-4">限定体系分类</th>
                <th className="py-3.5 px-4">进常驻 / 复刻时间规则</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DD] text-xs leading-relaxed">
              {filteredGames.map((g) => {
                const monthsF2p = (g.expectedTargetPulls / Math.max(1, g.freePullsMonthly)).toFixed(1);
                const monthsPass = (
                  g.expectedTargetPulls / Math.max(1, g.freePullsMonthly + g.monthlyPassBonusPulls)
                ).toFixed(1);
                const cycleIncomeF2p = Math.round((g.freePullsMonthly * g.bannerCycleDays) / 30);
                const cycleIncomePass = Math.round(
                  ((g.freePullsMonthly + g.monthlyPassBonusPulls) * g.bannerCycleDays) / 30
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
                        攒1目标：零氪 {monthsF2p}月 · 月卡 {monthsPass}月
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[205px]">
                      <div className="font-medium text-[#1C1917]">{g.bannerCycleLabel}</div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">{g.newCardPace}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#1E3A8A]">
                        {g.bannerCycleDays}天期 ≈ {cycleIncomeF2p} 抽
                      </div>
                      <div className="text-[11px] text-[#78716C] mt-0.5">
                        月卡党单期 ≈ {cycleIncomePass} 抽（目标 {g.expectedTargetPulls} 抽）
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[175px]">
                      <span className="font-medium text-[#9A3412]">{g.limitedType}</span>
                    </td>
                    <td className="py-3.5 px-4 align-top text-[#44403C] max-w-[250px]">
                      {g.standardEntryRule}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Comparison Charts + Budget Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Horizontal Comparison Chart */}
        <div className="lg:col-span-7 bg-white border border-[#E5DFD3] p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 pb-4 border-b border-[#E5DFD3]">
            <div>
              <h4 className="text-base font-semibold text-[#1C1917]">
                {chartMode === 'target_vs_full'
                  ? `单目标 vs 满配成本对比（${SCENARIO_LABELS[scenario].badge}）`
                  : '单卡池周期内：免费产出（零氪/月卡）vs 单目标期望抽数'}
              </h4>
              <p className="text-xs text-[#78716C] mt-0.5">
                {chartMode === 'target_vs_full'
                  ? '对比“拿到 1 张 UP / 1 套齐套”与“叠满星 / 全进化 / 成对满阶”的倍率剪刀差'
                  : '衡量不买礼包只靠周期内白嫖/月卡时，单期池的自给自足覆盖率'}
              </p>
            </div>
            <div className="inline-flex items-center p-1 bg-[#EBE6DC] rounded-md self-start shrink-0">
              <button
                type="button"
                onClick={() => setChartMode('target_vs_full')}
                className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer ${
                  chartMode === 'target_vs_full'
                    ? 'bg-white text-[#1C1917]'
                    : 'text-[#57534E]'
                }`}
              >
                单目标 vs 满配RMB
              </button>
              <button
                type="button"
                onClick={() => setChartMode('cycle_income')}
                className={`px-2.5 py-1 text-xs font-medium rounded-sm cursor-pointer ${
                  chartMode === 'cycle_income'
                    ? 'bg-white text-[#1C1917]'
                    : 'text-[#57534E]'
                }`}
              >
                周期产出 vs 目标抽数
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {filteredGames.map((g) => {
              if (chartMode === 'target_vs_full') {
                const unitPrice = getPricePerPull(g, scenario);
                const targetRmb = Math.round(g.expectedTargetPulls * unitPrice);
                const fullRmb = Math.round(g.expectedFullBuildPulls * unitPrice);
                const targetW = Math.max(3, (targetRmb / maxFullBuildRmb) * 100);
                const fullW = Math.max(4, (fullRmb / maxFullBuildRmb) * 100);
                return (
                  <div key={g.id} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-[#1C1917]">{g.name}</span>
                      <span className="font-mono tabular-nums text-[#57534E]">
                        单目标 ¥{targetRmb.toLocaleString()} / 满配 ¥{fullRmb.toLocaleString()}
                      </span>
                    </div>
                    <div className="h-3.5 bg-[#F7F4EE] border border-[#ECE7DD] relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#E0B7A4]"
                        style={{ width: `${fullW}%` }}
                        title={`满配 ¥${fullRmb}`}
                      />
                      <div
                        className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                        style={{ width: `${targetW}%` }}
                        title={`单目标 ¥${targetRmb}`}
                      />
                    </div>
                  </div>
                );
              }

              const cycleFree = Math.round((g.freePullsMonthly * g.bannerCycleDays) / 30);
              const cyclePass = Math.round(
                ((g.freePullsMonthly + g.monthlyPassBonusPulls) * g.bannerCycleDays) / 30
              );
              const maxAxis = 240;
              const targetW = Math.min(100, (g.expectedTargetPulls / maxAxis) * 100);
              const freeW = Math.min(100, (cycleFree / maxAxis) * 100);
              const passW = Math.min(100, (cyclePass / maxAxis) * 100);
              return (
                <div key={g.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#1C1917]">
                      {g.name}{' '}
                      <span className="text-[11px] text-[#78716C]">({g.bannerCycleDays}天/期)</span>
                    </span>
                    <span className="font-mono tabular-nums text-[#57534E]">
                      白嫖 {cycleFree} / 月卡 {cyclePass} vs 目标 {g.expectedTargetPulls}抽
                    </span>
                  </div>
                  <div className="h-3.5 bg-[#F7F4EE] border border-[#ECE7DD] relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-[#14532D]/35"
                      style={{ width: `${passW}%` }}
                    />
                    <div
                      className="absolute inset-y-0 left-0 bg-[#14532D]"
                      style={{ width: `${freeW}%` }}
                    />
                    <div
                      className="absolute inset-y-0 w-0.5 bg-[#9A3412]"
                      style={{ left: `${targetW}%` }}
                      title={`目标期望 ${g.expectedTargetPulls}抽`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-3 border-t border-[#ECE7DD] flex flex-wrap gap-4 text-[11px] text-[#57534E]">
            {chartMode === 'target_vs_full' ? (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2 bg-[#1E3A8A] inline-block" /> 单目标（1UP / 单套齐套）
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2 bg-[#E0B7A4] inline-block" /> 满配上限（满花/满破/全进化/成对8张）
                </span>
              </>
            ) : (
              <>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2 bg-[#14532D] inline-block" /> 单期零氪产出
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-2 bg-[#14532D]/35 inline-block" /> 单期月卡党产出
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-0.5 h-3 bg-[#9A3412] inline-block" /> 目标期望抽数红线
                </span>
              </>
            )}
          </div>
        </div>

        {/* Interactive Budget & Pack Gap Simulator */}
        <div className="lg:col-span-5 bg-[#FBF9F5] border border-[#E5DFD3] p-6 space-y-5">
          <div className="pb-3 border-b border-[#E5DFD3]">
            <h4 className="text-base font-semibold text-[#1C1917]">
              交互式女性向攒抽与礼包补差试算器
            </h4>
            <p className="text-xs text-[#57534E] mt-1">
              测算你当前手头存货距离下一期目标卡池/换装大阁还需要攒几个月或补多少钱礼包
            </p>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block font-semibold text-[#1C1917] mb-1">1. 选择目标游戏</label>
              <select
                value={calcGameId}
                onChange={(e) => setCalcGameId(e.target.value)}
                className="w-full bg-white border border-[#D6CEBE] px-3 py-2 text-xs text-[#1C1917]"
              >
                {FEMALE_GACHA_GAMES.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name} ({g.genreLabel} · 周期 {g.bannerCycleDays} 天)
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCalcTargetTier('single')}
                className={`p-2.5 border text-left transition-colors cursor-pointer ${
                  calcTargetTier === 'single'
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-white text-[#1C1917] border-[#D6CEBE]'
                }`}
              >
                <div className="font-semibold">单目标毕业</div>
                <div className="text-[11px] opacity-80 mt-0.5">{calcGame.targetLabel}</div>
              </button>
              <button
                type="button"
                onClick={() => setCalcTargetTier('full')}
                className={`p-2.5 border text-left transition-colors cursor-pointer ${
                  calcTargetTier === 'full'
                    ? 'bg-[#9A3412] text-white border-[#9A3412]'
                    : 'bg-white text-[#1C1917] border-[#D6CEBE]'
                }`}
              >
                <div className="font-semibold">完全体满配</div>
                <div className="text-[11px] opacity-80 mt-0.5">{calcGame.maxDupeSpecLabel}</div>
              </button>
            </div>

            <div>
              <div className="flex justify-between font-semibold text-[#1C1917] mb-1">
                <span>2. 现有已囤抽数</span>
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

            <label className="flex items-center gap-2 pt-1 cursor-pointer">
              <input
                type="checkbox"
                checked={calcUseMonthlyPass}
                onChange={(e) => setCalcUseMonthlyPass(e.target.checked)}
                className="accent-[#1C1917]"
              />
              <span className="text-[#1C1917]">
                计入月卡/特权卡稳定增速（每月额外 +{calcGame.monthlyPassBonusPulls} 抽）
              </span>
            </label>
          </div>

          {/* Readout box */}
          <div className="bg-white border border-[#E5DFD3] p-4 space-y-3">
            <div className="flex justify-between items-baseline text-xs">
              <span className="text-[#57534E]">目标期望需求 vs 缺口</span>
              <span className="font-mono tabular-nums font-semibold text-[#1C1917]">
                需 {calcNeededPulls} 抽 · 差{' '}
                <span className="text-[#9A3412] text-sm">{calcGapPulls} 抽</span>
              </span>
            </div>
            <div className="flex justify-between items-baseline text-xs">
              <span className="text-[#57534E]">按自然积累需等待</span>
              <span className="font-mono tabular-nums font-semibold text-[#14532D]">
                {calcGapPulls === 0 ? '已可直接下池' : `约 ${calcMonthsToSave} 个月`}（月产{' '}
                {calcMonthlyGain} 抽）
              </span>
            </div>
            <div className="pt-2 border-t border-[#ECE7DD] flex justify-between items-baseline">
              <span className="text-xs font-semibold text-[#1C1917]">
                按「{SCENARIO_LABELS[scenario].badge}」补齐缺口
              </span>
              <span className="text-xl font-mono tabular-nums font-semibold text-[#1E3A8A]">
                ¥{calcGapRmbSelected.toLocaleString()}
              </span>
            </div>
            {scenario !== 'direct' && calcGapRmbDirect > calcGapRmbSelected && (
              <div className="text-[11px] text-[#78716C]">
                对比直接按原价硬氪（¥{calcGapRmbDirect.toLocaleString()}），利用当前渠道可省下约{' '}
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

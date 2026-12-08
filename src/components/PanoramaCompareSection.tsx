import React, { useMemo, useState } from 'react';
import { ArrowUpDown, ArrowUpRight, Calculator, X } from 'lucide-react';
import {
  HISTORICAL_PERIODS,
  HistoricalPeriod,
  MONETIZATION_CATEGORIES,
  MonetizationCategory,
  PANORAMA_CROSS_INSIGHTS,
  PANORAMA_REPRESENTATIVES,
  PanoramaRepresentative,
} from '../data/panoramaData';

type MatrixViewMode = 'grid' | 'table';
type PullChartMode = 'core_vs_cap' | 'f2p_vs_core' | 'months_to_core';
type RmbChartMode = 'single_core' | 'annual_budget';
type SortKey = 'category' | 'period' | 'expected' | 'rmbOptimal' | 'rmbStandard' | 'freeMonthly' | 'annualMax';

export const PanoramaCompareSection: React.FC = () => {
  const [viewMode, setViewMode] = useState<MatrixViewMode>('grid');
  const [catFilter, setCatFilter] = useState<'all' | MonetizationCategory>('all');
  const [periodFilter, setPeriodFilter] = useState<'all' | HistoricalPeriod>('all');
  const [pullChartMode, setPullChartMode] = useState<PullChartMode>('core_vs_cap');
  const [rmbChartMode, setRmbChartMode] = useState<RmbChartMode>('single_core');
  const [sortKey, setSortKey] = useState<SortKey>('category');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [selectedRep, setSelectedRep] = useState<PanoramaRepresentative | null>(null);

  // Cross-Model Purchasing Power Simulator
  const [simBudgetRmb, setSimBudgetRmb] = useState<number>(648);
  const [simSaveMonths, setSimSaveMonths] = useState<number>(2);
  const [simPriceMode, setSimPriceMode] = useState<'optimal' | 'standard'>('optimal');

  const categoryMap = useMemo(
    () => Object.fromEntries(MONETIZATION_CATEGORIES.map((c) => [c.id, c])),
    []
  );
  const periodMap = useMemo(
    () => Object.fromEntries(HISTORICAL_PERIODS.map((p) => [p.id, p])),
    []
  );

  const visibleCategories =
    catFilter === 'all'
      ? MONETIZATION_CATEGORIES
      : MONETIZATION_CATEGORIES.filter((c) => c.id === catFilter);

  const visiblePeriods =
    periodFilter === 'all'
      ? HISTORICAL_PERIODS
      : HISTORICAL_PERIODS.filter((p) => p.id === periodFilter);

  const filteredReps = useMemo(() => {
    return PANORAMA_REPRESENTATIVES.filter(
      (r) =>
        (catFilter === 'all' || r.category === catFilter) &&
        (periodFilter === 'all' || r.period === periodFilter)
    );
  }, [catFilter, periodFilter]);

  const sortedReps = useMemo(() => {
    const catOrder: Record<MonetizationCategory, number> = {
      single_char: 1,
      char_weapon: 2,
      free_unit_skin: 3,
      outfit_set: 4,
    };
    const perOrder: Record<HistoricalPeriod, number> = {
      p_early: 1,
      p_mid: 2,
      p_modern: 3,
    };
    return filteredReps.slice().sort((a, b) => {
      let diff = 0;
      switch (sortKey) {
        case 'category':
          diff = catOrder[a.category] - catOrder[b.category] || perOrder[a.period] - perOrder[b.period];
          break;
        case 'period':
          diff = perOrder[a.period] - perOrder[b.period] || catOrder[a.category] - catOrder[b.category];
          break;
        case 'expected':
          diff = a.expectedPullsForCore - b.expectedPullsForCore;
          break;
        case 'rmbOptimal':
          diff = a.coreTargetRmbOptimal - b.coreTargetRmbOptimal;
          break;
        case 'rmbStandard':
          diff = a.coreTargetRmbStandard - b.coreTargetRmbStandard;
          break;
        case 'freeMonthly':
          diff = a.freePullsMonthly - b.freePullsMonthly;
          break;
        case 'annualMax':
          diff = a.annualMaxCollectorRmb - b.annualMaxCollectorRmb;
          break;
      }
      return sortAsc ? diff : -diff;
    });
  }, [filteredReps, sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === 'category' || key === 'period' || key === 'rmbOptimal');
    }
  };

  // Chart scales
  const maxPullScale = Math.max(
    ...PANORAMA_REPRESENTATIVES.map((r) =>
      Math.max(r.expectedPullsForCore, r.hardCapPulls ?? r.expectedPullsForCore, r.freePullsMonthly)
    ),
    100
  );
  const maxMonthsScale = Math.max(...PANORAMA_REPRESENTATIVES.map((r) => r.f2pMonthsToCore), 1);
  const maxSingleRmbScale = Math.max(
    ...PANORAMA_REPRESENTATIVES.map((r) => r.coreTargetRmbStandard),
    100
  );
  const maxAnnualRmbScale = Math.max(
    ...PANORAMA_REPRESENTATIVES.map((r) => r.annualMaxCollectorRmb),
    1000
  );

  // Simulator evaluation per item
  const simRows = useMemo(() => {
    return MONETIZATION_CATEGORIES.map((cat) => {
      const items = PANORAMA_REPRESENTATIVES.filter((r) => r.category === cat.id).map((rep) => {
        const unitPrice =
          simPriceMode === 'optimal' ? rep.rmbPerPullOptimal : rep.rmbPerPullStandard;
        const targetRmb =
          simPriceMode === 'optimal' ? rep.coreTargetRmbOptimal : rep.coreTargetRmbStandard;

        if (rep.category === 'free_unit_skin') {
          const unitFreePulls = Math.round(rep.freePullsMonthly * simSaveMonths);
          const skinCount =
            targetRmb > 0 ? (simBudgetRmb / targetRmb).toFixed(1) : '∞';
          const canCoverOneTopSkin = simBudgetRmb >= targetRmb;
          return {
            rep,
            availablePulls: unitFreePulls,
            coveragePct: canCoverOneTopSkin ? 100 : Math.round((simBudgetRmb / Math.max(1, targetRmb)) * 100),
            verdict:
              canCoverOneTopSkin
                ? `角色全图鉴 + 可购约 ${skinCount} 套顶配皮`
                : `角色稳拿，距1套顶配皮差 ¥${Math.round(targetRmb - simBudgetRmb)}`,
            achieved: canCoverOneTopSkin,
          };
        }

        const freeEarned = Math.round(rep.freePullsMonthly * simSaveMonths);
        const boughtPulls = Math.floor(simBudgetRmb / Math.max(1, unitPrice));
        const totalPulls = freeEarned + boughtPulls;
        const coveragePct = Math.round((totalPulls / Math.max(1, rep.expectedPullsForCore)) * 100);
        const achieved = totalPulls >= rep.expectedPullsForCore;
        const gapPulls = Math.max(0, Math.round(rep.expectedPullsForCore - totalPulls));
        const setsOrCopies = (totalPulls / Math.max(1, rep.expectedPullsForCore)).toFixed(2);
        return {
          rep,
          availablePulls: totalPulls,
          coveragePct,
          verdict: achieved
            ? `可拿下约 ${setsOrCopies} 份核心体验（总计 ${totalPulls} 抽）`
            : `合计 ${totalPulls} 抽 · 距期望仍差 ${gapPulls} 抽`,
          achieved,
        };
      });
      return { cat, items };
    });
  }, [simBudgetRmb, simSaveMonths, simPriceMode]);

  return (
    <div className="pb-16">
      {/* Masthead */}
      <section className="pt-10 pb-12 border-b border-[#1C1917]">
        <div className="text-xs tracking-[0.14em] uppercase text-[#1E3A8A] font-semibold mb-3">
          第六卷 · 四大商业模式 × 三时期代表作大纵览 · CROSS-MODEL PANORAMA (2013–2026)
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#1C1917] leading-[1.22] tracking-tight">
              四大抽卡/变现模型全景大对比：单角色、角色+武器、免费+皮肤与抽套装
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] text-[#44403C] leading-relaxed">
              横跨“早期原型 (2013–2018) → 范式确立 (2019–2022) → 存量降负 (2023–2026)”三大时期，每种模式各选 3 款里程碑代表作置于同一把数学与人民币标尺下直接对话。
            </p>
          </div>
        </div>

        {/* 4 Category Anchors */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10 pt-8 border-t border-[#E5DFD3]">
          {MONETIZATION_CATEGORIES.map((cat) => (
            <div key={cat.id} className="bg-white border border-[#E5DFD3] p-4">
              <div
                className="text-xs font-semibold mb-1"
                style={{ color: cat.accentColor }}
              >
                {cat.shortTitle}
              </div>
              <div className="text-xs font-medium text-[#1C1917] mb-1.5">
                核心标的：{cat.targetDefinition}
              </div>
              <p className="text-[11px] text-[#57534E] leading-relaxed">{cat.coreRevenueEngine}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 01: 4 x 3 Matrix or Unified Table */}
      <section className="py-12 border-b border-[#E5DFD3]">
        <div className="mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
              01 · 四大模式 × 三大时期（12 款代表作演化棋盘）
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1917]">
              纵向看商业结构差异，横向看十年迭代减负轨迹
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              4 × 3 棋盘矩阵视图
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              12 款横排可排序明细表
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-8 flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: '全部四大类' },
                { id: 'single_char', label: '单角色' },
                { id: 'char_weapon', label: '角色+武器' },
                { id: 'free_unit_skin', label: '免费+皮肤' },
                { id: 'outfit_set', label: '抽套装' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setCatFilter(f.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                  catFilter === f.id
                    ? 'bg-[#1C1917] text-white border-[#1C1917]'
                    : 'bg-white text-[#57534E] border-[#E5DFD3] hover:text-[#1C1917]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: '全时期' },
                { id: 'p_early', label: '早期 (2013–2018)' },
                { id: 'p_mid', label: '中期 (2019–2022)' },
                { id: 'p_modern', label: '近期 (2023–2026)' },
              ] as const
            ).map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPeriodFilter(p.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap cursor-pointer ${
                  periodFilter === p.id
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-white text-[#57534E] border-[#E5DFD3] hover:text-[#1C1917]'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="space-y-8">
            {visibleCategories.map((cat) => (
              <div key={cat.id} className="bg-[#FBF9F5] border border-[#E5DFD3] p-5 md:p-6">
                <div className="flex flex-col md:flex-row md:items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#E5DFD3]">
                  <div>
                    <h3
                      className="text-lg font-semibold"
                      style={{ color: cat.accentColor }}
                    >
                      {cat.fullTitle}
                    </h3>
                    <p className="text-xs text-[#57534E] mt-1">{cat.summary}</p>
                  </div>
                  <span className="text-[11px] font-medium text-[#78716C] shrink-0">
                    痛点：{cat.playerPainPoint}
                  </span>
                </div>

                <div
                  className={`grid grid-cols-1 gap-5 ${
                    visiblePeriods.length === 1
                      ? 'md:grid-cols-1'
                      : visiblePeriods.length === 2
                      ? 'md:grid-cols-2'
                      : 'lg:grid-cols-3'
                  }`}
                >
                  {visiblePeriods.map((period) => {
                    const rep = PANORAMA_REPRESENTATIVES.find(
                      (r) => r.category === cat.id && r.period === period.id
                    );
                    if (!rep) return null;
                    return (
                      <article
                        key={rep.id}
                        onClick={() => setSelectedRep(rep)}
                        className="bg-white border border-[#E5DFD3] p-5 hover:border-[#1C1917] transition-colors cursor-pointer flex flex-col justify-between group"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <div className="text-[11px] font-mono tabular-nums text-[#78716C]">
                                {period.label} · {rep.releaseDate} · {rep.developer}
                              </div>
                              <h4 className="text-lg font-semibold text-[#1C1917] mt-0.5 group-hover:text-[#1E3A8A] transition-colors">
                                {rep.name}
                              </h4>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#78716C] group-hover:text-[#1E3A8A] shrink-0 mt-1" />
                          </div>

                          <div className="text-[11px] font-medium text-[#1E3A8A] mt-1">
                            核心标的：{rep.targetExperienceLabel}
                          </div>

                          <div className="grid grid-cols-3 gap-2 py-3 my-3 border-y border-[#ECE7DD]">
                            <div>
                              <div className="text-[10px] text-[#78716C]">期望抽数/次数</div>
                              <div className="text-sm font-semibold font-mono tabular-nums text-[#1C1917]">
                                {rep.expectedPullsForCore} 抽
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-[#78716C]">优惠 / 常规成本</div>
                              <div className="text-sm font-semibold font-mono tabular-nums text-[#9A3412]">
                                ¥{rep.coreTargetRmbOptimal.toLocaleString()}
                                <span className="text-[10px] font-normal text-[#78716C] block">
                                  常规 ¥{rep.coreTargetRmbStandard.toLocaleString()}
                                </span>
                              </div>
                            </div>
                            <div>
                              <div className="text-[10px] text-[#78716C]">零氪月自产</div>
                              <div className="text-sm font-semibold font-mono tabular-nums text-[#14532D]">
                                {rep.freePullsMonthly} 抽
                                <span className="text-[10px] font-normal text-[#78716C] block">
                                  {rep.f2pMonthsToCore === 0
                                    ? '角色全覆盖'
                                    : `${rep.f2pMonthsToCore.toFixed(1)}月攒齐`}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-1.5 text-xs text-[#44403C] leading-relaxed">
                            <div>
                              <span className="font-semibold text-[#1C1917]">概率保底：</span>
                              {rep.pitySummary}
                            </div>
                            <div>
                              <span className="font-semibold text-[#1C1917]">时代突破：</span>
                              {rep.eraBreakthrough}
                            </div>
                          </div>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-[#F1ECE2] text-[11px] font-mono tabular-nums text-[#57534E] flex items-center justify-between">
                          <span>微氪年化 ≈ ¥{rep.annualMainstreamRmb.toLocaleString()}</span>
                          <span className="text-[#9A3412]">
                            满配/收藏 ≈ ¥{rep.annualMaxCollectorRmb.toLocaleString()}/年
                          </span>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-[#E5DFD3] overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1040px]">
              <thead>
                <tr className="border-b border-[#E5DFD3] bg-[#FBF9F5] text-xs font-semibold text-[#57534E]">
                  <th className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => handleSort('category')}
                      className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                    >
                      商业类型
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4">
                    <button
                      type="button"
                      onClick={() => handleSort('period')}
                      className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                    >
                      时期 / 代表作
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 whitespace-nowrap">核心体验标的与概率规则</th>
                  <th className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('expected')}
                      className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                    >
                      期望抽数
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('rmbOptimal')}
                      className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                    >
                      优惠 / 直购 RMB
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('rmbStandard')}
                      className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                    >
                      常规648 / 盲盒 RMB
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('freeMonthly')}
                      className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                    >
                      月均免费产出
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                  <th className="py-3.5 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleSort('annualMax')}
                      className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                    >
                      年度微氪 / 收藏顶配
                      <ArrowUpDown className="w-3.5 h-3.5" />
                    </button>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE7DD] text-sm">
                {sortedReps.map((r) => {
                  const cat = categoryMap[r.category];
                  const period = periodMap[r.period];
                  return (
                    <tr
                      key={r.id}
                      onClick={() => setSelectedRep(r)}
                      className="hover:bg-[#FBF9F5] transition-colors cursor-pointer group"
                    >
                      <td className="py-3.5 px-4 align-top whitespace-nowrap">
                        <span
                          className="text-xs font-semibold"
                          style={{ color: cat?.accentColor }}
                        >
                          {cat?.shortTitle}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 align-top">
                        <div className="font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                          {r.name}
                        </div>
                        <div className="text-xs text-[#78716C]">
                          {period?.years} · {r.releaseDate}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top max-w-[270px]">
                        <div className="text-xs font-semibold text-[#1E3A8A]">
                          {r.targetExperienceLabel}
                        </div>
                        <div className="text-xs text-[#57534E] mt-0.5 leading-snug">
                          {r.pitySummary}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                        <div className="font-semibold text-[#1C1917]">
                          {r.expectedPullsForCore} 抽
                        </div>
                        <div className="text-xs text-[#78716C]">
                          {r.hardCapPulls ? `上限 ${r.hardCapPulls}` : '无上限'}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                        <span className="font-semibold text-[#14532D]">
                          ¥{r.coreTargetRmbOptimal.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                        <span className="font-semibold text-[#9A3412]">
                          ¥{r.coreTargetRmbStandard.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                        <div className="font-semibold text-[#14532D]">
                          {r.freePullsMonthly} 抽/月
                        </div>
                        <div className="text-xs text-[#78716C]">
                          {r.f2pMonthsToCore === 0
                            ? '角色自足'
                            : `攒 ${r.f2pMonthsToCore.toFixed(1)} 月`}
                        </div>
                      </td>
                      <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                        <div className="text-[#1C1917]">
                          ¥{r.annualMainstreamRmb.toLocaleString()}
                        </div>
                        <div className="text-xs text-[#9A3412]">
                          / ¥{r.annualMaxCollectorRmb.toLocaleString()}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Section 02: Full-width Chart 6A & 6B matching Volume I TrendSynthesisSection */}
      <section className="py-12 border-b border-[#E5DFD3] space-y-8">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            02 · 跨赛道同尺图谱：抽数期望、白嫖自给率与人民币标尺
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1917]">
            四大模式核心体验成本全景对照（12 款代表作）
          </h2>
        </div>

        {/* Chart 6A */}
        <div className="bg-white border border-[#E5DFD3] p-6 md:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
            <div>
              <h3 className="text-lg font-semibold text-[#1C1917]">
                图 6A · “完整核心体验”所需抽数与零氪月均免费自给率对比
              </h3>
              <p className="text-xs text-[#78716C] mt-1">
                {pullChartMode === 'core_vs_cap'
                  ? '深蓝：拿下该类核心体验期望抽数 · 浅赤陶延伸：最坏硬上限（含 0+1 / 完整一套散件 / 8黑卡池）'
                  : pullChartMode === 'f2p_vs_core'
                  ? '上条深蓝：核心体验期望抽数 · 下条墨绿：零氪每月免费产出抽数（直视哪些类型靠白嫖即可覆盖）'
                  : '计算公式：核心体验期望抽数 ÷ 零氪月均免费产出（免费+皮肤类以角色本体全覆盖=0月计，仅外购皮肤）'}
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
              {(
                [
                  { id: 'core_vs_cap', label: '核心期望 vs 硬上限' },
                  { id: 'f2p_vs_core', label: '期望 vs 零氪月产' },
                  { id: 'months_to_core', label: '零氪攒齐核心月数' },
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
            {PANORAMA_REPRESENTATIVES.map((r) => {
              const cat = categoryMap[r.category];
              const period = periodMap[r.period];
              if (pullChartMode === 'core_vs_cap') {
                const expPct = (r.expectedPullsForCore / maxPullScale) * 100;
                const cap = r.hardCapPulls ?? r.expectedPullsForCore;
                const capPct = (cap / maxPullScale) * 100;
                return (
                  <div key={r.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                    <div className="col-span-4 sm:col-span-3 md:col-span-3 min-w-0">
                      <div className="font-medium text-[#1C1917] truncate">
                        {r.name}
                        <span className="text-[11px] font-normal text-[#78716C] ml-1.5">
                          ({period?.years.slice(0, 4)})
                        </span>
                      </div>
                      <div
                        className="text-[11px] truncate"
                        style={{ color: cat?.accentColor }}
                      >
                        {cat?.shortTitle}
                      </div>
                    </div>
                    <div className="col-span-5 sm:col-span-6 md:col-span-6">
                      <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-[#9A3412]/50"
                          style={{ width: `${capPct}%` }}
                        />
                        <div
                          className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                          style={{ width: `${expPct}%` }}
                        />
                      </div>
                    </div>
                    <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                      <span className="font-semibold text-[#1E3A8A]">
                        {r.expectedPullsForCore}
                      </span>
                      <span className="text-[#A8A29E] mx-1">/</span>
                      <span className="text-[#9A3412]">
                        {r.hardCapPulls ? `${r.hardCapPulls} 上限` : '无上限'}
                      </span>
                    </div>
                  </div>
                );
              }

              if (pullChartMode === 'f2p_vs_core') {
                const expPct = (r.expectedPullsForCore / maxPullScale) * 100;
                const freePct = (r.freePullsMonthly / maxPullScale) * 100;
                const cover = Math.round((r.freePullsMonthly / Math.max(1, r.expectedPullsForCore)) * 100);
                return (
                  <div key={r.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                    <div className="col-span-4 sm:col-span-3 md:col-span-3 min-w-0">
                      <div className="font-medium text-[#1C1917] truncate">{r.name}</div>
                      <div
                        className="text-[11px] truncate"
                        style={{ color: cat?.accentColor }}
                      >
                        {cat?.shortTitle}
                      </div>
                    </div>
                    <div className="col-span-4 sm:col-span-5 md:col-span-5 space-y-1">
                      <div className="w-full h-2.5 bg-[#F7F4EE] relative overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                          style={{ width: `${expPct}%` }}
                        />
                      </div>
                      <div className="w-full h-2.5 bg-[#F7F4EE] relative overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-[#14532D]"
                          style={{ width: `${freePct}%` }}
                        />
                      </div>
                    </div>
                    <div className="col-span-4 md:col-span-4 text-right font-mono tabular-nums leading-tight">
                      <div className="whitespace-nowrap">
                        <span className="font-semibold text-[#1E3A8A]">
                          期望 {r.expectedPullsForCore} 抽
                        </span>
                      </div>
                      <div className="whitespace-nowrap mt-0.5">
                        <span className="font-semibold text-[#14532D]">
                          月产 {r.freePullsMonthly} 抽
                        </span>
                        <span className="text-[#78716C] ml-1.5">(覆 {cover}%)</span>
                      </div>
                    </div>
                  </div>
                );
              }

              const mPct = (r.f2pMonthsToCore / maxMonthsScale) * 100;
              return (
                <div key={r.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-4 sm:col-span-3 md:col-span-3 min-w-0">
                    <div className="font-medium text-[#1C1917] truncate">{r.name}</div>
                    <div
                      className="text-[11px] truncate"
                      style={{ color: cat?.accentColor }}
                    >
                      {cat?.shortTitle}
                    </div>
                  </div>
                  <div className="col-span-5 sm:col-span-6 md:col-span-6">
                    <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#14532D]"
                        style={{ width: `${mPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                    <span className="font-semibold text-[#14532D]">
                      {r.f2pMonthsToCore === 0 ? '0 月（本体白嫖）' : `${r.f2pMonthsToCore.toFixed(2)} 个月`}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chart 6B */}
        <div className="bg-white border border-[#E5DFD3] p-6 md:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
            <div>
              <h3 className="text-lg font-semibold text-[#1C1917]">
                图 6B · 跨四大赛道人民币实付金额大横比（单次核心体验 vs 年度预算天花板）
              </h3>
              <p className="text-xs text-[#78716C] mt-1">
                {rmbChartMode === 'single_core'
                  ? '深蓝：使用限时礼包 / 首充 / 明码直售皮肤的最优实付 · 赤陶延伸：常规 648 直充或黑卡盲盒代价'
                  : '深蓝：微氪全勤舒适年预算（月卡/基础皮肤/船坞） · 赤陶延伸：重氪满配（6+5 / 年度全套皮肤收藏）年开销'}
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
              <button
                type="button"
                onClick={() => setRmbChartMode('single_core')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  rmbChartMode === 'single_core'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                单次核心体验 RMB
              </button>
              <button
                type="button"
                onClick={() => setRmbChartMode('annual_budget')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  rmbChartMode === 'annual_budget'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                年度微氪 vs 顶配天花板
              </button>
            </div>
          </div>

          <div className="space-y-3.5">
            {PANORAMA_REPRESENTATIVES.map((r) => {
              const cat = categoryMap[r.category];
              if (rmbChartMode === 'single_core') {
                const optPct = (r.coreTargetRmbOptimal / maxSingleRmbScale) * 100;
                const stdPct = (r.coreTargetRmbStandard / maxSingleRmbScale) * 100;
                return (
                  <div key={r.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                    <div className="col-span-4 sm:col-span-3 md:col-span-3 min-w-0">
                      <div className="font-medium text-[#1C1917] truncate">{r.name}</div>
                      <div
                        className="text-[11px] truncate"
                        style={{ color: cat?.accentColor }}
                      >
                        {cat?.shortTitle}
                      </div>
                    </div>
                    <div className="col-span-5 sm:col-span-6 md:col-span-6">
                      <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                        <div
                          className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                          style={{ width: `${stdPct}%` }}
                        />
                        <div
                          className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                          style={{ width: `${optPct}%` }}
                        />
                      </div>
                    </div>
                    <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                      <span className="font-semibold text-[#1E3A8A]">
                        ¥{r.coreTargetRmbOptimal.toLocaleString()}
                      </span>
                      <span className="text-[#A8A29E] mx-1">/</span>
                      <span className="font-semibold text-[#9A3412]">
                        ¥{r.coreTargetRmbStandard.toLocaleString()}
                      </span>
                    </div>
                  </div>
                );
              }

              const lightPct = (r.annualMainstreamRmb / maxAnnualRmbScale) * 100;
              const maxPct = (r.annualMaxCollectorRmb / maxAnnualRmbScale) * 100;
              return (
                <div key={r.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-4 sm:col-span-3 md:col-span-3 min-w-0">
                    <div className="font-medium text-[#1C1917] truncate">{r.name}</div>
                    <div
                      className="text-[11px] truncate"
                      style={{ color: cat?.accentColor }}
                    >
                      {cat?.shortTitle}
                    </div>
                  </div>
                  <div className="col-span-5 sm:col-span-6 md:col-span-6">
                    <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                        style={{ width: `${maxPct}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                        style={{ width: `${lightPct}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                    <span className="font-semibold text-[#1E3A8A]">
                      ¥{r.annualMainstreamRmb.toLocaleString()}
                    </span>
                    <span className="text-[#A8A29E] mx-1">/</span>
                    <span className="font-semibold text-[#9A3412]">
                      ¥{r.annualMaxCollectorRmb.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 03: Cross-Model Purchasing Power Simulator */}
      <section className="py-12 border-b border-[#E5DFD3]">
        <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-6 md:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5DFD3]">
            <div className="flex items-center gap-2.5">
              <Calculator className="w-5 h-5 text-[#1E3A8A] shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-[#1C1917]">
                  03 · 跨赛道“同预算购买力”实验室：一笔预算在四种模式里能买到什么？
                </h3>
                <p className="text-xs text-[#57534E]">
                  输入你的充值预算与囤积月数，一次性横排对比在单角色、角色+武器、免费+皮肤与套装四种模式下的实际达成度
                </p>
              </div>
            </div>

            <div className="inline-flex items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
              <button
                type="button"
                onClick={() => setSimPriceMode('optimal')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  simPriceMode === 'optimal'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                最优策略 (礼包/首充/直购)
              </button>
              <button
                type="button"
                onClick={() => setSimPriceMode('standard')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  simPriceMode === 'standard'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                常规 648 / 盲盒直充
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            <div>
              <label
                htmlFor="pan-sim-rmb"
                className="block text-xs font-medium text-[#57534E] mb-1.5"
              >
                人民币氪金预算 (¥)
              </label>
              <input
                id="pan-sim-rmb"
                type="number"
                min={0}
                max={20000}
                step={50}
                value={simBudgetRmb}
                onChange={(e) => setSimBudgetRmb(Math.max(0, Number(e.target.value)))}
                className="w-full bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div>
              <label
                htmlFor="pan-sim-months"
                className="block text-xs font-medium text-[#57534E] mb-1.5"
              >
                零氪日常囤抽月数
              </label>
              <input
                id="pan-sim-months"
                type="number"
                min={0}
                max={12}
                step={0.5}
                value={simSaveMonths}
                onChange={(e) => setSimSaveMonths(Math.max(0, Number(e.target.value)))}
                className="w-full bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div className="sm:col-span-2 flex items-end gap-2 flex-wrap">
              {[
                { label: '零氪 1 个月', rmb: 0, m: 1 },
                { label: '一单 ¥648 + 2月', rmb: 648, m: 2 },
                { label: '双648 ¥1296 + 1月', rmb: 1296, m: 1 },
                { label: '纯直充 ¥2000', rmb: 2000, m: 0 },
              ].map((preset) => (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() => {
                    setSimBudgetRmb(preset.rmb);
                    setSimSaveMonths(preset.m);
                  }}
                  className="px-3 py-2 text-xs bg-white border border-[#D6CEBE] rounded-md hover:border-[#1C1917] text-[#1C1917] cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {simRows.map(({ cat, items }) => (
              <div key={cat.id} className="bg-white border border-[#E5DFD3] p-5">
                <div
                  className="text-sm font-semibold mb-3 pb-2 border-b border-[#ECE7DD]"
                  style={{ color: cat.accentColor }}
                >
                  {cat.shortTitle}
                </div>
                <div className="space-y-3">
                  {items.map(({ rep, coveragePct, verdict, achieved }) => (
                    <div key={rep.id} className="text-xs">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-semibold text-[#1C1917]">
                          {rep.name}
                          <span className="text-[11px] font-normal text-[#78716C] ml-1.5">
                            ({rep.releaseDate})
                          </span>
                        </span>
                        <span
                          className={`font-mono tabular-nums font-semibold ${
                            achieved ? 'text-[#14532D]' : 'text-[#9A3412]'
                          }`}
                        >
                          {verdict}
                        </span>
                      </div>
                      <div className="w-full h-2 bg-[#F7F4EE] overflow-hidden">
                        <div
                          className="h-full transition-all"
                          style={{
                            width: `${Math.min(100, coveragePct)}%`,
                            backgroundColor: achieved ? '#14532D' : '#9A3412',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 04: Four Structural Insights */}
      <section className="pt-12">
        <div className="mb-8">
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            04 · 四大商业模式横比结论
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1917]">
            跨模式对照总结：玩家真正为“什么”在买单？
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PANORAMA_CROSS_INSIGHTS.map((item) => (
            <div key={item.index} className="bg-white border border-[#E5DFD3] p-6">
              <div className="text-xs font-mono tabular-nums text-[#1E3A8A] font-semibold mb-1.5">
                {item.index}.
              </div>
              <h3 className="text-base font-semibold text-[#1C1917] mb-2">{item.title}</h3>
              <p className="text-sm text-[#44403C] leading-[1.8]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Detail Modal */}
      {selectedRep && (
        <div
          className="fixed inset-0 z-50 bg-[#1C1917]/60 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedRep(null)}
        >
          <div
            className="bg-[#FBF9F5] border border-[#1C1917] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-[#FBF9F5] border-b border-[#E5DFD3] px-6 py-4 flex items-start justify-between gap-4">
              <div>
                <div
                  className="text-xs font-semibold"
                  style={{ color: categoryMap[selectedRep.category]?.accentColor }}
                >
                  {categoryMap[selectedRep.category]?.fullTitle} · {periodMap[selectedRep.period]?.label}
                </div>
                <h3 className="text-xl font-semibold text-[#1C1917] mt-0.5">
                  {selectedRep.name}{' '}
                  <span className="text-sm font-normal text-[#78716C] ml-1.5">
                    {selectedRep.englishName} ({selectedRep.releaseDate} · {selectedRep.developer})
                  </span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRep(null)}
                aria-label="关闭档案"
                className="p-1.5 text-[#57534E] hover:text-[#1C1917] border border-transparent hover:border-[#D6CEBE] rounded-sm cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white border border-[#E5DFD3] p-4">
                <div>
                  <div className="text-[11px] text-[#78716C]">核心体验期望</div>
                  <div className="text-base font-semibold font-mono tabular-nums text-[#1E3A8A]">
                    {selectedRep.expectedPullsForCore} 抽
                  </div>
                  <div className="text-[11px] text-[#57534E]">
                    {selectedRep.hardCapPulls ? `上限 ${selectedRep.hardCapPulls}抽` : '早期无硬上限'}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#78716C]">优惠/直购 vs 常规</div>
                  <div className="text-base font-semibold font-mono tabular-nums text-[#9A3412]">
                    ¥{selectedRep.coreTargetRmbOptimal.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-[#57534E]">
                    常规 ¥{selectedRep.coreTargetRmbStandard.toLocaleString()}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#78716C]">零氪月产与周期</div>
                  <div className="text-base font-semibold font-mono tabular-nums text-[#14532D]">
                    {selectedRep.freePullsMonthly} 抽/月
                  </div>
                  <div className="text-[11px] text-[#57534E]">
                    {selectedRep.f2pMonthsToCore === 0
                      ? '本体自产覆盖'
                      : `攒齐约 ${selectedRep.f2pMonthsToCore.toFixed(1)} 月`}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] text-[#78716C]">年度微氪 / 顶配</div>
                  <div className="text-base font-semibold font-mono tabular-nums text-[#1C1917]">
                    ¥{selectedRep.annualMainstreamRmb.toLocaleString()}
                  </div>
                  <div className="text-[11px] text-[#9A3412]">
                    顶配 ¥{selectedRep.annualMaxCollectorRmb.toLocaleString()}
                  </div>
                </div>
              </div>

              <dl className="divide-y divide-[#ECE7DD] text-xs leading-relaxed bg-white border border-[#E5DFD3] px-5 py-2">
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-3 font-semibold text-[#57534E]">核心体验标的</dt>
                  <dd className="sm:col-span-9 text-[#1C1917] font-medium">
                    {selectedRep.targetExperienceLabel}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-3 font-semibold text-[#57534E]">基础概率与保底</dt>
                  <dd className="sm:col-span-9 text-[#1C1917]">
                    {selectedRep.baseRateSummary} —— {selectedRep.pitySummary}
                  </dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-3 font-semibold text-[#57534E]">满配 / 齐套门槛</dt>
                  <dd className="sm:col-span-9 text-[#1C1917]">{selectedRep.dupeOrCompletionRule}</dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-3 font-semibold text-[#57534E]">进常驻与获取节奏</dt>
                  <dd className="sm:col-span-9 text-[#1C1917]">{selectedRep.standardEntryRule}</dd>
                </div>
                <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
                  <dt className="sm:col-span-3 font-semibold text-[#57534E]">时代突破定位</dt>
                  <dd className="sm:col-span-9 text-[#1C1917]">{selectedRep.eraBreakthrough}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

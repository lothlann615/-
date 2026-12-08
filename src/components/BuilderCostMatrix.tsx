import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Calculator, ExternalLink } from 'lucide-react';
import { BUILDER_GACHA_GAMES, BuilderGachaGame } from '../data/builderGachaData';

interface BuilderCostMatrixProps {
  onSelectGame: (game: BuilderGachaGame) => void;
}

type TableView = 'skin_revenue' | 'income_slots';
type SortKey = 'release' | 'unitRate' | 'freeMonthly' | 'topSkin' | 'annualCollector';
type ChartPullMode = 'free_vs_unit' | 'skin_tier' | 'annual_spend';
type SkinScenario = 'normal_6' | 'top_6' | 'top_12';

export const BuilderCostMatrix: React.FC<BuilderCostMatrixProps> = ({ onSelectGame }) => {
  const [tableView, setTableView] = useState<TableView>('skin_revenue');
  const [sortKey, setSortKey] = useState<SortKey>('release');
  const [sortAsc, setSortAsc] = useState<boolean>(true);
  const [chartMode, setChartMode] = useState<ChartPullMode>('free_vs_unit');
  const [skinScenario, setSkinScenario] = useState<SkinScenario>('top_6');

  // Interactive Annual Appearance Budget Simulator
  const [simGameId, setSimGameId] = useState<string>('azurlane_builder');
  const [skinCountYear, setSkinCountYear] = useState<number>(8);
  const [ringCountYear, setRingCountYear] = useState<number>(3);
  const [includeSlots, setIncludeSlots] = useState<boolean>(true);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === 'release' || key === 'topSkin');
    }
  };

  const rows = useMemo(() => {
    return BUILDER_GACHA_GAMES.slice().sort((a, b) => {
      let diff = 0;
      switch (sortKey) {
        case 'release':
          diff = a.releaseDate.localeCompare(b.releaseDate);
          break;
        case 'unitRate':
          diff = a.unitBaseRatePct - b.unitBaseRatePct;
          break;
        case 'freeMonthly':
          diff = a.freePullsMonthlyNumeric - b.freePullsMonthlyNumeric;
          break;
        case 'topSkin':
          diff = a.topSkinRmb - b.topSkinRmb;
          break;
        case 'annualCollector':
          diff = a.annualCollectorRmb - b.annualCollectorRmb;
          break;
      }
      return sortAsc ? diff : -diff;
    });
  }, [sortKey, sortAsc]);

  const maxUnitScale = Math.max(
    ...BUILDER_GACHA_GAMES.map((g) => Math.max(g.expectedUnitPulls, g.freePullsMonthlyNumeric))
  );
  const maxSkinPriceScale = Math.max(
    ...BUILDER_GACHA_GAMES.map((g) => Math.max(g.topSkinRmb, g.normalSkinRmb)),
    100
  );
  const maxAnnualScale = Math.max(...BUILDER_GACHA_GAMES.map((g) => g.annualCollectorRmb), 1000);

  const getScenarioSkinCost = (g: BuilderGachaGame, sc: SkinScenario) => {
    if (g.topSkinRmb === 0) {
      // KanColle has no paid skins; only slots/rings
      return {
        base: sc === 'top_12' ? 350 : 200,
        full: sc === 'top_12' ? 650 : sc === 'top_6' ? 420 : 260,
      };
    }
    if (sc === 'normal_6') {
      return {
        base: g.normalSkinRmb * 6,
        full: g.normalSkinRmb * 6 + g.oathRingRmb * 2,
      };
    }
    if (sc === 'top_12') {
      return {
        base: g.topSkinRmb * 12,
        full: g.topSkinRmb * 12 + g.oathRingRmb * 4,
      };
    }
    return {
      base: g.topSkinRmb * 6,
      full: g.topSkinRmb * 6 + g.oathRingRmb * 2,
    };
  };

  const maxScenarioCost = Math.max(
    ...BUILDER_GACHA_GAMES.map((g) => getScenarioSkinCost(g, skinScenario).full),
    500
  );

  const simGame = useMemo(
    () => BUILDER_GACHA_GAMES.find((g) => g.id === simGameId) ?? BUILDER_GACHA_GAMES[3],
    [simGameId]
  );

  const simStats = useMemo(() => {
    const unitCost = 0; // Builder / high F2P coverage covers base roster
    const normalSkins = Math.floor(skinCountYear * 0.5);
    const topSkins = skinCountYear - normalSkins;
    const skinsRmb =
      simGame.topSkinRmb === 0
        ? 0
        : normalSkins * simGame.normalSkinRmb + topSkins * simGame.topSkinRmb;
    const ringsRmb = ringCountYear * simGame.oathRingRmb;
    const slotsRmb = includeSlots ? (simGame.id === 'kancolle' || simGame.id === 'warship_girls_r' || simGame.id === 'azurlane_builder' ? 250 : 120) : 0;
    const totalRmb = unitCost + skinsRmb + ringsRmb + slotsRmb;
    const monthlyAvgRmb = Math.round(totalRmb / 12);
    return { skinsRmb, ringsRmb, slotsRmb, totalRmb, monthlyAvgRmb };
  }, [simGame, skinCountYear, ringCountYear, includeSlots]);

  return (
    <section id="builder-matrix" className="py-12 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            03 · 角色成本与皮肤/基建变现对比矩阵
          </p>
          <h3 className="text-2xl font-semibold text-[#1C1917]">
            七款建造制与皮肤驱动系代表作：免费白嫖量、换装定价与隐性基建账本
          </h3>
          <p className="text-[15px] text-[#57534E] mt-2 max-w-2xl leading-relaxed">
            将“角色本体拿全成本”与“皮肤/盲盒/婚戒/船坞消费”彻底拆开核算；点击任意行可查看单作详尽档案。
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
          <button
            type="button"
            onClick={() => setTableView('skin_revenue')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tableView === 'skin_revenue'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            皮肤定价与年度消费表
          </button>
          <button
            type="button"
            onClick={() => setTableView('income_slots')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tableView === 'income_slots'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            建造产出、船坞婚戒与常驻规则
          </button>
        </div>
      </div>

      {/* Master Table */}
      <div className="bg-white border border-[#E5DFD3] overflow-x-auto">
        {tableView === 'skin_revenue' ? (
          <table className="w-full text-left border-collapse min-w-[960px]">
            <thead>
              <tr className="border-b border-[#E5DFD3] bg-[#FBF9F5] text-xs font-semibold text-[#57534E]">
                <th className="py-3.5 px-4">
                  <button
                    type="button"
                    onClick={() => handleSort('release')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    游戏 / 上线年份
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4">
                  <button
                    type="button"
                    onClick={() => handleSort('unitRate')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    角色获取门槛与出率
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 whitespace-nowrap">核心付费变现引擎</th>
                <th className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort('topSkin')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    普通 / 顶级皮肤单价
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort('annualCollector')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    年度微氪 / 皮肤收藏成本
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">档案</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DD] text-sm">
              {rows.map((g) => (
                <tr
                  key={g.id}
                  onClick={() => onSelectGame(g)}
                  className="hover:bg-[#FBF9F5] transition-colors cursor-pointer group"
                >
                  <td className="py-3.5 px-4 align-top">
                    <div className="font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                      {g.name}
                    </div>
                    <div className="text-xs text-[#78716C] mt-0.5">
                      {g.releaseDate} · {g.developer}
                    </div>
                    <div className="text-[11px] text-[#14532D] mt-0.5">{g.f2pFullDexDifficulty}</div>
                  </td>
                  <td className="py-3.5 px-4 align-top max-w-[240px]">
                    <div className="font-mono tabular-nums font-medium text-[#1C1917]">
                      {g.unitBaseRatePct}% · 期望 {g.expectedUnitPulls} 次
                    </div>
                    <div className="text-xs text-[#57534E] mt-0.5 leading-snug">{g.unitAcqModel}</div>
                  </td>
                  <td className="py-3.5 px-4 align-top max-w-[260px]">
                    <div className="font-semibold text-[#9A3412]">{g.skinModelType}</div>
                    <div className="text-xs text-[#57534E] mt-0.5 leading-snug">
                      {g.skinPriceRangeLabel}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                    {g.topSkinRmb > 0 ? (
                      <>
                        <div className="font-semibold text-[#1E3A8A]">
                          顶配 ¥{g.topSkinRmb.toLocaleString()}
                        </div>
                        <div className="text-xs text-[#78716C] mt-0.5">
                          常规 ¥{g.normalSkinRmb.toLocaleString()} / 件
                        </div>
                      </>
                    ) : (
                      <div className="text-xs text-[#78716C]">换装免费实装（卖船坞）</div>
                    )}
                  </td>
                  <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                    <div className="font-semibold text-[#1C1917]">
                      ¥{g.annualLightSpendRmb.toLocaleString()} <span className="text-xs font-normal text-[#78716C]">微氪/年</span>
                    </div>
                    <div className="text-xs text-[#9A3412] mt-0.5">
                      收藏党 ≈ ¥{g.annualCollectorRmb.toLocaleString()}/年
                    </div>
                  </td>
                  <td className="py-3.5 px-4 align-top text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectGame(g);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      详情 <ExternalLink className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left border-collapse min-w-[980px]">
            <thead>
              <tr className="border-b border-[#E5DFD3] bg-[#FBF9F5] text-xs font-semibold text-[#57534E]">
                <th className="py-3.5 px-4">作品</th>
                <th className="py-3.5 px-4">
                  <button
                    type="button"
                    onClick={() => handleSort('freeMonthly')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    零氪月均免费建造/抽数
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 whitespace-nowrap">船坞 / 基建 / 婚戒刚需</th>
                <th className="py-3.5 px-4 whitespace-nowrap">活动周期与新角色入常驻规则</th>
                <th className="py-3.5 px-4 whitespace-nowrap">皮肤返场与再获取机制</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">档案</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DD] text-sm">
              {rows.map((g) => (
                <tr
                  key={g.id}
                  onClick={() => onSelectGame(g)}
                  className="hover:bg-[#FBF9F5] transition-colors cursor-pointer group"
                >
                  <td className="py-3.5 px-4 align-top">
                    <div className="font-semibold text-[#1C1917] group-hover:text-[#1E3A8A]">
                      {g.name}
                    </div>
                    <div className="text-xs text-[#78716C] mt-0.5">{g.genreLabel}</div>
                  </td>
                  <td className="py-3.5 px-4 align-top font-mono tabular-nums">
                    <div className="font-semibold text-[#14532D]">
                      约 {g.freePullsMonthlyNumeric} 次/月
                    </div>
                    <div className="text-xs text-[#57534E] font-sans mt-0.5 max-w-[200px]">
                      {g.freePullsMonthlyLabel}
                    </div>
                  </td>
                  <td className="py-3.5 px-4 align-top max-w-[250px] text-xs text-[#44403C] leading-relaxed">
                    {g.dockOrSlotCostNote}
                  </td>
                  <td className="py-3.5 px-4 align-top max-w-[240px] text-xs text-[#1C1917] leading-relaxed">
                    <div className="font-medium">{g.bannerCycleLabel}</div>
                    <div className="text-[#57534E] mt-0.5">{g.standardEntryRule}</div>
                  </td>
                  <td className="py-3.5 px-4 align-top max-w-[220px] text-xs text-[#57534E] leading-relaxed">
                    {g.skinReissueRule}
                  </td>
                  <td className="py-3.5 px-4 align-top text-right">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectGame(g);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] hover:underline whitespace-nowrap cursor-pointer"
                    >
                      详情 <ExternalLink className="w-3 h-3" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Full-Width Chart 5A: Matching Volume I TrendSynthesisSection aesthetic */}
      <div className="bg-white border border-[#E5DFD3] p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
          <div>
            <h4 className="text-lg font-semibold text-[#1C1917]">
              图 5A · 角色获取自给率 vs 皮肤与年度消费结构对比
            </h4>
            <p className="text-xs text-[#78716C] mt-1">
              {chartMode === 'free_vs_unit'
                ? '上条深蓝：拿 1 个高稀有/目标角色期望建造或抽数 · 下条墨绿：零氪每月免费远征建造/送抽量（墨绿长于深蓝即代表月产完全覆盖当期角色）'
                : chartMode === 'skin_tier'
                ? '深蓝：常规/静态皮肤单价 · 赤陶延伸：顶级动态 L2D / 黑卡皮肤或 3D 互动情景换装单套折算 RMB'
                : '深蓝：微氪功能刚需年度消费（月卡/船坞/婚戒） · 赤陶延伸：皮肤收藏党年度消费估算'}
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
            {(
              [
                { id: 'free_vs_unit', label: '角色期望 vs 月均自产' },
                { id: 'skin_tier', label: '常态 vs 顶配皮肤单价' },
                { id: 'annual_spend', label: '年度微氪 vs 收藏总价' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setChartMode(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  chartMode === tab.id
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
          {BUILDER_GACHA_GAMES.map((game) => {
            if (chartMode === 'free_vs_unit') {
              const expPct = (game.expectedUnitPulls / maxUnitScale) * 100;
              const freePct = (game.freePullsMonthlyNumeric / maxUnitScale) * 100;
              const ratio = Math.round(
                (game.freePullsMonthlyNumeric / Math.max(1, game.expectedUnitPulls)) * 100
              );

              return (
                <div key={game.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-4 sm:col-span-3 md:col-span-2 min-w-0">
                    <div className="font-medium text-[#1C1917] truncate">{game.name}</div>
                    <div className="text-[11px] text-[#78716C] truncate">{game.genreLabel}</div>
                  </div>
                  <div className="col-span-4 sm:col-span-5 md:col-span-6 space-y-1">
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
                        期望 {game.expectedUnitPulls} 次
                      </span>
                      <span className="text-[#A8A29E] mx-1">·</span>
                      <span className="text-[#57534E]">{game.unitBaseRatePct}%</span>
                    </div>
                    <div className="whitespace-nowrap mt-0.5">
                      <span className="font-semibold text-[#14532D]">
                        月产 {game.freePullsMonthlyNumeric} 次
                      </span>
                      <span className="text-[#78716C] ml-1.5">(覆 {ratio}%)</span>
                    </div>
                  </div>
                </div>
              );
            }

            if (chartMode === 'skin_tier') {
              const normPct = (game.normalSkinRmb / maxSkinPriceScale) * 100;
              const topPct = (game.topSkinRmb / maxSkinPriceScale) * 100;
              return (
                <div key={game.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-4 sm:col-span-3 md:col-span-2 min-w-0">
                    <div className="font-medium text-[#1C1917] truncate">{game.name}</div>
                    <div className="text-[11px] text-[#78716C] truncate">{game.skinModelType}</div>
                  </div>
                  <div className="col-span-5 sm:col-span-6 md:col-span-7">
                    <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                      {game.topSkinRmb > 0 && (
                        <div
                          className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                          style={{ width: `${topPct}%` }}
                        />
                      )}
                      {game.normalSkinRmb > 0 && (
                        <div
                          className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                          style={{ width: `${normPct}%` }}
                        />
                      )}
                    </div>
                  </div>
                  <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                    {game.topSkinRmb > 0 ? (
                      <>
                        <span className="font-semibold text-[#1E3A8A]">
                          ¥{game.normalSkinRmb}
                        </span>
                        <span className="text-[#A8A29E] mx-1">/</span>
                        <span className="font-semibold text-[#9A3412]">
                          ¥{game.topSkinRmb}
                        </span>
                      </>
                    ) : (
                      <span className="text-[#78716C]">无付费换装</span>
                    )}
                  </div>
                </div>
              );
            }

            const lightPct = (game.annualLightSpendRmb / maxAnnualScale) * 100;
            const colPct = (game.annualCollectorRmb / maxAnnualScale) * 100;
            return (
              <div key={game.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                <div className="col-span-4 sm:col-span-3 md:col-span-2 font-medium text-[#1C1917] truncate">
                  {game.name}
                  <span className="text-[11px] text-[#78716C] ml-1.5 hidden md:inline">
                    ({game.releaseDate})
                  </span>
                </div>
                <div className="col-span-5 sm:col-span-6 md:col-span-7">
                  <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                      style={{ width: `${colPct}%` }}
                    />
                    <div
                      className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                      style={{ width: `${lightPct}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                  <span className="font-semibold text-[#1E3A8A]">
                    ¥{game.annualLightSpendRmb.toLocaleString()}
                  </span>
                  <span className="text-[#A8A29E] mx-1">/</span>
                  <span className="font-semibold text-[#9A3412]">
                    ¥{game.annualCollectorRmb.toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-4 pt-3 border-t border-[#ECE7DD] text-xs text-[#78716C]">
          口径注释：《少女前线》人形本体虽零元全图鉴，但限时采购皮肤池（2%率+600兑换券/8黑卡）单套顶配L2D换装折合直充可达 ¥800–1,000+，远高于《碧蓝航线》明码直售 L2D（约 ¥82）与《尘白禁区》3D互动情景皮（¥128–198）。
        </p>
      </div>

      {/* Full-Width Chart 5B: Skin & Ring Bundle Comparison */}
      <div className="bg-white border border-[#E5DFD3] p-6 md:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
          <div>
            <h4 className="text-lg font-semibold text-[#1C1917]">
              图 5B · 相同皮肤购买量下的人民币实付对比（直售明码 vs 黑卡盲盒）
            </h4>
            <p className="text-xs text-[#78716C] mt-1">
              深蓝：纯购置外观皮肤开销 · 赤陶延伸：叠加婚戒/船坞扩容等刚需体验项目总计（《舰C》仅计船坞+婚戒+修理渠）。
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
            {(
              [
                { id: 'normal_6', label: '6 套常态皮 + 2 婚戒' },
                { id: 'top_6', label: '6 套顶配L2D + 2 婚戒' },
                { id: 'top_12', label: '12 套顶配L2D + 4 婚戒' },
              ] as const
            ).map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setSkinScenario(sc.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  skinScenario === sc.id
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3.5">
          {BUILDER_GACHA_GAMES.map((game) => {
            const { base, full } = getScenarioSkinCost(game, skinScenario);
            const basePct = (base / maxScenarioCost) * 100;
            const fullPct = (full / maxScenarioCost) * 100;
            const hasExtra = full > base;

            return (
              <div key={game.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                <div className="col-span-4 sm:col-span-3 md:col-span-2 font-medium text-[#1C1917] truncate">
                  {game.name}
                </div>
                <div className="col-span-5 sm:col-span-6 md:col-span-7">
                  <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                    {hasExtra && (
                      <div
                        className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                        style={{ width: `${fullPct}%` }}
                      />
                    )}
                    <div
                      className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                      style={{ width: `${basePct}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                  <span className="font-semibold text-[#1E3A8A]">¥{base.toLocaleString()}</span>
                  {hasExtra && (
                    <span className="text-[#9A3412] ml-1.5">/ ¥{full.toLocaleString()}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Annual Appearance & Dock Simulator */}
      <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5DFD3]">
          <div className="flex items-center gap-2.5">
            <Calculator className="w-5 h-5 text-[#9A3412] shrink-0" />
            <div>
              <h4 className="text-lg font-semibold text-[#1C1917]">
                建造制与皮肤系“年度外观 + 船坞婚戒”预算测算器
              </h4>
              <p className="text-xs text-[#57534E]">
                在角色全靠白嫖建造/不歪池白拿的前提下，测算全年购入皮肤、誓约婚戒与扩容格子的实际人民币支出
              </p>
            </div>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#14532D] font-semibold">
            {simGame.f2pFullDexDifficulty}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label
                htmlFor="builder-sim-game"
                className="block text-xs font-medium text-[#57534E] mb-1.5"
              >
                选择作品
              </label>
              <select
                id="builder-sim-game"
                value={simGameId}
                onChange={(e) => setSimGameId(e.target.value)}
                className="w-full bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-none focus:border-[#9A3412]"
              >
                {BUILDER_GACHA_GAMES.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="builder-sim-skins"
                className="block text-xs font-medium text-[#57534E] mb-1.5"
              >
                年购皮肤数量 (件)
              </label>
              <input
                id="builder-sim-skins"
                type="number"
                min={0}
                max={40}
                step={1}
                value={skinCountYear}
                onChange={(e) => setSkinCountYear(Math.max(0, Number(e.target.value)))}
                className="w-full bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-none focus:border-[#9A3412]"
              />
            </div>

            <div>
              <label
                htmlFor="builder-sim-rings"
                className="block text-xs font-medium text-[#57534E] mb-1.5"
              >
                年购婚戒数 (枚)
              </label>
              <input
                id="builder-sim-rings"
                type="number"
                min={0}
                max={20}
                step={1}
                value={ringCountYear}
                onChange={(e) => setRingCountYear(Math.max(0, Number(e.target.value)))}
                className="w-full bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-none focus:border-[#9A3412]"
              />
            </div>

            <div className="flex flex-col justify-end">
              <label className="inline-flex items-center gap-2 text-xs text-[#1C1917] cursor-pointer py-2">
                <input
                  type="checkbox"
                  checked={includeSlots}
                  onChange={(e) => setIncludeSlots(e.target.checked)}
                  className="accent-[#9A3412] cursor-pointer"
                />
                计入船坞/仓库扩容
              </label>
              <span className="text-[11px] text-[#78716C] truncate">
                角色本体：¥0 (白嫖/覆盖)
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-[#E5DFD3] pt-5 lg:pt-0 lg:pl-8">
            <div>
              <div className="text-xs text-[#78716C]">皮肤外观支出</div>
              <div className="text-2xl font-semibold font-mono tabular-nums text-[#1E3A8A] mt-1">
                ¥{simStats.skinsRmb.toLocaleString()}
              </div>
              <div className="text-[11px] font-mono tabular-nums text-[#78716C] mt-0.5">
                {simGame.topSkinRmb > 0 ? `均价约 ¥${Math.round((simGame.normalSkinRmb + simGame.topSkinRmb) / 2)}/件` : '换装免费'}
              </div>
            </div>

            <div>
              <div className="text-xs text-[#78716C]">婚戒与基建扩容</div>
              <div className="text-2xl font-semibold font-mono tabular-nums text-[#14532D] mt-1">
                ¥{(simStats.ringsRmb + simStats.slotsRmb).toLocaleString()}
              </div>
              <div className="text-[11px] font-mono tabular-nums text-[#78716C] mt-0.5">
                戒 ¥{simStats.ringsRmb} + 格 ¥{simStats.slotsRmb}
              </div>
            </div>

            <div>
              <div className="text-xs text-[#78716C]">全年总预算</div>
              <div className="text-2xl font-semibold font-mono tabular-nums text-[#9A3412] mt-1">
                ¥{simStats.totalRmb.toLocaleString()}
              </div>
              <div className="text-[11px] font-mono tabular-nums text-[#78716C] mt-0.5">
                月均 ≈ ¥{simStats.monthlyAvgRmb}/月
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

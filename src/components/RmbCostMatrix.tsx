import React, { useMemo, useState } from 'react';
import { ArrowUpDown, Calculator, ExternalLink } from 'lucide-react';
import { EraId, GACHA_GAMES, GachaGame, computeUpCdf } from '../data/gachaData';

interface RmbCostMatrixProps {
  onSelectGame: (game: GachaGame) => void;
}

type TableView = 'rates_rmb' | 'income_limited';
type RechargeTier = '648' | 'first648' | 'direct';
type SortKey =
  | 'release'
  | 'baseRate'
  | 'expectedUp'
  | 'expected01'
  | 'rmbPerPull'
  | 'cost01'
  | 'freeMonthly'
  | 'monthsToUp';

export const RmbCostMatrix: React.FC<RmbCostMatrixProps> = ({ onSelectGame }) => {
  const [tableView, setTableView] = useState<TableView>('rates_rmb');
  const [eraFilter, setEraFilter] = useState<'all' | EraId>('all');
  const [tier, setTier] = useState<RechargeTier>('648');
  const [sortKey, setSortKey] = useState<SortKey>('release');
  const [sortAsc, setSortAsc] = useState<boolean>(true);

  // Interactive Budget Simulator state
  const [simGameId, setSimGameId] = useState<string>('azur_promilia');
  const [budgetRmb, setBudgetRmb] = useState<number>(648);
  const [savedPulls, setSavedPulls] = useState<number>(30);
  const [saveMonths, setSaveMonths] = useState<number>(1);

  const getRmbPerPull = (game: GachaGame, t: RechargeTier) => {
    if (t === 'first648') return game.rmbPerPullFirst648;
    if (t === 'direct') return game.rmbPerPullDirect;
    return game.rmbPerPull648;
  };

  const rows = useMemo(() => {
    const filtered =
      eraFilter === 'all' ? GACHA_GAMES : GACHA_GAMES.filter((g) => g.eraId === eraFilter);

    const sorted = filtered.slice().sort((a, b) => {
      let diff = 0;
      switch (sortKey) {
        case 'release':
          diff = a.releaseDate.localeCompare(b.releaseDate);
          break;
        case 'baseRate':
          diff = a.baseRatePct - b.baseRatePct;
          break;
        case 'expectedUp':
          diff = a.expectedUpCharPulls - b.expectedUpCharPulls;
          break;
        case 'expected01':
          diff = a.expectedZeroPlusOnePulls - b.expectedZeroPlusOnePulls;
          break;
        case 'rmbPerPull':
          diff = getRmbPerPull(a, tier) - getRmbPerPull(b, tier);
          break;
        case 'cost01':
          diff =
            a.expectedZeroPlusOnePulls * getRmbPerPull(a, tier) -
            b.expectedZeroPlusOnePulls * getRmbPerPull(b, tier);
          break;
        case 'freeMonthly':
          diff = a.freePullsMonthly - b.freePullsMonthly;
          break;
        case 'monthsToUp':
          diff =
            a.expectedUpCharPulls / Math.max(1, a.freePullsMonthly) -
            b.expectedUpCharPulls / Math.max(1, b.freePullsMonthly);
          break;
      }
      return sortAsc ? diff : -diff;
    });

    return sorted;
  }, [eraFilter, sortKey, sortAsc, tier]);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === 'release' || key === 'monthsToUp');
    }
  };

  const simGame = useMemo(
    () => GACHA_GAMES.find((g) => g.id === simGameId) ?? GACHA_GAMES[GACHA_GAMES.length - 1],
    [simGameId]
  );

  const simStats = useMemo(() => {
    const unitPrice = getRmbPerPull(simGame, tier);
    const boughtPulls = Math.floor(budgetRmb / unitPrice);
    const earnedFreePulls = Math.round(simGame.freePullsMonthly * saveMonths);
    const totalPulls = Math.max(0, boughtPulls + savedPulls + earnedFreePulls);
    const upCdf = computeUpCdf(simGame.curve, Math.max(180, totalPulls));
    const idx = Math.min(totalPulls, upCdf.length) - 1;
    const probUp = totalPulls <= 0 ? 0 : (upCdf[idx] ?? upCdf[upCdf.length - 1]) * 100;
    const expectedUpCost = Math.round(simGame.expectedUpCharPulls * unitPrice);
    const expected01Cost = Math.round(simGame.expectedZeroPlusOnePulls * unitPrice);
    return {
      unitPrice,
      boughtPulls,
      earnedFreePulls,
      totalPulls,
      probUp,
      expectedUpCost,
      expected01Cost,
    };
  }, [simGame, tier, budgetRmb, savedPulls, saveMonths]);

  return (
    <section id="cost-matrix" className="py-16 border-b border-[#E5DFD3]">
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            04 · 全维度参数、产能周期与人民币换算总表
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1917]">
            抽卡机制、免费产出、限定进常驻周期与 RMB 对照表
          </h2>
          <p className="text-[15px] text-[#57534E] mt-2 max-w-2xl leading-relaxed">
            可切换“机制概率与人民币定价”或“免费产出、排期与限定周期”两个视角；点击任意行可查阅该作完整机制与货币换算档案。
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 self-start shrink-0">
          {/* Table Dimension Switcher */}
          <div className="inline-flex items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg">
            <button
              type="button"
              onClick={() => setTableView('rates_rmb')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tableView === 'rates_rmb'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              机制概率与 RMB 视图
            </button>
            <button
              type="button"
              onClick={() => setTableView('income_limited')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tableView === 'income_limited'
                  ? 'bg-white text-[#1C1917] shadow-xs'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              免费产出、叠卡与限定周期
            </button>
          </div>

          {/* Recharge Tier Switcher */}
          {tableView === 'rates_rmb' && (
            <div className="inline-flex items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg">
              {(
                [
                  { id: '648', label: '常规 648 档' },
                  { id: 'first648', label: '首充双倍 648' },
                  { id: 'direct', label: '零散直充' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTier(item.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    tier === item.id
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Era Filter Controls */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {(
          [
            { id: 'all', label: '全部 13 款代表作' },
            { id: 'era1', label: '第一阶段 (2014–2018)' },
            { id: 'era2', label: '第二阶段 (2019–2020上)' },
            { id: 'era3', label: '第三阶段 (2020下–2023)' },
            { id: 'era4', label: '第四阶段 (2024–2026)' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setEraFilter(tab.id)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              eraFilter === tab.id
                ? 'bg-[#1C1917] text-white border-[#1C1917]'
                : 'bg-white text-[#57534E] border-[#E5DFD3] hover:text-[#1C1917] hover:border-[#A8A29E]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Master Table */}
      <div className="bg-white border border-[#E5DFD3] overflow-x-auto mb-10">
        {tableView === 'rates_rmb' ? (
          <table className="w-full text-left border-collapse min-w-[980px]">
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
                    onClick={() => handleSort('baseRate')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    最高稀有度出率
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 whitespace-nowrap">软 / 硬保底与继承</th>
                <th className="py-3.5 px-4 whitespace-nowrap">武器 / 装备池机制</th>
                <th className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort('expectedUp')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    单金 / 单UP / 0+1 期望
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort('rmbPerPull')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    单抽人民币
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort('cost01')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    单UP / 0+1 折算成本
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">档案</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DD] text-sm">
              {rows.map((game) => {
                const unitPrice = getRmbPerPull(game, tier);
                const upCost = Math.round(game.expectedUpCharPulls * unitPrice);
                const fullCost = Math.round(game.expectedZeroPlusOnePulls * unitPrice);

                return (
                  <tr
                    key={game.id}
                    onClick={() => onSelectGame(game)}
                    className="hover:bg-[#FBF9F5] transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 px-4 align-top">
                      <div className="font-semibold text-[#1C1917] group-hover:text-[#1E3A8A] transition-colors">
                        {game.name}
                      </div>
                      <div className="text-xs text-[#78716C] mt-0.5">
                        {game.releaseDate} · {game.developer}
                      </div>
                      <div className="text-[11px] text-[#1E3A8A] mt-0.5">{game.versionNote}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums">
                      <div className="font-medium text-[#1C1917]">
                        {game.baseRatePct.toFixed(1)}% 基础
                      </div>
                      <div className="text-xs text-[#78716C] mt-0.5">
                        综合 {game.consolidatedRatePct}% · {game.rarityLabel}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[230px]">
                      <div className="font-medium text-[#1C1917]">{game.pityType}</div>
                      <div className="text-xs text-[#78716C] mt-0.5">
                        {game.hardPityPulls ? `硬保底 ${game.hardPityPulls} 抽` : '早期无硬保底'} ·{' '}
                        {game.pityCarryOver ? '进度继承' : '不继承'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[210px]">
                      <div className="font-medium text-[#1C1917]">
                        {game.hasWeaponPool ? game.weaponUpRate : '无独立武器池'}
                      </div>
                      <div className="text-xs text-[#78716C] mt-0.5">
                        {game.hasWeaponPool
                          ? `硬保底 ${game.weaponHardPity ?? '—'} 抽`
                          : '装备/心相/御魂免费获取'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                      <div className="font-medium text-[#1C1917]">
                        {game.expectedSingleGoldPulls} / {game.expectedUpCharPulls} /{' '}
                        {game.expectedZeroPlusOnePulls} 抽
                      </div>
                      <div className="text-xs text-[#78716C] mt-0.5">
                        单UP最坏 {game.worstCaseUpPulls ? `${game.worstCaseUpPulls} 抽` : '无上限'}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#1C1917]">¥{unitPrice.toFixed(2)}</div>
                      <div className="text-xs text-[#78716C] mt-0.5">
                        648={tier === 'first648' ? game.firstTopUp648Pulls : game.standard648Pulls}抽
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-right font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#1E3A8A]">¥{upCost.toLocaleString()}</div>
                      <div className="text-xs text-[#9A3412] mt-0.5">
                        0+1 约 ¥{fullCost.toLocaleString()}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectGame(game);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        详情 <ExternalLink className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left border-collapse min-w-[1040px]">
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
                    onClick={() => handleSort('freeMonthly')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    零氪免费产出 (周 / 月)
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 whitespace-nowrap">小月卡增量</th>
                <th className="py-3.5 px-4">
                  <button
                    type="button"
                    onClick={() => handleSort('monthsToUp')}
                    className="inline-flex items-center gap-1 hover:text-[#1C1917] cursor-pointer whitespace-nowrap"
                  >
                    攒够单UP周期
                    <ArrowUpDown className="w-3.5 h-3.5" />
                  </button>
                </th>
                <th className="py-3.5 px-4 whitespace-nowrap">叠卡机制与满配张数</th>
                <th className="py-3.5 px-4 whitespace-nowrap">卡池开放频率与出新节奏</th>
                <th className="py-3.5 px-4 whitespace-nowrap">限定体系与频次</th>
                <th className="py-3.5 px-4 whitespace-nowrap">限定 / 新卡多久进常驻</th>
                <th className="py-3.5 px-4 text-right whitespace-nowrap">档案</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DD] text-sm">
              {rows.map((game) => {
                const monthsToUp = game.expectedUpCharPulls / Math.max(1, game.freePullsMonthly);
                return (
                  <tr
                    key={game.id}
                    onClick={() => onSelectGame(game)}
                    className="hover:bg-[#FBF9F5] transition-colors cursor-pointer group"
                  >
                    <td className="py-3.5 px-4 align-top">
                      <div className="font-semibold text-[#1C1917] group-hover:text-[#1E3A8A] transition-colors">
                        {game.name}
                      </div>
                      <div className="text-xs text-[#78716C] mt-0.5">
                        {game.releaseDate} · {game.developer}
                      </div>
                      <div className="text-[11px] text-[#1E3A8A] mt-0.5">{game.versionNote}</div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#14532D]">
                        {game.freePullsMonthly} 抽/月
                      </div>
                      <div className="text-xs text-[#78716C] mt-0.5">
                        约 {game.freePullsWeekly} 抽/周
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-medium text-[#1C1917]">
                        {game.monthlyPassBonusPulls > 0
                          ? `+${game.monthlyPassBonusPulls} 抽/月`
                          : '无小月卡'}
                      </div>
                      <div className="text-xs text-[#78716C] mt-0.5">
                        月卡总计 {(game.freePullsMonthly + game.monthlyPassBonusPulls).toFixed(1)} 抽
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-[#1E3A8A]">
                        约 {monthsToUp.toFixed(2)} 个月
                      </div>
                      <div className="text-xs text-[#78716C] mt-0.5">
                        {game.expectedUpCharPulls}抽 ÷ {game.freePullsMonthly}抽/月
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[200px]">
                      <div className="font-medium text-[#9A3412] font-mono tabular-nums">
                        最高 {game.maxTotalCopies} 张 · {game.dupeMechanism}
                      </div>
                      <div className="text-xs text-[#57534E] mt-0.5 leading-snug line-clamp-2">
                        {game.dupeSummary}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[190px]">
                      <div className="font-medium text-[#1C1917]">{game.bannerCycle}</div>
                      <div className="text-xs text-[#78716C] mt-0.5">{game.newCharPace}</div>
                      <div className="text-[11px] font-mono tabular-nums text-[#14532D] mt-0.5">
                        {game.bannerCycleShortLabel} · 周期产约{' '}
                        {Math.round((game.freePullsMonthly * game.bannerCycleDays) / 30)} 抽
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[200px]">
                      <div className="font-medium text-[#9A3412]">{game.poolClassification}</div>
                      <div className="text-xs text-[#57534E] mt-0.5 leading-snug">
                        {game.limitedFrequency}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top max-w-[230px]">
                      <div className="text-xs text-[#1C1917] leading-relaxed">
                        {game.standardEntryRule}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top text-right">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectGame(game);
                        }}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] hover:underline whitespace-nowrap cursor-pointer"
                      >
                        详情 <ExternalLink className="w-3 h-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>

      {/* Interactive Budget & Pull Calculator */}
      <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#E5DFD3]">
          <div className="flex items-center gap-2.5">
            <Calculator className="w-5 h-5 text-[#1E3A8A] shrink-0" />
            <div>
              <h3 className="text-lg font-semibold text-[#1C1917]">
                个人预算、免费攒抽与达成率测算器
              </h3>
              <p className="text-xs text-[#57534E]">
                结合各游戏零氪月均免费产出、囤积水位与人民币充值预算，计算总可用抽数及拿下当期 UP 角色的数学成功率
              </p>
            </div>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#57534E]">
            当前计价口径：
            {tier === '648' ? '常规 648 档' : tier === 'first648' ? '首充双倍 648' : '零散直充基准'}
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="sim-game" className="block text-xs font-medium text-[#57534E] mb-1.5">
                目标游戏
              </label>
              <select
                id="sim-game"
                value={simGameId}
                onChange={(e) => setSimGameId(e.target.value)}
                className="w-full bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
              >
                {GACHA_GAMES.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.name} ({g.releaseDate})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="sim-months" className="block text-xs font-medium text-[#57534E] mb-1.5">
                零氪攒抽月数
              </label>
              <input
                id="sim-months"
                type="number"
                min={0}
                max={12}
                step={0.5}
                value={saveMonths}
                onChange={(e) => setSaveMonths(Math.max(0, Number(e.target.value)))}
                className="w-full bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div>
              <label htmlFor="sim-rmb" className="block text-xs font-medium text-[#57534E] mb-1.5">
                额外氪金预算 (¥)
              </label>
              <input
                id="sim-rmb"
                type="number"
                min={0}
                max={20000}
                step={50}
                value={budgetRmb}
                onChange={(e) => setBudgetRmb(Math.max(0, Number(e.target.value)))}
                className="w-full bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>

            <div>
              <label htmlFor="sim-saved" className="block text-xs font-medium text-[#57534E] mb-1.5">
                已有垫抽水位
              </label>
              <input
                id="sim-saved"
                type="number"
                min={0}
                max={500}
                step={5}
                value={savedPulls}
                onChange={(e) => setSavedPulls(Math.max(0, Number(e.target.value)))}
                className="w-full bg-white border border-[#D6CEBE] rounded-md px-3 py-2 text-sm font-mono tabular-nums text-[#1C1917] focus:outline-none focus:border-[#1E3A8A]"
              />
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-4 border-t lg:border-t-0 lg:border-l border-[#E5DFD3] pt-5 lg:pt-0 lg:pl-8">
            <div>
              <div className="text-xs text-[#78716C]">合计可用抽数</div>
              <div className="text-2xl font-semibold font-mono tabular-nums text-[#1C1917] mt-1">
                {simStats.totalPulls} <span className="text-xs font-normal text-[#78716C]">抽</span>
              </div>
              <div className="text-[11px] font-mono tabular-nums text-[#78716C] mt-0.5">
                白嫖 {simStats.earnedFreePulls} + 氪 {simStats.boughtPulls}
              </div>
            </div>

            <div>
              <div className="text-xs text-[#78716C]">拿下当期UP概率</div>
              <div className="text-2xl font-semibold font-mono tabular-nums text-[#1E3A8A] mt-1">
                {simStats.probUp.toFixed(1)}%
              </div>
              <div className="text-[11px] text-[#78716C] mt-0.5">{simGame.pityType}</div>
            </div>

            <div>
              <div className="text-xs text-[#78716C]">纯氪0+1均值</div>
              <div className="text-2xl font-semibold font-mono tabular-nums text-[#9A3412] mt-1">
                ¥{simStats.expected01Cost.toLocaleString()}
              </div>
              <div className="text-[11px] font-mono tabular-nums text-[#78716C] mt-0.5">
                单UP ¥{simStats.expectedUpCost.toLocaleString()}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

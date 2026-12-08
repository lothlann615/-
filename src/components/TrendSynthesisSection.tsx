import React, { useState } from 'react';
import { GACHA_GAMES, GachaGame } from '../data/gachaData';

type PullCompareMode = 'expectation' | 'worst_vs_free' | 'cycle_cap_vs_free' | 'f2p_months';
type RmbScenario = 'direct' | '648' | 'first648' | 'monthly_gap';
type MaxDupeMetric = 'rmb' | 'pulls';

export const TrendSynthesisSection: React.FC = () => {
  const [pullMode, setPullMode] = useState<PullCompareMode>('expectation');
  const [rmbScenario, setRmbScenario] = useState<RmbScenario>('648');
  const [maxDupeMetric, setMaxDupeMetric] = useState<MaxDupeMetric>('rmb');

  const maxPullExpectation = Math.max(...GACHA_GAMES.map((g) => g.expectedZeroPlusOnePulls));
  const maxWorstCap = Math.max(
    ...GACHA_GAMES.map((g) => g.worstCaseUpPulls ?? g.expectedUpCharPulls)
  );
  const maxCycleScale = Math.max(
    ...GACHA_GAMES.map((g) =>
      Math.max(
        g.worstCaseUpPulls ?? g.expectedUpCharPulls,
        Math.round((g.freePullsMonthly * g.bannerCycleDays) / 30)
      )
    )
  );
  const maxMonths = Math.max(
    ...GACHA_GAMES.map((g) => g.expectedUpCharPulls / Math.max(1, g.freePullsMonthly))
  );

  const getScenarioCosts = (game: GachaGame, scenario: RmbScenario) => {
    if (scenario === 'direct') {
      return {
        up: Math.round(game.expectedUpCharPulls * game.rmbPerPullDirect),
        full: Math.round(game.expectedZeroPlusOnePulls * game.rmbPerPullDirect),
      };
    }
    if (scenario === 'first648') {
      return {
        up: Math.round(game.expectedUpCharPulls * game.rmbPerPullFirst648),
        full: Math.round(game.expectedZeroPlusOnePulls * game.rmbPerPullFirst648),
      };
    }
    if (scenario === 'monthly_gap') {
      const oneMonthFreePlusPass = game.freePullsMonthly + game.monthlyPassBonusPulls;
      const passCost = game.monthlyPassBonusPulls > 0 ? 30 : 0;
      const gapUpPulls = Math.max(0, game.expectedUpCharPulls - oneMonthFreePlusPass);
      const gapFullPulls = Math.max(0, game.expectedZeroPlusOnePulls - oneMonthFreePlusPass);
      return {
        up: passCost + Math.round(gapUpPulls * game.rmbPerPull648),
        full: passCost + Math.round(gapFullPulls * game.rmbPerPull648),
      };
    }
    return {
      up: game.expectedUpRmb648,
      full: game.expected01Rmb648,
    };
  };

  const getMaxDupeValues = (game: GachaGame, scenario: RmbScenario) => {
    const charPulls = game.expectedMaxCharPulls;
    const totalPulls = game.expectedMaxCharPulls + game.expectedMaxWeaponPulls;

    if (scenario === 'direct') {
      return {
        charPulls,
        totalPulls,
        charRmb: Math.round(charPulls * game.rmbPerPullDirect),
        totalRmb: Math.round(totalPulls * game.rmbPerPullDirect),
      };
    }
    if (scenario === 'first648') {
      return {
        charPulls,
        totalPulls,
        charRmb: Math.round(charPulls * game.rmbPerPullFirst648),
        totalRmb: Math.round(totalPulls * game.rmbPerPullFirst648),
      };
    }
    if (scenario === 'monthly_gap') {
      const oneMonthFreePlusPass = game.freePullsMonthly + game.monthlyPassBonusPulls;
      const passCost = game.monthlyPassBonusPulls > 0 ? 30 : 0;
      const gapCharPulls = Math.max(0, charPulls - oneMonthFreePlusPass);
      const gapTotalPulls = Math.max(0, totalPulls - oneMonthFreePlusPass);
      return {
        charPulls,
        totalPulls,
        charRmb: passCost + Math.round(gapCharPulls * game.rmbPerPull648),
        totalRmb: passCost + Math.round(gapTotalPulls * game.rmbPerPull648),
      };
    }
    return {
      charPulls,
      totalPulls,
      charRmb: Math.round(charPulls * game.rmbPerPull648),
      totalRmb: Math.round(totalPulls * game.rmbPerPull648),
    };
  };

  const maxScenarioRmb = Math.max(
    ...GACHA_GAMES.map((g) => getScenarioCosts(g, rmbScenario).full),
    100
  );

  const maxDupeScale = Math.max(
    ...GACHA_GAMES.map((g) => {
      const v = getMaxDupeValues(g, rmbScenario);
      return maxDupeMetric === 'rmb' ? v.totalRmb : v.totalPulls;
    }),
    100
  );

  const scenarioLabel =
    rmbScenario === 'direct'
      ? '零散直充基准'
      : rmbScenario === 'first648'
      ? '首充双倍 648'
      : rmbScenario === 'monthly_gap'
      ? '月攒+小月卡补差'
      : '常规 648 档位';

  const trends = [
    {
      index: '01.',
      title: '概率结构：从“无底几何黑盒”收敛为“可预期软保底钟形曲线”',
      body: '早期《阴阳师》《FGO》采用接近纯伯努利试验的概率分布，极端尾部可能连续三百抽沉船。自《明日方舟》引入51抽+2%线性爬坡、《原神》将其标准化为74抽+6%陡坡后，单金出货方差大幅收敛，厂商得以对“版本免费送抽量”和“月卡党留存率”进行精准精算。',
    },
    {
      index: '02.',
      title: '武器池与叠卡上限：从“四件套混池/6+5重氪”到“100%不歪与免费剥离”',
      body: '《崩坏3》第一部四件套装备池与《原神》早期双UP 240抽定轨均曾引发高沉没成本争议。《星铁》改75%单UP光锥，《鸣潮》落地80抽100%不歪专武并支持珊瑚换2链，《蓝色星原》更将角色与灵子全设为100%不歪，将6+5满配人民币成本较传统米池压低约40%。',
    },
    {
      index: '03.',
      title: '免费产出与限定周期：42天全限定紧缺模型遭遇“不歪自足”挑战',
      body: '第三阶段确立了“42天一版本 + 新角色永不进常驻”的高频卡池节奏，零氪月均45–56抽通常需攒近2个月才够1名UP期望；而第四阶段《蓝色星原》通过100%不歪将单UP期望压至55抽，使零氪月均约56抽即可基本做到“每月稳吃1次保底”。',
    },
    {
      index: '04.',
      title: '人民币定价锚点：单抽面值决定满叠天花板，不同充值策略价差巨大',
      body: '横向对比可见：0+1阶段《战双》《崩坏3》靠低保底压住总价，但到满叠（SSS/SSS+）时其22–25元/抽的高单价会被迅速放大至1.1万–1.5万元；而《蓝色星原》与《鸣潮》在12.83元/抽锚点下借由不歪与珊瑚兑换，将6+5总价控至8,000–8,800元区间。',
    },
  ];

  return (
    <section id="trends" className="py-16">
      <div className="mb-10">
        <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
          05 · 抽数对比、多情境与满叠 RMB 对比与演进总论
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1917]">
          从单UP抽数到 0+1 与“满叠完全体”的人民币成本全景
        </h2>
      </div>

      {/* Chart Part A: Pull Counts & F2P Saving Cycle Comparison */}
      <div className="bg-white border border-[#E5DFD3] p-6 md:p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
          <div>
            <h3 className="text-lg font-semibold text-[#1C1917]">
              图 2A · 抽数维度对比（脱离货币面值，直视纯粹抽卡与免费攒抽压力）
            </h3>
            <p className="text-xs text-[#78716C] mt-1">
              {pullMode === 'expectation'
                ? '浅灰：单金期望抽数 · 深蓝：单UP期望抽数 · 赤陶：0+1（含专武）总期望抽数'
                : pullMode === 'worst_vs_free'
                ? '赤陶：吃满硬保底最坏上限（阴阳师按现行全图450上限/FGO按330井） · 墨绿：零氪每月（30天基准）免费产出'
                : pullMode === 'cycle_cap_vs_free'
                ? '深蓝：单UP期望 · 浅赤陶延伸：最坏硬保底上限 · 墨绿：按各作新UP卡池频率（18–90天）折算的单期免费产出'
                : '计算公式：单UP期望抽数 ÷ 零氪月均免费产出抽数（数值越低代表白嫖越轻松）'}
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
            {(
              [
                { id: 'expectation', label: '单金 / UP / 0+1' },
                { id: 'worst_vs_free', label: '上限 vs 月均产出' },
                { id: 'cycle_cap_vs_free', label: '上限·期望 vs 周期产出' },
                { id: 'f2p_months', label: '零氪攒1UP月数' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPullMode(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  pullMode === tab.id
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
          {GACHA_GAMES.map((game) => {
            if (pullMode === 'expectation') {
              const singlePct = (game.expectedSingleGoldPulls / maxPullExpectation) * 100;
              const upPct = (game.expectedUpCharPulls / maxPullExpectation) * 100;
              const fullPct = (game.expectedZeroPlusOnePulls / maxPullExpectation) * 100;
              const hasWeapon = game.expectedZeroPlusOnePulls > game.expectedUpCharPulls;

              return (
                <div key={game.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-4 sm:col-span-3 md:col-span-2 font-medium text-[#1C1917] truncate">
                    {game.id === 'onmyoji' ? '阴阳师(现行全图)' : game.name}
                    <span className="text-[11px] text-[#78716C] ml-1.5 hidden md:inline">
                      ({game.releaseDate})
                    </span>
                  </div>
                  <div className="col-span-5 sm:col-span-6 md:col-span-7">
                    <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                      {hasWeapon && (
                        <div
                          className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                          style={{ width: `${fullPct}%` }}
                        />
                      )}
                      <div
                        className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                        style={{ width: `${upPct}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 bg-[#93C5FD]/60"
                        style={{ width: `${singlePct}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                    <span className="text-[#57534E]">{game.expectedSingleGoldPulls}</span>
                    <span className="text-[#A8A29E] mx-1">/</span>
                    <span className="font-semibold text-[#1E3A8A]">{game.expectedUpCharPulls}</span>
                    <span className="text-[#A8A29E] mx-1">/</span>
                    <span className="font-semibold text-[#9A3412]">
                      {game.expectedZeroPlusOnePulls} 抽
                    </span>
                  </div>
                </div>
              );
            }

            if (pullMode === 'worst_vs_free') {
              const hasHardCap = game.worstCaseUpPulls !== null;
              const worst = game.worstCaseUpPulls ?? maxWorstCap;
              const worstPct = (worst / maxWorstCap) * 100;
              const freePct = (game.freePullsMonthly / maxWorstCap) * 100;
              return (
                <div key={game.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-4 sm:col-span-3 md:col-span-2 font-medium text-[#1C1917] truncate">
                    {game.name}
                  </div>
                  <div className="col-span-5 sm:col-span-6 md:col-span-7 space-y-1">
                    <div className="w-full h-2.5 bg-[#F7F4EE] relative overflow-hidden">
                      <div
                        className={`absolute inset-y-0 left-0 ${hasHardCap ? 'bg-[#9A3412]/85' : ''}`}
                        style={{
                          width: `${worstPct}%`,
                          ...(hasHardCap
                            ? {}
                            : {
                                backgroundImage:
                                  'repeating-linear-gradient(45deg, rgba(154,52,18,0.55), rgba(154,52,18,0.55) 6px, rgba(154,52,18,0.2) 6px, rgba(154,52,18,0.2) 12px)',
                              }),
                        }}
                      />
                    </div>
                    <div className="w-full h-2.5 bg-[#F7F4EE] relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#14532D]"
                        style={{ width: `${freePct}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                    <span className="text-[#9A3412]">
                      {hasHardCap ? `上限 ${worst}抽` : '无硬上限 (∞)'}
                    </span>
                    <span className="text-[#A8A29E] mx-1.5">·</span>
                    <span className="font-semibold text-[#14532D]">
                      月攒 {game.freePullsMonthly}抽
                    </span>
                  </div>
                </div>
              );
            }

            if (pullMode === 'cycle_cap_vs_free') {
              const hasHardCap = game.worstCaseUpPulls !== null;
              const worst = game.worstCaseUpPulls ?? maxCycleScale;
              const expected = game.expectedUpCharPulls;
              const cycleFree = Math.round((game.freePullsMonthly * game.bannerCycleDays) / 30);
              const worstPct = (worst / maxCycleScale) * 100;
              const expPct = (expected / maxCycleScale) * 100;
              const cyclePct = (cycleFree / maxCycleScale) * 100;
              const coverPct = Math.round((cycleFree / Math.max(1, expected)) * 100);

              return (
                <div key={game.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                  <div className="col-span-4 sm:col-span-3 md:col-span-2 min-w-0">
                    <div className="font-medium text-[#1C1917] truncate">
                      {game.id === 'onmyoji' ? '阴阳师(现行全图)' : game.name}
                    </div>
                    <div className="text-[11px] text-[#78716C] truncate">
                      {game.bannerCycleShortLabel}
                    </div>
                  </div>
                  <div className="col-span-4 sm:col-span-5 md:col-span-6 space-y-1">
                    <div className="w-full h-2.5 bg-[#F7F4EE] relative overflow-hidden">
                      <div
                        className={`absolute inset-y-0 left-0 ${hasHardCap ? 'bg-[#9A3412]/50' : ''}`}
                        style={{
                          width: `${worstPct}%`,
                          ...(hasHardCap
                            ? {}
                            : {
                                backgroundImage:
                                  'repeating-linear-gradient(45deg, rgba(154,52,18,0.42), rgba(154,52,18,0.42) 6px, rgba(154,52,18,0.14) 6px, rgba(154,52,18,0.14) 12px)',
                              }),
                        }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                        style={{ width: `${expPct}%` }}
                      />
                    </div>
                    <div className="w-full h-2.5 bg-[#F7F4EE] relative overflow-hidden">
                      <div
                        className="absolute inset-y-0 left-0 bg-[#14532D]"
                        style={{ width: `${cyclePct}%` }}
                      />
                    </div>
                  </div>
                  <div className="col-span-4 md:col-span-4 text-right font-mono tabular-nums leading-tight">
                    <div className="whitespace-nowrap">
                      <span className="font-semibold text-[#1E3A8A]">期望 {expected}</span>
                      <span className="text-[#A8A29E] mx-1">/</span>
                      <span className="text-[#9A3412]">
                        {hasHardCap ? `上限 ${worst}抽` : '无上限 (∞)'}
                      </span>
                    </div>
                    <div className="whitespace-nowrap mt-0.5">
                      <span className="font-semibold text-[#14532D]">周期产 {cycleFree}抽</span>
                      <span className="text-[#78716C] ml-1.5">
                        (覆期望 {coverPct}%)
                      </span>
                    </div>
                  </div>
                </div>
              );
            }

            const months = game.expectedUpCharPulls / Math.max(1, game.freePullsMonthly);
            const monthsPct = (months / maxMonths) * 100;
            return (
              <div key={game.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                <div className="col-span-4 sm:col-span-3 md:col-span-2 font-medium text-[#1C1917] truncate">
                  {game.id === 'onmyoji' ? '阴阳师(现行全图)' : game.name}
                </div>
                <div className="col-span-5 sm:col-span-6 md:col-span-7">
                  <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                    <div
                      className="absolute inset-y-0 left-0 bg-[#14532D]"
                      style={{ width: `${monthsPct}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                  <span className="font-semibold text-[#14532D]">{months.toFixed(2)} 个月</span>
                  <span className="text-[#78716C] ml-1.5 hidden sm:inline">
                    ({game.expectedUpCharPulls}÷{game.freePullsMonthly})
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-4 pt-3 border-t border-[#ECE7DD] text-xs text-[#78716C]">
          口径注释：《魔灵召唤》无抽数硬保底（主行按刻印3选1指定某胎五期望600抽/75天新魔灵周期计，神秘书出任一胎五期望200抽）；《阴阳师》主行按“2023–2026 现行旭华/瑶归·真全图鉴（145抽/450上限）”计，非全图鉴约 360 抽（800上限）；《碧蓝航线》按季更UR彩船90天周期计（234抽/期，常规21天SSR活动池约55抽/期）；《星铁》《1999》每42天固定双新UP故按21天/期折算，《原神》《鸣潮》《终末地》《蓝色星原》按1–2新UP均摊28天/期，《战双》《崩坏3》按42天单S版本周期计。
        </p>
      </div>

      {/* Chart Part B: Multi-Scenario RMB Cost Comparison */}
      <div className="bg-white border border-[#E5DFD3] p-6 md:p-8 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
          <div>
            <h3 className="text-lg font-semibold text-[#1C1917]">
              图 2B · 不同情境下的人民币成本对比（单UP角色 vs 0+1完整毕业）
            </h3>
            <p className="text-xs text-[#78716C] mt-1">
              深蓝：获取单UP角色成本 · 赤陶：含专武 0+1 毕业成本。
              {rmbScenario === 'monthly_gap'
                ? '（口径：以 1 个月零氪免费产出 + 30元小月卡收益优先抵扣，仅对剩余缺口按常规648档位补氪）'
                : rmbScenario === 'first648'
                ? '（口径：按各作 648 元首充双倍档位折算单抽成本）'
                : rmbScenario === 'direct'
                ? '（口径：按零散购买单抽/无首充及礼包加赠的基准票价折算）'
                : '（口径：按常规 648 元直充含常驻附赠比例折算）'}
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
            {(
              [
                { id: 'direct', label: '零散直充基准' },
                { id: '648', label: '常规 648 档位' },
                { id: 'first648', label: '首充双倍 648' },
                { id: 'monthly_gap', label: '月攒+小月卡补差' },
              ] as const
            ).map((sc) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => setRmbScenario(sc.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  rmbScenario === sc.id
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
          {GACHA_GAMES.map((game) => {
            const { up, full } = getScenarioCosts(game, rmbScenario);
            const upPct = (up / maxScenarioRmb) * 100;
            const fullPct = (full / maxScenarioRmb) * 100;
            const hasExtraWeapon = full > up;
            return (
              <div key={game.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                <div className="col-span-4 sm:col-span-3 md:col-span-2 font-medium text-[#1C1917] truncate">
                  {game.id === 'onmyoji' ? '阴阳师(现行全图)' : game.name}
                  <span className="text-[11px] text-[#78716C] ml-1.5 hidden md:inline">
                    ({game.releaseDate})
                  </span>
                </div>
                <div className="col-span-5 sm:col-span-6 md:col-span-7">
                  <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden">
                    {hasExtraWeapon && (
                      <div
                        className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                        style={{ width: `${fullPct}%` }}
                      />
                    )}
                    <div
                      className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                      style={{ width: `${upPct}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-3 md:col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                  <span className="font-semibold text-[#1E3A8A]">¥{up.toLocaleString()}</span>
                  {hasExtraWeapon && (
                    <span className="text-[#9A3412] ml-1.5">/ ¥{full.toLocaleString()}</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chart Part 3: Full Dupe / Max Refinement Cost Comparison */}
      <div className="bg-white border border-[#E5DFD3] p-6 md:p-8 mb-12">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
          <div>
            <h3 className="text-lg font-semibold text-[#1C1917]">
              图 3 · 满叠 / 满配完全体成本对比（满命满潜角色 vs 含满精专武完全体）
            </h3>
            <p className="text-xs text-[#78716C] mt-1">
              {maxDupeMetric === 'rmb'
                ? `当前联动计价口径：${scenarioLabel}。深蓝：满命/满潜角色部分 · 赤陶：叠加满精/满同调/满共鸣武器部分`
                : '深蓝：满叠角色期望抽数 · 赤陶：含满精/满阶专武完全体总期望抽数'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start shrink-0">
            <div className="inline-flex items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg">
              <button
                type="button"
                onClick={() => setMaxDupeMetric('rmb')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  maxDupeMetric === 'rmb'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                满叠人民币成本 (¥)
              </button>
              <button
                type="button"
                onClick={() => setMaxDupeMetric('pulls')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  maxDupeMetric === 'pulls'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                满叠期望抽数 (抽)
              </button>
            </div>

            {maxDupeMetric === 'rmb' && (
              <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg">
                {(
                  [
                    { id: 'direct', label: '零散直充' },
                    { id: '648', label: '常规648' },
                    { id: 'first648', label: '首充双倍' },
                    { id: 'monthly_gap', label: '月攒+月卡补差' },
                  ] as const
                ).map((sc) => (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setRmbScenario(sc.id)}
                    className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      rmbScenario === sc.id
                        ? 'bg-white text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {sc.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4">
          {GACHA_GAMES.map((game) => {
            const vals = getMaxDupeValues(game, rmbScenario);
            const hasWeaponDupes = game.expectedMaxWeaponPulls > 0;
            const charVal = maxDupeMetric === 'rmb' ? vals.charRmb : vals.charPulls;
            const totalVal = maxDupeMetric === 'rmb' ? vals.totalRmb : vals.totalPulls;
            const charPct = (charVal / maxDupeScale) * 100;
            const totalPct = (totalVal / maxDupeScale) * 100;

            return (
              <div key={game.id} className="grid grid-cols-12 items-center gap-3 text-xs">
                <div className="col-span-5 sm:col-span-4 md:col-span-3 min-w-0">
                  <div className="font-medium text-[#1C1917] truncate">
                    {game.id === 'onmyoji' ? '阴阳师(现行全图)' : game.name}
                  </div>
                  <div className="text-[11px] text-[#78716C] truncate">{game.maxDupeSpecLabel}</div>
                </div>

                <div className="col-span-4 sm:col-span-5 md:col-span-6">
                  <div className="w-full h-5 bg-[#F7F4EE] relative overflow-hidden" title={game.maxDupeNote}>
                    {hasWeaponDupes && (
                      <div
                        className="absolute inset-y-0 left-0 bg-[#9A3412]/80"
                        style={{ width: `${totalPct}%` }}
                      />
                    )}
                    <div
                      className="absolute inset-y-0 left-0 bg-[#1E3A8A]"
                      style={{ width: `${charPct}%` }}
                    />
                  </div>
                </div>

                <div className="col-span-3 text-right font-mono tabular-nums whitespace-nowrap">
                  {maxDupeMetric === 'rmb' ? (
                    <>
                      <span className="font-semibold text-[#1E3A8A]">
                        ¥{charVal.toLocaleString()}
                      </span>
                      {hasWeaponDupes && (
                        <span className="text-[#9A3412] ml-1.5">
                          / ¥{totalVal.toLocaleString()}
                        </span>
                      )}
                    </>
                  ) : (
                    <>
                      <span className="font-semibold text-[#1E3A8A]">{charVal}</span>
                      {hasWeaponDupes ? (
                        <span className="text-[#9A3412] ml-1.5">/ {totalVal} 抽</span>
                      ) : (
                        <span className="text-[#57534E] ml-1">抽</span>
                      )}
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-[#ECE7DD] grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5 text-xs text-[#78716C]">
          <div>
            • <strong className="text-[#44403C]">特殊叠卡减免与机制说明：</strong>
            《魔灵召唤》《阴阳师》《碧蓝航线》可用免费恶魔怪/黑蛋/布里替代突破，抽卡仅需 1 张本体；《鸣潮》计入余波珊瑚直换 2 链（仅需抽 5 张）；《终末地》计入首抽 120 井 + 240 抽赠信物及武器配额抵扣。
          </div>
          <div>
            • <strong className="text-[#44403C]">高单价作满叠倒挂现象：</strong>
            《战双》（¥25/抽）与《崩坏3》（¥22.43/抽）虽然单卡/0+1 较亲民，但拉满 SSS+/SSS+同调Ⅲ 时因单抽票价高，RMB 总成本反超绝大多数后代 6+5 产品。
          </div>
        </div>
      </div>

      {/* Editorial Pull Quote */}
      <blockquote className="py-8 my-10 border-y border-[#D6CEBE] text-center max-w-3xl mx-auto">
        <p className="text-xl md:text-2xl font-serif italic text-[#1C1917] leading-relaxed">
          “十年前的二游用极低概率制造稀缺的狂喜，五年前的‘米池’用软保底与42天全限定精密定价，而2026年的新世代正在用‘全不歪+月产出自足’把确定性还给玩家。”
        </p>
      </blockquote>

      {/* 4 Core Trends Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trends.map((t) => (
          <div key={t.index} className="bg-white border border-[#E5DFD3] p-6 md:p-7">
            <div className="text-xs font-mono tabular-nums text-[#9A3412] font-semibold mb-2">
              {t.index}
            </div>
            <h3 className="text-lg font-semibold text-[#1C1917] mb-3">{t.title}</h3>
            <p className="text-sm text-[#44403C] leading-[1.8]">{t.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

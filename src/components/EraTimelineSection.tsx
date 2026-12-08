import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ERAS, EraId, GACHA_GAMES, GachaGame, ONMYOJI_HIDDEN_RULES } from '../data/gachaData';

interface EraTimelineSectionProps {
  onSelectGame: (game: GachaGame) => void;
}

export const EraTimelineSection: React.FC<EraTimelineSectionProps> = ({ onSelectGame }) => {
  const [activeEra, setActiveEra] = useState<EraId>('era1');

  const currentEra = ERAS.find((e) => e.id === activeEra) ?? ERAS[0];
  const eraGames = GACHA_GAMES.filter((g) => g.eraId === activeEra);

  return (
    <section id="eras" className="py-16 border-b border-[#E5DFD3]">
      <div className="mb-8">
        <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
          01 · 四个演进阶段与代表作编年史
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1917]">
          十年抽卡演进四幕：从无序深渊到全不歪降负
        </h2>
        <p className="text-[15px] text-[#57534E] mt-2 max-w-2xl leading-relaxed">
          切换下方时间阶段标签，逐一审视各历史切片下的主导卡池结构、核心革新要点与代表性二次元作品的机制档案。
        </p>
      </div>

      {/* Horizontal Era Chapter Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-10">
        {ERAS.map((era) => {
          const isActive = era.id === activeEra;
          return (
            <button
              key={era.id}
              type="button"
              onClick={() => setActiveEra(era.id)}
              className={`text-left p-4 border transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                  : 'bg-white text-[#1C1917] border-[#E5DFD3] hover:border-[#A8A29E]'
              }`}
            >
              <div
                className={`text-xs font-mono tabular-nums ${
                  isActive ? 'text-[#D6CEBE]' : 'text-[#9A3412]'
                }`}
              >
                {era.indexLabel} · {era.years}
              </div>
              <div className="text-base font-semibold mt-1 font-serif">{era.title}</div>
              <div
                className={`text-xs mt-1.5 line-clamp-1 ${
                  isActive ? 'text-[#D6D3D1]' : 'text-[#57534E]'
                }`}
              >
                {era.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Asymmetric Editorial Split: Era Narrative (Left) + Innovation Specs (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10 pb-10 border-b border-[#E5DFD3]">
        <div className="lg:col-span-7">
          <div className="text-xs text-[#9A3412] font-medium mb-2">
            {currentEra.indexLabel} · {currentEra.years} · 主导模型：{currentEra.dominantModel}
          </div>
          <h3 className="text-2xl font-semibold text-[#1C1917] mb-4">{currentEra.title}</h3>
          <p className="text-[15px] text-[#292524] leading-[1.8] max-w-2xl first-letter:text-4xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-2.5 first-letter:leading-none">
            {currentEra.summary}
          </p>
        </div>

        <div className="lg:col-span-5 bg-[#FBF9F5] border border-[#E5DFD3] p-6">
          <h4 className="text-sm font-semibold text-[#1E3A8A] mb-3 pb-2 border-b border-[#E5DFD3]">
            本阶段制度革新与商业化突破
          </h4>
          <ul className="space-y-2.5 text-sm text-[#292524] list-disc pl-4 leading-relaxed">
            {currentEra.keyInnovations.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
          <div className="mt-4 pt-3 border-t border-[#E5DFD3] text-xs text-[#57534E] leading-relaxed">
            <span className="font-semibold text-[#1C1917]">解决痛点与历史影响：</span>
            {currentEra.painPointsSolved}
          </div>
        </div>
      </div>

      {/* Representative Games Cards in Current Era */}
      <div>
        <div className="flex items-baseline justify-between mb-5">
          <h4 className="text-lg font-semibold text-[#1C1917]">
            {currentEra.indexLabel}代表作档案（共 {eraGames.length} 款）
          </h4>
          <span className="text-xs text-[#78716C]">点击卡片查看完整货币与期望细则</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {eraGames.map((game) => (
            <article
              key={game.id}
              onClick={() => onSelectGame(game)}
              className="bg-white border border-[#E5DFD3] p-6 hover:border-[#1C1917] transition-colors cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#78716C]">
                      {game.releaseDate} · {game.developer} · {game.pityType}
                    </div>
                    <h5 className="text-xl font-semibold text-[#1C1917] mt-1 group-hover:text-[#1E3A8A] transition-colors">
                      {game.name}
                    </h5>
                    <div className="text-[11px] font-medium text-[#1E3A8A] mt-0.5">
                      主测算口径：{game.versionNote}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#78716C] group-hover:text-[#1E3A8A] shrink-0 mt-1" />
                </div>

                {/* Clean hairline KPI row */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3.5 my-4 border-y border-[#ECE7DD]">
                  <div>
                    <div className="text-[11px] text-[#78716C]">基础 / 综合概率</div>
                    <div className="text-sm font-semibold font-mono tabular-nums text-[#1C1917] mt-0.5">
                      {game.baseRatePct}% / {game.consolidatedRatePct}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#78716C]">单UP期望抽数</div>
                    <div className="text-sm font-semibold font-mono tabular-nums text-[#1E3A8A] mt-0.5">
                      {game.expectedUpCharPulls} 抽
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#78716C]">零氪免费产出</div>
                    <div className="text-sm font-semibold font-mono tabular-nums text-[#14532D] mt-0.5">
                      {game.freePullsMonthly}抽/月 · {game.freePullsWeekly}抽/周
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#78716C]">叠卡满配 / 0+1</div>
                    <div className="text-sm font-semibold font-mono tabular-nums text-[#9A3412] mt-0.5">
                      最高 {game.maxTotalCopies} 张 · ¥{game.expected01Rmb648.toLocaleString()}
                    </div>
                  </div>
                </div>

                <dl className="space-y-2 text-xs text-[#44403C] leading-relaxed">
                  <div>
                    <span className="font-semibold text-[#1C1917]">软/硬保底：</span>
                    {game.softPityRule}
                  </div>
                  <div>
                    <span className="font-semibold text-[#1C1917]">武器池情况：</span>
                    {game.weaponPoolSummary}
                  </div>
                  <div>
                    <span className="font-semibold text-[#1C1917]">叠卡机制：</span>
                    {game.dupeMechanism} — {game.dupeSummary}
                  </div>
                  <div>
                    <span className="font-semibold text-[#1C1917]">卡池排期与限定：</span>
                    {game.bannerCycle}（{game.newCharPace}） · {game.poolClassification}
                  </div>
                  <div>
                    <span className="font-semibold text-[#1C1917]">进常驻规则：</span>
                    {game.standardEntryRule}
                  </div>
                </dl>
              </div>

              <div className="mt-4 pt-3 border-t border-[#F1ECE2] text-xs text-[#57534E]">
                <span className="font-semibold text-[#1C1917]">历史坐标：</span>
                {game.historicalRole}
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Onmyoji Era & Full-Collection Breakdown when Era 1 is active */}
        {activeEra === 'era1' && (
          <div className="mt-8 bg-[#FBF9F5] border border-[#E5DFD3] p-6">
            <div className="pb-3 mb-4 border-b border-[#E5DFD3] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h5 className="text-base font-semibold text-[#1C1917]">
                专题解析：《阴阳师》三代机制演进与“真全图鉴 / 非全图鉴”期望分化表
              </h5>
              <span className="text-xs text-[#78716C]">
                注：全手册对比图表中《阴阳师》主行默认取“2023–2026 现行旭华/瑶归·真全图鉴口径”
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs min-w-[780px]">
                <thead>
                  <tr className="border-b border-[#E5DFD3] text-[#57534E]">
                    <th className="py-2.5 pr-4 font-semibold">版本时期 / 玩家身份</th>
                    <th className="py-2.5 px-3 font-semibold">基础与初始UP率</th>
                    <th className="py-2.5 px-3 font-semibold">保底与定向规则</th>
                    <th className="py-2.5 px-3 font-semibold">当期新卡期望抽数</th>
                    <th className="py-2.5 pl-3 font-semibold">648折算成本与机制特征</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECE7DD]">
                  {(eraGames.find((g) => g.id === 'onmyoji')?.subVariants ?? []).map((v) => (
                    <tr key={v.label}>
                      <td className="py-3 pr-4 align-top font-semibold text-[#1C1917] whitespace-nowrap">
                        {v.label}
                        <div className="text-[11px] font-normal text-[#78716C] mt-0.5">{v.period}</div>
                      </td>
                      <td className="py-3 px-3 align-top font-mono tabular-nums text-[#1C1917]">
                        {v.baseRate}
                      </td>
                      <td className="py-3 px-3 align-top text-[#44403C] max-w-[260px] leading-relaxed">
                        {v.pityRule}
                      </td>
                      <td className="py-3 px-3 align-top font-mono tabular-nums font-semibold text-[#1E3A8A] whitespace-nowrap">
                        {v.expectedUpPulls}
                      </td>
                      <td className="py-3 pl-3 align-top text-[#44403C]">
                        <div className="font-mono tabular-nums font-medium text-[#9A3412]">
                          {v.expectedRmb648}
                        </div>
                        <div className="text-[11px] text-[#78716C] mt-0.5">{v.note}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E5DFD3]">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-4">
                <h6 className="text-sm font-semibold text-[#1C1917]">
                  延伸解析：《阴阳师》抽卡“潜规则”与网易系权重/锁卡机制边界
                </h6>
                <span className="text-[11px] text-[#78716C]">
                  区分明面公示规则、灰盒工程实现与数值留存逻辑
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ONMYOJI_HIDDEN_RULES.map((rule) => (
                  <div key={rule.index} className="bg-white border border-[#E5DFD3] p-4">
                    <div className="text-[11px] font-mono tabular-nums text-[#9A3412] font-medium mb-1">
                      {rule.index} · {rule.layer}
                    </div>
                    <div className="text-sm font-semibold text-[#1C1917] mb-1.5">
                      {rule.title}
                    </div>
                    <p className="text-xs text-[#44403C] leading-relaxed">{rule.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

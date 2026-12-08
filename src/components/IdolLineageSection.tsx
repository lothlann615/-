import React, { useState } from 'react';
import {
  IDOL_CORE_DIFFERENCES,
  IDOL_ERAS,
  IDOL_GACHA_GAMES,
  IdolEraId,
  IdolGachaGame,
} from '../data/idolGachaData';
import { IdolCostMatrix } from './IdolCostMatrix';
import { IdolDossierModal } from './IdolDossierModal';
import { IdolProbabilityLab } from './IdolProbabilityLab';

export const IdolLineageSection: React.FC = () => {
  const [activeEraId, setActiveEraId] = useState<IdolEraId>('i_era1');
  const [selectedGame, setSelectedGame] = useState<IdolGachaGame | null>(null);

  const currentEra = IDOL_ERAS.find((e) => e.id === activeEraId) ?? IDOL_ERAS[0];
  const eraGames = IDOL_GACHA_GAMES.filter((g) => g.eraId === activeEraId);

  return (
    <div id="idol-lineage">
      {/* Chapter Masthead */}
      <section className="pt-10 pb-12 border-b border-[#1C1917]">
        <p className="text-xs tracking-[0.14em] uppercase text-[#14532D] font-medium mb-3">
          第四卷 · 日系偶像音游与育成天井系专题 · 2013 – 2026
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-[1.22] tracking-tight">
              从《LoveLive!》到《赛马娘》《学园偶像大师》：高表率低单 UP、有偿半价单抽与 200/300 天井体系全解
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] text-[#44403C] leading-relaxed">
              拆解独立于国产“米池”和“国乙”之外的第三大商业化分支：覆盖 8 款经典日系偶像音游与育成双卡游戏，补齐概率分布、成本表、7–14 天短周期及入常驻规则。
            </p>
          </div>
        </div>

        {/* 4-Column Landmark Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10 pt-8 border-t border-[#E5DFD3]">
          <div>
            <div className="text-xs text-[#78716C]">收录代表作与体系分支</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#1C1917] mt-1">
              3 阶段 · 8 款
            </div>
            <div className="text-xs text-[#57534E] mt-1">偶像音游 5 · 育成双卡 3</div>
          </div>

          <div>
            <div className="text-xs text-[#78716C]">总出金率 vs 单 UP 占率</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#9A3412] mt-1">
              3%–6% · UP 0.4%
            </div>
            <div className="text-xs text-[#57534E] mt-1">无过程软保底，纯靠 200/300 井兜底</div>
          </div>

          <div>
            <div className="text-xs text-[#78716C]">核心微氪杠杆</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#1E3A8A] mt-1">
              ¥15 → ¥3.3–5/抽
            </div>
            <div className="text-xs text-[#57534E] mt-1">每日有偿半价单抽 + 必得福袋自选</div>
          </div>

          <div>
            <div className="text-xs text-[#78716C]">卡池节奏与入常驻规律</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#14532D] mt-1">
              7–14天 · 立刻/90天常驻
            </div>
            <div className="text-xs text-[#57534E] mt-1">音游 1 张毕业 vs 支援卡 4 破 5 张</div>
          </div>
        </div>
      </section>

      {/* Part 1: Three Eras Timeline */}
      <section id="idol-eras" className="py-12 border-b border-[#E5DFD3]">
        <div className="mb-6">
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            一、三阶段演化史与同期二游横比
          </p>
          <h3 className="text-2xl font-semibold text-[#1C1917]">
            从“保底 SR 无井时代”到“200 井支援卡 4 破”（2013–2026）
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          {IDOL_ERAS.map((era) => {
            const isActive = era.id === activeEraId;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => setActiveEraId(era.id)}
                className={`text-left p-4 border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1C1917] text-[#FBF9F5] border-[#1C1917]'
                    : 'bg-white text-[#1C1917] border-[#E5DFD3] hover:border-[#A8A29E]'
                }`}
              >
                <div
                  className={`text-xs font-mono tabular-nums ${
                    isActive ? 'text-[#D6CEBE]' : 'text-[#14532D]'
                  }`}
                >
                  {era.indexLabel} · {era.period}
                </div>
                <div className="text-base font-semibold mt-1 font-serif">{era.title}</div>
                <div className={`text-xs mt-1.5 ${isActive ? 'text-[#D6D3D1]' : 'text-[#57534E]'}`}>
                  {era.representatives}
                </div>
              </button>
            );
          })}
        </div>

        <div className="bg-white border border-[#E5DFD3] p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-6">
          <div className="lg:col-span-7">
            <div className="text-xs text-[#14532D] font-medium mb-1.5">
              {currentEra.indexLabel} · {currentEra.period}
            </div>
            <h4 className="text-xl font-semibold text-[#1C1917] mb-3">{currentEra.title}</h4>
            <p className="text-sm text-[#44403C] leading-[1.85]">{currentEra.summary}</p>
            <p className="text-xs text-[#57534E] mt-4 pt-3 border-t border-[#ECE7DD]">
              <strong className="text-[#1C1917]">解决的核心痛点：</strong>
              {currentEra.painPointsSolved}
            </p>
          </div>

          <div className="lg:col-span-5 bg-[#FBF9F5] border border-[#E5DFD3] p-5 space-y-4 text-xs leading-relaxed">
            <div>
              <div className="font-semibold text-[#1E3A8A] mb-1">本阶段偶像/育成主流机制</div>
              <div className="text-[#1C1917]">{currentEra.idolModel}</div>
            </div>
            <div className="pt-3 border-t border-[#E5DFD3]">
              <div className="font-semibold text-[#9A3412] mb-1">同期泛向二游参照坐标</div>
              <div className="text-[#44403C]">{currentEra.contrastRef}</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {eraGames.map((g) => {
            const upReg = Math.round(g.expectedTargetPulls * g.rmbPerPullRegular);
            const sparkReg = g.sparkPulls ? Math.round(g.sparkPulls * g.rmbPerPullRegular) : null;
            return (
              <div
                key={g.id}
                onClick={() => setSelectedGame(g)}
                className="bg-white border border-[#E5DFD3] hover:border-[#1C1917] p-5 transition-colors cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] text-[#78716C] mb-1">
                    <span>
                      {g.releaseDate} · {g.developer}
                    </span>
                    <span className="text-[#1E3A8A] font-medium">{g.genreLabel}</span>
                  </div>
                  <h5 className="text-lg font-semibold text-[#1C1917]">
                    {g.name}{' '}
                    <span className="text-xs font-normal text-[#78716C] ml-1">{g.rarityLabel}</span>
                  </h5>
                  <p className="text-xs text-[#44403C] mt-2 leading-relaxed line-clamp-3">
                    {g.comparisonNote}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#ECE7DD] grid grid-cols-3 gap-2 text-[11px] font-mono tabular-nums">
                  <div>
                    <div className="text-[#78716C]">总率 / 单UP</div>
                    <div className="font-semibold text-[#1C1917]">
                      {g.baseRatePct}% / {g.singleUpRatePct}%
                    </div>
                  </div>
                  <div>
                    <div className="text-[#78716C]">单UP / 天井</div>
                    <div className="font-semibold text-[#1E3A8A]">
                      {g.expectedTargetPulls} / {g.sparkPulls ?? '无'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#78716C]">单UP / 吃井价</div>
                    <div className="font-semibold text-[#9A3412]">
                      ¥{upReg.toLocaleString()}
                      {sparkReg ? ` / ${sparkReg}` : ''}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Part 2: Probability Curves Laboratory */}
      <IdolProbabilityLab />

      {/* Part 3: Full Master Cost Matrix & Detailed Cadence */}
      <IdolCostMatrix onSelectGame={setSelectedGame} />

      {/* Part 4: Four Structural Differences */}
      <section className="py-12">
        <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-6 md:p-8">
          <div className="pb-4 mb-5 border-b border-[#E5DFD3]">
            <h3 className="text-lg font-semibold text-[#1C1917]">
              四、为什么说“偶像音游与育成系”是完全不同于普通二游与国乙的第三套语法？
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {IDOL_CORE_DIFFERENCES.map((item) => (
              <div key={item.index} className="bg-white border border-[#E5DFD3] p-5">
                <div className="text-xs font-mono tabular-nums text-[#14532D] font-semibold mb-1.5">
                  {item.index}.
                </div>
                <h4 className="text-base font-semibold text-[#1C1917] mb-2">{item.title}</h4>
                <p className="text-xs text-[#44403C] leading-[1.8]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <IdolDossierModal game={selectedGame} onClose={() => setSelectedGame(null)} />
    </div>
  );
};

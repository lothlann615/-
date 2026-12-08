import React, { useState } from 'react';
import {
  FEMALE_CORE_DIFFERENCES,
  FEMALE_ERAS,
  FEMALE_GACHA_GAMES,
  FemaleEraId,
  FemaleGachaGame,
} from '../data/femaleGachaData';
import { FemaleCostMatrix } from './FemaleCostMatrix';
import { FemaleDossierModal } from './FemaleDossierModal';
import { FemaleProbabilityLab } from './FemaleProbabilityLab';

export const FemaleOrientedSection: React.FC = () => {
  const [activeEraId, setActiveEraId] = useState<FemaleEraId>('f_era1');
  const [selectedGame, setSelectedGame] = useState<FemaleGachaGame | null>(null);

  const currentEra = FEMALE_ERAS.find((e) => e.id === activeEraId) ?? FEMALE_ERAS[0];
  const eraGames = FEMALE_GACHA_GAMES.filter((g) => g.eraId === activeEraId);

  return (
    <div id="female-oriented">
      {/* Chapter Masthead */}
      <section className="pt-10 pb-12 border-b border-[#1C1917]">
        <p className="text-xs tracking-[0.14em] uppercase text-[#1E3A8A] font-medium mb-3">
          第三卷 · 广义女性向二游抽卡研究专卷 · 2015 – 2026
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#1C1917] leading-[1.22] tracking-tight">
              从《奇迹暖暖》到《无限暖暖》：广义女性向二游抽卡概率、散件齐套、限时礼包与周期演进全析
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] text-[#44403C] leading-relaxed">
              收录乙女恋爱、3D 换装与女性向群像/偶像卡牌共 14 款代表作，补齐概率曲线对比、四情境成本总表、卡池天数周期与进常驻/复刻规律。
            </p>
          </div>
        </div>

        {/* 4-Column Landmark Summary Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10 pt-8 border-t border-[#E5DFD3]">
          <div>
            <div className="text-xs text-[#78716C]">收录广义代表作规模</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#1C1917] mt-1">
              3 阶段 · 14 款
            </div>
            <div className="text-xs text-[#57534E] mt-1">乙女 6 · 换装 4 · 群像偶像 4</div>
          </div>

          <div>
            <div className="text-xs text-[#78716C]">单抽原价 vs 礼包双轨价差</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#9A3412] mt-1">
              ¥18–24 → ¥4.5–6
            </div>
            <div className="text-xs text-[#57534E] mt-1">高面值原价倒逼高频限时礼包微氪</div>
          </div>

          <div>
            <div className="text-xs text-[#78716C]">典型保底跃迁跨度</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#1E3A8A] mt-1">
              40抽 → 180封顶 → 300井
            </div>
            <div className="text-xs text-[#57534E] mt-1">短保底·散件防重·日系天井并行</div>
          </div>

          <div>
            <div className="text-xs text-[#78716C]">卡池排期与进常驻分化</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#14532D] mt-1">
              14–21天 · 2周/90天常驻
            </div>
            <div className="text-xs text-[#57534E] mt-1">换装/国乙绝版复刻 vs 群像速入常驻</div>
          </div>
        </div>
      </section>

      {/* Part 1: Three Eras Timeline & Horizontal Contrast */}
      <section id="female-eras" className="py-12 border-b border-[#E5DFD3]">
        <div className="mb-6">
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            一、三阶段演进脉络与同期泛向二游对照
          </p>
          <h3 className="text-2xl font-semibold text-[#1C1917]">
            女性向二游抽卡十年演化史（2015–2026）
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
          {FEMALE_ERAS.map((era) => {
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
                    isActive ? 'text-[#D6CEBE]' : 'text-[#9A3412]'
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

        {/* Selected Era Brief + Horizontal Ref */}
        <div className="bg-white border border-[#E5DFD3] p-6 md:p-7 grid grid-cols-1 lg:grid-cols-12 gap-8 mb-6">
          <div className="lg:col-span-7">
            <div className="text-xs text-[#9A3412] font-medium mb-1.5">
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
              <div className="font-semibold text-[#1E3A8A] mb-1">本阶段女性向主流机制</div>
              <div className="text-[#1C1917]">{currentEra.femaleModel}</div>
            </div>
            <div className="pt-3 border-t border-[#E5DFD3]">
              <div className="font-semibold text-[#9A3412] mb-1">同期泛向二游参照坐标</div>
              <div className="text-[#44403C]">{currentEra.contemporaryRef}</div>
            </div>
          </div>
        </div>

        {/* Clickable Representative Cards for Selected Era */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {eraGames.map((g) => {
            const packTarget = Math.round(g.expectedTargetPulls * g.rmbPerPullPack);
            const r648Target = Math.round(g.expectedTargetPulls * g.rmbPerPull648);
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
                    <span className="text-[#9A3412] font-medium">{g.genreLabel}</span>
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
                    <div className="text-[#78716C]">基础出率</div>
                    <div className="font-semibold text-[#1C1917]">{g.baseRatePct}%</div>
                  </div>
                  <div>
                    <div className="text-[#78716C]">目标期望</div>
                    <div className="font-semibold text-[#1E3A8A]">{g.expectedTargetPulls} 抽</div>
                  </div>
                  <div>
                    <div className="text-[#78716C]">礼包 / 648</div>
                    <div className="font-semibold text-[#9A3412]">
                      ¥{packTarget.toLocaleString()} / {r648Target.toLocaleString()}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Part 2: Interactive Probability Curves Laboratory */}
      <FemaleProbabilityLab />

      {/* Part 3: Full Master Cost Matrix, Detailed Cadence Table & Budget Calculator */}
      <FemaleCostMatrix onSelectGame={setSelectedGame} />

      {/* Part 4: Four Structural Differences */}
      <section className="py-12">
        <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-6 md:p-8">
          <div className="pb-4 mb-5 border-b border-[#E5DFD3]">
            <h3 className="text-lg font-semibold text-[#1C1917]">
              四、与同期泛向/男性向二游对比：女性向抽卡商业化的四大结构性差异
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {FEMALE_CORE_DIFFERENCES.map((item) => (
              <div key={item.index} className="bg-white border border-[#E5DFD3] p-5">
                <div className="text-xs font-mono tabular-nums text-[#9A3412] font-semibold mb-1.5">
                  {item.index}.
                </div>
                <h4 className="text-base font-semibold text-[#1C1917] mb-2">{item.title}</h4>
                <p className="text-xs text-[#44403C] leading-[1.8]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FemaleDossierModal game={selectedGame} onClose={() => setSelectedGame(null)} />
    </div>
  );
};

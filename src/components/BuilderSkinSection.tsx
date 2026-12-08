import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  BUILDER_CORE_DIFFERENCES,
  BUILDER_ERAS,
  BUILDER_GACHA_GAMES,
  BuilderEraId,
  BuilderGachaGame,
} from '../data/builderGachaData';
import { BuilderCostMatrix } from './BuilderCostMatrix';
import { BuilderDossierModal } from './BuilderDossierModal';
import { BuilderProbabilityLab } from './BuilderProbabilityLab';

export const BuilderSkinSection: React.FC = () => {
  const [selectedEra, setSelectedEra] = useState<'all' | BuilderEraId>('all');
  const [selectedGame, setSelectedGame] = useState<BuilderGachaGame | null>(null);

  const visibleGames =
    selectedEra === 'all'
      ? BUILDER_GACHA_GAMES
      : BUILDER_GACHA_GAMES.filter((g) => g.eraId === selectedEra);

  return (
    <div className="pb-16">
      {/* Masthead */}
      <section className="pt-10 pb-12 border-b border-[#1C1917]">
        <div className="text-xs tracking-[0.14em] uppercase text-[#9A3412] font-semibold mb-3">
          第五卷 · 建造制与皮肤外观变现专题 · BUILDER & SKIN MONETIZATION (2013–2026)
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold text-[#1C1917] leading-[1.22] tracking-tight">
              从《舰C》《少女前线》《碧蓝航线》到《尘白禁区》：建造制与“轻抽卡、重皮肤”变现谱系
            </h1>
          </div>
          <div className="lg:col-span-4">
            <p className="text-[15px] text-[#44403C] leading-relaxed">
              不同于传统卖“低爆率角色+命座专武”的抽卡模型，《碧蓝航线》与《少女前线》谱系把角色获取免费化/低门槛化，将真正商业引擎转移至换装皮肤、黑卡盲盒、誓约婚戒与船坞扩容。
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10 pt-8 border-t border-[#E5DFD3]">
          <div>
            <div className="text-xs text-[#78716C]">演化谱系与时间跨度</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#1C1917] mt-1">
              3 阶段 · 7 款代表
            </div>
            <div className="text-xs text-[#57534E] mt-1">2013 舰C → 2024 尘白/交错</div>
          </div>
          <div>
            <div className="text-xs text-[#78716C]">角色卡池全图鉴压力</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#14532D] mt-1">
              ¥0 · 高爆自产覆盖
            </div>
            <div className="text-xs text-[#57534E] mt-1">3%–10.4%出率或100%不歪</div>
          </div>
          <div>
            <div className="text-xs text-[#78716C]">皮肤变现两条分岔</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#9A3412] mt-1">
              ¥82 直售 vs ¥980 盲盒
            </div>
            <div className="text-xs text-[#57534E] mt-1">碧蓝明码 L2D vs 少前 8 黑卡池</div>
          </div>
          <div>
            <div className="text-xs text-[#78716C]">隐性底座与 3D 继任</div>
            <div className="text-2xl font-semibold font-mono tabular-nums text-[#1E3A8A] mt-1">
              船坞婚戒 + 互动情景
            </div>
            <div className="text-xs text-[#57534E] mt-1">¥98–198 3D互动皮延展新上限</div>
          </div>
        </div>
      </section>

      {/* 01 Evolution History */}
      <section className="py-12 border-b border-[#E5DFD3]">
        <div className="mb-8">
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            01 · 发展史与三条支流演化
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1917]">
            从“四项资源造船”到“皮肤驱动 3D 转型”的三幕演进
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
          {BUILDER_ERAS.map((era) => (
            <div key={era.id} className="bg-white border border-[#E5DFD3] p-6 flex flex-col justify-between">
              <div>
                <div className="text-xs font-mono tabular-nums text-[#9A3412] font-semibold">
                  {era.indexLabel} · {era.years}
                </div>
                <h3 className="text-lg font-semibold text-[#1C1917] mt-1 mb-2">{era.title}</h3>
                <div className="text-xs font-medium text-[#1E3A8A] mb-3">{era.representatives}</div>
                <p className="text-xs text-[#44403C] leading-[1.8]">{era.summary}</p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#ECE7DD] text-xs text-[#57534E]">
                <span className="font-semibold text-[#1C1917]">商业转向：</span>
                {era.keyShift}
              </div>
            </div>
          ))}
        </div>

        {/* Era filter + Cards */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h3 className="text-lg font-semibold text-[#1C1917]">
            七款代表作结构档案（点击卡片查看详尽细则）
          </h3>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg">
            {(
              [
                { id: 'all', label: '全部 7 款' },
                { id: 'b_era1', label: '第一阶段 (2013–2016)' },
                { id: 'b_era2', label: '第二阶段 (2017–2021)' },
                { id: 'b_era3', label: '第三阶段 (2023–2026)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedEra(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedEra === tab.id
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleGames.map((g) => (
            <article
              key={g.id}
              onClick={() => setSelectedGame(g)}
              className="bg-white border border-[#E5DFD3] p-6 hover:border-[#1C1917] transition-colors cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs text-[#78716C]">
                      {g.releaseDate} · {g.developer} · {g.genreLabel}
                    </div>
                    <h4 className="text-xl font-semibold text-[#1C1917] mt-1 group-hover:text-[#1E3A8A] transition-colors">
                      {g.name}
                    </h4>
                    <div className="text-[11px] font-medium text-[#9A3412] mt-0.5">
                      {g.skinModelType} · {g.f2pFullDexDifficulty}
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#78716C] group-hover:text-[#1E3A8A] shrink-0 mt-1" />
                </div>

                <div className="grid grid-cols-3 gap-3 py-3 my-4 border-y border-[#ECE7DD]">
                  <div>
                    <div className="text-[11px] text-[#78716C]">高星率 / 期望</div>
                    <div className="text-sm font-semibold font-mono tabular-nums text-[#1E3A8A] mt-0.5">
                      {g.unitBaseRatePct}% · {g.expectedUnitPulls}次
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#78716C]">顶配皮肤单价</div>
                    <div className="text-sm font-semibold font-mono tabular-nums text-[#9A3412] mt-0.5">
                      {g.topSkinRmb > 0 ? `¥${g.topSkinRmb}` : '换装免费'}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#78716C]">零氪月均自产</div>
                    <div className="text-sm font-semibold font-mono tabular-nums text-[#14532D] mt-0.5">
                      约 {g.freePullsMonthlyNumeric} 次
                    </div>
                  </div>
                </div>

                <p className="text-xs text-[#44403C] leading-relaxed mb-3">{g.comparisonNote}</p>
              </div>

              <div className="pt-3 border-t border-[#F1ECE2] text-[11px] text-[#78716C]">
                活动与常驻：{g.bannerCycleLabel}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 02 Probability Curves */}
      <BuilderProbabilityLab />

      {/* 03 Cost Matrix & Simulator */}
      <BuilderCostMatrix onSelectGame={setSelectedGame} />

      {/* 04 Structural Summary */}
      <section className="pt-12 border-t border-[#E5DFD3]">
        <div className="mb-8">
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            04 · 与传统抽卡二游的底层结构差异
          </p>
          <h3 className="text-2xl font-semibold text-[#1C1917]">
            建造制与皮肤驱动系跑通商业化的四大定律
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {BUILDER_CORE_DIFFERENCES.map((item) => (
            <div key={item.index} className="bg-white border border-[#E5DFD3] p-6">
              <div className="text-xs font-mono tabular-nums text-[#9A3412] font-semibold mb-1.5">
                {item.index}.
              </div>
              <h4 className="text-base font-semibold text-[#1C1917] mb-2">{item.title}</h4>
              <p className="text-sm text-[#44403C] leading-[1.8]">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <BuilderDossierModal game={selectedGame} onClose={() => setSelectedGame(null)} />
    </div>
  );
};

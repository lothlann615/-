import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { BuilderGachaGame } from '../data/builderGachaData';

interface BuilderDossierModalProps {
  game: BuilderGachaGame | null;
  onClose: () => void;
}

export const BuilderDossierModal: React.FC<BuilderDossierModalProps> = ({ game, onClose }) => {
  useEffect(() => {
    if (!game) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [game, onClose]);

  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1C1917]/60 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-[#FBF9F5] border border-[#1C1917] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-[#FBF9F5] border-b border-[#E5DFD3] px-6 py-4 flex items-start justify-between gap-4">
          <div>
            <div className="text-xs text-[#9A3412] font-medium">
              {game.eraLabel} · {game.genreLabel} · {game.releaseDate} · {game.developer}
            </div>
            <h3 className="text-xl sm:text-2xl font-semibold text-[#1C1917] mt-0.5">
              {game.name}{' '}
              <span className="text-sm font-normal text-[#78716C] ml-1.5">{game.englishName}</span>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭档案"
            className="p-1.5 text-[#57534E] hover:text-[#1C1917] border border-transparent hover:border-[#D6CEBE] rounded-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white border border-[#E5DFD3] p-4">
            <div>
              <div className="text-[11px] text-[#78716C]">角色获取与基础概率</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#1C1917] mt-0.5">
                {game.unitBaseRatePct}% · {game.expectedUnitPulls} 抽期望
              </div>
              <div className="text-[11px] text-[#57534E]">{game.f2pFullDexDifficulty}</div>
            </div>
            <div>
              <div className="text-[11px] text-[#78716C]">核心变现模式</div>
              <div className="text-base font-semibold text-[#9A3412] mt-0.5">
                {game.skinModelType}
              </div>
              <div className="text-[11px] text-[#57534E]">
                {game.topSkinRmb > 0
                  ? `常态 ¥${game.normalSkinRmb} / 顶配 ¥${game.topSkinRmb}`
                  : '无收费换装皮肤'}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#78716C]">零氪月均产出与周期</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#14532D] mt-0.5">
                约 {game.freePullsMonthlyNumeric} 次/月
              </div>
              <div className="text-[11px] text-[#57534E]">约 {game.bannerCycleDays} 天一期活动</div>
            </div>
            <div>
              <div className="text-[11px] text-[#78716C]">年度图鉴+皮肤消费估算</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#1E3A8A] mt-0.5">
                ¥{game.annualLightSpendRmb.toLocaleString()} / ¥{game.annualCollectorRmb.toLocaleString()}
              </div>
              <div className="text-[11px] text-[#57534E]">轻氪微装 vs 皮肤收藏党</div>
            </div>
          </div>

          <dl className="divide-y divide-[#ECE7DD] text-xs leading-relaxed bg-white border border-[#E5DFD3] px-5 py-2">
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">角色建造 / 抽卡体系</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.unitAcqModel}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">保底与免费覆盖</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.unitPityRule}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">皮肤定价与获取机制</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.skinPriceRangeLabel}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">船坞 / 基建 / 婚戒刚需</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.dockOrSlotCostNote}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">活动周期与常驻规则</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">
                {game.bannerCycleLabel}；{game.standardEntryRule}
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">皮肤返场与再获取</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.skinReissueRule}</dd>
            </div>
          </dl>

          <div className="bg-white border border-[#E5DFD3] p-5">
            <h4 className="text-sm font-semibold text-[#1C1917] mb-2.5">商业模型定位与同系对比</h4>
            <p className="text-xs text-[#44403C] leading-relaxed mb-3">{game.comparisonNote}</p>
            <ul className="space-y-1.5 text-xs text-[#57534E] list-disc pl-4">
              {game.mechanismHighlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

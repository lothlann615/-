import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { FemaleGachaGame } from '../data/femaleGachaData';

interface FemaleDossierModalProps {
  game: FemaleGachaGame | null;
  onClose: () => void;
}

export const FemaleDossierModal: React.FC<FemaleDossierModalProps> = ({ game, onClose }) => {
  useEffect(() => {
    if (!game) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [game, onClose]);

  if (!game) return null;

  const targetRmb648 = Math.round(game.expectedTargetPulls * game.rmbPerPull648);
  const targetRmbPack = Math.round(game.expectedTargetPulls * game.rmbPerPullPack);
  const fullRmb648 = Math.round(game.expectedFullBuildPulls * game.rmbPerPull648);
  const fullRmbPack = Math.round(game.expectedFullBuildPulls * game.rmbPerPullPack);
  const monthsToTarget = (game.expectedTargetPulls / Math.max(1, game.freePullsMonthly)).toFixed(1);
  const oshiCycleFree = Math.round((game.freePullsMonthly * game.oshiCycleDays) / 30);
  const oshiCyclePass = Math.round(
    ((game.freePullsMonthly + game.monthlyPassBonusPulls) * game.oshiCycleDays) / 30
  );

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
          {/* 4-cell KPI strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-white border border-[#E5DFD3] p-4">
            <div>
              <div className="text-[11px] text-[#78716C]">最高稀有度与基础率</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#1C1917] mt-0.5">
                {game.rarityLabel} · {game.baseRatePct}%
              </div>
              <div className="text-[11px] text-[#57534E]">综合 {game.consolidatedRatePct}%</div>
            </div>
            <div>
              <div className="text-[11px] text-[#78716C]">{game.targetLabel}期望</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#1E3A8A] mt-0.5">
                {game.expectedTargetPulls} 抽
              </div>
              <div className="text-[11px] text-[#57534E]">
                礼包 ¥{targetRmbPack.toLocaleString()} / 648 ¥{targetRmb648.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#78716C]">满配规格 ({game.maxDupeSpecLabel})</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#9A3412] mt-0.5">
                {game.expectedFullBuildPulls} 抽
              </div>
              <div className="text-[11px] text-[#57534E]">
                礼包 ¥{fullRmbPack.toLocaleString()} / 648 ¥{fullRmb648.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#78716C]">零氪周/月产出与攒目标</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#14532D] mt-0.5">
                {game.freePullsWeekly} / {game.freePullsMonthly} 抽
              </div>
              <div className="text-[11px] text-[#57534E]">
                零氪约需 {monthsToTarget} 月 · 月卡+{game.monthlyPassBonusPulls}抽
              </div>
            </div>
          </div>

          {/* Core mechanics details */}
          <dl className="divide-y divide-[#ECE7DD] text-xs leading-relaxed bg-white border border-[#E5DFD3] px-5 py-2">
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">软硬保底规则</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.softPityRule}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">UP / 继承 / 齐套机制</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.upAndCarryOverRule}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">叠卡 / 进化满配门槛</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.dupeOrSetSummary}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">票价四情境对比</dt>
              <dd className="sm:col-span-9 text-[#1C1917] font-mono tabular-nums">
                {game.ticketCurrency} —— 零散直充 ¥{game.rmbPerPullDirect.toFixed(2)} · 常规648 ¥
                {game.rmbPerPull648.toFixed(2)} · 首充双倍 ¥{game.rmbPerPullFirst648.toFixed(2)} ·
                限时礼包/月卡 ¥{game.rmbPerPullPack.toFixed(2)}/抽
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">免费产出构成</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.freeIncomeSummary}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">全服卡池周期与上新节奏</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">
                {game.bannerCycleLabel}（{game.newCardPace}）
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">单推平均周期与自产覆盖</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">
                <span className="font-semibold text-[#1E3A8A]">约 {game.oshiCycleDays} 天</span>（{game.oshiCycleLabel}）
                <span className="text-[#57534E] font-mono tabular-nums ml-1.5">
                  · 单推轮替期零氪自产 ≈ {oshiCycleFree} 抽 / 月卡党 ≈ {oshiCyclePass} 抽（对比目标 {game.expectedTargetPulls} 抽）
                </span>
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">限定与进常驻规则</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">
                <span className="font-semibold text-[#9A3412]">{game.limitedType}：</span>
                {game.standardEntryRule}
              </dd>
            </div>
          </dl>

          {/* Mechanism Highlights */}
          <div className="bg-white border border-[#E5DFD3] p-5">
            <h4 className="text-sm font-semibold text-[#1C1917] mb-2.5">机制洞察与同期对比评价</h4>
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

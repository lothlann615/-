import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { IdolGachaGame } from '../data/idolGachaData';

interface IdolDossierModalProps {
  game: IdolGachaGame | null;
  onClose: () => void;
}

export const IdolDossierModal: React.FC<IdolDossierModalProps> = ({ game, onClose }) => {
  useEffect(() => {
    if (!game) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [game, onClose]);

  if (!game) return null;

  const targetRegRmb = Math.round(game.expectedTargetPulls * game.rmbPerPullRegular);
  const fullRegRmb = Math.round(game.expectedFullBuildPulls * game.rmbPerPullRegular);
  const sparkRmb = game.sparkPulls ? Math.round(game.sparkPulls * game.rmbPerPullRegular) : null;
  const monthsToSpark = game.sparkPulls
    ? (game.sparkPulls / Math.max(1, game.freePullsMonthly)).toFixed(1)
    : '无天井';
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
            <div className="text-xs text-[#1E3A8A] font-medium">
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
              <div className="text-[11px] text-[#78716C]">最高稀有度 / 单UP占率</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#1C1917] mt-0.5">
                {game.baseRatePct}% · UP {game.singleUpRatePct}%
              </div>
              <div className="text-[11px] text-[#57534E]">
                {game.fesRatePct ? `Fes 双倍 ${game.fesRatePct}%` : '无常规 Fes 双倍'}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#78716C]">单UP期望与硬天井</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#1E3A8A] mt-0.5">
                {game.expectedTargetPulls} 抽 / {game.sparkPulls ? `${game.sparkPulls}井` : '无井'}
              </div>
              <div className="text-[11px] text-[#57534E]">
                直充单UP ¥{targetRegRmb.toLocaleString()}
                {sparkRmb ? ` · 吃井 ¥${sparkRmb.toLocaleString()}` : ''}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#78716C]">满破 / 支援卡完全体</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#9A3412] mt-0.5">
                {game.expectedFullBuildPulls} 抽
              </div>
              <div className="text-[11px] text-[#57534E]">
                最高档约 ¥{fullRegRmb.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-[11px] text-[#78716C]">零氪周/月产出与攒井</div>
              <div className="text-base font-semibold font-mono tabular-nums text-[#14532D] mt-0.5">
                {game.freePullsWeekly} / {game.freePullsMonthly} 抽
              </div>
              <div className="text-[11px] text-[#57534E]">
                攒 1 井需 {monthsToSpark} 月 · 月卡+{game.monthlyPassBonusPulls}抽
              </div>
            </div>
          </div>

          <dl className="divide-y divide-[#ECE7DD] text-xs leading-relaxed bg-white border border-[#E5DFD3] px-5 py-2">
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">几何概率与天井</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.softPityRule}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">缩井 / 继承 / 补助券</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.effectiveSparkNote}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">叠卡与支援卡深度</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.dupeOrSupportSummary}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">四情境票价对比</dt>
              <dd className="sm:col-span-9 text-[#1C1917] font-mono tabular-nums">
                {game.ticketCurrency} —— 常规最高档 ¥{game.rmbPerPullRegular.toFixed(1)} ·
                零散直充 ¥{game.rmbPerPullDirect.toFixed(1)} · 每日有偿半价 ¥
                {game.rmbPerPullPaidDaily.toFixed(1)} · 福袋自选折约 ¥
                {game.rmbPerPullBag.toFixed(1)}/抽
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">免费产出构成</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">{game.freeIncomeSummary}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">全服活动与卡池周期</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">
                {game.bannerCycleLabel}（{game.newCardPace}）
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">单推平均轮替与自产</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">
                <span className="font-semibold text-[#1E3A8A]">约 {game.oshiCycleDays} 天</span>（{game.oshiCycleLabel}）
                <span className="text-[#57534E] font-mono tabular-nums ml-1.5">
                  · 单推等待期零氪 ≈ {oshiCycleFree} 抽 / 月卡 ≈ {oshiCyclePass} 抽（对比 {game.sparkPulls ? `${game.sparkPulls} 抽吃井` : `${game.expectedTargetPulls} 抽期望`}）
                </span>
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-12 gap-2">
              <dt className="sm:col-span-3 font-semibold text-[#57534E]">常驻 / Fes / 复刻规则</dt>
              <dd className="sm:col-span-9 text-[#1C1917]">
                <span className="font-semibold text-[#9A3412]">{game.limitedType}：</span>
                {game.standardEntryRule}
              </dd>
            </div>
          </dl>

          <div className="bg-white border border-[#E5DFD3] p-5">
            <h4 className="text-sm font-semibold text-[#1C1917] mb-2.5">机制定位与横向评述</h4>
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

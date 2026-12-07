import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { GachaGame } from '../data/gachaData';

interface GameDossierModalProps {
  game: GachaGame | null;
  onClose: () => void;
}

export const GameDossierModal: React.FC<GameDossierModalProps> = ({ game, onClose }) => {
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dossier-title"
    >
      <div
        className="bg-[#FBF9F5] border border-[#D6CEBE] max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E5DFD3]">
          <div>
            <div className="text-xs text-[#9A3412] font-medium tracking-wide">
              {game.eraLabel} · {game.releaseDate} · {game.developer} · {game.versionNote}
            </div>
            <h3 id="dossier-title" className="text-2xl md:text-3xl font-semibold text-[#1C1917] mt-1">
              {game.name}
              <span className="text-sm font-sans font-normal text-[#78716C] ml-3">
                {game.englishName}
              </span>
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭档案弹窗"
            className="p-2 text-[#57534E] hover:text-[#1C1917] hover:bg-[#EBE6DC] rounded-md transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Key Numeric Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-b border-[#E5DFD3]">
          <div>
            <div className="text-xs text-[#78716C]">最高稀有度概率</div>
            <div className="text-lg font-semibold font-mono tabular-nums text-[#1C1917] mt-0.5">
              {game.baseRatePct}% <span className="text-xs font-normal text-[#78716C]">({game.consolidatedRatePct}% 综合)</span>
            </div>
          </div>
          <div>
            <div className="text-xs text-[#78716C]">单UP数学期望</div>
            <div className="text-lg font-semibold font-mono tabular-nums text-[#1E3A8A] mt-0.5">
              {game.expectedUpCharPulls} 抽
            </div>
          </div>
          <div>
            <div className="text-xs text-[#78716C]">常规648单抽成本</div>
            <div className="text-lg font-semibold font-mono tabular-nums text-[#1C1917] mt-0.5">
              ¥{game.rmbPerPull648.toFixed(2)} <span className="text-xs font-normal text-[#78716C]">/ 抽</span>
            </div>
          </div>
          <div>
            <div className="text-xs text-[#78716C]">0+1 毕业折算成本</div>
            <div className="text-lg font-semibold font-mono tabular-nums text-[#9A3412] mt-0.5">
              ¥{game.expected01Rmb648.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Structured Accession Specs */}
        <dl className="divide-y divide-[#ECE7DD] text-sm my-5">
          <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
            <dt className="font-medium text-[#57534E]">保底类型与上限</dt>
            <dd className="sm:col-span-3 text-[#1C1917]">
              <strong>{game.pityType}</strong> — {game.hardPityPulls ? `硬保底 ${game.hardPityPulls} 抽` : '早期无硬保底'}；
              {game.carryOverNote}
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
            <dt className="font-medium text-[#57534E]">软保底递增规则</dt>
            <dd className="sm:col-span-3 text-[#1C1917]">{game.softPityRule}</dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
            <dt className="font-medium text-[#57534E]">UP 命中与大保底</dt>
            <dd className="sm:col-span-3 text-[#1C1917]">{game.upMechanism}</dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
            <dt className="font-medium text-[#57534E]">武器 / 装备池</dt>
            <dd className="sm:col-span-3 text-[#1C1917]">{game.weaponPoolSummary}</dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
            <dt className="font-medium text-[#57534E]">货币与648换算</dt>
            <dd className="sm:col-span-3 text-[#1C1917] font-mono tabular-nums">
              {game.currencyName}（{game.costPerPullCurrency}/抽） · 常规648得 {game.standard648Pulls} 抽（¥{game.rmbPerPull648.toFixed(2)}/抽） · 首充双倍得 {game.firstTopUp648Pulls} 抽（¥{game.rmbPerPullFirst648.toFixed(2)}/抽） · 零散直充 ¥{game.rmbPerPullDirect.toFixed(2)}/抽
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
            <dt className="font-medium text-[#57534E]">免费产出（周/月）</dt>
            <dd className="sm:col-span-3 text-[#1C1917]">
              <span className="font-mono tabular-nums font-semibold text-[#14532D]">
                零氪约 {game.freePullsWeekly} 抽/周 · {game.freePullsMonthly} 抽/月
              </span>
              {game.monthlyPassBonusPulls > 0 && (
                <span className="font-mono tabular-nums text-[#57534E]">
                  （小月卡额外 +{game.monthlyPassBonusPulls} 抽/月）
                </span>
              )}
              <div className="text-xs text-[#57534E] mt-1">{game.freeIncomeSummary}</div>
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
            <dt className="font-medium text-[#57534E]">卡池开放频率</dt>
            <dd className="sm:col-span-3 text-[#1C1917]">
              {game.bannerCycle} · {game.newCharPace}
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
            <dt className="font-medium text-[#57534E]">限定与进常驻规则</dt>
            <dd className="sm:col-span-3 text-[#1C1917]">
              <strong>{game.poolClassification}</strong> — {game.limitedFrequency}。
              <div className="text-xs text-[#57534E] mt-1">
                进常驻时间：{game.standardEntryRule}
              </div>
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
            <dt className="font-medium text-[#57534E]">叠卡与满配张数</dt>
            <dd className="sm:col-span-3 text-[#1C1917]">
              <strong>{game.dupeMechanism}</strong>（抽卡满配最高需{' '}
              <span className="font-mono tabular-nums font-semibold text-[#9A3412]">
                {game.maxTotalCopies}
              </span>{' '}
              张本体）
              <div className="text-xs text-[#57534E] mt-1">{game.dupeSummary}</div>
            </dd>
          </div>
          <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
            <dt className="font-medium text-[#57534E]">行业历史坐标</dt>
            <dd className="sm:col-span-3 text-[#1C1917]">{game.historicalRole}</dd>
          </div>
        </dl>

        {game.subVariants && game.subVariants.length > 0 && (
          <div className="bg-white border border-[#E5DFD3] p-4 mb-5">
            <div className="text-xs font-semibold text-[#1E3A8A] mb-3">
              历史版本演变 / 不同玩家身份口径对照
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-[#E5DFD3] text-[#57534E]">
                    <th className="py-2 pr-3 font-semibold">时期 / 身份口径</th>
                    <th className="py-2 px-2 font-semibold">基础率</th>
                    <th className="py-2 px-2 font-semibold">保底与规则</th>
                    <th className="py-2 pl-2 font-semibold">单UP期望与RMB</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#ECE7DD]">
                  {game.subVariants.map((v) => (
                    <tr key={v.label}>
                      <td className="py-2.5 pr-3 align-top font-semibold text-[#1C1917]">
                        {v.label}
                        <div className="text-[11px] font-normal text-[#78716C]">{v.period}</div>
                      </td>
                      <td className="py-2.5 px-2 align-top font-mono tabular-nums">{v.baseRate}</td>
                      <td className="py-2.5 px-2 align-top text-[#44403C]">
                        {v.pityRule}
                        <div className="text-[11px] text-[#78716C] mt-0.5">{v.note}</div>
                      </td>
                      <td className="py-2.5 pl-2 align-top font-mono tabular-nums whitespace-nowrap">
                        <div className="font-semibold text-[#1E3A8A]">{v.expectedUpPulls}</div>
                        <div className="text-[11px] text-[#9A3412]">{v.expectedRmb648}</div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        <div className="bg-white border border-[#E5DFD3] p-4">
          <div className="text-xs font-semibold text-[#57534E] mb-2">核心机制亮点与商业洞察</div>
          <ul className="space-y-1.5 text-sm text-[#1C1917] list-disc pl-5">
            {game.mechanismHighlights.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

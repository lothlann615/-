import React, { useMemo, useState } from 'react';
import {
  buildDressupCompletionCurve,
  buildFemaleCardCurve,
  DRESSUP_CURVE_SPECS,
  FEMALE_CARD_CURVE_SPECS,
} from '../data/femaleGachaData';

type LabMode = 'card' | 'dressup';
type CardMetric = 'cdfSingle' | 'cdfUp' | 'p';

export const FemaleProbabilityLab: React.FC = () => {
  const [labMode, setLabMode] = useState<LabMode>('card');
  const [cardMetric, setCardMetric] = useState<CardMetric>('cdfUp');
  const [horizonPulls, setHorizonPulls] = useState<180 | 300>(180);
  const [selectedCardIds, setSelectedCardIds] = useState<string[]>([
    'ruyuan_curve',
    'light_night_curve',
    'for_all_time_curve',
    'lads_curve',
    'tears_curve',
    'genshin_ref_curve',
  ]);
  const [selectedDressupIds, setSelectedDressupIds] = useState<string[]>([
    'inf_nikki_set',
    'life_makeover_set',
    'shining_nikki_set',
    'miracle_nikki_node',
  ]);
  const [probeCardPull, setProbeCardPull] = useState<number>(70);
  const [probeDressupPull, setProbeDressupPull] = useState<number>(180);

  const toggleCardModel = (id: string) => {
    setSelectedCardIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
    if (id === 'es2_curve' && !selectedCardIds.includes('es2_curve')) {
      setHorizonPulls(300);
    }
  };

  const toggleDressupModel = (id: string) => {
    setSelectedDressupIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const cardCurves = useMemo(() => {
    return FEMALE_CARD_CURVE_SPECS.map((spec) => ({
      spec,
      points: buildFemaleCardCurve(spec.id, horizonPulls),
    }));
  }, [horizonPulls]);

  const dressupCurves = useMemo(() => {
    return DRESSUP_CURVE_SPECS.map((spec) => ({
      spec,
      points: buildDressupCompletionCurve(spec.id, 380),
    }));
  }, []);

  // SVG Layout dimensions
  const width = 820;
  const height = 340;
  const padL = 54;
  const padR = 24;
  const padT = 22;
  const padB = 42;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const activeMaxX = labMode === 'card' ? horizonPulls : 380;
  const xPos = (pull: number) => padL + ((pull - 1) / Math.max(1, activeMaxX - 1)) * innerW;
  const yPos = (pct: number) => padT + innerH - (Math.min(100, Math.max(0, pct)) / 100) * innerH;

  const safeCardProbe = Math.min(probeCardPull, horizonPulls);
  const xTicks =
    labMode === 'card'
      ? horizonPulls === 180
        ? [1, 40, 60, 70, 80, 100, 140, 160, 180]
        : [1, 40, 70, 100, 140, 180, 240, 300]
      : [1, 60, 120, 180, 225, 275, 320, 380];

  return (
    <section id="female-curves" className="py-12 border-b border-[#E5DFD3]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            二、女性向抽卡数学模型与概率分布实验室
          </p>
          <h3 className="text-2xl font-semibold text-[#1C1917]">
            卡牌保底跃迁 vs 换装散件齐套封顶曲线
          </h3>
          <p className="text-sm text-[#44403C] mt-1.5 max-w-2xl">
            对比女性向高频短保底（40–70 抽）、日系 300 抽天井、标准米池参照，以及换装赛道独有的“每 20–25 抽不重复散件集齐套装”数学轮廓。
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
          <button
            type="button"
            onClick={() => setLabMode('card')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              labMode === 'card'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            卡牌池出金 / UP 曲线
          </button>
          <button
            type="button"
            onClick={() => setLabMode('dressup')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              labMode === 'dressup'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            换装池整套齐套 CDF
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Main Chart Column */}
        <div className="lg:col-span-8 bg-white border border-[#E5DFD3] p-5 md:p-6">
          {/* Sub-controls */}
          {labMode === 'card' ? (
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E5DFD3]">
              <div className="inline-flex items-center gap-1 p-1 bg-[#FBF9F5] border border-[#E5DFD3] rounded-md">
                {(
                  [
                    { id: 'cdfUp', label: '获取当期UP目标概率 (CDF)' },
                    { id: 'cdfSingle', label: '出任意金/SSR累计概率' },
                    { id: 'p', label: '第 N 抽单抽瞬时概率 (PDF)' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setCardMetric(m.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                      cardMetric === m.id
                        ? 'bg-[#1C1917] text-[#FBF9F5]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>

              <div className="inline-flex items-center gap-1 text-xs">
                <span className="text-[#78716C] mr-1">横轴范围：</span>
                <button
                  type="button"
                  onClick={() => setHorizonPulls(180)}
                  className={`px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
                    horizonPulls === 180
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-white text-[#57534E] border-[#D6CEBE]'
                  }`}
                >
                  180 抽常规视窗
                </button>
                <button
                  type="button"
                  onClick={() => setHorizonPulls(300)}
                  className={`px-2.5 py-1 rounded-sm border transition-colors cursor-pointer ${
                    horizonPulls === 300
                      ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                      : 'bg-white text-[#57534E] border-[#D6CEBE]'
                  }`}
                >
                  300 抽（含ES2天井）
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E5DFD3]">
              <div className="text-xs font-semibold text-[#1C1917]">
                纵轴：截至第 N 抽成功集齐整套限定外观的累积概率（%）；奇迹暖暖为固定节点阶梯
              </div>
              <div className="text-xs text-[#78716C]">区间：1 – 380 抽</div>
            </div>
          )}

          {/* SVG Plot */}
          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto min-w-[600px]"
              role="img"
              aria-label="女性向抽卡概率与齐套分布曲线图"
            >
              {/* Grid lines Y */}
              {[0, 25, 50, 75, 100].map((val) => {
                const y = yPos(val);
                return (
                  <g key={val}>
                    <line
                      x1={padL}
                      y1={y}
                      x2={width - padR}
                      y2={y}
                      stroke={val === 0 ? '#1C1917' : '#ECE7DD'}
                      strokeDasharray={val === 0 ? undefined : '3 3'}
                    />
                    <text
                      x={padL - 8}
                      y={y + 4}
                      textAnchor="end"
                      fontSize="11"
                      fill="#78716C"
                      fontFamily="monospace"
                    >
                      {val}%
                    </text>
                  </g>
                );
              })}

              {/* X ticks */}
              {xTicks.map((tick) => {
                const x = xPos(tick);
                return (
                  <g key={tick}>
                    <line x1={x} y1={padT} x2={x} y2={padT + innerH} stroke="#F1ECE2" />
                    <text
                      x={x}
                      y={padT + innerH + 18}
                      textAnchor="middle"
                      fontSize="11"
                      fill="#57534E"
                      fontFamily="monospace"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* Probe line */}
              <line
                x1={xPos(labMode === 'card' ? safeCardProbe : probeDressupPull)}
                y1={padT}
                x2={xPos(labMode === 'card' ? safeCardProbe : probeDressupPull)}
                y2={padT + innerH}
                stroke="#1C1917"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />

              {/* Curve paths */}
              {labMode === 'card'
                ? cardCurves
                    .filter(({ spec }) => selectedCardIds.includes(spec.id))
                    .map(({ spec, points }) => {
                      const d = points
                        .map((pt, idx) => {
                          const val = pt[cardMetric];
                          return `${idx === 0 ? 'M' : 'L'} ${xPos(pt.pull).toFixed(1)} ${yPos(val).toFixed(1)}`;
                        })
                        .join(' ');
                      const probePt = points[Math.max(0, safeCardProbe - 1)] ?? points[0];
                      const isRef = spec.id === 'genshin_ref_curve';
                      return (
                        <g key={spec.id}>
                          <path
                            d={d}
                            fill="none"
                            stroke={spec.color}
                            strokeWidth={isRef ? 1.8 : 2.3}
                            strokeDasharray={isRef ? '5 4' : undefined}
                          />
                          {probePt && (
                            <circle
                              cx={xPos(probePt.pull)}
                              cy={yPos(probePt[cardMetric])}
                              r={4}
                              fill={spec.color}
                              stroke="#FFFFFF"
                              strokeWidth="1.5"
                            />
                          )}
                        </g>
                      );
                    })
                : dressupCurves
                    .filter(({ spec }) => selectedDressupIds.includes(spec.id))
                    .map(({ spec, points }) => {
                      const d = points
                        .map(
                          (pt, idx) =>
                            `${idx === 0 ? 'M' : 'L'} ${xPos(pt.pull).toFixed(1)} ${yPos(pt.completionPct).toFixed(1)}`
                        )
                        .join(' ');
                      const probePt = points[Math.max(0, probeDressupPull - 1)] ?? points[0];
                      return (
                        <g key={spec.id}>
                          <path d={d} fill="none" stroke={spec.color} strokeWidth={2.4} />
                          {probePt && (
                            <circle
                              cx={xPos(probePt.pull)}
                              cy={yPos(probePt.completionPct)}
                              r={4}
                              fill={spec.color}
                              stroke="#FFFFFF"
                              strokeWidth="1.5"
                            />
                          )}
                        </g>
                      );
                    })}

              {/* X Axis Label */}
              <text
                x={padL + innerW / 2}
                y={height - 6}
                textAnchor="middle"
                fontSize="11"
                fill="#78716C"
              >
                累计抽取次数（抽）
              </text>
            </svg>
          </div>

          {/* Interactive Probe Slider */}
          <div className="mt-4 pt-4 border-t border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="text-xs font-semibold text-[#1C1917] whitespace-nowrap shrink-0">
              抽取探针：第{' '}
              <span className="font-mono tabular-nums text-[#9A3412] text-sm">
                {labMode === 'card' ? safeCardProbe : probeDressupPull}
              </span>{' '}
              抽
            </label>
            <input
              type="range"
              min={1}
              max={labMode === 'card' ? horizonPulls : 380}
              value={labMode === 'card' ? safeCardProbe : probeDressupPull}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (labMode === 'card') setProbeCardPull(v);
                else setProbeDressupPull(v);
              }}
              className="w-full accent-[#1C1917] cursor-pointer"
            />
          </div>
        </div>

        {/* Side Selector & Probe Readout */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-5">
            <div className="text-xs font-semibold text-[#1C1917] mb-3">
              {labMode === 'card'
                ? '选择对比卡池模型（含同期原神对照）'
                : '选择换装齐套模型'}
            </div>

            <div className="space-y-2">
              {labMode === 'card'
                ? cardCurves.map(({ spec, points }) => {
                    const active = selectedCardIds.includes(spec.id);
                    const probePt = points[Math.max(0, safeCardProbe - 1)] ?? points[0];
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => toggleCardModel(spec.id)}
                        className={`w-full text-left p-2.5 border text-xs transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                          active
                            ? 'bg-white border-[#1C1917]'
                            : 'bg-[#F7F4EE] border-[#E5DFD3] opacity-65 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span
                            className="w-2.5 h-2.5 mt-1 shrink-0 rounded-full"
                            style={{ backgroundColor: spec.color }}
                          />
                          <div>
                            <div className="font-semibold text-[#1C1917]">{spec.shortLabel}</div>
                            <div className="text-[11px] text-[#78716C] mt-0.5">
                              单金期望 {spec.expectedSinglePull}抽 · 硬保底 {spec.hardCapPulls}抽
                            </div>
                          </div>
                        </div>
                        {active && probePt && (
                          <div className="font-mono tabular-nums font-semibold text-[#1C1917] shrink-0">
                            {probePt[cardMetric].toFixed(1)}%
                          </div>
                        )}
                      </button>
                    );
                  })
                : dressupCurves.map(({ spec, points }) => {
                    const active = selectedDressupIds.includes(spec.id);
                    const probePt = points[Math.max(0, probeDressupPull - 1)] ?? points[0];
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => toggleDressupModel(spec.id)}
                        className={`w-full text-left p-2.5 border text-xs transition-colors flex items-start justify-between gap-2 cursor-pointer ${
                          active
                            ? 'bg-white border-[#1C1917]'
                            : 'bg-[#F7F4EE] border-[#E5DFD3] opacity-65 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          <span
                            className="w-2.5 h-2.5 mt-1 shrink-0 rounded-full"
                            style={{ backgroundColor: spec.color }}
                          />
                          <div>
                            <div className="font-semibold text-[#1C1917]">{spec.shortLabel}</div>
                            <div className="text-[11px] text-[#78716C] mt-0.5">
                              期望约 {spec.expectedPulls} 抽 · 上限 {spec.hardCap} 抽
                            </div>
                          </div>
                        </div>
                        {active && probePt && (
                          <div className="font-mono tabular-nums font-semibold text-[#1C1917] shrink-0">
                            {probePt.completionPct.toFixed(1)}%
                          </div>
                        )}
                      </button>
                    );
                  })}
            </div>
          </div>

          <div className="bg-white border border-[#E5DFD3] p-4 text-xs text-[#44403C] leading-relaxed">
            <strong className="text-[#1C1917]">曲线规律解读：</strong>
            {labMode === 'card'
              ? '《如鸢》40 抽曲线在第 1–40 抽陡直领先全行业；《光夜》与《恋与深空》在 61 抽瞬间拉出垂直斜率；而《偶像梦幻祭2》虽然单五星出率高达 3%，但因当期 UP 仅 1% 且无过程保护，直到 300 抽前始终贴着对数缓坡爬行。'
              : '换装曲线与卡牌最大的数学差异在于“S 型多段收集”：《无限暖暖》把部件压到 9 件且每 20 抽保底新件，使 160–180 抽急速合拢到 100%；而《闪耀暖暖》受制于 12 件套+回响球尾部条件，完成曲线向右拉长约 60–100 抽。'}
          </div>
        </div>
      </div>
    </section>
  );
};

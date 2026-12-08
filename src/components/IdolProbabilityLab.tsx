import React, { useMemo, useState } from 'react';
import {
  buildIdolMultiCopyCurve,
  buildIdolSingleUpCurve,
  IDOL_CURVE_SPECS,
  IDOL_MULTICOPY_SPECS,
} from '../data/idolGachaData';

type IdolLabMode = 'single' | 'multicopy';
type SingleMetric = 'cdfTarget' | 'cdfGold';

export const IdolProbabilityLab: React.FC = () => {
  const [labMode, setLabMode] = useState<IdolLabMode>('single');
  const [singleMetric, setSingleMetric] = useState<SingleMetric>('cdfTarget');
  const [selectedSingleIds, setSelectedSingleIds] = useState<string[]>([
    'uma_curve',
    'pjsk_curve',
    'cgss_curve',
    'es2_curve',
    'genshin_idol_ref',
  ]);
  const [selectedMultiIds, setSelectedMultiIds] = useState<string[]>([
    'uma_5copies',
    'uma_3copies',
    'es2_5copies',
  ]);
  const [probeSinglePull, setProbeSinglePull] = useState<number>(200);
  const [probeMultiPull, setProbeMultiPull] = useState<number>(400);

  const toggleSingle = (id: string) => {
    setSelectedSingleIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const toggleMulti = (id: string) => {
    setSelectedMultiIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const singleCurves = useMemo(
    () =>
      IDOL_CURVE_SPECS.map((spec) => ({
        spec,
        points: buildIdolSingleUpCurve(spec.id, 300),
      })),
    []
  );

  const multiCurves = useMemo(
    () =>
      IDOL_MULTICOPY_SPECS.map((spec) => ({
        spec,
        points: buildIdolMultiCopyCurve(spec.id, 600),
      })),
    []
  );

  const width = 820;
  const height = 340;
  const padL = 54;
  const padR = 24;
  const padT = 22;
  const padB = 42;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;

  const activeMaxX = labMode === 'single' ? 300 : 600;
  const xPos = (pull: number) => padL + ((pull - 1) / Math.max(1, activeMaxX - 1)) * innerW;
  const yPos = (pct: number) => padT + innerH - (Math.min(100, Math.max(0, pct)) / 100) * innerH;
  const xTicks =
    labMode === 'single'
      ? [1, 50, 90, 140, 180, 200, 250, 300]
      : [1, 100, 200, 300, 400, 500, 600];

  const activeProbe = labMode === 'single' ? probeSinglePull : probeMultiPull;

  return (
    <section id="idol-curves" className="py-12 border-b border-[#E5DFD3]">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            二、日系无软保底几何分布与多井支援卡概率实验室
          </p>
          <h3 className="text-2xl font-semibold text-[#1C1917]">
            3%/5% 高爆率却 0.4% 低单 UP 的数学陷阱 vs 支援卡 4 破多井阶梯
          </h3>
          <p className="text-sm text-[#44403C] mt-1.5 max-w-2xl">
            直观对比“表面 3% 但无过程软保底 + 200/300 天井”的日系曲线与同期米池差异，以及《赛马娘》《学园偶像大师》抽齐 5 张（4 破）支援卡时第 200/400/600 抽吃井跃迁。
          </p>
        </div>

        <div className="inline-flex items-center p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
          <button
            type="button"
            onClick={() => setLabMode('single')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              labMode === 'single'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            单 UP / 出金 CDF (1–300抽)
          </button>
          <button
            type="button"
            onClick={() => setLabMode('multicopy')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              labMode === 'multicopy'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            多破 / 4破5张累计概率 (1–600抽)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white border border-[#E5DFD3] p-5 md:p-6">
          {labMode === 'single' ? (
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E5DFD3]">
              <div className="inline-flex items-center gap-1 p-1 bg-[#FBF9F5] border border-[#E5DFD3] rounded-md">
                <button
                  type="button"
                  onClick={() => setSingleMetric('cdfTarget')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                    singleMetric === 'cdfTarget'
                      ? 'bg-[#1C1917] text-[#FBF9F5]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  命中指定当期 UP 概率（含吃井）
                </button>
                <button
                  type="button"
                  onClick={() => setSingleMetric('cdfGold')}
                  className={`px-2.5 py-1 text-xs font-medium rounded-sm transition-colors whitespace-nowrap cursor-pointer ${
                    singleMetric === 'cdfGold'
                      ? 'bg-[#1C1917] text-[#FBF9F5]'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  出任意最高星级概率（含歪卡）
                </button>
              </div>
              <span className="text-xs text-[#78716C]">区间：1 – 300 抽</span>
            </div>
          ) : (
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-[#E5DFD3]">
              <div className="text-xs font-semibold text-[#1C1917]">
                纵轴：截至第 N 抽凑齐目标突破张数（含每轮满井强换 1 张）的概率（%）
              </div>
              <span className="text-xs text-[#78716C]">区间：1 – 600 抽</span>
            </div>
          )}

          <div className="w-full overflow-x-auto">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-auto min-w-[600px]"
              role="img"
              aria-label="日系偶像与育成系抽卡概率曲线图"
            >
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

              <line
                x1={xPos(activeProbe)}
                y1={padT}
                x2={xPos(activeProbe)}
                y2={padT + innerH}
                stroke="#1C1917"
                strokeWidth="1.2"
                strokeDasharray="4 4"
              />

              {labMode === 'single'
                ? singleCurves
                    .filter(({ spec }) => selectedSingleIds.includes(spec.id))
                    .map(({ spec, points }) => {
                      const d = points
                        .map(
                          (pt, idx) =>
                            `${idx === 0 ? 'M' : 'L'} ${xPos(pt.pull).toFixed(1)} ${yPos(pt[singleMetric]).toFixed(1)}`
                        )
                        .join(' ');
                      const probePt = points[Math.max(0, probeSinglePull - 1)] ?? points[0];
                      const isRef = spec.id === 'genshin_idol_ref';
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
                              cy={yPos(probePt[singleMetric])}
                              r={4}
                              fill={spec.color}
                              stroke="#FFFFFF"
                              strokeWidth="1.5"
                            />
                          )}
                        </g>
                      );
                    })
                : multiCurves
                    .filter(({ spec }) => selectedMultiIds.includes(spec.id))
                    .map(({ spec, points }) => {
                      const d = points
                        .map(
                          (pt, idx) =>
                            `${idx === 0 ? 'M' : 'L'} ${xPos(pt.pull).toFixed(1)} ${yPos(pt.mlbPct).toFixed(1)}`
                        )
                        .join(' ');
                      const probePt = points[Math.max(0, probeMultiPull - 1)] ?? points[0];
                      return (
                        <g key={spec.id}>
                          <path d={d} fill="none" stroke={spec.color} strokeWidth={2.4} />
                          {probePt && (
                            <circle
                              cx={xPos(probePt.pull)}
                              cy={yPos(probePt.mlbPct)}
                              r={4}
                              fill={spec.color}
                              stroke="#FFFFFF"
                              strokeWidth="1.5"
                            />
                          )}
                        </g>
                      );
                    })}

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

          <div className="mt-4 pt-4 border-t border-[#E5DFD3] flex flex-col sm:flex-row sm:items-center gap-4">
            <label className="text-xs font-semibold text-[#1C1917] whitespace-nowrap shrink-0">
              抽取探针：第{' '}
              <span className="font-mono tabular-nums text-[#9A3412] text-sm">{activeProbe}</span>{' '}
              抽
            </label>
            <input
              type="range"
              min={1}
              max={activeMaxX}
              value={activeProbe}
              onChange={(e) => {
                const v = Number(e.target.value);
                if (labMode === 'single') setProbeSinglePull(v);
                else setProbeMultiPull(v);
              }}
              className="w-full accent-[#1C1917] cursor-pointer"
            />
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4">
          <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-5">
            <div className="text-xs font-semibold text-[#1C1917] mb-3">
              {labMode === 'single' ? '选择日系天井模型（含原神对照）' : '选择多井 / 满破目标模型'}
            </div>

            <div className="space-y-2">
              {labMode === 'single'
                ? singleCurves.map(({ spec, points }) => {
                    const active = selectedSingleIds.includes(spec.id);
                    const probePt = points[Math.max(0, probeSinglePull - 1)] ?? points[0];
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => toggleSingle(spec.id)}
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
                              总率 {spec.baseTotalPct}% · 单UP {spec.singleUpPct}% · 有效井{' '}
                              {spec.effectiveSparkCap}抽
                            </div>
                          </div>
                        </div>
                        {active && probePt && (
                          <div className="font-mono tabular-nums font-semibold text-[#1C1917] shrink-0">
                            {probePt[singleMetric].toFixed(1)}%
                          </div>
                        )}
                      </button>
                    );
                  })
                : multiCurves.map(({ spec, points }) => {
                    const active = selectedMultiIds.includes(spec.id);
                    const probePt = points[Math.max(0, probeMultiPull - 1)] ?? points[0];
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => toggleMulti(spec.id)}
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
                            <div className="font-semibold text-[#1C1917]">{spec.label}</div>
                            <div className="text-[11px] text-[#78716C] mt-0.5">
                              单UP {spec.upRatePct}% · 目标 {spec.targetCopies} 张
                            </div>
                          </div>
                        </div>
                        {active && probePt && (
                          <div className="font-mono tabular-nums font-semibold text-[#1C1917] shrink-0">
                            {probePt.mlbPct.toFixed(1)}%
                          </div>
                        )}
                      </button>
                    );
                  })}
            </div>
          </div>

          <div className="bg-white border border-[#E5DFD3] p-4 text-xs text-[#44403C] leading-relaxed">
            <strong className="text-[#1C1917]">反直觉概率洞察：</strong>
            {labMode === 'single'
              ? '拖动探针到第 180 抽会看到一个惊人事实：表面总出金率仅 0.6% 的《原神》几乎已有 100% 把握拿下指定 UP；而总出金率高达 3% 的《CGSS》《PJSK》，因为单 UP 仅 0.4%，到第 180 抽时竟还有接近一半（49%）的玩家根本没摸到想要的那一张，只能硬吃 200–300 抽天井！'
              : '看多破模式第 400 抽（两井）节点：《赛马娘》哪怕吃满两井保底，在无通用彩虹突破晶的情况下凑齐 5 张（4 破）支援卡的概率仍远低于 100%，这正是为什么 600 抽（三井）才是重氪满破人权 S 卡的常态预算。'}
          </div>
        </div>
      </div>
    </section>
  );
};

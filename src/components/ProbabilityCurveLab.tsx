import React, { useMemo, useState } from 'react';
import {
  GACHA_GAMES,
  GachaGame,
  computeSingleGoldDistribution,
  computeUpCdf,
} from '../data/gachaData';

const LINE_PALETTE: Record<string, string> = {
  summoners_war: '#854D0E',
  onmyoji: '#78716C',
  fgo: '#57534E',
  honkai3: '#B45309',
  azurlane: '#0369A1',
  arknights: '#0F766E',
  pgr: '#6D28D9',
  genshin: '#9A3412',
  hsr: '#C2410C',
  r1999: '#4D7C0F',
  wuwa: '#0E7490',
  endfield: '#334155',
  azur_promilia: '#1E3A8A',
};

const DEFAULT_SELECTED = ['onmyoji', 'arknights', 'genshin', 'wuwa', 'azur_promilia'];

type OnmyojiMode = 'modern_full' | 'modern_nonfull' | 'legacy_2016';

export const ProbabilityCurveLab: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(DEFAULT_SELECTED);
  const [onmyojiMode, setOnmyojiMode] = useState<OnmyojiMode>('modern_full');
  const [mode, setMode] = useState<'up_cdf' | 'instant'>('up_cdf');
  const [inspectPull, setInspectPull] = useState<number>(80);

  const maxPulls = mode === 'up_cdf' ? 180 : 105;

  const toggleGame = (id: string) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 6) {
        return [...prev.slice(1), id];
      }
      return [...prev, id];
    });
  };

  const activeGames = useMemo(
    () => GACHA_GAMES.filter((g) => selectedIds.includes(g.id)),
    [selectedIds]
  );

  const seriesData = useMemo(() => {
    return activeGames.map((game) => {
      let curve = game.curve;
      let displayLabel = game.name;
      if (game.id === 'onmyoji') {
        if (onmyojiMode === 'modern_full') {
          displayLabel = '阴阳师 (现行全图鉴)';
          curve = {
            baseRate: 0.0125,
            softPityStart: 45,
            softPityStep: 0.02,
            hardPity: 60,
            upWinRate: 0.35,
            guaranteeAfterLoss: false,
            singleCycleCap: 450,
          };
        } else if (onmyojiMode === 'modern_nonfull') {
          displayLabel = '阴阳师 (现行非全图)';
          curve = {
            baseRate: 0.0125,
            softPityStart: 45,
            softPityStep: 0.02,
            hardPity: 60,
            upWinRate: 0.14,
            guaranteeAfterLoss: false,
            singleCycleCap: 800,
          };
        } else {
          displayLabel = '阴阳师 (2016无保底)';
          curve = {
            baseRate: 0.01,
            softPityStart: 0,
            softPityStep: 0,
            hardPity: 0,
            upWinRate: 0.25,
            guaranteeAfterLoss: false,
          };
        }
      }
      const single = computeSingleGoldDistribution(curve, maxPulls);
      const upCdf = computeUpCdf(curve, maxPulls);
      const values = mode === 'up_cdf' ? upCdf : single.instantRate;
      return {
        game,
        displayLabel,
        color: LINE_PALETTE[game.id] || '#1E3A8A',
        values,
      };
    });
  }, [activeGames, maxPulls, mode, onmyojiMode]);

  // SVG coordinate system
  const width = 760;
  const height = 340;
  const pad = { top: 20, right: 24, bottom: 38, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const toX = (pull: number) => pad.left + ((pull - 1) / (maxPulls - 1)) * plotW;
  const toY = (val: number) => pad.top + (1 - val) * plotH;

  const clampedInspect = Math.min(inspectPull, maxPulls);
  const xTicks = mode === 'up_cdf' ? [1, 30, 60, 80, 90, 120, 150, 180] : [1, 20, 40, 51, 66, 74, 90, 105];
  const yTicks = [0, 0.25, 0.5, 0.75, 1.0];

  const handleSvgPointer = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    const norm = (relX - pad.left) / plotW;
    const pull = Math.round(1 + Math.max(0, Math.min(1, norm)) * (maxPulls - 1));
    setInspectPull(pull);
  };

  return (
    <section id="curves" className="py-16 border-b border-[#E5DFD3]">
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            03 · 数学概率模型与软保底实验室
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1917]">
            从几何分布深渊到确定性曲线：十年概率函数演化
          </h2>
          <p className="text-[15px] text-[#57534E] mt-2 max-w-2xl leading-relaxed">
            对比不同时期代表作的“单抽瞬时出金率”与“累计拿下当期UP概率”。拖动下方抽数标尺或点击图表，即可查看任意抽数下的数学命中率与常规648档位折算投入。
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
          <button
            type="button"
            onClick={() => {
              setMode('up_cdf');
              setInspectPull(90);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'up_cdf'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            累计拿下当期UP概率 (1–180抽)
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('instant');
              setInspectPull(75);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'instant'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            单抽瞬时出金概率 (软保底爬坡)
          </button>
        </div>
      </div>

      {/* Game Selector Bar */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#57534E] mr-2">对比样本（最多选6款）：</span>
        {GACHA_GAMES.map((game) => {
          const active = selectedIds.includes(game.id);
          const color = LINE_PALETTE[game.id] || '#1E3A8A';
          return (
            <button
              key={game.id}
              type="button"
              onClick={() => toggleGame(game.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                active
                  ? 'bg-white border-[#1C1917] text-[#1C1917]'
                  : 'bg-[#FBF9F5] border-[#E5DFD3] text-[#57534E] hover:border-[#A8A29E] hover:text-[#1C1917]'
              }`}
            >
              <span
                className="inline-block w-2.5 h-0.5 rounded-none"
                style={{ backgroundColor: active ? color : '#D6D3D1' }}
                aria-hidden="true"
              />
              {game.name}
            </button>
          );
        })}
      </div>

      {/* Onmyoji Historical/Identity Switcher */}
      {selectedIds.includes('onmyoji') && (
        <div className="mb-6 flex flex-wrap items-center gap-3 bg-[#FBF9F5] border border-[#E5DFD3] px-4 py-2.5">
          <span className="text-xs font-medium text-[#57534E]">
            《阴阳师》历史与全图鉴口径切换：
          </span>
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-md">
            {(
              [
                { id: 'modern_full', label: '现行旭华/瑶归 · 全图鉴 (60小保底 / 450上限)' },
                { id: 'modern_nonfull', label: '现行旭华/瑶归 · 非全图 (60小保底 / 800上限)' },
                { id: 'legacy_2016', label: '2016早期纯池 (1%无保底)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setOnmyojiMode(opt.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  onmyojiMode === opt.id
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: SVG Chart */}
        <div className="lg:col-span-8 bg-white border border-[#E5DFD3] p-5 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-[#57534E]">
              {mode === 'up_cdf'
                ? 'Y轴：截至第 N 抽至少获得 1 名当期 UP 角色的累计数学概率'
                : 'Y轴：第 N 抽单次触发最高稀有度（含软硬保底）的瞬时出率'}
            </span>
            <span className="text-xs font-mono tabular-nums text-[#1E3A8A] font-medium">
              当前游标：第 {clampedInspect} 抽
            </span>
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto select-none cursor-crosshair"
            onClick={handleSvgPointer}
            role="img"
            aria-label="二游抽卡概率演化曲线图"
          >
            {/* Horizontal grid lines */}
            {yTicks.map((tick) => {
              const y = toY(tick);
              return (
                <g key={tick}>
                  <line
                    x1={pad.left}
                    y1={y}
                    x2={width - pad.right}
                    y2={y}
                    stroke="#ECE7DD"
                    strokeWidth={1}
                  />
                  <text
                    x={pad.left - 8}
                    y={y + 4}
                    textAnchor="end"
                    className="fill-[#78716C] text-[11px] font-mono"
                  >
                    {Math.round(tick * 100)}%
                  </text>
                </g>
              );
            })}

            {/* Vertical grid lines */}
            {xTicks.map((tick) => {
              const x = toX(tick);
              return (
                <g key={tick}>
                  <line
                    x1={x}
                    y1={pad.top}
                    x2={x}
                    y2={height - pad.bottom}
                    stroke="#F3EFE6"
                    strokeWidth={1}
                  />
                  <text
                    x={x}
                    y={height - pad.bottom + 18}
                    textAnchor="middle"
                    className="fill-[#78716C] text-[11px] font-mono"
                  >
                    {tick}抽
                  </text>
                </g>
              );
            })}

            {/* Curves */}
            {seriesData.map(({ game, color, values }) => {
              const points = values
                .map((v, idx) => `${toX(idx + 1).toFixed(1)},${toY(v).toFixed(1)}`)
                .join(' ');
              const valAtInspect = values[clampedInspect - 1] ?? 0;
              return (
                <g key={game.id}>
                  <polyline
                    fill="none"
                    stroke={color}
                    strokeWidth={game.id === 'azur_promilia' || game.id === 'genshin' ? 2.6 : 2}
                    strokeLinejoin="round"
                    points={points}
                  />
                  <circle
                    cx={toX(clampedInspect)}
                    cy={toY(valAtInspect)}
                    r={4}
                    fill={color}
                    stroke="#FFFFFF"
                    strokeWidth={1.5}
                  />
                </g>
              );
            })}

            {/* Inspect Vertical Hairline */}
            <line
              x1={toX(clampedInspect)}
              y1={pad.top}
              x2={toX(clampedInspect)}
              y2={height - pad.bottom}
              stroke="#1C1917"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
          </svg>

          {/* Slider */}
          <div className="mt-4 pt-4 border-t border-[#ECE7DD] flex items-center gap-4">
            <label htmlFor="pull-slider" className="text-xs font-medium text-[#57534E] whitespace-nowrap">
              拖动抽数标尺
            </label>
            <input
              id="pull-slider"
              type="range"
              min={1}
              max={maxPulls}
              value={clampedInspect}
              onChange={(e) => setInspectPull(Number(e.target.value))}
              className="w-full accent-[#1E3A8A] cursor-pointer"
            />
            <span className="font-mono tabular-nums text-xs font-semibold text-[#1C1917] w-14 text-right">
              {clampedInspect} 抽
            </span>
          </div>
        </div>

        {/* Right: Crosshair Readout Table */}
        <div className="lg:col-span-4 bg-white border border-[#E5DFD3] p-5 md:p-6">
          <div className="pb-3 mb-3 border-b border-[#ECE7DD] flex items-baseline justify-between">
            <h3 className="text-base font-semibold text-[#1C1917]">
              第 {clampedInspect} 抽实时读数
            </h3>
            <span className="text-xs text-[#78716C]">
              {mode === 'up_cdf' ? '累计拿下UP' : '瞬时出金率'}
            </span>
          </div>

          <div className="divide-y divide-[#ECE7DD]">
            {seriesData
              .slice()
              .sort((a, b) => (b.values[clampedInspect - 1] ?? 0) - (a.values[clampedInspect - 1] ?? 0))
              .map(({ game, displayLabel, color, values }) => {
                const prob = (values[clampedInspect - 1] ?? 0) * 100;
                const cost648 = Math.round(clampedInspect * game.rmbPerPull648);
                return (
                  <div key={game.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-block w-2.5 h-2.5 shrink-0"
                          style={{ backgroundColor: color }}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-medium text-[#1C1917] truncate">
                          {displayLabel}
                        </span>
                      </div>
                      <div className="text-xs text-[#78716C] mt-0.5 font-mono tabular-nums">
                        648折算约 ¥{cost648.toLocaleString()} · {game.id === 'onmyoji' ? (onmyojiMode === 'legacy_2016' ? '早期无保底' : '60保底+双池') : game.pityType}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-base font-semibold font-mono tabular-nums text-[#1C1917]">
                        {prob.toFixed(1)}%
                      </div>
                      <div className="w-20 h-1.5 bg-[#F1ECE2] mt-1 overflow-hidden">
                        <div
                          className="h-full"
                          style={{ width: `${Math.min(100, prob)}%`, backgroundColor: color }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
          </div>

          <p className="mt-4 pt-3 border-t border-[#ECE7DD] text-xs text-[#78716C] leading-relaxed">
            注：在90抽节点上，《蓝色星原：旅谣》已达到 <span className="font-mono tabular-nums font-semibold text-[#1E3A8A]">100.0%</span> 稳拿当期UP，标准50%大小保底（如《原神》）在90抽时约 <span className="font-mono tabular-nums font-semibold text-[#9A3412]">55%</span>；而无保底纯随机原型《魔灵召唤》（0.5% 3选1）在180抽时仅约 <span className="font-mono tabular-nums font-semibold text-[#854D0E]">25.9%</span>。
          </p>
        </div>
      </div>
    </section>
  );
};

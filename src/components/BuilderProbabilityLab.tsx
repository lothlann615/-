import React, { useMemo, useState } from 'react';
import { computeSingleGoldDistribution, computeUpCdf } from '../data/gachaData';
import { BUILDER_GACHA_GAMES } from '../data/builderGachaData';

const LINE_PALETTE: Record<string, string> = {
  kancolle: '#57534E',
  warship_girls_r: '#0369A1',
  girls_frontline: '#B45309',
  azurlane_builder: '#1E3A8A',
  last_origin: '#14532D',
  crosscore: '#6D28D9',
  snowbreak: '#9A3412',
};

const DEFAULT_SELECTED = [
  'warship_girls_r',
  'girls_frontline',
  'azurlane_builder',
  'crosscore',
  'snowbreak',
];

export const BuilderProbabilityLab: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(DEFAULT_SELECTED);
  const [mode, setMode] = useState<'up_cdf' | 'instant'>('up_cdf');
  const [inspectPull, setInspectPull] = useState<number>(60);

  const maxPulls = mode === 'up_cdf' ? 160 : 110;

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
    () => BUILDER_GACHA_GAMES.filter((g) => selectedIds.includes(g.id)),
    [selectedIds]
  );

  const seriesData = useMemo(() => {
    return activeGames.map((game) => {
      const single = computeSingleGoldDistribution(game.curve, maxPulls);
      const upCdf = computeUpCdf(game.curve, maxPulls);
      const values = mode === 'up_cdf' ? upCdf : single.instantRate;
      return {
        game,
        color: LINE_PALETTE[game.id] || '#1E3A8A',
        values,
      };
    });
  }, [activeGames, maxPulls, mode]);

  const width = 760;
  const height = 340;
  const pad = { top: 20, right: 24, bottom: 38, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const toX = (pull: number) => pad.left + ((pull - 1) / (maxPulls - 1)) * plotW;
  const toY = (val: number) => pad.top + (1 - val) * plotH;

  const clampedInspect = Math.min(inspectPull, maxPulls);
  const xTicks =
    mode === 'up_cdf' ? [1, 20, 40, 60, 80, 100, 120, 140, 160] : [1, 20, 40, 50, 75, 90, 110];
  const yTicks = [0, 0.25, 0.5, 0.75, 1.0];

  const handleSvgPointer = (e: React.MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    const norm = (relX - pad.left) / plotW;
    const pull = Math.round(1 + Math.max(0, Math.min(1, norm)) * (maxPulls - 1));
    setInspectPull(pull);
  };

  return (
    <section id="builder-curves" className="py-12 border-b border-[#E5DFD3]">
      <div className="mb-8 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
            02 · 建造与低门槛抽卡概率曲线实验室
          </p>
          <h3 className="text-2xl font-semibold text-[#1C1917]">
            免费建造高爆率 vs 3D 时代“100%不歪 / 50小保底”曲线对照
          </h3>
          <p className="text-[15px] text-[#57534E] mt-2 max-w-2xl leading-relaxed">
            对比早期《战舰少女R》(10.39%)、《少女前线》(3%免费建造) 与《碧蓝航线》(1.2% UR 200抽保底)、《交错战线》(50小保底/150截断)、《尘白禁区》(100抽100%不歪) 的累计获取概率差异。
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
          <button
            type="button"
            onClick={() => {
              setMode('up_cdf');
              setInspectPull(60);
            }}
            className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'up_cdf'
                ? 'bg-white text-[#1C1917] shadow-xs'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            累计建造/拿下目标概率 (1–160次)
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
            单次瞬时出货概率
          </button>
        </div>
      </div>

      {/* Selector */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <span className="text-xs text-[#57534E] mr-2">对比样本（最多选6款）：</span>
        {BUILDER_GACHA_GAMES.map((game) => {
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

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white border border-[#E5DFD3] p-5 md:p-6">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-medium text-[#57534E]">
              {mode === 'up_cdf'
                ? 'Y轴：累计投入 N 次建造/抽卡至少获得 1 名高稀有/UP角色的数学概率'
                : 'Y轴：第 N 次建造/抽卡的瞬时出货概率'}
            </span>
            <span className="text-xs font-mono tabular-nums text-[#1E3A8A] font-medium">
              当前游标：第 {clampedInspect} 次
            </span>
          </div>

          <svg
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto select-none cursor-crosshair"
            onClick={handleSvgPointer}
            role="img"
            aria-label="建造制与皮肤系抽卡概率曲线图"
          >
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
                    {tick}次
                  </text>
                </g>
              );
            })}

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
                    strokeWidth={2.2}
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

          <div className="mt-4 pt-4 border-t border-[#ECE7DD] flex items-center gap-4">
            <label htmlFor="builder-pull-slider" className="text-xs font-medium text-[#57534E] whitespace-nowrap">
              拖动次数标尺
            </label>
            <input
              id="builder-pull-slider"
              type="range"
              min={1}
              max={maxPulls}
              value={clampedInspect}
              onChange={(e) => setInspectPull(Number(e.target.value))}
              className="w-full accent-[#1E3A8A] cursor-pointer"
            />
            <span className="font-mono tabular-nums text-xs font-semibold text-[#1C1917] w-14 text-right">
              {clampedInspect} 次
            </span>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white border border-[#E5DFD3] p-5 md:p-6">
          <div className="pb-3 mb-3 border-b border-[#ECE7DD] flex items-baseline justify-between">
            <h4 className="text-base font-semibold text-[#1C1917]">第 {clampedInspect} 次实时读数</h4>
            <span className="text-xs text-[#78716C]">
              {mode === 'up_cdf' ? '累计出货率' : '瞬时概率'}
            </span>
          </div>

          <div className="divide-y divide-[#ECE7DD]">
            {seriesData
              .slice()
              .sort((a, b) => (b.values[clampedInspect - 1] ?? 0) - (a.values[clampedInspect - 1] ?? 0))
              .map(({ game, color, values }) => {
                const prob = (values[clampedInspect - 1] ?? 0) * 100;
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
                          {game.name}
                        </span>
                      </div>
                      <div className="text-xs text-[#78716C] mt-0.5 truncate">
                        {game.unitBaseRatePct}% · {game.skinModelType}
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
            注：建造系游戏前段曲线极具欺骗性——《战舰少女R》(10.39%)与《少女前线》(3%)靠高出率加全免费资源即可全图鉴，而《尘白禁区》(0.1%基础+100抽不歪)则是把角色抽卡变成变相明码直购，让位于皮肤消费。
          </p>
        </div>
      </div>
    </section>
  );
};

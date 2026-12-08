import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import { BuilderSkinSection } from './components/BuilderSkinSection';
import { DdaMechanicsSection } from './components/DdaMechanicsSection';
import { EraTimelineSection } from './components/EraTimelineSection';
import { FemaleOrientedSection } from './components/FemaleOrientedSection';
import { GameDossierModal } from './components/GameDossierModal';
import { IdolLineageSection } from './components/IdolLineageSection';
import { PanoramaCompareSection } from './components/PanoramaCompareSection';
import { ProbabilityCurveLab } from './components/ProbabilityCurveLab';
import { RmbCostMatrix } from './components/RmbCostMatrix';
import { TrendSynthesisSection } from './components/TrendSynthesisSection';
import { GachaGame } from './data/gachaData';
import { downloadHandbookHtml } from './utils/exportHandbookHtml';

type PageTab = 'handbook' | 'dda' | 'female' | 'idol' | 'builder' | 'panorama';

export default function App() {
  const [activeTab, setActiveTab] = useState<PageTab>('handbook');
  const [selectedGame, setSelectedGame] = useState<GachaGame | null>(null);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const handleExportHtml = () => {
    downloadHandbookHtml();
    setExportNotice('已生成并下载独立 HTML 资料手册（含全部六卷演进史与专题对比表，支持离线阅读与打印）');
    window.setTimeout(() => setExportNotice(null), 4000);
  };

  const handleJumpToSection = (sectionId: string) => {
    if (activeTab !== 'handbook') {
      setActiveTab('handbook');
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 30);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenDdaTab = () => {
    setActiveTab('dda');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenFemaleTab = () => {
    setActiveTab('female');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenIdolTab = () => {
    setActiveTab('idol');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBuilderTab = () => {
    setActiveTab('builder');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenPanoramaTab = () => {
    setActiveTab('panorama');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1C1917]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#F7F4EE]/95 backdrop-blur-xs border-b border-[#E5DFD3] no-print">
        <div className="max-w-[1200px] mx-auto px-6 h-14 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="text-lg font-serif font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            二游抽卡演进手册
          </a>

          <nav
            aria-label="手册章节导航"
            className="hidden lg:flex items-center gap-3 xl:gap-4 text-xs xl:text-[13px] font-medium text-[#57534E]"
          >
            <button
              type="button"
              onClick={() => handleJumpToSection('eras')}
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              阶段
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('milestones')}
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              机制
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('curves')}
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              曲线
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('cost-matrix')}
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              总表
            </button>
            <button
              type="button"
              onClick={() => handleJumpToSection('trends')}
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              趋势
            </button>
            <button
              type="button"
              onClick={handleOpenDdaTab}
              className={`hover:text-[#9A3412] underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'dda' ? 'text-[#9A3412] underline font-semibold' : 'hover:underline'
              }`}
            >
              DDA与锁卡
            </button>
            <button
              type="button"
              onClick={handleOpenFemaleTab}
              className={`hover:text-[#1E3A8A] underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'female' ? 'text-[#1E3A8A] underline font-semibold' : 'hover:underline'
              }`}
            >
              女性向
            </button>
            <button
              type="button"
              onClick={handleOpenIdolTab}
              className={`hover:text-[#14532D] underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'idol' ? 'text-[#14532D] underline font-semibold' : 'hover:underline'
              }`}
            >
              偶像音游
            </button>
            <button
              type="button"
              onClick={handleOpenBuilderTab}
              className={`hover:text-[#9A3412] underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'builder' ? 'text-[#9A3412] underline font-semibold' : 'hover:underline'
              }`}
            >
              建造皮肤
            </button>
            <button
              type="button"
              onClick={handleOpenPanoramaTab}
              className={`hover:text-[#6D28D9] underline-offset-4 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'panorama' ? 'text-[#6D28D9] underline font-semibold' : 'hover:underline'
              }`}
            >
              模式大对比
            </button>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={handleExportHtml}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#1C1917] rounded-md hover:bg-[#292524] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              导出 HTML 手册
            </button>
          </div>
        </div>
      </header>

      {/* Non-intrusive Export Feedback Ribbon */}
      {exportNotice && (
        <div className="bg-[#1E3A8A] text-white text-xs py-2 px-6 text-center no-print">
          {exportNotice}
        </div>
      )}

      <main id="top" className="max-w-[1200px] mx-auto px-6">
        {/* Volume Page Switcher (Desktop + Mobile) */}
        <div className="pt-6 border-b border-[#E5DFD3] flex flex-wrap items-center gap-2 sm:gap-6 no-print">
          <button
            type="button"
            onClick={() => setActiveTab('handbook')}
            className={`pb-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'handbook'
                ? 'border-[#1C1917] text-[#1C1917] font-semibold'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            第一卷 · 二游抽卡机制演进全史 (2014–2026)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dda')}
            className={`pb-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'dda'
                ? 'border-[#9A3412] text-[#9A3412] font-semibold'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            第二卷 · 专题：DDA 动态难度、EOMM 匹配与锁卡机制
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('female')}
            className={`pb-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'female'
                ? 'border-[#1E3A8A] text-[#1E3A8A] font-semibold'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            第三卷 · 专题：广义女性向二游抽卡演进与对比
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('idol')}
            className={`pb-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'idol'
                ? 'border-[#14532D] text-[#14532D] font-semibold'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            第四卷 · 专题：日系偶像音游与育成天井系
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('builder')}
            className={`pb-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'builder'
                ? 'border-[#9A3412] text-[#9A3412] font-semibold'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            第五卷 · 专题：建造制与皮肤外观变现系
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('panorama')}
            className={`pb-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'panorama'
                ? 'border-[#6D28D9] text-[#6D28D9] font-semibold'
                : 'border-transparent text-[#78716C] hover:text-[#1C1917]'
            }`}
          >
            第六卷 · 横向大对比：四大商业模式 × 三时期代表作
          </button>
        </div>

        {activeTab === 'handbook' ? (
          <>
            {/* Archival Editorial Masthead Hero */}
            <section className="pt-10 pb-14 border-b border-[#1C1917]">
              <div className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-4">
                二次元与养成抽卡商业化研究文献 · 2014 – 2026 · 资料手册第 1 版
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                <div className="lg:col-span-8">
                  <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-semibold text-[#1C1917] leading-[1.2] tracking-tight">
                    从《魔灵召唤》《阴阳师》到《蓝色星原》：抽卡概率、保底机制与人民币定价演进全史
                  </h1>
                </div>
                <div className="lg:col-span-4">
                  <p className="text-[15px] text-[#44403C] leading-relaxed">
                    系统梳理四个历史阶段、十三款代表作的软硬保底模型、零氪周/月免费产出、卡池排期与进常驻规则，以及抽数期望与多情境人民币成本。
                  </p>
                </div>
              </div>

          {/* 4-Column Landmark Summary Strip below Hero */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10 pt-8 border-t border-[#E5DFD3]">
            <div>
              <div className="text-xs text-[#78716C]">时间跨度与阶段划分</div>
              <div className="text-2xl font-semibold font-mono tabular-nums text-[#1C1917] mt-1">
                4 阶段 · 12 年
              </div>
              <div className="text-xs text-[#57534E] mt-1">2014.06 魔灵召唤 → 2026 蓝色星原</div>
            </div>

            <div>
              <div className="text-xs text-[#78716C]">常规 648 单抽定价锚点</div>
              <div className="text-2xl font-semibold font-mono tabular-nums text-[#1C1917] mt-1">
                ¥10 → ¥22.4 → ¥12.83
              </div>
              <div className="text-xs text-[#57534E] mt-1">160代币/抽成为工业稳态基准</div>
            </div>

            <div>
              <div className="text-xs text-[#78716C]">单 UP 角色期望抽数变化</div>
              <div className="text-2xl font-semibold font-mono tabular-nums text-[#1E3A8A] mt-1">
                145 抽 → 93.5 → 55 抽
              </div>
              <div className="text-xs text-[#57534E] mt-1">100%不歪取消50%小保底损耗</div>
            </div>

            <div>
              <div className="text-xs text-[#78716C]">0+1 毕业常规直充成本</div>
              <div className="text-2xl font-semibold font-mono tabular-nums text-[#9A3412] mt-1">
                ¥2,232 → ¥1,321
              </div>
              <div className="text-xs text-[#57534E] mt-1">对比标准米池高峰降幅超 40%</div>
            </div>
          </div>
        </section>

        {/* Section 01: Four Historical Eras & Representative Games */}
        <EraTimelineSection onSelectGame={setSelectedGame} />

        {/* Section 02: Structural Mechanism Innovations Matrix */}
        <section id="milestones" className="py-16 border-b border-[#E5DFD3]">
          <div className="mb-8">
            <p className="text-xs tracking-[0.14em] uppercase text-[#57534E] mb-2">
              02 · 核心机制革新对照图谱
            </p>
            <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1917]">
              决定行业走向的六次关键机制跃迁
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#E5DFD3] p-6">
              <div className="text-xs font-mono tabular-nums text-[#9A3412] mb-1.5">
                2014–2017 · 第一阶段
              </div>
              <h3 className="text-base font-semibold text-[#1C1917] mb-2">
                无保底母版与百抽不歪雏形
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed">
                《魔灵召唤》开创“三系+光暗、刷本符文与恶魔怪”的原型（直接被《阴阳师》沿用）；《崩坏3》率先打破黑盒推出“100抽不歪且继承”；《碧蓝航线》则验证皮肤外观变现。
              </p>
            </div>

            <div className="bg-white border border-[#E5DFD3] p-6">
              <div className="text-xs font-mono tabular-nums text-[#9A3412] mb-1.5">
                2019 · 第二阶段
              </div>
              <h3 className="text-base font-semibold text-[#1C1917] mb-2">
                线性软保底函数普及
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed">
                《明日方舟》实装“前50抽2%，51抽起每抽+2%”递增算法，把6星单金期望压低至34.6抽；《战双帕弥什》同年底落地“60抽100%不歪+双轨池”。
              </p>
            </div>

            <div className="bg-white border border-[#E5DFD3] p-6">
              <div className="text-xs font-mono tabular-nums text-[#9A3412] mb-1.5">
                2020 · 第三阶段
              </div>
              <h3 className="text-base font-semibold text-[#1C1917] mb-2">
                “标准米池”与12.83元锚定
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed">
                《原神》以0.6%基础率、74抽+6%陡坡、90抽50%小保底及180抽大保底确立全球3D二游通用模具，并将648常规单抽锚定在12.83元。
              </p>
            </div>

            <div className="bg-white border border-[#E5DFD3] p-6">
              <div className="text-xs font-mono tabular-nums text-[#9A3412] mb-1.5">
                2023–2024 · 过渡与破壁
              </div>
              <h3 className="text-base font-semibold text-[#1C1917] mb-2">
                武器池从双歪到100%不歪
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed">
                《星铁》将武器池改为75%单UP光锥；《鸣潮》进一步落地“80抽武器池100%不歪”及副产物兑换2命座，彻底击穿武器定轨连歪的行业旧规。
              </p>
            </div>

            <div className="bg-white border border-[#E5DFD3] p-6">
              <div className="text-xs font-mono tabular-nums text-[#9A3412] mb-1.5">
                2024–2026 · 第四阶段
              </div>
              <h3 className="text-base font-semibold text-[#1C1917] mb-2">
                角色池“100%不歪”浪潮
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed">
                从《尘白禁区》双池改革到2026年《异环》棋盘不歪、《蓝色星原》90抽全不歪，厂商主动放弃50%歪常驻溢价，将单UP期望拉回53–55抽。
              </p>
            </div>

            <div className="bg-white border border-[#E5DFD3] p-6">
              <div className="text-xs font-mono tabular-nums text-[#9A3412] mb-1.5">
                2026 · 前沿探索
              </div>
              <h3 className="text-base font-semibold text-[#1C1917] mb-2">
                截断井与非核心养成剥离
              </h3>
              <p className="text-sm text-[#44403C] leading-relaxed">
                《明日方舟：终末地》尝试“120抽单池硬截断+武库联动”；《蓝色星原：旅谣》则将奇波宠物系统移出卡池改为大世界捕捉，实现三重减负。
              </p>
            </div>
          </div>
        </section>

        {/* Section 03: Interactive Probability Curve Lab */}
        <ProbabilityCurveLab />

        {/* Section 04: RMB Exchange Matrix & Budget Simulator */}
        <RmbCostMatrix onSelectGame={setSelectedGame} />

        {/* Section 05: Trends & Summary */}
        <TrendSynthesisSection />
          </>
        ) : activeTab === 'dda' ? (
          <DdaMechanicsSection />
        ) : activeTab === 'female' ? (
          <FemaleOrientedSection />
        ) : activeTab === 'idol' ? (
          <IdolLineageSection />
        ) : activeTab === 'builder' ? (
          <BuilderSkinSection />
        ) : (
          <PanoramaCompareSection />
        )}
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-[#E5DFD3] bg-[#FBF9F5] py-10 mt-8">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="text-xs text-[#57534E] leading-relaxed max-w-2xl">
            <strong className="text-[#1C1917]">资料说明：</strong>
            本手册中单抽人民币默认以常规 648 元直充档位（含常驻附赠代币，不含首充双倍与月卡折算）为统一对比口径；部分老游戏（如《阴阳师》《FGO》《崩坏3》）在不同历史版本曾调整过保底与概率，表中优先标注现行稳态规则并注明早期差异。
          </div>

          <div className="flex items-center gap-3 shrink-0 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1C1917] bg-white border border-[#D6CEBE] rounded-md hover:border-[#1C1917] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              打印 / 另存 PDF
            </button>
            <button
              type="button"
              onClick={handleExportHtml}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-[#1E3A8A] rounded-md hover:bg-[#1E40AF] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              下载离线 HTML
            </button>
          </div>
        </div>
      </footer>

      {/* Detailed Game Dossier Modal */}
      <GameDossierModal game={selectedGame} onClose={() => setSelectedGame(null)} />
    </div>
  );
}

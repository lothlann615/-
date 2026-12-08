import React, { useState } from 'react';
import { ONMYOJI_HIDDEN_RULES } from '../data/gachaData';

type DdaCaseId = 're4' | 'l4d' | 'eomm' | 'fuxi' | 'gacha_pity';

interface DdaCaseDetail {
  id: DdaCaseId;
  tabLabel: string;
  eraTag: string;
  title: string;
  targetFunction: string;
  visibility: string;
  telemetryInputs: string;
  actuatorOutputs: string;
  trustBoundary: string;
  mechanismDetail: string;
}

const DDA_CASES: DdaCaseDetail[] = [
  {
    id: 're4',
    tabLabel: '单机 Rank（生化4）',
    eraTag: '2005 · 单机规则型 DDA',
    title: '《生化危机 4》隐藏 Rank 评分闭环',
    targetFunction: '维持玩家处于“随时可能弹尽粮绝但刚好翻盘”的心流窄带',
    visibility: '完全隐藏（不向玩家展示 Rank 数值）',
    telemetryInputs: '爆头率、近战体术触发、受击失血量、死亡与 Continue 次数',
    actuatorOutputs: '敌人攻击欲望/伤害系数、同屏怪物数量、木桶掉落绿草与对应缺口弹药的权重',
    trustBoundary: '无付费/竞技利害冲突，隐形干预反而放大了生存恐怖的戏剧张力',
    mechanismDetail:
      '当玩家连续无伤爆头推进时，后台 Rank 升至高档位，敌人动作更快且精英抗性提升；一旦连续吃伤害或死亡重开，Rank 迅速下调，木桶爆出急需手枪子弹或绿草药的概率显著向玩家倾斜。',
  },
  {
    id: 'l4d',
    tabLabel: 'AI 导演（求生之路）',
    eraTag: '2008 · 节奏剪辑型 DDA',
    title: '《求生之路》AI Director 宏观节奏调控',
    targetFunction: '制造波浪式“高压爆发 → 喘息恢复”体验曲线，防止持续疲劳或冷场',
    visibility: '完全隐藏（无固定刷怪剧本）',
    telemetryInputs: '4 人小队平均血量、倒地人数、弹药存量、推进速度与阵型分散度',
    actuatorOutputs: '特感（Hunter/Smoker）刷新间隔、尸潮（Mob）触发时机、安全屋沿途医疗包投放量',
    trustBoundary: '合作 PvE 共赢机制，AI 导演的“怜悯减负”被玩家视为紧张感来源而非欺诈',
    mechanismDetail:
      '系统不直接篡改单个僵尸的血条，而是像电影剪辑师一样控制威胁节奏：团队满状态推进太快就刷特感拆阵型；全队残血倒地时立刻切入怜悯状态，清空前路阻力并在角落刷出救急物资。',
  },
  {
    id: 'eomm',
    tabLabel: '竞技留存（EA EOMM）',
    eraTag: '2017 · 参与度优化匹配',
    title: 'EA EOMM：以“降低流失率”替代“绝对公平匹配”',
    targetFunction: '最小化全盘玩家流失风险（Churn Risk）、最大化累计对局时长',
    visibility: '完全隐藏（玩家通常误以为仍在按 MMR/SBMM 公平匹配）',
    telemetryInputs: '近期胜负序列（如 L-L-L 连败或 W-W-W 连胜）、局内表现波动、下线间隔',
    actuatorOutputs: '组队强弱搭配、对手实力差值、连败后的高胜率“止损局 / 人机保护局”',
    trustBoundary: '高争议区：为了挽留快退游的连败玩家，算法客观上需要调高另一批玩家的翻车概率',
    mechanismDetail:
      'EA 2017 年发表的研究用真实对局样本证明：绝对公平的 50% 胜率并非留存最优解。连败 2–3 局后玩家关闭客户端的流失率骤增，因此匹配系统会动态预测心理临界点，按胜负序列编排局势而非纯粹比拼段位分。',
  },
  {
    id: 'fuxi',
    tabLabel: '深度强化学习（网易伏羲）',
    eraTag: '2020–2026 · 多目标 AI 调控',
    title: '网易伏羲体系：OptMatch / EnMatch / DL-DDA / MSDMT',
    targetFunction: '在生态约束下联合优化“长期留存 × 付费转化倾向 × 全局大盘体验”',
    visibility: '后台黑盒模型（学术论文公开方法论，线上具体阈值不透明）',
    telemetryInputs: '操作行为序列、账号活跃周期、社交关系图谱、历史充值习惯与回流间隔',
    actuatorOutputs: '多人匹配编排（EnMatch）、带约束副本动态平衡（DL-DDA）、回流福利与推荐触发',
    trustBoundary: '商业网游最大争议点：一旦流失预测与付费预测进入同一优化环，玩家极易产生“杀熟/控分”疑虑',
    mechanismDetail:
      '网易伏羲在 AAAI、KDD、IEEE CoG 等会议发表了系列研究，将传统写死的 DDA 规则升级为神经网络组合优化与深度强化学习（DRL），并利用多源多任务学习（MSDMT）同步评估账号流失概率与付费倾向。',
  },
  {
    id: 'gacha_pity',
    tabLabel: '二游抽卡（软保底 DDA）',
    eraTag: '2019–2026 · 规则公开化 DDA',
    title: '二游软保底：把“防非酋流失补偿”写成公开数学公式',
    targetFunction: '消除长尾方差引发的沉船退游，同时精确控制单角色定价锚点',
    visibility: '规则/总概率透明（第四代进化至 100% 不歪）',
    telemetryInputs: '仅绑定单卡池连续未出金/未出 UP 抽数计数器（与账号氪金画像剥离）',
    actuatorOutputs: '51抽+2%（方舟）/ 74抽+6%（米池）线性爬坡，及 80–90 抽 100% 不歪截断',
    trustBoundary: '唯一高信任形态：用可验证的固定递增函数替代后台暗箱动态调率',
    mechanismDetail:
      '数学本质上，软保底与《生化危机 4》连续受挫后提高绿草爆率完全同源——都是防流失补偿曲线。区别在于 2017 年概率公示法规与玩家大数据检验迫使厂商将它公开化、去画像化，最终催生 2026 年《蓝色星原》等“全不歪”去黑盒范式。',
  },
];

export const DdaMechanicsSection: React.FC = () => {
  const [selectedCaseId, setSelectedCaseId] = useState<DdaCaseId>('eomm');
  const activeCase = DDA_CASES.find((c) => c.id === selectedCaseId) ?? DDA_CASES[0];

  return (
    <section id="dda-deep-dive" className="py-12">
      {/* Chapter Header */}
      <div className="mb-10 pb-8 border-b border-[#E5DFD3]">
        <p className="text-xs tracking-[0.14em] uppercase text-[#9A3412] font-medium mb-2">
          第二卷 · 专题研究 · DDA 与动态留存算法演进
        </p>
        <h2 className="text-2xl md:text-3xl font-semibold text-[#1C1917] leading-tight">
          动态难度调整（DDA）、EOMM 匹配与抽卡“锁卡机制”的工程同源性
        </h2>
        <p className="text-[15px] text-[#44403C] mt-3 max-w-3xl leading-[1.8]">
          如果把单机游戏里的“动态调难度”、竞技网游里的“胜率安排”、以及《阴阳师》等抽卡二游里的“保底与权重分层”放进同一个控制论坐标系，它们本质上都在解决同一件事：如何用算法对玩家的
          <strong className="text-[#1C1917]">挫败临界点与心流曲线</strong>
          进行闭环干预。区别只在于——干预规则是透明公开写死，还是藏在黑盒里与账号留存/付费模型挂钩。
        </p>
      </div>

      {/* Part 1: Control Loop Architecture */}
      <div className="mb-12">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-5">
          <h3 className="text-xl font-semibold text-[#1C1917]">
            一、DDA 核心控制闭环：从心流理论（Flow）到现代 AI 控盘
          </h3>
          <span className="text-xs text-[#78716C]">
            由“挑战 ≈ 能力”的心流平衡出发，演化出 3 步反馈架构
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-white border border-[#E5DFD3] p-6">
            <div className="text-xs font-mono tabular-nums text-[#1E3A8A] font-semibold mb-1.5">
              STEP 01 · TELEMETRY
            </div>
            <h4 className="text-base font-semibold text-[#1C1917] mb-2">
              行为与状态采集层
            </h4>
            <p className="text-sm text-[#44403C] leading-relaxed">
              实时记录死亡频率、残血时长、爆头率、连败序列、连续未出金次数、回流间隔天数与社交活跃度，构建高维状态向量。
            </p>
          </div>

          <div className="bg-white border border-[#E5DFD3] p-6">
            <div className="text-xs font-mono tabular-nums text-[#9A3412] font-semibold mb-1.5">
              STEP 02 · EVALUATOR
            </div>
            <h4 className="text-base font-semibold text-[#1C1917] mb-2">
              受挫度与流失风险评估层
            </h4>
            <p className="text-sm text-[#44403C] leading-relaxed">
              早期采用人工设定的隐藏分（Rank）；现代网游则使用多任务神经网络同时预测“下一局退游概率（Churn）”与“后续付费倾向”。
            </p>
          </div>

          <div className="bg-white border border-[#E5DFD3] p-6">
            <div className="text-xs font-mono tabular-nums text-[#14532D] font-semibold mb-1.5">
              STEP 03 · ACTUATOR
            </div>
            <h4 className="text-base font-semibold text-[#1C1917] mb-2">
              动态参数与资源分发层
            </h4>
            <p className="text-sm text-[#44403C] leading-relaxed">
              调整敌方攻击欲望、刷怪波次、补给箱爆率、天梯匹配队友强弱，或通过软保底线性递增把玩家拉回安全体验区间。
            </p>
          </div>
        </div>
      </div>

      {/* Part 2: Interactive Case Study Explorer */}
      <div className="bg-white border border-[#E5DFD3] p-6 md:p-8 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-[#ECE7DD]">
          <div>
            <h3 className="text-lg font-semibold text-[#1C1917]">
              二、五代典型系统演化对照：从《生化4》到网易伏羲与抽卡软保底
            </h3>
            <p className="text-xs text-[#78716C] mt-1">
              点击切换不同时期代表架构，对比它们的优化目标、数据输入与玩家信任边界
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EBE6DC] rounded-lg self-start shrink-0">
            {DDA_CASES.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedCaseId(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCaseId === item.id
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {item.tabLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs font-mono text-[#9A3412] font-medium mb-1.5">
              {activeCase.eraTag}
            </div>
            <h4 className="text-xl font-semibold text-[#1C1917] mb-3">{activeCase.title}</h4>
            <p className="text-sm text-[#44403C] leading-[1.8]">{activeCase.mechanismDetail}</p>
            <div className="mt-5 p-4 bg-[#FBF9F5] border border-[#E5DFD3] text-xs text-[#44403C] leading-relaxed">
              <span className="font-semibold text-[#1C1917]">契约与信任边界：</span>
              {activeCase.trustBoundary}
            </div>
          </div>

          <div className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-[#ECE7DD] pt-5 lg:pt-0 lg:pl-8">
            <dl className="divide-y divide-[#ECE7DD] text-sm">
              <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
                <dt className="text-xs font-semibold text-[#57534E]">核心优化目标</dt>
                <dd className="sm:col-span-3 text-[#1C1917] font-medium">
                  {activeCase.targetFunction}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
                <dt className="text-xs font-semibold text-[#57534E]">规则透明度</dt>
                <dd className="sm:col-span-3 text-[#1E3A8A] font-medium">
                  {activeCase.visibility}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
                <dt className="text-xs font-semibold text-[#57534E]">状态采集输入</dt>
                <dd className="sm:col-span-3 text-[#44403C]">{activeCase.telemetryInputs}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-4 gap-2">
                <dt className="text-xs font-semibold text-[#57534E]">系统干预手段</dt>
                <dd className="sm:col-span-3 text-[#44403C]">{activeCase.actuatorOutputs}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* Part 3: SBMM vs EOMM vs NetEase Fuxi Technical Comparison Table */}
      <div className="mb-12">
        <div className="mb-5">
          <h3 className="text-xl font-semibold text-[#1C1917]">
            三、网游商业化跃迁：SBMM、EA EOMM 与网易伏羲公开论文脉络
          </h3>
          <p className="text-sm text-[#57534E] mt-1">
            从“按实力撮合对局”走向“结合流失预测与付费画像的全局优化”
          </p>
        </div>

        <div className="bg-white border border-[#E5DFD3] overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm min-w-[820px]">
            <thead>
              <tr className="border-b border-[#E5DFD3] bg-[#FBF9F5] text-xs font-semibold text-[#57534E]">
                <th className="py-3.5 px-4">技术代际 / 体系</th>
                <th className="py-3.5 px-4">代表算法 / 学术出处</th>
                <th className="py-3.5 px-4">真实优化目标</th>
                <th className="py-3.5 px-4">典型运营手段</th>
                <th className="py-3.5 px-4">玩家端感知与争议</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#ECE7DD] text-xs leading-relaxed">
              <tr>
                <td className="py-3.5 px-4 align-top font-semibold text-[#1C1917] whitespace-nowrap">
                  传统公平匹配
                  <div className="text-[11px] font-normal text-[#78716C] mt-0.5">SBMM / MMR</div>
                </td>
                <td className="py-3.5 px-4 align-top font-mono text-[#1E3A8A]">
                  Elo / Glicko / TrueSkill
                </td>
                <td className="py-3.5 px-4 align-top text-[#1C1917]">
                  让对局双方实力绝对均衡（理论胜率趋近 50%）
                </td>
                <td className="py-3.5 px-4 align-top text-[#44403C]">
                  按隐藏段位分匹配，输减分、赢加分，无视胜负连贯情绪
                </td>
                <td className="py-3.5 px-4 align-top text-[#57534E]">
                  公平感强，但高手局每把都像打决赛易疲劳，连败玩家易退坑
                </td>
              </tr>

              <tr>
                <td className="py-3.5 px-4 align-top font-semibold text-[#1C1917] whitespace-nowrap">
                  留存优化匹配
                  <div className="text-[11px] font-normal text-[#78716C] mt-0.5">EA EOMM</div>
                </td>
                <td className="py-3.5 px-4 align-top font-mono text-[#1E3A8A]">
                  EOMM (2017 WWW/Northeastern)
                </td>
                <td className="py-3.5 px-4 align-top text-[#1C1917]">
                  最大化全体玩家在线局数与总留存，容忍局部非对称对局
                </td>
                <td className="py-3.5 px-4 align-top text-[#44403C]">
                  统计 L-L-L 连败流失拐点，适时插入高胜率对局或强力队友止损
                </td>
                <td className="py-3.5 px-4 align-top text-[#57534E]">
                  高频产生“赢几把必连跪、连跪后突然大胜”的安排感与鸡肋感
                </td>
              </tr>

              <tr>
                <td className="py-3.5 px-4 align-top font-semibold text-[#1C1917] whitespace-nowrap">
                  深度 AI 控盘体系
                  <div className="text-[11px] font-normal text-[#78716C] mt-0.5">
                    网易伏羲 (Fuxi Lab)
                  </div>
                </td>
                <td className="py-3.5 px-4 align-top font-mono text-[#9A3412]">
                  OptMatch (KDD) · EnMatch (AAAI) · DL-DDA · MSDMT (IEEE CoG)
                </td>
                <td className="py-3.5 px-4 align-top text-[#1C1917]">
                  带生态约束（Gameplay Constraints）的留存与付费倾向联合优化
                </td>
                <td className="py-3.5 px-4 align-top text-[#44403C]">
                  神经网络组合优化配对、DRL 副本动态难度调节、行为+社交图谱联合预测回流与付费
                </td>
                <td className="py-3.5 px-4 align-top text-[#57534E]">
                  工程效率极高，但一旦与账号消费画像靠近，最易引发“锁卡/杀熟”信任危机
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Part 4: Synthesis with NetEase Onmyoji Lock-Card Rules & 2026 Paradigm Shift */}
      <div className="bg-[#FBF9F5] border border-[#E5DFD3] p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-4 mb-5 border-b border-[#E5DFD3]">
          <h3 className="text-lg font-semibold text-[#1C1917]">
            四、落地到《阴阳师》与网易系抽卡：制度性锁卡与灰盒权重的四重边界
          </h3>
          <span className="text-xs text-[#78716C]">
            为什么说 2024–2026 的“100%不歪池”本质上是玩家对黑盒 DDA 的反向倒逼
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
          {ONMYOJI_HIDDEN_RULES.map((rule) => (
            <div key={rule.index} className="bg-white border border-[#E5DFD3] p-5">
              <div className="text-xs font-mono tabular-nums text-[#9A3412] font-semibold mb-1">
                {rule.index} · {rule.layer}
              </div>
              <h4 className="text-base font-semibold text-[#1C1917] mb-2">{rule.title}</h4>
              <p className="text-xs text-[#44403C] leading-[1.8]">{rule.summary}</p>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-[#E5DFD3] text-xs text-[#44403C] leading-relaxed">
          <strong className="text-[#1C1917]">核心结论：</strong>
          单机 DDA 在隐藏状态下也能收获好评，是因为玩家只付一次买断费，不存在“算法针对我多掏钱”的博弈；而抽卡与长线养成网游一旦涉及真实人民币消耗，任何不透明的“动态权重 / 回流倾斜 / 社交卡点”都会被视为对契约公平性的背叛。因此第一卷所记录的十年演进——从无保底黑盒到线性软保底、再到 2026 年《蓝色星原》的 90 抽全不歪——本质上就是
          <strong className="text-[#1E3A8A]">把不可验证的后台灰盒 DDA，一步步改造成写死在明面数学公式里的零方差确定性</strong>。
        </div>
      </div>
    </section>
  );
};

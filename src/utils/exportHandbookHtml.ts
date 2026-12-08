import { ERAS, GACHA_GAMES, ONMYOJI_HIDDEN_RULES } from '../data/gachaData';
import {
  FEMALE_CORE_DIFFERENCES,
  FEMALE_ERAS,
  FEMALE_GACHA_GAMES,
} from '../data/femaleGachaData';
import {
  IDOL_CORE_DIFFERENCES,
  IDOL_ERAS,
  IDOL_GACHA_GAMES,
} from '../data/idolGachaData';
import {
  BUILDER_CORE_DIFFERENCES,
  BUILDER_ERAS,
  BUILDER_GACHA_GAMES,
} from '../data/builderGachaData';
import {
  HISTORICAL_PERIODS,
  MONETIZATION_CATEGORIES,
  PANORAMA_CROSS_INSIGHTS,
  PANORAMA_REPRESENTATIVES,
} from '../data/panoramaData';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function generateStandaloneHandbookHtml(): string {
  const eraSections = ERAS.map((era) => {
    const eraGames = GACHA_GAMES.filter((g) => g.eraId === era.id);
    const gamesHtml = eraGames
      .map((g) => {
        const monthsToUp = (g.expectedUpCharPulls / Math.max(1, g.freePullsMonthly)).toFixed(2);
        const variantsHtml =
          g.subVariants && g.subVariants.length > 0
            ? `
        <div class="variants-box">
          <h4>历史版本演变 / 不同玩家身份口径对照</h4>
          <table>
            <thead>
              <tr>
                <th>时期 / 身份口径</th>
                <th>基础与UP率</th>
                <th>保底与规则</th>
                <th>单UP期望与648成本</th>
              </tr>
            </thead>
            <tbody>
              ${g.subVariants
                .map(
                  (v) => `
              <tr>
                <td><strong>${escapeHtml(v.label)}</strong><br><small>${escapeHtml(v.period)}</small></td>
                <td class="num">${escapeHtml(v.baseRate)}</td>
                <td>${escapeHtml(v.pityRule)}<br><small>${escapeHtml(v.note)}</small></td>
                <td class="num"><strong>${escapeHtml(v.expectedUpPulls)}</strong><br><small>${escapeHtml(v.expectedRmb648)}</small></td>
              </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>`
            : '';

        return `
      <article class="game-card">
        <div class="game-meta">${escapeHtml(g.eraLabel)} · ${escapeHtml(g.releaseDate)} · ${escapeHtml(g.developer)} · ${escapeHtml(g.poolClassification)}</div>
        <h3>${escapeHtml(g.name)} <span class="en-name">${escapeHtml(g.englishName)}</span></h3>
        <div class="version-note">主测算口径：${escapeHtml(g.versionNote)}</div>
        <div class="stat-grid">
          <div class="stat-cell">
            <span class="stat-label">最高稀有度 / 基础概率</span>
            <span class="stat-val">${escapeHtml(g.rarityLabel)} · ${g.baseRatePct}%（综合 ${g.consolidatedRatePct}%）</span>
          </div>
          <div class="stat-cell">
            <span class="stat-label">保底类型 / 硬保底</span>
            <span class="stat-val">${escapeHtml(g.pityType)} · ${g.hardPityPulls ? `${g.hardPityPulls}抽` : '早期无硬保底'}</span>
          </div>
          <div class="stat-cell">
            <span class="stat-label">单UP期望 / 0+1期望</span>
            <span class="stat-val">${g.expectedUpCharPulls}抽 / ${g.expectedZeroPlusOnePulls}抽</span>
          </div>
          <div class="stat-cell">
            <span class="stat-label">零氪免费产出（周/月）</span>
            <span class="stat-val">${g.freePullsWeekly}抽/周 · ${g.freePullsMonthly}抽/月（约${monthsToUp}月攒1UP）</span>
          </div>
          <div class="stat-cell">
            <span class="stat-label">叠卡机制 / 满配上限</span>
            <span class="stat-val">最高 ${g.maxTotalCopies} 张 · ${escapeHtml(g.dupeMechanism)}</span>
          </div>
          <div class="stat-cell">
            <span class="stat-label">单UP / 0+1期望成本（648档）</span>
            <span class="stat-val">¥${g.expectedUpRmb648.toLocaleString()} / ¥${g.expected01Rmb648.toLocaleString()}</span>
          </div>
        </div>
        <dl class="detail-list">
          <div><dt>软保底规则</dt><dd>${escapeHtml(g.softPityRule)}</dd></div>
          <div><dt>UP与继承</dt><dd>${escapeHtml(g.upMechanism)}（${escapeHtml(g.carryOverNote)}）</dd></div>
          <div><dt>武器/装备池</dt><dd>${escapeHtml(g.weaponPoolSummary)}</dd></div>
          <div><dt>叠卡与满配</dt><dd>${escapeHtml(g.dupeSummary)}</dd></div>
          <div><dt>免费产出构成</dt><dd>${escapeHtml(g.freeIncomeSummary)}${g.monthlyPassBonusPulls > 0 ? `（小月卡额外 +${g.monthlyPassBonusPulls}抽/月）` : '（无传统月卡）'}</dd></div>
          <div><dt>卡池开放频率</dt><dd>${escapeHtml(g.bannerCycle)} · ${escapeHtml(g.newCharPace)}</dd></div>
          <div><dt>限定频率</dt><dd>${escapeHtml(g.limitedFrequency)}</dd></div>
          <div><dt>进常驻规则</dt><dd>${escapeHtml(g.standardEntryRule)}</dd></div>
          <div><dt>机制定位</dt><dd>${escapeHtml(g.historicalRole)}</dd></div>
        </dl>
        ${variantsHtml}
        <ul class="highlights">
          ${g.mechanismHighlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
        </ul>
      </article>
    `;
      })
      .join('');

    const onmyojiRulesHtml =
      era.id === 'era1'
        ? `
      <div class="innovation-box" style="margin-top: 20px;">
        <h4>延伸解析：《阴阳师》抽卡“潜规则”与网易系权重/锁卡机制边界</h4>
        <ul>
          ${ONMYOJI_HIDDEN_RULES.map(
            (r) =>
              `<li><strong>${escapeHtml(r.index)} · ${escapeHtml(r.layer)}｜${escapeHtml(r.title)}：</strong>${escapeHtml(r.summary)}</li>`
          ).join('')}
        </ul>
      </div>`
        : '';

    return `
    <section id="${era.id}" class="era-section">
      <div class="era-kicker">${escapeHtml(era.indexLabel)} · ${escapeHtml(era.years)}</div>
      <h2>${escapeHtml(era.title)}</h2>
      <p class="era-subtitle">${escapeHtml(era.subtitle)} — 主导模型：${escapeHtml(era.dominantModel)}</p>
      <p class="era-summary">${escapeHtml(era.summary)}</p>
      <div class="innovation-box">
        <h4>阶段核心革新与商业逻辑演进</h4>
        <ul>
          ${era.keyInnovations.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
        <p class="pain-solved"><strong>解决的痛点与历史影响：</strong>${escapeHtml(era.painPointsSolved)}</p>
      </div>
      <div class="games-grid">
        ${gamesHtml}
      </div>
      ${onmyojiRulesHtml}
    </section>
  `;
  }).join('');

  const rateTableRows = GACHA_GAMES.map((g) => {
    const direct01 = Math.round(g.expectedZeroPlusOnePulls * g.rmbPerPullDirect);
    const first01 = Math.round(g.expectedZeroPlusOnePulls * g.rmbPerPullFirst648);
    const passGap =
      (g.monthlyPassBonusPulls > 0 ? 30 : 0) +
      Math.round(
        Math.max(0, g.expectedZeroPlusOnePulls - g.freePullsMonthly - g.monthlyPassBonusPulls) *
          g.rmbPerPull648
      );
    return `
    <tr>
      <td><strong>${escapeHtml(g.name)}</strong><br><small>${escapeHtml(g.releaseDate)} · ${escapeHtml(g.versionNote)}</small></td>
      <td class="num">${g.baseRatePct}%<br><small>综合 ${g.consolidatedRatePct}%</small></td>
      <td>${escapeHtml(g.pityType)}<br><small>${g.hardPityPulls ? `硬保底 ${g.hardPityPulls}抽` : '早期无上限'}</small></td>
      <td>${g.hasWeaponPool ? escapeHtml(g.weaponUpRate) : '无武器池'}</td>
      <td class="num">${g.expectedSingleGoldPulls} / ${g.expectedUpCharPulls} / ${g.expectedZeroPlusOnePulls}</td>
      <td class="num">¥${g.rmbPerPull648.toFixed(2)}<br><small>直充 ¥${g.rmbPerPullDirect.toFixed(0)} / 首充 ¥${g.rmbPerPullFirst648.toFixed(2)}</small></td>
      <td class="num"><strong>¥${g.expected01Rmb648.toLocaleString()}</strong><br><small>直充 ¥${direct01.toLocaleString()} · 首充 ¥${first01.toLocaleString()} · 月卡补差 ¥${passGap.toLocaleString()}</small></td>
    </tr>
  `;
  }).join('');

  const incomeTableRows = GACHA_GAMES.map((g) => {
    const monthsToUp = (g.expectedUpCharPulls / Math.max(1, g.freePullsMonthly)).toFixed(2);
    const cycleFree = Math.round((g.freePullsMonthly * g.bannerCycleDays) / 30);
    const totalMaxPulls = g.expectedMaxCharPulls + g.expectedMaxWeaponPulls;
    const maxCharRmb648 = Math.round(g.expectedMaxCharPulls * g.rmbPerPull648);
    const maxTotalRmb648 = Math.round(totalMaxPulls * g.rmbPerPull648);
    return `
    <tr>
      <td><strong>${escapeHtml(g.name)}</strong><br><small>${escapeHtml(g.releaseDate)} · ${escapeHtml(g.versionNote)}</small></td>
      <td class="num"><strong>${g.freePullsMonthly} 抽/月</strong><br><small>${g.freePullsWeekly} 抽/周</small></td>
      <td class="num">${g.monthlyPassBonusPulls > 0 ? `+${g.monthlyPassBonusPulls} 抽/月` : '无月卡'}<br><small>攒1UP需 ${monthsToUp} 月</small></td>
      <td><strong>${escapeHtml(g.maxDupeSpecLabel)}</strong><br><small>${totalMaxPulls}抽 · 常规648约 ¥${maxTotalRmb648.toLocaleString()}${g.expectedMaxWeaponPulls > 0 ? `（仅角色 ¥${maxCharRmb648.toLocaleString()}）` : ''}</small></td>
      <td>${escapeHtml(g.bannerCycle)}<br><small>${escapeHtml(g.newCharPace)} · ${escapeHtml(g.bannerCycleShortLabel)}产约${cycleFree}抽</small></td>
      <td><strong>${escapeHtml(g.poolClassification)}</strong><br><small>${escapeHtml(g.limitedFrequency)}</small></td>
      <td>${escapeHtml(g.standardEntryRule)}</td>
    </tr>
  `;
  }).join('');

  const femaleCostRows = FEMALE_GACHA_GAMES.map((g) => {
    const targetPackRmb = Math.round(g.expectedTargetPulls * g.rmbPerPullPack);
    const target648Rmb = Math.round(g.expectedTargetPulls * g.rmbPerPull648);
    const fullPackRmb = Math.round(g.expectedFullBuildPulls * g.rmbPerPullPack);
    return `
    <tr>
      <td><strong>${escapeHtml(g.name)}</strong><br><small>${escapeHtml(g.releaseDate)} · ${escapeHtml(g.genreLabel)}</small></td>
      <td class="num">${escapeHtml(g.rarityLabel)} ${g.baseRatePct}%<br><small>综合 ${g.consolidatedRatePct}%</small></td>
      <td>${escapeHtml(g.pityType)}</td>
      <td class="num">金 ${g.expectedSingleGoldPulls} / <strong>${g.expectedTargetPulls} 抽</strong><br><small>${escapeHtml(g.targetLabel)} · 满配 ${g.expectedFullBuildPulls}抽</small></td>
      <td class="num"><strong>¥${g.rmbPerPullPack.toFixed(1)}</strong> (礼包) / ¥${g.rmbPerPull648.toFixed(1)} (648)<br><small>直充原价 ¥${g.rmbPerPullDirect.toFixed(0)}/抽</small></td>
      <td class="num"><strong>¥${targetPackRmb.toLocaleString()}</strong> (礼包)<br><small>648档 ¥${target648Rmb.toLocaleString()} · 满配礼包 ¥${fullPackRmb.toLocaleString()}</small></td>
    </tr>
  `;
  }).join('');

  const femaleCycleRows = FEMALE_GACHA_GAMES.map((g) => {
    const cycleIncome = Math.round((g.freePullsMonthly * g.bannerCycleDays) / 30);
    const oshiIncome = Math.round((g.freePullsMonthly * g.oshiCycleDays) / 30);
    const monthsToTarget = (g.expectedTargetPulls / Math.max(1, g.freePullsMonthly)).toFixed(1);
    return `
    <tr>
      <td><strong>${escapeHtml(g.name)}</strong><br><small>${escapeHtml(g.genreLabel)}</small></td>
      <td class="num"><strong>${g.freePullsMonthly} 抽/月</strong><br><small>${g.freePullsWeekly} 抽/周 · 月卡+${g.monthlyPassBonusPulls}抽</small></td>
      <td>${escapeHtml(g.bannerCycleLabel)}<br><small>${g.bannerCycleDays}天全服≈${cycleIncome}抽 · 攒1目标需${monthsToTarget}月</small></td>
      <td><strong>约 ${g.oshiCycleDays} 天</strong><br><small>${escapeHtml(g.oshiCycleLabel)} · 单推期零氪≈${oshiIncome}抽</small></td>
      <td><strong>${escapeHtml(g.limitedType)}</strong><br><small>${escapeHtml(g.standardEntryRule)}</small></td>
    </tr>
  `;
  }).join('');

  const idolCostRows = IDOL_GACHA_GAMES.map((g) => {
    const upReg = Math.round(g.expectedTargetPulls * g.rmbPerPullRegular);
    const sparkReg = g.sparkPulls ? Math.round(g.sparkPulls * g.rmbPerPullRegular) : null;
    const fullReg = Math.round(g.expectedFullBuildPulls * g.rmbPerPullRegular);
    return `
    <tr>
      <td><strong>${escapeHtml(g.name)}</strong><br><small>${escapeHtml(g.releaseDate)} · ${escapeHtml(g.genreLabel)}</small></td>
      <td class="num">总 ${g.baseRatePct}%${g.fesRatePct ? ` (Fes ${g.fesRatePct}%)` : ''}<br><small>单UP仅 ${g.singleUpRatePct}%</small></td>
      <td>${escapeHtml(g.pityType)}<br><small>${escapeHtml(g.ticketCurrency)}</small></td>
      <td class="num">金 ${g.expectedSingleGoldPulls} / <strong>${g.expectedTargetPulls} 抽</strong><br><small>${g.sparkPulls ? `${g.sparkPulls}井` : '早期无井'} · 满配 ${g.expectedFullBuildPulls}抽</small></td>
      <td class="num">常规 ¥${g.rmbPerPullRegular.toFixed(1)}<br><small>有偿每日 ¥${g.rmbPerPullPaidDaily.toFixed(1)} · 福袋 ¥${g.rmbPerPullBag.toFixed(1)}</small></td>
      <td class="num"><strong>¥${upReg.toLocaleString()}</strong>${sparkReg ? ` (吃井 ¥${sparkReg.toLocaleString()})` : ''}<br><small>满破/4破 ¥${fullReg.toLocaleString()}</small></td>
    </tr>
  `;
  }).join('');

  const idolCycleRows = IDOL_GACHA_GAMES.map((g) => {
    const sparkCount = g.sparkPulls ?? g.expectedTargetPulls;
    const cycleIncome = Math.round((g.freePullsMonthly * g.bannerCycleDays) / 30);
    const oshiIncome = Math.round((g.freePullsMonthly * g.oshiCycleDays) / 30);
    const monthsSpark = (sparkCount / Math.max(1, g.freePullsMonthly)).toFixed(1);
    return `
    <tr>
      <td><strong>${escapeHtml(g.name)}</strong><br><small>${escapeHtml(g.genreLabel)}</small></td>
      <td class="num"><strong>${g.freePullsMonthly} 抽/月</strong><br><small>${g.freePullsWeekly} 抽/周 · 月卡+${g.monthlyPassBonusPulls}抽</small></td>
      <td>${escapeHtml(g.bannerCycleLabel)}<br><small>${g.bannerCycleDays}天期零氪≈${cycleIncome}抽 · 攒1井需${monthsSpark}月</small></td>
      <td><strong>约 ${g.oshiCycleDays} 天</strong><br><small>${escapeHtml(g.oshiCycleLabel)} · 单推期零氪≈${oshiIncome}抽</small></td>
      <td><strong>${escapeHtml(g.limitedType)}</strong><br><small>${escapeHtml(g.standardEntryRule)}</small></td>
    </tr>
  `;
  }).join('');

  const builderCostRows = BUILDER_GACHA_GAMES.map((g) => {
    return `
    <tr>
      <td><strong>${escapeHtml(g.name)}</strong><br><small>${escapeHtml(g.releaseDate)} · ${escapeHtml(g.genreLabel)}</small></td>
      <td class="num">${g.unitBaseRatePct}% · 期望 ${g.expectedUnitPulls}次<br><small>${escapeHtml(g.f2pFullDexDifficulty)}</small></td>
      <td><strong>${escapeHtml(g.skinModelType)}</strong><br><small>${escapeHtml(g.skinPriceRangeLabel)}</small></td>
      <td class="num">${g.topSkinRmb > 0 ? `常态 ¥${g.normalSkinRmb} / <strong>顶配 ¥${g.topSkinRmb}</strong>` : '换装免费（卖船坞/婚戒）'}</td>
      <td class="num"><strong>¥${g.annualLightSpendRmb.toLocaleString()}</strong> (微氪)<br><small>收藏党 ¥${g.annualCollectorRmb.toLocaleString()}/年</small></td>
    </tr>
  `;
  }).join('');

  const builderCycleRows = BUILDER_GACHA_GAMES.map((g) => {
    return `
    <tr>
      <td><strong>${escapeHtml(g.name)}</strong><br><small>${escapeHtml(g.genreLabel)}</small></td>
      <td class="num"><strong>约 ${g.freePullsMonthlyNumeric} 次/月</strong><br><small>${escapeHtml(g.freePullsMonthlyLabel)}</small></td>
      <td>${escapeHtml(g.dockOrSlotCostNote)}</td>
      <td>${escapeHtml(g.bannerCycleLabel)}<br><small>${escapeHtml(g.standardEntryRule)}</small></td>
      <td>${escapeHtml(g.skinReissueRule)}</td>
    </tr>
  `;
  }).join('');

  const panoramaRows = PANORAMA_REPRESENTATIVES.map((g) => {
    const cat = MONETIZATION_CATEGORIES.find((c) => c.id === g.category);
    const period = HISTORICAL_PERIODS.find((p) => p.id === g.period);
    return `
    <tr>
      <td><strong>${escapeHtml(cat?.shortTitle ?? '')}</strong><br><small>${escapeHtml(period?.years ?? '')} · ${escapeHtml(period?.label ?? '')}</small></td>
      <td><strong>${escapeHtml(g.name)}</strong><br><small>${escapeHtml(g.releaseDate)} · ${escapeHtml(g.developer)}</small></td>
      <td>${escapeHtml(g.baseRateSummary)}<br><small>${escapeHtml(g.pitySummary)}</small></td>
      <td class="num">${escapeHtml(g.targetExperienceLabel)}<br><small>期望 <strong>${g.expectedPullsForCore} 抽</strong> · 硬封顶 ${g.hardCapPulls ? `${g.hardCapPulls} 抽` : '无硬上限'}</small></td>
      <td class="num">常规 <strong>¥${g.coreTargetRmbStandard.toLocaleString()}</strong><br><small>礼包/直售 <strong>¥${g.coreTargetRmbOptimal.toLocaleString()}</strong></small></td>
      <td class="num">月攒 ${g.freePullsMonthly} 抽 (${g.f2pMonthsToCore === 0 ? '零氪可齐' : `约${g.f2pMonthsToCore.toFixed(1)}月`})<br><small>主流年化 ¥${g.annualMainstreamRmb.toLocaleString()} / 满配 ¥${g.annualMaxCollectorRmb.toLocaleString()}</small></td>
    </tr>
  `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>二游抽卡机制演进资料手册 (2016–2026) · 从阴阳师到蓝色星原</title>
  <style>
    :root {
      --paper: #F7F4EE;
      --card: #FFFFFF;
      --ink: #1C1917;
      --muted: #57534E;
      --border: #E5DFD3;
      --accent: #1E3A8A;
      --terra: #9A3412;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 0;
      background: var(--paper);
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans SC", "Microsoft YaHei", sans-serif;
      line-height: 1.7;
    }
    .container { max-width: 1180px; margin: 0 auto; padding: 48px 24px 80px; }
    header.masthead {
      border-bottom: 2px solid var(--ink);
      padding-bottom: 28px;
      margin-bottom: 36px;
    }
    .kicker { font-size: 12px; letter-spacing: 0.14em; color: var(--muted); margin-bottom: 10px; }
    h1 {
      font-family: "Noto Serif SC", Georgia, serif;
      font-size: 36px;
      line-height: 1.25;
      margin: 0 0 14px;
    }
    .lead { font-size: 16px; color: var(--muted); max-width: 78ch; margin: 0; }
    nav.toc {
      background: var(--card);
      border: 1px solid var(--border);
      padding: 16px 20px;
      margin-bottom: 40px;
      display: flex;
      flex-wrap: wrap;
      gap: 16px 28px;
      font-size: 14px;
    }
    nav.toc a { color: var(--accent); text-decoration: none; font-weight: 600; }
    nav.toc a:hover { text-decoration: underline; }
    h2 {
      font-family: "Noto Serif SC", Georgia, serif;
      font-size: 26px;
      margin: 0 0 8px;
      padding-bottom: 10px;
      border-bottom: 1px solid var(--border);
    }
    .era-section { margin-bottom: 56px; }
    .era-kicker { font-size: 12px; color: var(--terra); font-weight: 600; letter-spacing: 0.08em; margin-bottom: 6px; }
    .era-subtitle { font-size: 15px; font-weight: 600; color: var(--ink); margin: 8px 0; }
    .era-summary { font-size: 15px; color: var(--muted); max-width: 78ch; margin: 0 0 18px; }
    .innovation-box {
      background: #FBF9F5;
      border: 1px solid var(--border);
      padding: 18px 22px;
      margin-bottom: 24px;
    }
    .innovation-box h4 { margin: 0 0 10px; font-size: 15px; color: var(--accent); }
    .innovation-box ul { margin: 0 0 10px; padding-left: 20px; font-size: 14px; }
    .pain-solved { margin: 0; font-size: 14px; color: var(--muted); }
    .games-grid { display: grid; grid-template-columns: 1fr; gap: 20px; }
    .game-card {
      background: var(--card);
      border: 1px solid var(--border);
      padding: 22px 24px;
    }
    .game-meta { font-size: 12px; color: var(--muted); margin-bottom: 4px; }
    .game-card h3 { margin: 0 0 4px; font-size: 20px; font-family: "Noto Serif SC", Georgia, serif; }
    .version-note { font-size: 12px; color: var(--accent); font-weight: 600; margin-bottom: 14px; }
    .en-name { font-size: 13px; font-weight: 400; color: var(--muted); margin-left: 8px; }
    .stat-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 12px;
      padding: 14px 0;
      border-top: 1px solid var(--border);
      border-bottom: 1px solid var(--border);
      margin-bottom: 16px;
    }
    .stat-label { display: block; font-size: 11px; color: var(--muted); }
    .stat-val { font-size: 14px; font-weight: 600; font-variant-numeric: tabular-nums; }
    .detail-list { margin: 0 0 14px; font-size: 14px; }
    .detail-list > div { display: grid; grid-template-columns: 115px 1fr; gap: 12px; padding: 6px 0; border-bottom: 1px dashed #ECE7DD; }
    .detail-list dt { font-weight: 600; color: var(--muted); }
    .detail-list dd { margin: 0; }
    .variants-box { background: #FBF9F5; border: 1px solid var(--border); padding: 14px 16px; margin-bottom: 14px; }
    .variants-box h4 { margin: 0 0 10px; font-size: 13px; color: var(--accent); }
    .variants-box table { margin-bottom: 0; font-size: 12px; }
    .highlights { margin: 0; padding-left: 18px; font-size: 13.5px; color: var(--muted); }
    table {
      width: 100%;
      border-collapse: collapse;
      background: var(--card);
      border: 1px solid var(--border);
      font-size: 13px;
      margin-bottom: 42px;
    }
    th, td { padding: 10px 12px; border-bottom: 1px solid var(--border); text-align: left; vertical-align: top; }
    th { background: #F1ECE2; font-weight: 600; font-size: 12px; }
    td.num { font-variant-numeric: tabular-nums; white-space: nowrap; }
    small { color: var(--muted); font-size: 11.5px; }
    footer {
      border-top: 1px solid var(--border);
      padding-top: 20px;
      font-size: 12.5px;
      color: var(--muted);
    }
    @media print {
      body { background: #FFF; }
      .game-card { break-inside: avoid; }
    }
  </style>
</head>
<body>
  <div class="container">
    <header class="masthead">
      <div class="kicker">二次元与养成抽卡商业化研究文献 · ARCHIVAL HANDBOOK · 2014–2026</div>
      <h1>二游抽卡机制演进资料手册：从《魔灵召唤》《阴阳师》到《蓝色星原》</h1>
      <p class="lead">本手册系统梳理2014年至2026年间十三款具有时代分水岭意义的代表作（附DDA锁卡、广义女性向及日系偶像音游/育成专题），覆盖抽卡概率模型、软硬保底规则、叠卡满配、零氪产出与多情境人民币成本。</p>
    </header>

    <nav class="toc">
      <a href="#master-table">概率与多情境RMB总表</a>
      <a href="#income-table">免费产出、叠卡与限定周期表</a>
      ${ERAS.map((e) => `<a href="#${e.id}">${escapeHtml(e.indexLabel)}：${escapeHtml(e.title)}</a>`).join('')}
      <a href="#trends">核心趋势与革新总结</a>
      <a href="#dda-special">专题：DDA、EOMM 与锁卡机制</a>
      <a href="#female-oriented">专题：广义女性向二游抽卡演进与对比</a>
      <a href="#idol-lineage">专题：日系偶像音游与育成天井系</a>
      <a href="#builder-skin">专题：建造制与皮肤外观变现系</a>
      <a href="#panorama-compare">专题：四大商业模式横向大对比</a>
    </nav>

    <section id="master-table">
      <h2>一、全时期概率、期望抽数与多情境人民币成本总表</h2>
      <p class="era-summary">先看抽数期望（单金 / 单UP / 0+1），再对比不同氪金方式下的0+1人民币成本。《阴阳师》主行按2023–2026现行旭华/瑶归·真全图鉴口径（145抽/450上限），非全图鉴（约360抽/800上限）及2016早期无保底详见下方专题对比表。</p>
      <table>
        <thead>
          <tr>
            <th>游戏 / 测算口径</th>
            <th>基础与综合出率</th>
            <th>保底机制</th>
            <th>武器池规则</th>
            <th>期望抽数 (金/UP/0+1)</th>
            <th>单抽成本 (RMB)</th>
            <th>0+1 多情境期望成本</th>
          </tr>
        </thead>
        <tbody>
          ${rateTableRows}
        </tbody>
      </table>
    </section>

    <section id="income-table">
      <h2>二、免费产出、叠卡满配、卡池排期与限定进常驻总表</h2>
      <p class="era-summary">对比零氪每周/每月攒抽量、小月卡增量、叠卡机制及满配张数上限、新卡池排期节奏，以及各游戏新角色属于真限定还是延迟加入常驻池。</p>
      <table>
        <thead>
          <tr>
            <th>游戏 / 测算口径</th>
            <th>零氪免费产出</th>
            <th>小月卡 / 攒1UP周期</th>
            <th>叠卡满配与648满叠成本</th>
            <th>卡池开放频率</th>
            <th>限定体系与频率</th>
            <th>限定 / 新卡进常驻规则</th>
          </tr>
        </thead>
        <tbody>
          ${incomeTableRows}
        </tbody>
      </table>
    </section>

    ${eraSections}

    <section id="trends">
      <h2>十年演进四大核心趋势总结（2016–2026）</h2>
      <div class="innovation-box">
        <h4>1. 概率分布：从“无底几何黑盒”到“高度可控的软保底钟形曲线”</h4>
        <p>早期《魔灵召唤》《阴阳师》《FGO》依赖纯随机几何分布，方差极高；第二阶段《明日方舟》引入51抽线性软保底，第三阶段《原神》以74抽+6%陡坡将其标准化，使90%以上的出金落在可控区间。</p>
        <h4>2. 武器池与叠卡上限：从“四件套混池/6+5重氪”到“100%不歪与免费剥离”</h4>
        <p>《魔灵召唤》首创“符文刷本+每周恶魔怪”免武器池与免重复叠卡模式，由《阴阳师》《碧蓝航线》继承；第三阶段确立“1+6命座+精5专武”满配模式；第四阶段《鸣潮》支持副产物直换2链且专武不歪，《蓝色星原》则将角色与灵子全设为100%不歪并移出奇波宠物。</p>
        <h4>3. 免费产出与限定周期：42天全限定紧缺模型遭遇“不歪自足”挑战</h4>
        <p>第三阶段确立42天全限定不进常驻的高压模型，零氪约2个月才攒够1个UP期望；第四阶段《蓝色星原》以90抽全不歪把单UP期望降至55抽，使零氪月均约56抽基本实现“月均1UP”。</p>
        <h4>4. 定价锚点与多情境价差：单抽面值锁死12.83元，实质降本靠机制</h4>
        <p>常规648直充单抽价格锁定在12.83元（160代币/抽），但零散直充与首充双倍之间存在近2倍价差；结合月卡与月产出自足后，《蓝色星原》等不歪体系的补氪压力较标准米池大幅下降。</p>
      </div>
    </section>

    <section id="dda-special">
      <h2>专题：动态难度调整（DDA）、EOMM 匹配与抽卡“锁卡机制”解析</h2>
      <p class="era-summary">从单机心流控制环（Flow）到商业网游留存优化，再到抽卡软保底的透明化演变，三者在控制论底层完全同源。</p>
      <div class="innovation-box">
        <h4>1. 经典单机心流闭环：《生化危机4》隐藏 Rank 与《求生之路》AI 导演</h4>
        <p>早期 DDA 通过采集爆头率、受击失血量、团队血量/弹药等指标计算隐藏受挫度，实时调整敌方攻击欲望、刷怪节奏与补给权重（如连续受挫后提高木桶绿草药与缺口子弹掉落，或由 AI Director 触发“怜悯机制”投放医疗包），旨在将玩家留在心流窄带。</p>
        <h4>2. 商业网游跃迁：从绝对公平（SBMM）到 EA EOMM 与网易伏羲 AI 体系</h4>
        <p>EA 2017 年 EOMM 论文证明绝对公平的 50% 胜率并非留存最优解，系统会针对连败（L-L-L）流失拐点安排高胜率止损局；网易伏羲实验室进一步发表 OptMatch（KDD）、EnMatch（AAAI）、DL-DDA 与 MSDMT（IEEE CoG）等框架，将神经网络组合优化与“流失预测+付费倾向预测”结合。</p>
        <h4>3. 与抽卡软保底的数学同源性及信任边界</h4>
        <p>现代二游“74抽+6% / 51抽+2%”软保底本质上就是把防流失补偿写成公开透明的固定公式；而一旦出现与账号画像挂钩的隐形动态权重，便会引发“杀熟/锁卡”危机。这也是 2024–2026《蓝色星原》等产品以“90抽100%不歪”彻底去黑盒化的深层动因。</p>
      </div>
    </section>

    <section id="female-oriented">
      <h2>专题：广义女性向二游抽卡演进与对比（2015–2026 · 14 款代表作）</h2>
      <p class="era-summary">涵盖乙女恋爱、3D 换装与女性向群像/偶像卡牌三大分支：没有“武器池”，却发展出“散件齐套”“成对日卡”“高面值原价+低折限时礼包”“90天/两周速入常驻”及“单推混池定轨”等独特商业化语法。</p>
      <div class="innovation-box">
        <h4>一、三阶段演进与同期泛向二游对比</h4>
        <ul>
          ${FEMALE_ERAS.map(
            (e) =>
              `<li><strong>${escapeHtml(e.indexLabel)}（${escapeHtml(e.period)} · ${escapeHtml(e.representatives)}）：</strong>${escapeHtml(e.summary)}</li>`
          ).join('')}
        </ul>
      </div>
      <h3>二、十四款女性向代表作概率、期望与礼包/648成本总表</h3>
      <table>
        <thead>
          <tr>
            <th>代表作品 / 分支</th>
            <th>基础与综合出率</th>
            <th>保底与齐套 / 强娶机制</th>
            <th>目标期望与满配门槛</th>
            <th>单抽礼包 vs 648 / 原价</th>
            <th>单目标实付成本 (对比648)</th>
          </tr>
        </thead>
        <tbody>
          ${femaleCostRows}
        </tbody>
      </table>
      <h3>三、女性向详细周期性、单推轮替与进常驻/复刻总表</h3>
      <table>
        <thead>
          <tr>
            <th>作品</th>
            <th>零氪周/月产出与月卡增幅</th>
            <th>全服卡池周期与自产估算</th>
            <th>单推平均周期与等待期自产</th>
            <th>限定类型与进常驻/复刻规则</th>
          </tr>
        </thead>
        <tbody>
          ${femaleCycleRows}
        </tbody>
      </table>
      <div class="innovation-box">
        <h4>四、与同期泛向/男性向二游对比的四大结构性差异</h4>
        <ul>
          ${FEMALE_CORE_DIFFERENCES.map(
            (d) => `<li><strong>${escapeHtml(d.index)}. ${escapeHtml(d.title)}：</strong>${escapeHtml(d.body)}</li>`
          ).join('')}
        </ul>
      </div>
    </section>

    <section id="idol-lineage">
      <h2>专题：日系偶像音游与育成天井系抽卡演进（2013–2026 · 8 款代表作）</h2>
      <p class="era-summary">独立于国产米池与国乙之外的第三大商业化分支：高表面出率（3%–6%）配极低单 UP（0.4%–0.75%）与无软保底 200/300 天井；依靠有偿每日半价单抽、7–14 天短周期与全/90天入常驻运转，并分化出“音游1张毕业”与“育成支援卡5张4破”两极深度。</p>
      <div class="innovation-box">
        <h4>一、三阶段演进与同期二游横比</h4>
        <ul>
          ${IDOL_ERAS.map(
            (e) =>
              `<li><strong>${escapeHtml(e.indexLabel)}（${escapeHtml(e.period)} · ${escapeHtml(e.representatives)}）：</strong>${escapeHtml(e.summary)}</li>`
          ).join('')}
        </ul>
      </div>
      <h3>二、八款日系偶像/育成系代表作概率、单 UP 占率与吃井成本总表</h3>
      <table>
        <thead>
          <tr>
            <th>代表作品 / 谱系</th>
            <th>总率 / Fes · 单UP占率</th>
            <th>天井 / 缩井与双卡规则</th>
            <th>期望 (金 / UP / 井)</th>
            <th>单抽直充 vs 有偿每日/福袋</th>
            <th>单UP / 吃井 / 满破成本</th>
          </tr>
        </thead>
        <tbody>
          ${idolCostRows}
        </tbody>
      </table>
      <h3>三、日系偶像与育成系周期性、单推轮替与进常驻总表</h3>
      <table>
        <thead>
          <tr>
            <th>作品</th>
            <th>零氪周/月产出与月卡</th>
            <th>全服活动期与攒井周期</th>
            <th>单推平均轮替与等待期自产</th>
            <th>限定 / Fes 与进常驻规则</th>
          </tr>
        </thead>
        <tbody>
          ${idolCycleRows}
        </tbody>
      </table>
      <div class="innovation-box">
        <h4>四、与泛向二游及国乙对比的四大结构性特征</h4>
        <ul>
          ${IDOL_CORE_DIFFERENCES.map(
            (d) => `<li><strong>${escapeHtml(d.index)}. ${escapeHtml(d.title)}：</strong>${escapeHtml(d.body)}</li>`
          ).join('')}
        </ul>
      </div>
    </section>

    <section id="builder-skin">
      <h2>专题：建造制与“轻抽卡、重皮肤”变现谱系（2013–2026 · 7 款代表作）</h2>
      <p class="era-summary">梳理《舰队Collection》《战舰少女R》《少女前线》《碧蓝航线》《Last Origin》《交错战线》《尘白禁区（2024转型后）》如何把角色获取免费化/低门槛化，将核心营收转向明码直售 L2D 皮肤、黑卡盲盒、3D互动情景与船坞/婚戒。</p>
      <div class="innovation-box">
        <h4>一、三阶段演进与支流分化</h4>
        <ul>
          ${BUILDER_ERAS.map(
            (e) =>
              `<li><strong>${escapeHtml(e.indexLabel)}（${escapeHtml(e.years)} · ${escapeHtml(e.representatives)}）：</strong>${escapeHtml(e.summary)}</li>`
          ).join('')}
        </ul>
      </div>
      <h3>二、七款建造与皮肤驱动系代表作概率、换装定价与年度消费总表</h3>
      <table>
        <thead>
          <tr>
            <th>代表作品 / 分支</th>
            <th>角色获取门槛与出率</th>
            <th>核心付费变现模式</th>
            <th>常态 / 顶配皮肤单价</th>
            <th>年度微氪 / 收藏消费</th>
          </tr>
        </thead>
        <tbody>
          ${builderCostRows}
        </tbody>
      </table>
      <h3>三、免费建造产出、船坞/婚戒刚需与常驻返场总表</h3>
      <table>
        <thead>
          <tr>
            <th>作品</th>
            <th>零氪月均免费建造/抽数</th>
            <th>船坞 / 基建 / 婚戒刚需</th>
            <th>活动周期与常驻规则</th>
            <th>皮肤返场与再获取机制</th>
          </tr>
        </thead>
        <tbody>
          ${builderCycleRows}
        </tbody>
      </table>
      <div class="innovation-box">
        <h4>四、建造制与皮肤驱动系的四大商业定律</h4>
        <ul>
          ${BUILDER_CORE_DIFFERENCES.map(
            (d) => `<li><strong>${escapeHtml(d.index)}. ${escapeHtml(d.title)}：</strong>${escapeHtml(d.body)}</li>`
          ).join('')}
        </ul>
      </div>
    </section>

    <section id="panorama-compare">
      <h2>专题：四大商业模式 × 三时期代表作全景横向大对比（2013–2026 · 12 款标杆）</h2>
      <p class="era-summary">将二游核心变现拆解为【抽单角色】【角色+武器双池】【角色免费+皮肤】【抽套装/散件】四大赛道，各从 2013–2018、2019–2022、2023–2026 三个历史时期甄选 1 款标杆作横比核心目标抽数、礼包 vs 648 实付、零氪攒抽与年化消费。</p>
      <div class="innovation-box">
        <h4>一、四大商业模式定义与核心盈利引擎</h4>
        <ul>
          ${MONETIZATION_CATEGORIES.map(
            (c) =>
              `<li><strong>${escapeHtml(c.fullTitle)}：</strong>${escapeHtml(c.coreRevenueEngine)}。目标毕业口径：${escapeHtml(c.targetDefinition)}。</li>`
          ).join('')}
        </ul>
      </div>
      <h3>二、四大商业模式 × 三时期（4 × 3 = 12 款代表作）全景对照表</h3>
      <table>
        <thead>
          <tr>
            <th>商业模式 / 历史时期</th>
            <th>时期代表作</th>
            <th>出率与保底机制</th>
            <th>核心目标与期望抽数</th>
            <th>常规 vs 最优实付</th>
            <th>月免费攒抽与年度消费</th>
          </tr>
        </thead>
        <tbody>
          ${panoramaRows}
        </tbody>
      </table>
      <div class="innovation-box">
        <h4>三、跨赛道对比的四大结构性洞察</h4>
        <ul>
          ${PANORAMA_CROSS_INSIGHTS.map(
            (d) => `<li><strong>${escapeHtml(d.index)}. ${escapeHtml(d.title)}：</strong>${escapeHtml(d.body)}</li>`
          ).join('')}
        </ul>
      </div>
    </section>

    <footer>
      二游抽卡机制演进资料手册（2013–2026） · 供行业研究、玩家预算规划与机制对比参考。各游戏具体当期活动规则与礼包折扣以官方最新公告为准。
    </footer>
  </div>
</body>
</html>`;
}

export function downloadHandbookHtml() {
  const html = generateStandaloneHandbookHtml();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = '二游抽卡机制演进资料手册_2016-2026.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

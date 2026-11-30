/** 首页：双路线 + 进度面板 */
import { chapters, orderedChapters, getRoute } from '../data/chapters.js';
import { getState, overallStats, chapterProgress, quizStats, setRoute } from '../store.js';
import { progressRing, icons, esc } from '../components/ui.js';

const levelDots = (level) =>
  `<span class="level-dots" title="难度 ${level}/5">${[1, 2, 3, 4, 5]
    .map((i) => `<i class="${i <= level ? 'on' : ''}"></i>`)
    .join('')}</span>`;

export function renderHome(root) {
  const state = getState();
  const routeKey = state.settings.route || 'sde';
  const route = getRoute(routeKey);
  const stats = overallStats(chapters);
  const list = orderedChapters(routeKey);
  const labTotal = chapters.reduce((acc, ch) => acc + Object.keys(ch.labs || {}).length, 0);

  const firstUndone = list.find((ch) => chapterProgress(ch, (ch.quiz || []).length) < 1);
  const continueHref = firstUndone ? `#/ch/${firstUndone.slug}` : `#/ch/${list[0].slug}`;

  root.innerHTML = `
    <div class="page-enter">
      <section class="hero">
        <div class="hero-eyebrow"><span class="dot"></span> 零基础 · 可交互 · 双路线</div>
        <h1>把算法<span class="grad">真正看懂</span>，<br>而不是把代码背下来。</h1>
        <p class="hero-sub">
          ${chapters.length} 个专题、${labTotal} 个可单步的 Canvas 动画、${stats.quizTotal} 道带解析的自测。
          每个结论都标清楚 408 考法、面试问法、复杂度与权威出处，进度只存在你自己的浏览器里。
        </p>
        <div class="hero-actions">
          <a class="btn" href="${continueHref}">${firstUndone ? `继续学习：${esc(firstUndone.title)}` : '开始复习'}${icons.arrow}</a>
          <a class="btn btn-ghost" href="#/ch/${list[0].slug}">从第 0 章开始</a>
        </div>
        <div class="hero-meta">
          <span>${icons.book} ${chapters.length} 个专题</span>
          <span>${icons.target} ${stats.quizTotal} 道自测</span>
          <span>${icons.flame} 连续 ${stats.streak} 天</span>
          <span>本地存储 · 无需注册</span>
        </div>
      </section>

      <div class="stat-grid">
        <div class="stat-card" style="display:flex;align-items:center;gap:12px">
          <div style="flex:none">${progressRing(stats.progress, 68, 7)}</div>
          <div>
            <div class="stat-label">总进度</div>
            <div class="stat-value">${stats.progress}<small>%</small></div>
            <div class="stat-note">${stats.done} / ${stats.total} 章已完成</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-label">已答题</div>
          <div class="stat-value">${stats.answered}<small>/ ${stats.quizTotal}</small></div>
          <div class="stat-note">答对 ${stats.right} 题</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">正确率</div>
          <div class="stat-value">${stats.accuracy}<small>%</small></div>
          <div class="stat-note">按已作答计算</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">错题待复习</div>
          <div class="stat-value">${stats.wrongOpen}<small>题</small></div>
          <div class="stat-note"><a href="#/notebook">打开错题本 →</a></div>
        </div>
      </div>

      <div class="route-head">
        <div>
          <h2 class="section-title" style="margin:0">学习路线</h2>
          <p class="muted" style="font-size:13px;margin-top:6px;max-width:560px">${route.desc}</p>
        </div>
        <div class="tabs" role="tablist">
          <button class="tab ${routeKey === 'sde' ? 'active' : ''}" data-route="sde">求职面试 <span class="tab-sub">高频优先</span></button>
          <button class="tab ${routeKey === 'exam' ? 'active' : ''}" data-route="exam">408 考研 <span class="tab-sub">大纲顺序</span></button>
        </div>
      </div>

      <div class="route">
        ${list
          .map((ch, i) => {
            const cs = state.chapters[ch.id] || { answers: {} };
            const answered = Object.keys(cs.answers || {}).length;
            const total = (ch.quiz || []).length;
            const prog = chapterProgress(ch, total);
            const qs = quizStats(ch.id);
            const optional = (route.optional || []).includes(ch.id);
            const statusClass = prog >= 1 ? 'done' : i === 0 || answered > 0 ? 'current' : '';
            return `
              <div class="route-item ${statusClass}">
                <div class="route-node"><span>${String(i).padStart(2, '0')}</span></div>
                <a class="chapter-card" href="#/ch/${ch.slug}">
                  <div class="cc-top">
                    <span class="cc-title">${esc(ch.title)}</span>
                    ${ch.tags.slice(0, 2).map((t) => `<span class="badge">${esc(t)}</span>`).join('')}
                    ${optional ? '<span class="badge amber">选学</span>' : ''}
                    <span class="spacer" style="flex:1"></span>
                    ${levelDots(ch.level)}
                  </div>
                  <div class="cc-sub">第 ${String(i).padStart(2, '0')} 站 · ${ch.subtitle}</div>
                  <div class="cc-desc">${esc(ch.lead).slice(0, 96)}…</div>
                  <div class="cc-foot">
                    <span>约 ${ch.minutes} 分钟</span>
                    <span>${(ch.quiz || []).length} 题自测</span>
                    ${answered ? `<span>已答 ${answered} · 对 ${qs.right}</span>` : '<span>未开始</span>'}
                    <span class="spacer" style="flex:1"></span>
                    <span class="cc-progress"><i style="width:${Math.round(prog * 100)}%"></i></span>
                    <span>${Math.round(prog * 100)}%</span>
                  </div>
                </a>
              </div>
            `;
          })
          .join('')}
      </div>

      <div class="reach-tip card" style="margin-top:34px;padding:18px 20px;display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap">
        <div style="flex:1;min-width:240px">
          <h3 style="font-size:15px">怎么用这个站最有效？</h3>
          <p class="muted" style="font-size:13px;margin-top:6px">
            每章按「读一段 → 拖动动画 → 自己改输入 → 做自测」的节奏走。动画不要只看，先猜下一步会发生什么，再点「下一步」验证。
            做错的题会自动进入错题本，隔天回来重做一遍。
          </p>
        </div>
        <a class="btn btn-ghost" href="#/about">查看资料来源与使用方法</a>
      </div>
    </div>
  `;

  root.querySelectorAll('[data-route]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setRoute(btn.dataset.route);
      renderHome(root);
    });
  });
}

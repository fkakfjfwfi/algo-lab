/** 章节页：精讲 + 内嵌动画实验室 + 自测 */
import { mountLab } from '../components/lab.js';
import { mountQuiz } from '../components/quiz.js';
import { highlightCode } from '../highlight.js';
import { esc, icons, toast, progressRing } from '../components/ui.js';
import { chapterState, touchChapter, markDone, quizStats, chapterProgress } from '../store.js';
import { siblings, orderedChapters } from '../data/chapters.js';

const pad = (n) => String(n).padStart(2, '0');

export function renderChapter(root, chapter, routeKey) {
  touchChapter(chapter.id);
  const quiz = chapter.quiz || [];
  const { prev, next } = siblings(chapter.id, routeKey);
  const routeList = orderedChapters(routeKey);
  const pos = routeList.findIndex((c) => c.id === chapter.id);
  const routeNo = pos >= 0 ? pos : chapter.num;

  let sectionNo = 0;
  const toc = [];
  const bodyHtml = chapter.blocks
    .map((block) => {
      if (block.type === 'section') {
        sectionNo += 1;
        toc.push({ id: block.id, label: block.title, kind: 'section' });
        return `<section class="content-section" id="${block.id}" data-toc="${block.id}">
          <h2><span class="num">${pad(sectionNo)}</span>${block.title}</h2>
          <div class="prose">${block.html}</div>
        </section>`;
      }
      const lab = chapter.labs[block.id];
      toc.push({ id: `lab-${block.id}`, label: `实验 · ${lab?.title || '交互动画'}`, kind: 'lab' });
      return `<div class="content-section" id="lab-${block.id}" data-toc="lab-${block.id}" style="padding-top:26px">
        <div id="lab-host-${block.id}"></div>
      </div>`;
    })
    .join('');

  const codeHtml = (chapter.codes || [])
    .map(
      (code, i) => `<button class="code-lang-btn ${i === 0 ? 'active' : ''}" data-lang="${i}">${esc(code.name)}</button>`
    )
    .join('');

  const complexityHtml =
    chapter.complexity && chapter.complexity.rows?.length
      ? `<section class="content-section" id="complexity" data-toc="complexity">
          <h2><span class="num">CP</span>复杂度速查</h2>
          <div class="prose"><p>${chapter.complexity.title || ''}下表按常见操作列出平均 / 最坏时间与额外空间，建议对照动画自己推一遍。</p></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>操作</th><th>平均</th><th>最坏</th><th>额外空间</th><th>说明</th></tr></thead>
              <tbody>
                ${chapter.complexity.rows
                  .map(
                    (r) =>
                      `<tr><td>${r[0]}</td><td><code>${r[1]}</code></td><td><code>${r[2]}</code></td><td><code>${r[3]}</code></td><td>${r[4] || ''}</td></tr>`
                  )
                  .join('')}
              </tbody>
            </table>
          </div>
        </section>`
      : '';

  const examHtml = `
    <section class="content-section" id="exam" data-toc="exam">
      <h2><span class="num">408</span>考点与易错</h2>
      <div class="grid-2">
        <div class="info-panel exam">
          <h4><span class="badge violet">408 考点</span> 必须拿下</h4>
          <ul>${(chapter.exam?.points || []).map((p) => `<li>${p}</li>`).join('')}</ul>
        </div>
        <div class="info-panel">
          <h4><span class="badge rose">易错</span> 出题人常挖的坑</h4>
          <ul>${(chapter.exam?.pitfalls || []).map((p) => `<li>${p}</li>`).join('')}</ul>
        </div>
      </div>
    </section>
  `;

  const interviewHtml = `
    <section class="content-section" id="interview" data-toc="interview">
      <h2><span class="num">JOB</span>面试怎么问</h2>
      <div class="grid-2">
        <div class="info-panel job">
          <h4><span class="badge cyan">面试</span> 答题要点</h4>
          <ul>${(chapter.interview?.points || []).map((p) => `<li>${p}</li>`).join('')}</ul>
        </div>
        <div class="info-panel">
          <h4>推荐题目</h4>
          <div class="problem-list">
            ${(chapter.interview?.problems || [])
              .map(
                (p) => `<a class="problem" href="${p.url}" target="_blank" rel="noopener noreferrer">
                  <span class="p-name">${esc(p.name)}</span>
                  <span class="p-diff ${p.diff}">${p.diff}</span>
                  <span class="p-arrow">↗</span>
                </a>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;

  const resourcesHtml = `
    <section class="content-section" id="resources" data-toc="resources">
      <h2><span class="num">REF</span>延伸阅读（均已核验可访问）</h2>
      <div class="res-list">
        ${(chapter.resources || [])
          .map(
            (r) => `<a class="res-item" href="${r.url}" target="_blank" rel="noopener noreferrer">
              <div class="r-name">${esc(r.name)} ${icons.arrow}</div>
              <div class="r-note">${esc(r.note)}</div>
              <div class="r-url">${esc(r.url)}</div>
            </a>`
          )
          .join('')}
      </div>
    </section>
  `;

  root.innerHTML = `
    <div class="page-enter chapter-layout">
      <aside class="toc">
        <div class="toc-title">本章导览</div>
        ${toc
          .map(
            (t) =>
              `<a href="#${t.id}" data-toc-link="${t.id}" class="${t.kind === 'lab' ? 'toc-lab' : ''}">${
                t.kind === 'lab' ? '▸ ' : ''
              }${esc(t.label)}</a>`
          )
          .join('')}
        <div class="toc-divider"></div>
        <a href="#codes" data-toc-link="codes">完整代码</a>
        <a href="#complexity" data-toc-link="complexity">复杂度速查</a>
        <a href="#exam" data-toc-link="exam">408 考点</a>
        <a href="#interview" data-toc-link="interview">面试怎么问</a>
        <a href="#quiz" data-toc-link="quiz">本章自测</a>
        <a href="#resources" data-toc-link="resources">延伸阅读</a>
      </aside>

      <div>
        <header class="chapter-head">
          <div class="crumb"><a href="#/">首页</a> <span>/</span> <span>第 ${pad(routeNo)} 章</span></div>
          <h1>${esc(chapter.title)}</h1>
          <div class="muted" style="margin-top:6px;font-size:14px">${esc(chapter.subtitle)}</div>
          <p class="lead">${chapter.lead}</p>
          <div class="chapter-tags">
            ${chapter.tags.map((t) => `<span class="badge cyan">${esc(t)}</span>`).join('')}
            <span class="badge">难度 ${'●'.repeat(chapter.level)}${'○'.repeat(5 - chapter.level)}</span>
            <span class="badge">约 ${chapter.minutes} 分钟</span>
            <span class="badge">${quiz.length} 题自测</span>
          </div>
          <div class="goal-box">
            <h4>学完你应该能</h4>
            <ul>${chapter.goals.map((g) => `<li>${g}</li>`).join('')}</ul>
          </div>
        </header>

        ${bodyHtml}

        <section class="content-section" id="codes" data-toc="codes">
          <h2><span class="num">CODE</span>完整实现（Python + C 伪代码）</h2>
          <div class="prose"><p>动画演示用的是 Python 版本，便于对照；C 伪代码贴近 408 答题规范，考试时按这个风格写即可。</p></div>
          <div class="code-card">
            <div class="code-card-head">
              <div class="dots"><i></i><i></i><i></i></div>
              ${codeHtml}
              <button class="btn btn-ghost btn-sm copy-btn" data-copy>${icons.copy}<span>复制</span></button>
            </div>
            <pre data-code-body tabindex="0" aria-label="本章完整代码"></pre>
          </div>
        </section>

        ${complexityHtml}
        ${examHtml}
        ${interviewHtml}

        <section class="content-section" id="quiz" data-toc="quiz">
          <h2><span class="num">QUIZ</span>本章自测</h2>
          <div class="prose"><p>选完立即判分并给出解析；答错的题会自动进入<a href="#/notebook">错题本</a>，之后可以反复重做。</p></div>
          <div id="quiz-host"></div>
        </section>

        <section class="content-section" id="progress-panel">
          <div id="progress-card"></div>
        </section>

        ${resourcesHtml}

        <nav class="chapter-nav">
          ${
            prev
              ? `<a class="chnav" href="#/ch/${prev.slug}"><span class="dir">← 上一章</span><span class="nm">${esc(prev.title)}</span></a>`
              : `<span class="chnav disabled"><span class="dir">← 上一章</span><span class="nm">已经是第一章</span></span>`
          }
          ${
            next
              ? `<a class="chnav next" href="#/ch/${next.slug}"><span class="dir">下一章 →</span><span class="nm">${esc(next.title)}</span></a>`
              : `<span class="chnav next disabled"><span class="dir">下一章 →</span><span class="nm">已经是最后一章</span></span>`
          }
        </nav>
      </div>
    </div>
  `;

  // 代码卡片
  const codeBody = root.querySelector('[data-code-body]');
  const langBtns = [...root.querySelectorAll('[data-lang]')];
  let codeIndex = 0;
  const paintCode = () => {
    const code = chapter.codes[codeIndex];
    codeBody.innerHTML = highlightCode(code.code, code.lang);
    langBtns.forEach((b) => b.classList.toggle('active', Number(b.dataset.lang) === codeIndex));
  };
  langBtns.forEach((b) => b.addEventListener('click', () => {
    codeIndex = Number(b.dataset.lang);
    paintCode();
  }));
  if (chapter.codes?.length) paintCode();

  root.querySelector('[data-copy]')?.addEventListener('click', async () => {
    const code = chapter.codes[codeIndex]?.code || '';
    try {
      await navigator.clipboard.writeText(code);
      toast('代码已复制');
    } catch {
      toast('浏览器拒绝了复制权限', 'bad');
    }
  });

  // 动画实验室
  chapter.blocks
    .filter((b) => b.type === 'lab')
    .forEach((b, i) => {
      const host = root.querySelector(`#lab-host-${b.id}`);
      if (host && chapter.labs[b.id]) mountLab(host, chapter.labs[b.id], i + 1);
    });

  // 自测
  const quizHost = root.querySelector('#quiz-host');
  const progressCard = root.querySelector('#progress-card');

  function paintProgress() {
    const cs = chapterState(chapter.id);
    const qs = quizStats(chapter.id);
    const pct = Math.round(chapterProgress(chapter, quiz.length) * 100);
    progressCard.innerHTML = `
      <div class="info-panel" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
        <div style="flex:none">${progressRing(pct, 64, 7)}</div>
        <div style="flex:1;min-width:200px">
          <h4 style="margin:0 0 4px">本章完成度 ${pct}%</h4>
          <p class="muted" style="font-size:13px">已答 ${qs.answered} / ${quiz.length} 题，答对 ${qs.right} 题。${
            cs.done ? '你已标记本章完成。' : '读完全部小节并做完自测后，可以标记完成。'
          }</p>
        </div>
        <button class="btn ${cs.done ? 'btn-ghost' : ''}" data-done ${cs.done ? 'disabled' : ''}>
          ${cs.done ? `${icons.check} 已完成` : '标记本章完成'}
        </button>
      </div>
    `;
    progressCard.querySelector('[data-done]')?.addEventListener('click', () => {
      markDone(chapter.id, true);
      toast('已标记本章完成，继续保持');
      paintProgress();
    });
  }

  paintProgress();
  mountQuiz(quizHost, chapter, { onChange: paintProgress });

  // 目录滚动高亮
  const links = [...root.querySelectorAll('[data-toc-link]')];
  const targets = links
    .map((l) => ({ link: l, node: document.getElementById(l.dataset.tocLink) }))
    .filter((t) => t.node);
  let raf = null;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = null;
      let active = targets[0];
      targets.forEach((t) => {
        if (t.node.getBoundingClientRect().top < 130) active = t;
      });
      links.forEach((l) => l.classList.toggle('active', l === active?.link));
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const node = document.getElementById(link.dataset.tocLink);
      if (!node) return;
      const y = node.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top: y, behavior: 'smooth' });
      // 保留 ?lab= 查询：否则点一下目录就会把「深链到某个动画」的地址抹成章节首页
      const qs = window.location.hash.split('?')[1];
      history.replaceState(null, '', `#/ch/${chapter.slug}` + (qs ? `?${qs}` : ''));
    });
  });

  // 支持 #/ch/slug?lab=xxx 直接定位到某个动画（题单页 / 模板墙跳转用）
  const rawQuery = window.location.hash.split('?')[1] || '';
  const labParam = new URLSearchParams(rawQuery).get('lab');
  if (labParam) {
    const jump = () => {
      const node = document.getElementById(`lab-${labParam}`);
      if (!node) return;
      const html = document.documentElement;
      const prevBehavior = html.style.scrollBehavior;
      html.style.scrollBehavior = 'auto'; // 绕过全局 smooth，保证从题单页跳过来时一次到位
      const y = node.getBoundingClientRect().top + window.scrollY - 78;
      window.scrollTo({ top: y, behavior: 'auto' });
      html.style.scrollBehavior = prevBehavior;
      node.classList.add('lab-flash');
      setTimeout(() => node.classList.remove('lab-flash'), 1800);
    };
    requestAnimationFrame(jump);
    // 动画实验是渲染后再挂载的，高度会变，所以多点几次直到位置稳定
    [260, 700, 1400].forEach((ms) => setTimeout(jump, ms));
  }

  return () => {
    window.removeEventListener('scroll', onScroll);
    if (raf) cancelAnimationFrame(raf);
  };
}

export function renderNotFound(root) {
  root.innerHTML = `
    <div class="page-enter empty-state">
      <div class="big">404</div>
      <p>没有找到这个页面或章节。</p>
      <p style="margin-top:14px"><a class="btn" href="#/">回到学习路线</a></p>
    </div>
  `;
  return () => {};
}

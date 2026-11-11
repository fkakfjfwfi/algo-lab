/** 错题本：自动收集答错的题，支持标记掌握 / 删除 */
import { getWrong, resolveWrong, removeWrong, clearResolved } from '../store.js';
import { chapterMap } from '../data/chapters.js';
import { esc, toast } from '../components/ui.js';

export function renderNotebook(root) {
  let showResolved = false;

  function paint() {
    const items = getWrong({ includeResolved: showResolved });
    const open = getWrong().length;
    const resolved = getWrong({ includeResolved: true }).filter((w) => w.resolved).length;

    root.innerHTML = `
      <div class="page-enter">
        <div class="notebook-head">
          <div>
            <h1 style="font-size:30px">错题本</h1>
            <p class="muted" style="font-size:13.5px;margin-top:6px">
              答错的题会自动收进来。重做正确后会自动标记为已掌握，也可以手动管理。
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-ghost btn-sm" data-toggle>${showResolved ? '只看待复习' : '显示已掌握'}</button>
            <button class="btn btn-ghost btn-sm" data-clear>清理已掌握</button>
          </div>
        </div>

        <div class="stat-grid" style="margin-top:0;margin-bottom:22px">
          <div class="stat-card"><div class="stat-label">待复习</div><div class="stat-value">${open}<small>题</small></div><div class="stat-note">建议隔天重做</div></div>
          <div class="stat-card"><div class="stat-label">已掌握</div><div class="stat-value">${resolved}<small>题</small></div><div class="stat-note">重做正确或手动标记</div></div>
          <div class="stat-card"><div class="stat-label">覆盖章节</div><div class="stat-value">${new Set(getWrong({ includeResolved: true }).map((w) => w.chapterId)).size}<small>章</small></div><div class="stat-note">回到对应章节复习</div></div>
          <div class="stat-card"><div class="stat-label">建议</div><div class="stat-value" style="font-size:15px;line-height:1.5;margin-top:10px">先看解析<br>再重做动画</div><div class="stat-note">理解 &gt; 记忆</div></div>
        </div>

        ${
          items.length
            ? items
                .map(
                  (w) => `<div class="wrong-item">
                    <div class="wrong-meta">
                      <span class="badge cyan">${esc(w.chapterTitle)}</span>
                      <span class="badge">Q${w.qi + 1}</span>
                      ${w.attempts > 1 ? `<span class="badge rose">错 ${w.attempts} 次</span>` : ''}
                      <span>${new Date(w.at).toLocaleDateString('zh-CN')}</span>
                      ${w.resolved ? '<span class="badge green">已掌握</span>' : ''}
                      <span style="flex:1"></span>
                      <a href="#/ch/${chapterSlug(w.chapterId)}" class="badge cyan" style="text-decoration:none">回到章节 →</a>
                    </div>
                    <div class="wrong-stem">${esc(w.stem).replace(/\n/g, '<br>')}</div>
                    <div class="wrong-answer">你的答案：<span class="bad">${esc(w.chosenText)}</span></div>
                    <div class="wrong-answer">正确答案：<span class="good">${esc(w.answerText)}</span></div>
                    <div class="q-explain show" style="margin-top:10px">${w.explain}</div>
                    <div class="wrong-actions">
                      ${w.resolved ? '' : `<button class="btn btn-ghost btn-sm" data-resolve="${w.id}">标记已掌握</button>`}
                      <button class="btn btn-ghost btn-sm" data-remove="${w.id}">删除</button>
                    </div>
                  </div>`
                )
                .join('')
            : `<div class="empty-state">
                <div class="big">◎</div>
                <p>${showResolved ? '错题本还是空的。' : '没有待复习的错题，去章节里做几道自测吧。'}</p>
                <p style="margin-top:16px"><a class="btn" href="#/">回到学习路线</a></p>
              </div>`
        }
      </div>
    `;

    root.querySelector('[data-toggle]')?.addEventListener('click', () => {
      showResolved = !showResolved;
      paint();
    });
    root.querySelector('[data-clear]')?.addEventListener('click', () => {
      clearResolved();
      toast('已清理已掌握的错题');
      paint();
    });
    root.querySelectorAll('[data-resolve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        resolveWrong(btn.dataset.resolve);
        toast('已标记掌握');
        paint();
      });
    });
    root.querySelectorAll('[data-remove]').forEach((btn) => {
      btn.addEventListener('click', () => {
        removeWrong(btn.dataset.remove);
        paint();
      });
    });
  }

  paint();
  return () => {};
}

function chapterSlug(id) {
  return chapterMap.get(id)?.slug || 'complexity';
}

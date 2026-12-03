/** 章节自测：即时判分、解析、错题自动进入错题本 */
import { getState, recordAnswer, quizStats, resetQuiz } from '../store.js';

const TYPE_LABEL = {
  concept: '概念',
  trace: '推演',
  code: '代码',
};

export function mountQuiz(host, chapter, { onChange } = {}) {
  const quiz = chapter.quiz || [];
  const wrap = document.createElement('div');
  wrap.className = 'quiz';
  wrap.innerHTML = `
    <div class="quiz-bar">
      <div><span class="score" data-score role="status" aria-live="polite">0</span><span class="mono muted"> / ${quiz.length}</span>
        <div class="stat-note" data-acc>尚未作答</div>
      </div>
      <div class="spacer"></div>
      <button class="btn btn-ghost btn-sm" data-reset>重做本章自测</button>
    </div>
    <div class="q-list"></div>
  `;
  host.appendChild(wrap);

  const list = wrap.querySelector('.q-list');
  const scoreEl = wrap.querySelector('[data-score]');
  const accEl = wrap.querySelector('[data-acc]');

  function updateScore() {
    const { right, answered } = quizStats(chapter.id);
    scoreEl.textContent = String(right);
    if (!answered) {
      accEl.textContent = '尚未作答';
    } else {
      accEl.textContent = `已答 ${answered} 题 · 正确率 ${Math.round((right / answered) * 100)}%`;
    }
  }

  function render() {
    list.innerHTML = '';
    const state = getState();
    const cs = state.chapters[chapter.id] || { answers: {} };

    quiz.forEach((q, qi) => {
      const answered = cs.answers?.[qi];
      const card = document.createElement('div');
      card.className = 'q-card';
      card.innerHTML = `
        <div class="q-head">
          <span class="q-num">Q${qi + 1}</span>
          <div class="q-stem">${q.q}</div>
          <span class="badge">${TYPE_LABEL[q.type] || '概念'}</span>
        </div>
        <div class="q-options" role="group" aria-label="第 ${qi + 1} 题选项">
          ${q.options
            .map(
              (opt, oi) =>
                `<button class="opt" data-oi="${oi}" aria-pressed="false"><span class="key">${'ABCD'[oi]}</span><span>${opt}</span></button>`
            )
            .join('')}
        </div>
        <div class="q-explain" aria-live="polite"><b>解析：</b>${q.explain}</div>
      `;
      list.appendChild(card);

      const optNodes = [...card.querySelectorAll('.opt')];
      const explain = card.querySelector('.q-explain');

      const paint = (chosen) => {
        optNodes.forEach((node, oi) => {
          node.disabled = true;
          node.setAttribute('aria-disabled', 'true');
          node.setAttribute('aria-pressed', String(oi === chosen));
          if (oi === q.answer) node.classList.add('correct');
          else if (oi === chosen) node.classList.add('wrong');
        });
        explain.classList.add('show');
        if (chosen !== q.answer) explain.classList.add('bad');
      };

      if (answered) {
        paint(answered.chosen);
        updateScore();
      }

      optNodes.forEach((node) => {
        node.addEventListener('click', () => {
          if (node.disabled) return;
          const oi = Number(node.dataset.oi);
          const { correct } = recordAnswer(chapter.id, chapter.title, q, qi, oi);
          paint(oi);
          if (correct) {
            explain.classList.remove('bad');
          } else {
            explain.classList.add('bad');
          }
          updateScore();
          if (onChange) onChange();
        });
      });
    });
    updateScore();
  }

  wrap.querySelector('[data-reset]').addEventListener('click', () => {
    resetQuiz(chapter.id);
    render();
    if (onChange) onChange();
  });

  render();

  return {
    refresh: render,
  };
}

/** 动画实验室：输入参数 → 生成关键帧 → 播放 / 单步 / 代码高亮联动 */
import { createPlayer } from '../viz/engine.js';
import { highlightLine } from '../highlight.js';
import { icons } from './ui.js';
import { setSpeed, getState } from '../store.js';

const pad = (n) => String(n).padStart(2, '0');

export function mountLab(host, def, index) {
  const values = {};
  def.inputs?.forEach((inp) => {
    values[inp.key] = inp.value;
  });

  const section = document.createElement('section');
  section.className = 'lab card';
  section.id = `lab-${def.id}`;

  const inputsHtml = (def.inputs || [])
    .map((inp) => {
      if (inp.type === 'select') {
        const opts = (inp.options || []).map((o) => {
          const value = typeof o === 'object' ? o.value : o;
          const label = typeof o === 'object' ? o.label : o;
          return `<option value="${value}" ${String(values[inp.key]) === String(value) ? 'selected' : ''}>${label}</option>`;
        });
        return `<div class="field"><label for="in-${def.id}-${inp.key}">${inp.label}</label>
          <select id="in-${def.id}-${inp.key}" data-key="${inp.key}">${opts.join('')}</select></div>`;
      }
      const type = inp.type === 'number' ? 'number' : 'text';
      const cls = inp.wide ? 'field wide' : 'field';
      return `<div class="${cls}"><label for="in-${def.id}-${inp.key}">${inp.label}</label>
        <input id="in-${def.id}-${inp.key}" data-key="${inp.key}" type="${type}" value="${values[inp.key]}" ${
        inp.min !== undefined ? `min="${inp.min}"` : ''
      } ${inp.max !== undefined ? `max="${inp.max}"` : ''} ${inp.step ? `step="${inp.step}"` : ''} spellcheck="false"></div>`;
    })
    .join('');

  section.innerHTML = `
    <div class="lab-head">
      <div class="lab-head-main">
        <div class="lab-kicker">LAB ${pad(index)}</div>
        <h3>${def.title}</h3>
        <p>${def.desc || ''}</p>
      </div>
      <div class="lab-inputs">
        ${inputsHtml}
        ${def.randomize ? `<button class="ctrl" data-random title="随机生成一组数据">随机</button>` : ''}
      </div>
    </div>
    <div class="lab-body">
      <div class="stage-wrap">
        <div class="stage">
          <canvas aria-label="${def.title} 动画画布"></canvas>
          <div class="stage-badge">CANVAS · 1000×520</div>
        </div>
        <div class="stage-caption"><span class="cap-idx">01</span><span class="cap-text">准备中…</span></div>
        <div class="stage-stats"></div>
        <div class="controls">
          <button class="ctrl primary" data-act="play" aria-label="播放">${icons.play}<span>播放</span></button>
          <button class="ctrl" data-act="prev" aria-label="上一步">${icons.prev}</button>
          <button class="ctrl" data-act="next" aria-label="下一步">${icons.next}</button>
          <button class="ctrl" data-act="reset" aria-label="重置">${icons.reset}</button>
          <div class="scrub">
            <input type="range" min="0" max="10" value="0" step="1" aria-label="帧进度">
            <span class="ticks">0 / 0</span>
          </div>
          <select class="speed-select" aria-label="播放速度">
            <option value="0.5">0.5×</option>
            <option value="1" selected>1×</option>
            <option value="1.5">1.5×</option>
            <option value="2">2×</option>
          </select>
          <button class="ctrl" data-act="full" aria-label="全屏查看动画" title="全屏查看动画">⛶</button>
        </div>
      </div>
      <aside class="lab-side">
        <div class="side-tabs"><button class="side-tab active">Python · 对照代码</button></div>
        <div class="code-scroll" tabindex="0" role="group" aria-label="对照代码（可用键盘滚动）"><pre class="code-block"></pre></div>
        <div class="lab-note">${def.note || '动画与右侧代码同步：执行到哪一行，对应代码就会高亮。'}</div>
      </aside>
    </div>
  `;

  host.appendChild(section);

  const canvas = section.querySelector('canvas');
  const codeWrap = section.querySelector('.code-block');
  const caption = section.querySelector('.stage-caption .cap-text');
  const capIdx = section.querySelector('.cap-idx');
  const statsBox = section.querySelector('.stage-stats');
  const range = section.querySelector('.scrub input');
  const ticks = section.querySelector('.ticks');
  const playBtn = section.querySelector('[data-act="play"]');

  // 代码行 DOM
  const codeLines = (def.code || '').split('\n').map((line, i) => {
    const div = document.createElement('div');
    div.className = 'code-line';
    div.dataset.line = i + 1;
    div.innerHTML = `<span class="ln" aria-hidden="true">${i + 1}</span><span class="src">${highlightLine(line, 'py')}</span>`;
    return div;
  });
  codeWrap.append(...codeLines);

  const speedSel = section.querySelector('.speed-select');
  const savedSpeed = getState().settings.speed || 1;
  speedSel.value = String(savedSpeed);

  let frames = [];
  let lastCodeLines = [];

  function setHighlight(lines) {
    const next = Array.isArray(lines) ? lines : lines ? [lines] : [];
    lastCodeLines.forEach((n) => {
      const node = codeWrap.querySelector(`[data-line="${n}"]`);
      if (node) node.classList.remove('hi');
    });
    lastCodeLines = next;
    next.forEach((n) => {
      const node = codeWrap.querySelector(`[data-line="${n}"]`);
      if (node) node.classList.add('hi');
    });
  }

  function onUpdate({ index: i, total, frame: f, playing }) {
    if (f) {
      caption.textContent = f.caption || '';
      capIdx.textContent = pad(i + 1);
      statsBox.innerHTML = Object.entries(f.stats || {})
        .map(([k, v]) => `<span class="stat-pill">${k} <b>${v}</b></span>`)
        .join('');
      setHighlight(f.codeLine);
    }
    range.max = String(Math.max(0, total - 1));
    range.value = String(i);
    ticks.textContent = `${i + 1} / ${total}`;
    playBtn.innerHTML = playing ? `${icons.pause}<span>暂停</span>` : `${icons.play}<span>播放</span>`;
  }

  const player = createPlayer({
    canvas,
    frames: [],
    interval: 1050,
    onUpdate,
  });
  player.setSpeed(Number(savedSpeed) || 1);

  function rebuild({ keepIndex = false } = {}) {
    try {
      const built = def.build({ ...values });
      frames = Array.isArray(built) ? built : built.frames || [];
      if (!frames.length) throw new Error('没有生成动画帧');
      player.setFrames(frames, { keepIndex });
    } catch (err) {
      frames = [
        {
          caption: `参数无法解析：${err.message}`,
          els: [
            { t: 'text', x: 500, y: 240, text: '请输入合法参数后重试', size: 18, color: 'rose', align: 'center', bold: true },
            { t: 'text', x: 500, y: 272, text: '例如：5, 2, 9, 1, 7', size: 12, color: 'muted', align: 'center' },
          ],
        },
      ];
      player.setFrames(frames, { keepIndex: false });
    }
  }

  // 输入绑定
  let timer = null;
  section.querySelectorAll('[data-key]').forEach((input) => {
    const handler = () => {
      const { key } = input.dataset;
      values[key] = input.value;
      clearTimeout(timer);
      timer = setTimeout(() => rebuild(), 260);
    };
    input.addEventListener('input', handler);
    input.addEventListener('change', handler);
  });

  const randomBtn = section.querySelector('[data-random]');
  if (randomBtn) {
    randomBtn.addEventListener('click', () => {
      const next = def.randomize(values);
      Object.assign(values, next);
      section.querySelectorAll('[data-key]').forEach((input) => {
        if (values[input.dataset.key] !== undefined) input.value = values[input.dataset.key];
      });
      rebuild();
    });
  }

  section.querySelector('[data-act="play"]').addEventListener('click', () => player.toggle());
  section.querySelector('[data-act="prev"]').addEventListener('click', () => player.prev());
  section.querySelector('[data-act="next"]').addEventListener('click', () => player.next());
  section.querySelector('[data-act="reset"]').addEventListener('click', () => player.reset());  range.addEventListener('input', () => {
    player.pause();
    player.seek(Number(range.value));
  });
  speedSel.addEventListener('change', () => {
    player.setSpeed(Number(speedSel.value));
    setSpeed(speedSel.value);
  });

  // 全屏查看：窄屏上动画被压得太小，放大到整屏看
  const fullBtn = section.querySelector('[data-act="full"]');
  const toggleFull = () => {
    const on = section.classList.toggle('is-full');
    document.body.classList.toggle('lab-fulling', on);
    fullBtn.textContent = on ? '⤡' : '⛶';
    fullBtn.setAttribute('aria-label', on ? '退出全屏' : '全屏查看动画');
    fullBtn.setAttribute('title', on ? '退出全屏' : '全屏查看动画');
  };
  fullBtn.addEventListener('click', toggleFull);
  const onKey = (e) => {
    if (e.key === 'Escape' && section.classList.contains('is-full')) toggleFull();
  };
  document.addEventListener('keydown', onKey);

  rebuild();

  return {
    el: section,
    player,
    destroy: () => {
      clearTimeout(timer);
      document.removeEventListener('keydown', onKey);
      section.classList.remove('is-full');
      document.body.classList.remove('lab-fulling');
      player.destroy();
    },
  };
}

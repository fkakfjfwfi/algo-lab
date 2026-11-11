/**
 * Canvas 场景渲染引擎 + 步进播放器
 * 场景用声明式元素描述，章节只负责生成关键帧，渲染与播放复用这一套。
 */

export const W = 1000;
export const H = 520;

const SANS = `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif`;
const MONO = `ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace`;

const PALETTES = {
  dark: {
    bg: '#0a1220',
    dot: 'rgba(148,163,184,0.10)',
    text: '#e7eefb',
    muted: '#71819a',
    line: 'rgba(148,163,184,0.26)',
    panel: 'rgba(30,41,59,0.6)',
    cyan: '#22d3ee',
    violet: '#a78bfa',
    green: '#34d399',
    amber: '#fbbf24',
    rose: '#fb7185',
    blue: '#60a5fa',
  },
  light: {
    bg: '#ffffff',
    dot: 'rgba(15,23,42,0.07)',
    text: '#0e1729',
    muted: '#64748b',
    line: 'rgba(15,23,42,0.18)',
    panel: 'rgba(241,245,253,0.95)',
    cyan: '#0891b2',
    violet: '#7c3aed',
    green: '#059669',
    amber: '#b45309',
    rose: '#e11d48',
    blue: '#2563eb',
  },
};

const players = new Set();
let currentTheme = 'dark';

export function setVizTheme(theme) {
  currentTheme = theme === 'light' ? 'light' : 'dark';
  players.forEach((p) => p.draw());
}

export function vizTheme() {
  return currentTheme;
}

function hexToRgb(hex) {
  const h = hex.replace('#', '');
  const v = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [parseInt(v.slice(0, 2), 16), parseInt(v.slice(2, 4), 16), parseInt(v.slice(4, 6), 16)];
}

function rgba(hex, a) {
  const [r, g, b] = hexToRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}

function resolve(token, P) {
  if (!token) return P.text;
  if (token === 'transparent' || token === 'none') return token;
  if (token.startsWith('#') || token.startsWith('rgb')) return token;
  return P[token] || P.text;
}

function stateStyle(state, P) {
  switch (state) {
    case 'active':
      return { fill: rgba(P.cyan, 0.16), stroke: P.cyan, text: P.text, glow: P.cyan };
    case 'compare':
      return { fill: rgba(P.amber, 0.18), stroke: P.amber, text: P.text, glow: null };
    case 'done':
      return { fill: rgba(P.green, 0.14), stroke: P.green, text: P.text, glow: null };
    case 'found':
      return { fill: rgba(P.green, 0.34), stroke: P.green, text: P.text, glow: P.green };
    case 'pivot':
      return { fill: rgba(P.violet, 0.2), stroke: P.violet, text: P.text, glow: null };
    case 'new':
      return { fill: rgba(P.violet, 0.28), stroke: P.violet, text: P.text, glow: P.violet };
    case 'range':
      return { fill: rgba(P.blue, 0.12), stroke: P.blue, text: P.text, glow: null };
    case 'ghost':
      return { fill: 'transparent', stroke: P.line, text: P.muted, glow: null, dashed: true, alpha: 0.55 };
    default:
      return { fill: P.panel, stroke: P.line, text: P.text, glow: null };
  }
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.lineTo(x + w - rr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
  ctx.lineTo(x + w, y + h - rr);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
  ctx.lineTo(x + rr, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
  ctx.lineTo(x, y + rr);
  ctx.quadraticCurveTo(x, y, x + rr, y);
  ctx.closePath();
}

function setFont(ctx, { size = 14, bold = false, mono = false } = {}) {
  ctx.font = `${bold ? 700 : 500} ${size}px ${mono ? MONO : SANS}`;
}

function drawText(ctx, el, P) {
  const size = el.size || 14;
  setFont(ctx, { size, bold: el.bold, mono: el.mono });
  ctx.fillStyle = resolve(el.color, P);
  ctx.textAlign = el.align || 'left';
  ctx.textBaseline = el.baseline || 'middle';
  ctx.globalAlpha = el.alpha ?? 1;
  ctx.fillText(el.text, el.x, el.y);
  ctx.globalAlpha = 1;
}

function drawCell(ctx, el, P) {
  const w = el.w || 54;
  const h = el.h || 54;
  const st = stateStyle(el.state, P);
  const alpha = el.alpha ?? 1;
  ctx.globalAlpha = alpha;

  if (st.glow) {
    ctx.save();
    ctx.shadowColor = rgba(st.glow, 0.65);
    ctx.shadowBlur = 16;
    roundRect(ctx, el.x, el.y, w, h, el.radius ?? 9);
    ctx.fillStyle = st.fill;
    ctx.fill();
    ctx.restore();
  }

  roundRect(ctx, el.x, el.y, w, h, el.radius ?? 9);
  ctx.fillStyle = el.fill ? resolve(el.fill, P) : st.fill;
  ctx.fill();
  if (el.stroke !== false) {
    ctx.setLineDash(st.dashed ? [5, 4] : []);
    ctx.strokeStyle = el.stroke ? resolve(el.stroke, P) : st.stroke;
    ctx.lineWidth = el.lineWidth || 1.4;
    ctx.stroke();
    ctx.setLineDash([]);
  }

  if (el.label !== undefined) {
    const hasSub = el.sub !== undefined;
    const cy = el.y + h / 2 + (hasSub ? -7 : 0);
    setFont(ctx, { size: el.size || 17, bold: true, mono: true });
    ctx.fillStyle = resolve(el.textColor, P) || st.text;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = el.textColor ? resolve(el.textColor, P) : st.text;
    ctx.fillText(String(el.label), el.x + w / 2, cy);
    if (hasSub) {
      setFont(ctx, { size: 9.5, bold: false, mono: true });
      ctx.fillStyle = P.muted;
      ctx.fillText(String(el.sub), el.x + w / 2, el.y + h / 2 + 12);
    }
  }

  if (el.note) {
    setFont(ctx, { size: 10.5, bold: false, mono: true });
    ctx.fillStyle = el.noteColor ? resolve(el.noteColor, P) : P.muted;
    ctx.textAlign = 'center';
    ctx.fillText(el.note, el.x + w / 2, el.y + h + 13);
  }
  ctx.globalAlpha = 1;
}

function drawCircle(ctx, el, P) {
  const st = stateStyle(el.state, P);
  const r = el.r || 22;
  ctx.globalAlpha = el.alpha ?? 1;
  if (st.glow) {
    ctx.save();
    ctx.shadowColor = rgba(st.glow, 0.6);
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(el.cx, el.cy, r, 0, Math.PI * 2);
    ctx.fillStyle = st.fill;
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(el.cx, el.cy, r, 0, Math.PI * 2);
  ctx.fillStyle = el.fill ? resolve(el.fill, P) : st.fill;
  ctx.fill();
  if (el.stroke !== false) {
    ctx.setLineDash(st.dashed ? [4, 3] : []);
    ctx.strokeStyle = el.stroke ? resolve(el.stroke, P) : st.stroke;
    ctx.lineWidth = el.lineWidth || 1.5;
    ctx.stroke();
    ctx.setLineDash([]);
  }
  setFont(ctx, { size: el.size || 13, bold: true, mono: true });
  ctx.fillStyle = el.textColor ? resolve(el.textColor, P) : st.text;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(el.label ?? ''), el.cx, el.cy);
  ctx.globalAlpha = 1;
}

function drawArrow(ctx, el, P) {
  const color = resolve(el.color || 'muted', P);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = el.width || 1.6;
  ctx.globalAlpha = el.alpha ?? 1;
  if (el.dashed) ctx.setLineDash([5, 4]);

  ctx.beginPath();
  ctx.moveTo(el.x1, el.y1);
  if (el.curve) {
    const mx = (el.x1 + el.x2) / 2;
    const my = (el.y1 + el.y2) / 2 + el.curve;
    ctx.quadraticCurveTo(mx, my, el.x2, el.y2);
  } else {
    ctx.lineTo(el.x2, el.y2);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  if (el.head !== false) {
    const angle = el.curve
      ? Math.atan2(el.y2 - ((el.y1 + el.y2) / 2 + el.curve), el.x2 - (el.x1 + el.x2) / 2)
      : Math.atan2(el.y2 - el.y1, el.x2 - el.x1);
    const size = el.headSize || 8;
    ctx.beginPath();
    ctx.moveTo(el.x2, el.y2);
    ctx.lineTo(el.x2 - size * Math.cos(angle - 0.42), el.y2 - size * Math.sin(angle - 0.42));
    ctx.lineTo(el.x2 - size * Math.cos(angle + 0.42), el.y2 - size * Math.sin(angle + 0.42));
    ctx.closePath();
    ctx.fill();
  }

  if (el.label) {
    const mx = (el.x1 + el.x2) / 2;
    const my = (el.y1 + el.y2) / 2 + (el.curve || 0) * 0.5 - 9;
    setFont(ctx, { size: 10.5, bold: true, mono: true });
    const tw = ctx.measureText(el.label).width;
    roundRect(ctx, mx - tw / 2 - 5, my - 9, tw + 10, 18, 5);
    ctx.fillStyle = P.bg;
    ctx.fill();
    ctx.fillStyle = resolve(el.labelColor || el.color || 'muted', P);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(el.label, mx, my);
  }
  ctx.globalAlpha = 1;
}

function drawRect(ctx, el, P) {
  ctx.globalAlpha = el.alpha ?? 1;
  roundRect(ctx, el.x, el.y, el.w, el.h, el.radius ?? 10);
  if (el.fill) {
    ctx.fillStyle = resolve(el.fill, P);
    ctx.fill();
  }
  if (el.color !== 'none') {
    ctx.strokeStyle = resolve(el.color || 'line', P);
    ctx.lineWidth = el.width || 1.2;
    if (el.dashed) ctx.setLineDash([5, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.globalAlpha = 1;
}

function drawLine(ctx, el, P) {
  ctx.globalAlpha = el.alpha ?? 1;
  ctx.strokeStyle = resolve(el.color || 'line', P);
  ctx.lineWidth = el.width || 1.2;
  if (el.dashed) ctx.setLineDash([5, 4]);
  ctx.beginPath();
  ctx.moveTo(el.x1, el.y1);
  ctx.lineTo(el.x2, el.y2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
}

function drawPath(ctx, el, P) {
  if (!el.d) return;
  ctx.globalAlpha = el.alpha ?? 1;
  const p = new Path2D(el.d);
  if (el.fill) {
    ctx.fillStyle = resolve(el.fill, P);
    ctx.fill(p);
  }
  ctx.strokeStyle = resolve(el.color || 'cyan', P);
  ctx.lineWidth = el.width || 2;
  if (el.dashed) ctx.setLineDash([6, 5]);
  ctx.stroke(p);
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;
}

function drawBar(ctx, el, P) {
  ctx.globalAlpha = el.alpha ?? 1;
  roundRect(ctx, el.x, el.y, el.w, el.h, el.radius ?? 4);
  ctx.fillStyle = resolve(el.color || 'cyan', P);
  ctx.fill();
  if (el.label) {
    setFont(ctx, { size: 10.5, bold: true, mono: true });
    ctx.fillStyle = el.labelColor ? resolve(el.labelColor, P) : P.text;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(el.label, el.x + el.w / 2, el.y + el.h - 4);
  }
  ctx.globalAlpha = 1;
}

function drawTag(ctx, el, P) {
  const size = el.size || 11;
  setFont(ctx, { size, bold: true, mono: true });
  const text = String(el.text);
  const tw = ctx.measureText(text).width;
  const padX = 7;
  const h = el.h || 19;
  let x = el.x;
  if (el.align === 'center') x -= tw / 2 + padX;
  if (el.align === 'right') x -= tw + padX * 2;
  const color = resolve(el.color || 'cyan', P);
  roundRect(ctx, x, el.y - h / 2, tw + padX * 2, h, 5);
  ctx.fillStyle = rgba(P.bg === '#ffffff' ? '#ffffff' : P.bg, 0.92);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + padX, el.y + 0.5);
}

function drawPointer(ctx, el, P) {
  const color = resolve(el.color || 'cyan', P);
  ctx.globalAlpha = el.alpha ?? 1;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(el.x, el.y + 5);
  ctx.lineTo(el.x - 6, el.y - 4);
  ctx.lineTo(el.x + 6, el.y - 4);
  ctx.closePath();
  ctx.fill();
  setFont(ctx, { size: 10.5, bold: true, mono: true });
  const tw = ctx.measureText(el.label).width;
  roundRect(ctx, el.x - tw / 2 - 5, el.y - 22, tw + 10, 16, 5);
  ctx.fillStyle = rgba(P.bg === '#ffffff' ? '#ffffff' : P.bg, 0.94);
  ctx.fill();
  ctx.strokeStyle = color;
  ctx.stroke();
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(el.label, el.x, el.y - 13.5);
  ctx.globalAlpha = 1;
}

function drawElement(ctx, el, P) {
  switch (el.t) {
    case 'text':
      drawText(ctx, el, P);
      break;
    case 'cell':
      drawCell(ctx, el, P);
      break;
    case 'circle':
      drawCircle(ctx, el, P);
      break;
    case 'arrow':
      drawArrow(ctx, el, P);
      break;
    case 'rect':
      drawRect(ctx, el, P);
      break;
    case 'line':
      drawLine(ctx, el, P);
      break;
    case 'path':
      drawPath(ctx, el, P);
      break;
    case 'bar':
      drawBar(ctx, el, P);
      break;
    case 'tag':
      drawTag(ctx, el, P);
      break;
    case 'pointer':
      drawPointer(ctx, el, P);
      break;
    default:
      break;
  }
}

function drawFrame(ctx, frame, P, alpha = 1) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = P.bg;
  ctx.fillRect(0, 0, W, H);

  // 背景点阵
  ctx.fillStyle = P.dot;
  for (let x = 24; x < W; x += 40) {
    for (let y = 24; y < H; y += 40) {
      ctx.fillRect(x, y, 1.6, 1.6);
    }
  }

  if (!frame || !Array.isArray(frame.els)) return;
  ctx.globalAlpha = alpha;
  frame.els.forEach((el) => {
    if (el.alpha === 0) return;
    drawElement(ctx, el, P);
  });
  ctx.globalAlpha = 1;
}

export class Player {
  constructor({ canvas, frames = [], interval = 1150, onUpdate = null }) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.frames = frames;
    this.interval = interval;
    this.speed = 1;
    this.index = 0;
    this.playing = false;
    this.timer = null;
    this.onUpdate = onUpdate;
    this.prevFrame = null;
    this.prevStart = 0;
    this.rafId = null;
    this.resize();

    players.add(this);
    this.draw();
    this.emit();
  }

  resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    this.canvas.width = W * dpr;
    this.canvas.height = H * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.dpr = dpr;
  }

  get total() {
    return this.frames.length;
  }

  get current() {
    return this.frames[this.index];
  }

  setFrames(frames, { keepIndex = false } = {}) {
    this.pause();
    this.frames = Array.isArray(frames) ? frames : [];
    if (!keepIndex) this.index = 0;
    if (this.index > this.frames.length - 1) this.index = Math.max(0, this.frames.length - 1);
    this.prevFrame = null;
    this.draw();
    this.emit();
  }

  setSpeed(mult) {
    this.speed = mult;
    if (this.playing) {
      this.pause();
      this.play();
    }
  }

  play() {
    if (this.playing || this.frames.length < 2) return;
    if (this.index >= this.frames.length - 1) {
      this.index = 0;
      this.prevFrame = null;
      this.draw();
    }
    this.playing = true;
    this.emit();
    const tick = () => {
      if (!this.playing) return;
      if (this.index >= this.frames.length - 1) {
        this.pause();
        return;
      }
      this.step(1);
      this.timer = setTimeout(tick, this.interval / this.speed);
    };
    this.timer = setTimeout(tick, this.interval / this.speed);
  }

  pause() {
    this.playing = false;
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
    this.emit();
  }

  toggle() {
    if (this.playing) this.pause();
    else this.play();
  }

  step(delta) {
    const next = Math.max(0, Math.min(this.frames.length - 1, this.index + delta));
    if (next === this.index) return;
    this.prevFrame = this.current;
    this.prevStart = performance.now();
    this.index = next;
    this.animate();
    this.emit();
  }

  next() {
    this.pause();
    this.step(1);
  }

  prev() {
    this.pause();
    this.step(-1);
  }

  seek(i) {
    const next = Math.max(0, Math.min(this.frames.length - 1, i));
    if (next === this.index) return;
    this.prevFrame = this.current;
    this.prevStart = performance.now();
    this.index = next;
    this.animate();
    this.emit();
  }

  reset() {
    this.pause();
    this.index = 0;
    this.prevFrame = null;
    this.draw();
    this.emit();
  }

  animate() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    const start = this.prevStart;
    const from = this.prevFrame;
    const duration = 150;
    const loop = (now) => {
      const t = Math.min(1, (now - start) / duration);
      this.draw(from ? { from, alpha: 1 - t } : null);
      if (t < 1) this.rafId = requestAnimationFrame(loop);
      else {
        this.rafId = null;
        this.prevFrame = null;
        this.draw();
      }
    };
    this.rafId = requestAnimationFrame(loop);
  }

  draw(overlay = null) {
    const P = PALETTES[currentTheme];
    if (!this.ctx) return;
    const frame = this.current;
    drawFrame(this.ctx, frame, P);
    if (overlay && overlay.from) {
      drawFrame(this.ctx, overlay.from, P, overlay.alpha);
    }
    if (!frame) {
      const P2 = PALETTES[currentTheme];
      setFont(this.ctx, { size: 14 });
      this.ctx.fillStyle = P2.muted;
      this.ctx.textAlign = 'center';
      this.ctx.fillText('调整参数后生成动画帧', W / 2, H / 2);
    }
  }

  emit() {
    if (this.onUpdate) {
      this.onUpdate({
        index: this.index,
        total: this.frames.length,
        frame: this.current,
        playing: this.playing,
      });
    }
  }

  destroy() {
    this.pause();
    if (this.rafId) cancelAnimationFrame(this.rafId);
    players.delete(this);
  }
}

export function createPlayer(opts) {
  return new Player(opts);
}

/** 路由切换时统一回收播放器，避免定时器与 canvas 引用泄漏 */
export function disposeAllPlayers() {
  [...players].forEach((p) => p.destroy());
  players.clear();
}

export { PALETTES };

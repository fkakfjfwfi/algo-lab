/** 场景搭建工具箱：把常见数据结构布局收敛成少量函数，章节只描述状态。 */
import { W } from './engine.js';

export const frame = (caption, els, extra = {}) => ({ caption, els, ...extra });

export const T = (x, y, text, o = {}) => ({
  t: 'text',
  x,
  y,
  text: String(text),
  size: o.size || 14,
  color: o.color || 'text',
  align: o.align || 'left',
  bold: o.bold || false,
  mono: o.mono || false,
  baseline: o.baseline || 'middle',
  alpha: o.alpha ?? 1,
});

export const cell = (x, y, label, o = {}) => ({
  t: 'cell',
  x,
  y,
  label,
  w: o.w || 52,
  h: o.h || 52,
  state: o.state || 'idle',
  sub: o.sub,
  note: o.note,
  noteColor: o.noteColor,
  radius: o.radius,
  alpha: o.alpha ?? 1,
  size: o.size,
});

export const circle = (cx, cy, label, o = {}) => ({
  t: 'circle',
  cx,
  cy,
  r: o.r || 21,
  label,
  state: o.state || 'idle',
  size: o.size || 13,
  alpha: o.alpha ?? 1,
  stroke: o.stroke,
});

export const arrow = (x1, y1, x2, y2, o = {}) => ({
  t: 'arrow',
  x1,
  y1,
  x2,
  y2,
  label: o.label,
  color: o.color || 'muted',
  dashed: o.dashed || false,
  curve: o.curve || 0,
  width: o.width || 1.6,
  head: o.head !== false,
  alpha: o.alpha ?? 1,
  headSize: o.headSize,
});

export const line = (x1, y1, x2, y2, o = {}) => ({
  t: 'line',
  x1,
  y1,
  x2,
  y2,
  color: o.color || 'line',
  width: o.width || 1.2,
  dashed: o.dashed || false,
  alpha: o.alpha ?? 1,
});

export const rect = (x, y, w, h, o = {}) => ({
  t: 'rect',
  x,
  y,
  w,
  h,
  color: o.color || 'line',
  fill: o.fill,
  radius: o.radius ?? 10,
  dashed: o.dashed || false,
  width: o.width || 1.2,
  alpha: o.alpha ?? 1,
});

export const bar = (x, y, w, h, o = {}) => ({
  t: 'bar',
  x,
  y,
  w,
  h,
  color: o.color || 'cyan',
  label: o.label,
  alpha: o.alpha ?? 1,
  radius: o.radius,
});

export const path = (d, o = {}) => ({
  t: 'path',
  d,
  color: o.color || 'cyan',
  width: o.width || 2,
  dashed: o.dashed || false,
  fill: o.fill,
  alpha: o.alpha ?? 1,
});

export const tag = (x, y, text, o = {}) => ({
  t: 'tag',
  x,
  y,
  text,
  color: o.color || 'cyan',
  align: o.align || 'left',
  size: o.size || 10.5,
});

export const pointer = (x, y, label, o = {}) => ({
  t: 'pointer',
  x,
  y,
  label,
  color: o.color || 'cyan',
  alpha: o.alpha ?? 1,
});

/** 画布顶部标题 */
export function stageTitle(title, sub) {
  const els = [T(36, 34, title, { size: 16, bold: true })];
  if (sub) els.push(T(36, 56, sub, { size: 11.5, color: 'muted', mono: true }));
  return els;
}

/** 图例 */
export function legend(items, x = 36, y = 494) {
  let cursor = x;
  return items.map((item) => {
    const group = [
      circle(cursor + 5, y, '', { r: 5, stroke: 'none', state: item.state || 'idle', fill: item.color }),
      T(cursor + 16, y, item.label, { size: 11, color: 'muted' }),
    ];
    cursor += 26 + item.label.length * 11.5;
    return group;
  }).flat();
}

/**
 * 一行等宽单元格（数组 / 序列）
 * @returns {{els:Array, startX:number, cellX:Function, centerX:Function, width:number, w:number, gap:number}}
 */
export function arrayRow(values, opts = {}) {
  const w = opts.w || 52;
  const h = opts.h || 52;
  const gap = opts.gap ?? 10;
  const n = values.length;
  const width = n * w + (n - 1) * gap;
  const startX = opts.x ?? (W - width) / 2;
  const y = opts.y ?? 200;
  const els = [];

  const stateAt = typeof opts.state === 'function' ? opts.state : (i) => opts.states?.[i] || 'idle';
  const subAt = typeof opts.sub === 'function' ? opts.sub : (i) => opts.subs?.[i];
  const noteAt = typeof opts.note === 'function' ? opts.note : (i) => opts.notes?.[i];
  const labelAt = typeof opts.label === 'function' ? opts.label : (i) => values[i];

  values.forEach((v, i) => {
    els.push(
      cell(startX + i * (w + gap), y, labelAt(i), {
        w,
        h,
        state: stateAt(i),
        sub: subAt(i),
        note: noteAt(i),
        noteColor: opts.noteColor,
        size: opts.size,
      })
    );
  });

  if (opts.indexLabels !== false) {
    values.forEach((v, i) => {
      els.push(
        T(startX + i * (w + gap) + w / 2, y + h + (opts.notes ? 30 : 15), i, {
          size: 10,
          color: 'muted',
          align: 'center',
          mono: true,
        })
      );
    });
  }

  const cellX = (i) => startX + i * (w + gap);
  const centerX = (i) => startX + i * (w + gap) + w / 2;
  return { els, startX, cellX, centerX, width, w, h, gap, y, endX: startX + width };
}

/** 数组下方的区间括号（二分 / 归并） */
export function bracket(x1, x2, y, label, color = 'cyan') {
  const els = [
    line(x1, y, x2, y, { color, width: 1.6 }),
    line(x1, y - 6, x1, y, { color, width: 1.6 }),
    line(x2, y - 6, x2, y, { color, width: 1.6 }),
  ];
  if (label) els.push(T((x1 + x2) / 2, y - 14, label, { size: 10.5, color, align: 'center', mono: true }));
  return els;
}

/** 链表节点布局 */
export function listNodes(values, opts = {}) {
  const w = opts.w || 70;
  const h = opts.h || 46;
  const gap = opts.gap ?? 58;
  const n = values.length;
  const width = n * w + (n - 1) * gap;
  const startX = opts.x ?? (W - width) / 2;
  const y = opts.y ?? 210;
  const els = [];
  const stateAt = typeof opts.state === 'function' ? opts.state : (i) => opts.states?.[i] || 'idle';

  values.forEach((v, i) => {
    const x = startX + i * (w + gap);
    els.push(cell(x, y, v, { w, h, state: stateAt(i), size: 15 }));
    // 数据域 / 指针域分隔
    els.push(line(x + w - 18, y, x + w - 18, y + h, { color: 'line' }));
    els.push(T(x + w - 9, y + h / 2, '•', { size: 16, color: 'muted', align: 'center' }));
    if (i < n - 1) {
      els.push(arrow(x + w + 4, y + h / 2, x + w + gap - 6, y + h / 2, { color: 'line', width: 1.4 }));
    }
    if (opts.addresses) {
      els.push(T(x + w / 2, y + h + 16, opts.addresses[i], { size: 9.5, color: 'muted', align: 'center', mono: true }));
    }
  });
  if (opts.addresses) {
    els.push(
      T(startX - 14, y + h / 2, 'head', { size: 11, color: 'cyan', align: 'right', mono: true }),
      arrow(startX - 10, y + h / 2, startX - 2, y + h / 2, { color: 'cyan', width: 1.4 })
    );
  }
  if (opts.tailNull !== false) {
    const lastX = startX + (n - 1) * (w + gap) + w;
    els.push(T(lastX + 22, y + h / 2, 'null', { size: 11, color: 'muted', mono: true }));
    els.push(arrow(lastX + 4, y + h / 2, lastX + 16, y + h / 2, { color: 'line', width: 1.2 }));
  }
  return { els, startX, y, w, h, gap, centerX: (i) => startX + i * (w + gap) + w / 2 };
}

/** 由数组构造完全二叉树布局（堆） */
export function heapLayout(values, opts = {}) {
  const y0 = opts.y0 ?? 120;
  const dy = opts.dy ?? 76;
  const r = opts.r || 21;
  const nodes = values.map((v, i) => {
    const depth = Math.floor(Math.log2(i + 1));
    const first = 2 ** depth - 1;
    const count = 2 ** depth;
    const pos = i - first;
    const spacing = Math.max(46, 300 / count);
    const x = W / 2 + (pos - (count - 1) / 2) * spacing * 1.7;
    return { v, i, depth, x, y: y0 + depth * dy, r };
  });
  return nodes;
}

/** 根据 BST 的 in-order 排名布局 */
export function bstLayout(root, opts = {}) {
  const x0 = opts.x0 ?? 120;
  const x1 = opts.x1 ?? 880;
  const y0 = opts.y0 ?? 110;
  const dy = opts.dy ?? 78;
  const r = opts.r || 21;
  const list = [];
  const walk = (node, depth = 0) => {
    if (!node) return;
    walk(node.left, depth + 1);
    list.push({ node, depth });
    walk(node.right, depth + 1);
  };
  walk(root);
  const n = Math.max(1, list.length);
  const map = new Map();
  list.forEach((item, rank) => {
    const x = x0 + ((rank + 0.5) * (x1 - x0)) / n;
    const y = y0 + item.depth * dy;
    map.set(item.node, { x, y, depth: item.depth, v: item.node.v, r });
  });
  return { nodes: [...map.values()], map, list };
}

/** 普通树的显式坐标布局：nodes = [{id,v,x,y}]，edges = [[fromId,toId]] */
export function graphEls(nodes, edges, opts = {}) {
  const els = [];
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const r = opts.r || 21;
  edges.forEach(([a, b, o = {}]) => {
    const na = byId.get(a);
    const nb = byId.get(b);
    if (!na || !nb) return;
    const dx = nb.x - na.x;
    const dy = nb.y - na.y;
    const len = Math.hypot(dx, dy) || 1;
    els.push(
      line(
        na.x + (dx / len) * r,
        na.y + (dy / len) * r,
        nb.x - (dx / len) * r,
        nb.y - (dy / len) * r,
        { color: o.color || 'line', width: o.width || 1.5, dashed: o.dashed }
      )
    );
    if (o.weight !== undefined) {
      els.push(
        T((na.x + nb.x) / 2, (na.y + nb.y) / 2 - 8, o.weight, {
          size: 10.5,
          color: o.labelColor || 'muted',
          align: 'center',
          mono: true,
        })
      );
    }
  });
  nodes.forEach((n) => {
    els.push(
      circle(n.x, n.y, n.v, {
        r,
        state: n.state || 'idle',
        size: n.size || 12.5,
        alpha: n.alpha ?? 1,
      })
    );
    if (n.note) {
      els.push(T(n.x, n.y + r + 13, n.note, { size: 9.5, color: n.noteColor || 'muted', align: 'center', mono: true }));
    }
  });
  return els;
}

/** 二维表格（DP / 哈希桶可视化） */
export function tableEls(matrix, opts = {}) {
  const cw = opts.cw || 50;
  const ch = opts.ch || 38;
  const x = opts.x ?? 120;
  const y = opts.y ?? 120;
  const els = [];
  const stateAt = typeof opts.state === 'function' ? opts.state : (r, c) => opts.states?.[r]?.[c] || 'idle';
  const rows = matrix.length;
  const cols = matrix[0]?.length || 0;

  if (opts.colHeaders) {
    opts.colHeaders.forEach((h, c) => {
      els.push(T(x + c * cw + cw / 2, y - 15, h, { size: 10.5, color: 'muted', align: 'center', mono: true }));
    });
  }
  if (opts.rowHeaders) {
    opts.rowHeaders.forEach((h, r) => {
      els.push(T(x - 12, y + r * ch + ch / 2, h, { size: 10.5, color: 'muted', align: 'right', mono: true }));
    });
  }
  const stateFill = {
    active: 'rgba(34,211,238,0.18)',
    compare: 'rgba(251,191,36,0.18)',
    done: 'rgba(52,211,153,0.16)',
    pivot: 'rgba(167,139,250,0.2)',
    found: 'rgba(52,211,153,0.34)',
  };

  matrix.forEach((row, r) => {
    row.forEach((val, c) => {
      const st = stateAt(r, c);
      if (st && st !== 'idle') {
        els.push(
          rect(x + c * cw + 1, y + r * ch + 1, cw - 2, ch - 2, {
            color: 'none',
            fill: stateFill[st] || 'rgba(34,211,238,0.12)',
            radius: 3,
          })
        );
      }
      els.push(rect(x + c * cw, y + r * ch, cw, ch, { color: 'line', radius: 3 }));
      els.push(
        T(x + c * cw + cw / 2, y + r * ch + ch / 2, val === null || val === undefined ? '' : val, {
          size: opts.size || 12,
          color: 'text',
          align: 'center',
          mono: true,
        })
      );
    });
  });
  return els;
}

/** 复杂度增长曲线 */
export function growthCurve(fn, { x = 140, y = 420, w = 700, h = 280, label, color = 'cyan', maxX = 100, maxY = null, steps = 60 }) {
  const els = [];
  let top = maxY;
  if (top === null) {
    top = 0;
    for (let i = 1; i <= steps; i += 1) {
      const xx = (i / steps) * maxX;
      top = Math.max(top, fn(xx));
    }
    top = Math.max(top, 1);
  }
  const px = (v) => x + (v / maxX) * w;
  const py = (v) => y - (Math.min(v, top) / top) * h;
  let d = '';
  for (let i = 0; i <= steps; i += 1) {
    const xx = (i / steps) * maxX;
    const yy = fn(xx);
    d += `${i === 0 ? 'M' : 'L'}${px(xx).toFixed(2)},${py(yy).toFixed(2)} `;
  }
  els.push(path(d, { color, width: 2.4 }));
  return { els, px, py, top };
}

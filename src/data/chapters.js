import ch00 from './ch00.js';
import ch01 from './ch01.js';
import ch02 from './ch02.js';
import ch03 from './ch03.js';
import ch04 from './ch04.js';
import ch05 from './ch05.js';
import ch06 from './ch06.js';
import ch07 from './ch07.js';
import ch08 from './ch08.js';
import ch09 from './ch09.js';
import ch10 from './ch10.js';
import ch11 from './ch11.js';
import ch12 from './ch12.js';

export const chapters = [ch00, ch01, ch02, ch03, ch04, ch05, ch06, ch07, ch08, ch09, ch10, ch11, ch12];

export const chapterMap = new Map(chapters.map((c) => [c.id, c]));
export const chapterBySlug = new Map(chapters.map((c) => [c.slug, c]));

/** 两条路线共用同一批章节，只是顺序与「选学」标记不同 */
export const ROUTES = {
  sde: {
    key: 'sde',
    name: '求职面试',
    sub: '高频考点优先',
    desc: '按面试出现频率排序：数组、哈希、链表、栈队列先打底，再上树、图与动态规划；字符串与 B 树作为补充（后者对应 MySQL 索引的高频追问）。适合准备实习 / 校招。',
    ids: ['ch00', 'ch01', 'ch04', 'ch05', 'ch06', 'ch11', 'ch02', 'ch03', 'ch07', 'ch08', 'ch09', 'ch10', 'ch12'],
  },
  exam: {
    key: 'exam',
    name: '408 考研',
    sub: '严格按大纲',
    desc: '按 408 数据结构大纲推进：线性表 → 栈队列 → 树 → 图 → 查找（含 B 树 / B+ 树）→ 排序。递归分治与 DP 标注为选学，用于算法设计题拔高；串（KMP）为教材内容，统考低频但自命题常考。',
    ids: ['ch00', 'ch01', 'ch02', 'ch03', 'ch11', 'ch08', 'ch09', 'ch06', 'ch12', 'ch04', 'ch05', 'ch07', 'ch10'],
    optional: ['ch07', 'ch10', 'ch11'],
  },
};

export function getRoute(key) {
  return ROUTES[key === 'exam' ? 'exam' : 'sde'];
}

export function orderedChapters(key) {
  const route = getRoute(key);
  return route.ids.map((id) => chapterMap.get(id)).filter(Boolean);
}

export function siblings(chapterId, routeKey) {
  const list = orderedChapters(routeKey);
  const i = list.findIndex((c) => c.id === chapterId);
  return {
    prev: i > 0 ? list[i - 1] : null,
    next: i >= 0 && i < list.length - 1 ? list[i + 1] : null,
  };
}

/** 构建后把首页正文（章节清单 / 入口）注入 dist/index.html 的 <!--BOOT--> 占位，供 SEO 与无 JS 降级使用 */
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distIndex = resolve(root, 'dist/index.html');
if (!existsSync(distIndex)) {
  console.error('[boot] dist/index.html 不存在，先运行 vite build');
  process.exit(1);
}

const mod = await import(pathToFileURL(resolve(root, 'src/data/chapters.js')).href);
const chapters = [...mod.chapters].sort((a, b) => a.num - b.num);

const pad = (n) => String(n).padStart(2, '0');
const esc = (s) =>
  String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const labTotal = chapters.reduce((acc, c) => acc + Object.keys(c.labs || {}).length, 0);
const quizTotal = chapters.reduce((acc, c) => acc + (c.quiz || []).length, 0);

const list = chapters
  .map(
    (c) =>
      `<li><a href="#/ch/${c.slug}">${pad(c.num)} ${esc(c.title)}</a> · ${esc(c.subtitle || '')}</li>`
  )
  .join('');

const html = `
      <div class="boot-brand">算法实验室 <span>ALGO LAB</span></div>
      <h1>把算法<b>真正看懂</b>，<br />而不是把代码背下来。</h1>
      <p class="boot-sub">
        ${chapters.length} 个专题 · ${labTotal} 个可单步的 Canvas 动画 · ${quizTotal} 道带解析的自测 ·
        23 个手撕模板 · 85 道题单映射。覆盖 408 考研与求职面试双路线，所有结论都标清楚考法、问法与复杂度。
      </p>
      <h2>专题目录</h2>
      <ul>${list}</ul>
      <div class="boot-actions">
        <a href="#/">进入学习路线 →</a>
        <a href="#/templates">手撕模板墙（23 个）</a>
        <a href="#/problems">题单映射（85 道）</a>
        <a href="#/notebook">错题本</a>
      </div>
      <p class="boot-loading">正在加载交互动画…</p>
      <noscript><p class="boot-noscript">本站的动画、自测与进度记录需要启用 JavaScript；上面的专题目录在任何情况下都可以访问。</p></noscript>
`;

const raw = readFileSync(distIndex, 'utf8');
if (!raw.includes('<!--BOOT-->')) {
  console.warn('[boot] dist/index.html 里没有 <!--BOOT--> 占位，跳过');
  process.exit(0);
}
const out = raw.replace('<!--BOOT-->', html.trim());
writeFileSync(distIndex, out, 'utf8');
console.log(`[boot] 已注入首页静态正文：${chapters.length} 章 / ${labTotal} 动画 / ${quizTotal} 题`);

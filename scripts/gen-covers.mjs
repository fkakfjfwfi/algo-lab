import { createRequire } from 'node:module';
const require = createRequire('file:///E:/deepseek-harness/default-workspace/algo-lab/');
const puppeteer = require('puppeteer-core');

const PUB = 'E:/deepseek-harness/default-workspace/algo-lab/public';

const iconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="#070b14"/>
  <path d="M96 352 L176 160 L240 288 L400 96" stroke="#22d3ee" stroke-width="34" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="400" cy="96" r="32" fill="#a78bfa"/>
</svg>`;

const coverHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; background: #070b14; color: #e7eefb;
    font-family: -apple-system, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif;
    position: relative; overflow: hidden; }
  .grid { position: absolute; inset: 0;
    background-image: linear-gradient(#101a2b 1px, transparent 1px), linear-gradient(90deg, #101a2b 1px, transparent 1px);
    background-size: 56px 56px;
    mask-image: radial-gradient(ellipse 80% 70% at 40% 0%, #000 20%, transparent 75%); }
  .glow { position: absolute; width: 620px; height: 620px; right: -160px; top: -220px; border-radius: 50%;
    background: radial-gradient(circle, rgba(167,139,250,.35), transparent 62%); filter: blur(6px); }
  .glow2 { position: absolute; width: 520px; height: 520px; left: -160px; bottom: -240px; border-radius: 50%;
    background: radial-gradient(circle, rgba(34,211,238,.28), transparent 62%); }
  .wrap { position: relative; padding: 64px 72px; height: 100%; display: flex; flex-direction: column; }
  .brand { display: flex; align-items: center; gap: 14px; font-weight: 800; font-size: 22px; letter-spacing: .02em; }
  .brand small { font-size: 12px; color: #8b9bb4; letter-spacing: .22em; font-weight: 700; }
  h1 { font-size: 74px; line-height: 1.12; letter-spacing: -.02em; margin-top: 44px; }
  h1 b { color: #22d3ee; }
  .sub { margin-top: 22px; color: #a9b7cd; font-size: 25px; line-height: 1.5; max-width: 800px; }
  .tags { margin-top: auto; display: flex; gap: 12px; flex-wrap: wrap; }
  .tag { font-size: 17px; padding: 7px 15px; border-radius: 999px; border: 1px solid #26344a; color: #cdd8ea; background: rgba(24,33,48,.65); }
  .tag.cyan { color: #22d3ee; border-color: rgba(34,211,238,.45); background: rgba(34,211,238,.10); }
  .tag.violet { color: #c4b5fd; border-color: rgba(167,139,250,.45); background: rgba(167,139,250,.10); }
  .tag.green { color: #4ade80; border-color: rgba(52,211,153,.4); background: rgba(52,211,153,.10); }
  .url { margin-top: 22px; font-size: 15px; color: #67788f; letter-spacing: .04em; }
</style></head><body>
  <div class="grid"></div><div class="glow"></div><div class="glow2"></div>
  <div class="wrap">
    <div class="brand">算法实验室 <small>ALGO LAB</small></div>
    <h1>把算法<b>真正看懂</b>，<br>而不是把代码背下来。</h1>
    <div class="sub">13 个专题 · 31 个可单步 Canvas 动画 · 138 道带解析自测<br>408 考研 / 求职面试 双路线 · 23 个手撕模板 · 85 道题单映射</div>
    <div class="tags">
      <span class="tag cyan">交互动画</span>
      <span class="tag violet">408 考点</span>
      <span class="tag green">手撕模板</span>
      <span class="tag">KMP / B 树 / 图 / DP</span>
    </div>
    <div class="url">fkakfjfwfi.github.io/algo-lab</div>
  </div>
</body></html>`;

const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: 'new', args: ['--no-sandbox'] });

// 图标 512 / 192：把 SVG 直接作为页面内容渲染
for (const size of [512, 192]) {
  const p = await browser.newPage();
  await p.setViewport({ width: size, height: size, deviceScaleFactor: 1 });
  await p.setContent(`<html><body style="margin:0">${iconSvg.replace('width="512" height="512"', `width="${size}" height="${size}"`)}</body></html>`, { waitUntil: 'load' });
  await p.screenshot({ path: `${PUB}/icon-${size}.png`, omitBackground: true });
  await p.close();
  console.log('icon-' + size + '.png');
}

// OG 封面 1200x630
const p = await browser.newPage();
await p.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
await p.setContent(coverHtml, { waitUntil: 'load' });
await new Promise((r) => setTimeout(r, 300));
await p.screenshot({ path: `${PUB}/og-cover.png` });
await p.close();
console.log('og-cover.png');
await browser.close();

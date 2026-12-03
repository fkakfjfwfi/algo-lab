/** 关于页：使用方法、资料来源、部署说明、数据管理 */
import { RES } from '../data/resources.js';
import { chapters } from '../data/chapters.js';
import { resetAll, overallStats, exportState } from '../store.js';
import { toast, esc } from '../components/ui.js';

export function renderAbout(root) {
  const stats = overallStats(chapters);
  const resources = Object.values(RES);

  root.innerHTML = `
    <div class="page-enter">
      <h1 style="font-size:30px">关于算法实验室</h1>
      <p class="muted" style="max-width:720px;margin-top:10px;font-size:14px">
        这是一个为「零基础 → 求职 / 408」准备的自学站。所有动画、题目、解析都由本站编写，
        用原生 JavaScript 与 Canvas 实现，构建后是纯静态文件，可以长期托管在 GitHub Pages。
      </p>

      <div class="about-grid" style="margin-top:26px">
        <div class="about-card card">
          <h3>怎么学最有效</h3>
          <ul>
            <li><strong>先猜后点</strong>：看动画前先猜下一步，再点「下一步」验证，比被动观看记得牢。</li>
            <li><strong>改输入</strong>：把数组换成你自己的数据，观察边界情况（空数组、重复值、已有序）。</li>
            <li><strong>对照代码</strong>：动画右侧有同步高亮的 Python 代码，看完动画再自己默写一遍。</li>
            <li><strong>做题</strong>：每章自测必须做完；做错的题进错题本，隔天重做。</li>
            <li><strong>双路线</strong>：准备面试就按「求职面试」顺序，准备 408 就按「408 考研」顺序，内容是同一套，只是先后不同。</li>
          </ul>
        </div>
        <div class="about-card card">
          <h3>内容与来源</h3>
          <p>站点内容参考了公开教材、课程与题单，并经过核对；具体出处均列在每章末尾与下方清单。章节覆盖：</p>
          <ul style="columns:2;font-size:13px">
            ${chapters.map((c) => `<li>${esc(c.title)}</li>`).join('')}
          </ul>
          <p style="margin-top:10px">题目链接指向 LeetCode 中文站原题，不复制题面，尊重版权；解析为本站原创。</p>
        </div>
      </div>

      <h2 class="section-title" style="margin-top:34px">权威资料清单</h2>
      <div class="res-list">
        ${resources
          .map(
            (r) => `<a class="res-item" href="${r.url}" target="_blank" rel="noopener noreferrer">
              <div class="r-name">${esc(r.name)} ↗</div>
              <div class="r-note">${esc(r.note)}</div>
              <div class="r-url">${esc(r.url)}</div>
            </a>`
          )
          .join('')}
      </div>

      <h2 class="section-title" style="margin-top:34px">技术实现</h2>
      <div class="about-grid">
        <div class="about-card card">
          <h3>为什么不是纯静态网页</h3>
          <p>
            页面本身是静态的，但交互全部由 JavaScript 驱动：每个实验室都用「关键帧 + 声明式场景」生成动画，
            支持播放 / 暂停 / 单步 / 调速 / 拖拽进度；用户修改输入后会实时重新计算并重放。
            自测、错题本、连续打卡、学习进度都通过 localStorage 持久化，换设备不会同步，但也不需要账号。
          </p>
          <div class="stack-list">
            <span class="badge cyan">Vite</span>
            <span class="badge cyan">原生 ES Modules</span>
            <span class="badge violet">Canvas 2D</span>
            <span class="badge violet">CSS 变量双主题</span>
            <span class="badge green">localStorage</span>
            <span class="badge green">Hash Router</span>
          </div>
        </div>
        <div class="about-card card">
          <h3>部署到 GitHub Pages</h3>
          <p>构建产物是纯静态文件，推到 <code>gh-pages</code> 分支即可发布（当前站点就是这么部署的）：</p>
          <div class="code-card" style="margin-top:10px">
            <div class="code-card-head"><div class="dots"><i></i><i></i><i></i></div><span class="mono" style="font-size:11.5px;color:var(--muted)">终端</span></div>
            <pre style="max-height:none">npm run build
# 把 dist/ 的内容推到 gh-pages 分支根目录
git push origin gh-pages</pre>
          </div>
          <p style="margin-top:10px">仓库 Settings → Pages → Source 选择 <code>Deploy from a branch</code> +
            <code>gh-pages</code> 即可。若要每次推送自动发布，需仓库令牌带 <code>workflow</code> 权限并提交 GitHub Actions 工作流。</p>
          <p style="margin-top:8px">本地开发：<code>npm install</code> → <code>npm run dev</code>；构建：<code>npm run build</code>。</p>
        </div>
      </div>

      <h2 class="section-title" style="margin-top:34px">你的数据</h2>
      <div class="about-card card">
        <p>当前学习数据：总进度 ${stats.progress}%，已答 ${stats.answered} 题，正确率 ${stats.accuracy}%，连续学习 ${stats.streak} 天。</p>
        <p style="margin-top:8px">所有数据只保存在当前浏览器的 localStorage 中，清理浏览器数据或换设备会丢失。不会上传到任何服务器。</p>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm" data-export>导出进度 JSON</button>
          <label class="btn btn-ghost btn-sm" style="cursor:pointer">
            导入进度 JSON<input type="file" accept="application/json,.json" hidden data-import />
          </label>
          <button class="btn btn-ghost btn-sm" data-reset>清空全部学习数据</button>
        </div>
        <p class="muted" style="margin-top:10px;font-size:12.5px">
          换电脑 / 换浏览器时：先在旧设备导出，再在新设备导入，进度、错题本、打卡记录都会恢复。
        </p>
      </div>

      <p class="muted" style="font-size:12px;margin-top:26px">
        本站用于个人学习，算法思想属于公共知识；外部链接与题目版权归各自作者与平台所有。若发现内容错误，欢迎在仓库提 issue。
      </p>
    </div>
  `;

  root.querySelector('[data-reset]')?.addEventListener('click', () => {
    if (!window.confirm('确定清空全部学习数据？此操作不可撤销。')) return;
    resetAll();
    toast('已清空学习数据');
    renderAbout(root);
  });

  root.querySelector('[data-export]')?.addEventListener('click', () => {
    const data = JSON.stringify(exportState(), null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `algolab-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast('进度已导出');
  });

  root.querySelector('[data-import]')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      if (!data || typeof data !== 'object' || !data.chapters) throw new Error('格式不对');
      if (!window.confirm('导入会覆盖当前浏览器的学习数据，确定继续？')) return;
      localStorage.setItem('algolab.state.v1', JSON.stringify(data));
      location.reload();
    } catch (err) {
      toast('导入失败：不是有效的进度文件', 'bad');
    }
  });
  return () => {};
}

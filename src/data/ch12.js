import { frame, T, cell, circle, arrow, line, rect, tag, pointer, stageTitle, legend, arrayRow, bracket, tableEls } from '../viz/kit.js';
import { W } from '../viz/engine.js';
import { pick } from './resources.js';

/* ------------------------------------------------------------------ *
 * B 树 / B+ 树（408 查找章的核心考点）
 * 约定：m 阶 B 树，每个结点最多 m-1 个关键字、m 个孩子；
 *       非根结点最少 ceil(m/2)-1 个关键字；分裂发生在「溢出成 m 个关键字」时。
 * ------------------------------------------------------------------ */

const parseNums = (s, cap = 9) =>
  String(s || '')
    .split(/[^\-\d]+/)
    .map((x) => Number(x))
    .filter((x) => Number.isFinite(x))
    .slice(0, cap);

const maxKeysOf = (m) => m - 1;
const minKeysOf = (m) => Math.ceil(m / 2) - 1;

const cloneTree = (n, map = new Map()) => {
  const c = { keys: [...n.keys], children: [], leaf: n.leaf };
  map.set(n, c);
  c.children = n.children.map((ch) => cloneTree(ch, map).root);
  return { root: c, map };
};

const treeStats = (root) => {
  let nodes = 0;
  let depth = 0;
  const walk = (n, d) => {
    nodes += 1;
    depth = Math.max(depth, d);
    n.children.forEach((c) => walk(c, d + 1));
  };
  walk(root, 1);
  return { nodes, height: depth };
};

/** 画一棵 B 树：结点是横向槽位矩形，连线落在「孩子对应的关键字间隙」上 */
function drawBTree(root, opts = {}) {
  const levels = [];
  const walk = (n, d) => {
    (levels[d] = levels[d] || []).push(n);
    n.children.forEach((c) => walk(c, d + 1));
  };
  walk(root, 0);

  const posMap = new Map();
  levels.forEach((list, d) => {
    const slot = 880 / list.length;
    list.forEach((n, i) => {
      const w = Math.max(48, n.keys.length * 27 + 14);
      posMap.set(n, { cx: 60 + slot * (i + 0.5), y: 104 + d * 92, w, h: 38, d });
    });
  });

  const els = [];
  levels.forEach((list) =>
    list.forEach((n) =>
      n.children.forEach((c, ci) => {
        const a = posMap.get(n);
        const b = posMap.get(c);
        if (!a || !b) return;
        const kw = a.w / Math.max(1, n.keys.length);
        const sx = a.cx - a.w / 2 + kw * (ci + 0.5);
        els.push(line(sx, a.y + a.h, b.cx, b.y, { color: 'line', width: 1.4 }));
      })
    )
  );

  levels.forEach((list) =>
    list.forEach((n) => {
      const p = posMap.get(n);
      const st = (opts.stateOf && opts.stateOf(n)) || 'idle';
      const fill =
        st === 'active'
          ? 'rgba(34,211,238,0.18)'
          : st === 'compare'
          ? 'rgba(251,191,36,0.2)'
          : st === 'found'
          ? 'rgba(52,211,153,0.32)'
          : undefined;
      els.push(rect(p.cx - p.w / 2, p.y, p.w, p.h, { color: st === 'found' ? 'green' : 'line', radius: 8, width: 1.7, fill }));
      const kw = p.w / Math.max(1, n.keys.length);
      n.keys.forEach((k, i) => {
        if (i > 0) els.push(line(p.cx - p.w / 2 + i * kw, p.y, p.cx - p.w / 2 + i * kw, p.y + p.h, { color: 'line', width: 1 }));
        const hot = opts.hotKey && opts.hotKey.node === n && opts.hotKey.index === i;
        els.push(
          T(p.cx - p.w / 2 + kw * (i + 0.5), p.y + p.h / 2, k, {
            size: 12,
            mono: true,
            align: 'center',
            color: hot ? 'amber' : 'text',
            bold: hot,
          })
        );
      });
      if (!n.keys.length) els.push(T(p.cx, p.y + p.h / 2, '∅', { size: 11, color: 'muted', align: 'center' }));
    })
  );
  return { els, posMap, levels };
}

/** 无动画版本的插入：给「先建树再演示查找」的场景用 */
function insertKey(root, key, order) {
  const maxK = order - 1;
  const splitChild = (parent, idx) => {
    const child = parent.children[idx];
    const mid = Math.floor(order / 2);
    const up = child.keys[mid];
    const right = {
      keys: child.keys.slice(mid + 1),
      children: child.leaf ? [] : child.children.slice(mid + 1),
      leaf: child.leaf,
    };
    child.keys = child.keys.slice(0, mid);
    if (!child.leaf) child.children = child.children.slice(0, mid + 1);
    parent.keys.splice(idx, 0, up);
    parent.children.splice(idx + 1, 0, right);
  };
  const rec = (node) => {
    if (node.leaf) {
      let i = node.keys.length;
      while (i > 0 && node.keys[i - 1] > key) i -= 1;
      node.keys.splice(i, 0, key);
      return;
    }
    let i = 0;
    while (i < node.keys.length && key > node.keys[i]) i += 1;
    rec(node.children[i]);
    if (node.children[i].keys.length > maxK) splitChild(node, i);
  };
  rec(root);
  if (root.keys.length > maxK) {
    const newRoot = { keys: [], children: [root], leaf: false };
    splitChild(newRoot, 0);
    return newRoot;
  }
  return root;
}

/** 从根到目标结点的路径（包含目标本身） */
function pathOf(root, node) {
  const path = [];
  const dfs = (n) => {
    path.push(n);
    if (n === node) return true;
    for (let i = 0; i < n.children.length; i += 1) {
      if (dfs(n.children[i])) return true;
    }
    path.pop();
    return false;
  };
  return dfs(root) ? path : [];
}

/** 在 B 树里查找，返回路径（结点数组）与命中的位置 */
function btreeSearch(root, key) {
  const path = [];
  let cur = root;
  let depth = 1;
  while (cur) {
    path.push(cur);
    for (let i = 0; i < cur.keys.length; i += 1) {
      if (cur.keys[i] === key) return { found: true, node: cur, index: i, path, depth };
      if (key < cur.keys[i]) {
        cur = cur.children[i] || null;
        break;
      }
      if (i === cur.keys.length - 1) cur = cur.children[i + 1] || null;
    }
    if (!cur) break;
    depth += 1;
  }
  return { found: false, node: null, index: -1, path, depth };
}

export default {
  id: 'ch12',
  slug: 'btree',
  num: 12,
  title: 'B 树与 B+ 树',
  subtitle: '为磁盘发明的树：一个结点装一整个磁盘块，把树高压到三层以内',
  level: 4,
  minutes: 70,
  tags: ['408 必考', '查找', '工程常问'],
  lead:
    '408 查找章里，B 树是唯一一个「为外存设计」的结构，也是选择题的固定考点：m 阶 B 树每个结点能放多少关键字、树最少多高、插入怎么分裂、删除怎么借位。这一章先把「为什么需要它」讲清楚，再用两个动画把插入分裂和查找路径走一遍，最后补上 B+ 树——也就是 MySQL 索引真正用的结构。',
  goals: [
    '说清 m 阶 B 树对「关键字个数」和「孩子个数」的约束，包括根结点的特例',
    '给定一个插入序列，能手画 3 阶 B 树的插入与分裂过程',
    '算出一棵 B 树的最大/最小高度，并解释它和磁盘 IO 次数的关系',
    '说清 B+ 树与 B 树的五点区别，以及 MySQL 为什么选 B+ 树',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '为什么需要 B 树：树高就是磁盘 IO 次数',
      html: `
<p>二叉树查找很优雅，但它有个致命前提：<strong>每个结点只存一个关键字</strong>。存 10 亿条记录时，树高约 <code>log₂10⁹ ≈ 30</code>。如果这棵树在磁盘上，每下一层就是一次随机 IO——30 次 IO，机械盘上要 300 毫秒以上。</p>
<p>反过来想：磁盘一次读写的单位是<strong>一个块（block / page，通常 4KB~16KB）</strong>，反正要读一整块，为什么只用一个关键字？如果把一个块塞满关键字（比如 4KB 放 400 个），那么同样 10 亿条记录，树高只有 <code>log₄₀₀10⁹ ≈ 3.3</code>——<strong>三次 IO 就能定位</strong>。</p>
<div class="callout"><b>这就是 B 树的核心思想：</b>把结点做大到「一个磁盘块」，用结点内的一次顺序查找，换掉一层树高带来的一次磁盘 IO。牺牲 CPU（结点内多比几次），换 IO（少读几次盘）——在磁盘面前，这笔交易极其划算。</div>
<h3>408 里怎么考「高度」</h3>
<p>m 阶 B 树含 n 个关键字时，高度的范围是可以算的：</p>
<ul>
  <li><strong>最高</strong>：每个结点都取最少关键字 <code>⌈m/2⌉−1</code>，此时结点最多、树最高。</li>
  <li><strong>最低</strong>：每个结点都取最多关键字 <code>m−1</code>，此时结点最少、树最矮，约 <code>log_m(n+1)</code>。</li>
</ul>
<p>真题常给「3 阶 B 树有 8 个关键字，高度可能是多少」，答案往往是一个区间而不是单值。别急着背公式，先想清楚「最多结点数」怎么数。</p>
<div class="callout exam"><b>408 考法：</b>B 树高度、结点关键字数范围、插入分裂后的形态，几乎每年都有一道选择题。删除的借位/合并偶有出现，大题一般不会让你手画整棵树。</div>
`,
    },
    {
      type: 'section',
      id: 's2',
      title: 'm 阶 B 树的定义：五条约束，一条都不能少',
      html: `
<p>一棵 <strong>m 阶 B 树</strong>（m 路平衡查找树）满足：</p>
<ol>
  <li>每个结点<strong>最多</strong>有 <code>m</code> 棵子树，即最多 <code>m−1</code> 个关键字。</li>
  <li>根结点：若不是叶子，<strong>至少 2 棵子树</strong>（即至少 1 个关键字）；若是叶子，可以没有关键字（空树）。</li>
  <li>除根以外的所有非叶结点：<strong>至少 <code>⌈m/2⌉</code> 棵子树</strong>，即至少 <code>⌈m/2⌉−1</code> 个关键字。</li>
  <li>所有叶结点都出现在<strong>同一层</strong>，并且不带信息（可以看作查找失败的外部结点）。</li>
  <li>结点内的关键字<strong>有序</strong>，且 <code>n</code> 个关键字把值域分成 <code>n+1</code> 段，正好对应 <code>n+1</code> 棵子树：<code>K₁ &lt; K₂ &lt; … &lt; Kₙ</code>，第 <code>i</code> 棵子树里的关键字都落在 <code>(K_{i−1}, K_i)</code> 之间。</li>
</ol>
<div class="table-wrap">
  <table>
    <thead><tr><th>m</th><th>关键字数（非根）</th><th>关键字数（根）</th><th>子树数（非根）</th><th>常见称呼</th></tr></thead>
    <tbody>
      <tr><td>3</td><td>1 ~ 2</td><td>1 ~ 2</td><td>2 ~ 3</td><td>2-3 树（408 最爱考）</td></tr>
      <tr><td>4</td><td>1 ~ 3</td><td>1 ~ 3</td><td>2 ~ 4</td><td>2-3-4 树</td></tr>
      <tr><td>5</td><td>2 ~ 4</td><td>1 ~ 4</td><td>3 ~ 5</td><td>—</td></tr>
      <tr><td>m</td><td>⌈m/2⌉−1 ~ m−1</td><td>1 ~ m−1</td><td>⌈m/2⌉ ~ m</td><td>—</td></tr>
    </tbody>
  </table>
</div>
<div class="callout warn"><b>三个最容易错的地方：</b>①<strong>根结点的下限是 1 个关键字</strong>，不是 <code>⌈m/2⌉−1</code>；②「m 阶」说的是<strong>最多 m 棵子树</strong>，所以最多 <code>m−1</code> 个关键字，别记反；③B 树的所有<strong>叶结点在同一层</strong>——这也意味着它是一棵严格平衡的多路树，查找路径长度相同。</div>
`,
    },
    {
      type: 'lab',
      id: 'bt-search',
    },
    {
      type: 'section',
      id: 's3',
      title: '查找与插入：结点内比一次，树下降一层',
      html: `
<h3>查找</h3>
<p>从根开始，在结点内用顺序（或折半）查找定位关键字：</p>
<ul>
  <li>命中 → 查找成功，<strong>可能在内部结点就结束</strong>（这是 B 树与 B+ 树的关键区别之一）。</li>
  <li>没命中 → 落在某个区间里，沿对应的孩子指针下降一层，重复。</li>
  <li>走到空指针 → 查找失败。</li>
</ul>
<p>因为所有叶子同层，成功查找的比较次数等于「路径上的结点数 × 结点内比较次数」，最坏就是树高。所以 B 树的查找代价 <code>O(log_m n)</code>，重点是<strong>IO 次数 = 树高</strong>。</p>
<h3>插入：先落到叶子，再在路上分裂</h3>
<p>插入总是发生在<strong>叶结点</strong>。步骤：</p>
<ol>
  <li>像查找一样下探，找到应该插入的叶结点。</li>
  <li>把关键字按序插入该结点。</li>
  <li>若该结点关键字数<strong>超过 <code>m−1</code></strong>（溢出成 <code>m</code> 个），就分裂：取<strong>中间</strong>关键字 <code>K_{⌊m/2⌋}</code> 上移到父结点，左右两半各自成为新结点。</li>
  <li>父结点可能因此也溢出，继续向上分裂；若根溢出，就新建一个根，树高加 1。</li>
</ol>
<div class="callout"><b>关键细节：</b>分裂上移的是<strong>中间位置</strong>的关键字，不是最大也不是最小。3 阶 B 树溢出成 3 个关键字时，上移第 2 个（下标 1），左右各留 1 个——这就是 2-3 树的「提中间」。<br>另外：<strong>插入只会让树长高，不会让树变矮</strong>；树高增加只发生在「根分裂」时，且一次只加 1。</div>
<h3>删除（选择题偶尔考）</h3>
<ul>
  <li>删除后关键字数仍 <code>≥ ⌈m/2⌉−1</code>：直接删。</li>
  <li>不够了，但<strong>兄弟够借</strong>：向兄弟借一个，父结点里的分隔关键字下移、兄弟的最小（或最大）关键字上移——这叫<strong>借位（旋转）</strong>。</li>
  <li>兄弟也不够：与兄弟<strong>合并</strong>，同时把父结点里的分隔关键字拉下来。父结点可能因此不够，继续向上处理。</li>
</ul>
`,
    },
    {
      type: 'lab',
      id: 'bt-insert',
    },
    {
      type: 'section',
      id: 's4',
      title: 'B+ 树：内部结点只当路标，叶子串成链表',
      html: `
<p>B+ 树是 B 树的变体，专为「范围查询」优化。把它和 B 树放在一起看，五个区别必须背下来：</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>对比项</th><th>B 树</th><th>B+ 树</th></tr></thead>
    <tbody>
      <tr><td>关键字存放</td><td>每个结点都存记录（或记录指针）</td><td><strong>只有叶子存记录</strong>，内部结点只存索引</td></tr>
      <tr><td>关键字是否重复</td><td>每个关键字只出现一次</td><td>内部结点的关键字<strong>会在叶子再出现一次</strong></td></tr>
      <tr><td>结点与子树的关系</td><td>n 个关键字对应 <strong>n+1</strong> 棵子树</td><td>n 个关键字对应 <strong>n</strong> 棵子树</td></tr>
      <tr><td>查找终点</td><td>可能在内部结点命中</td><td><strong>必须走到叶子</strong>才可能命中</td></tr>
      <tr><td>叶子之间</td><td>无连接</td><td>叶子按大小<strong>串成有序链表</strong>，支持范围扫描</td></tr>
    </tbody>
  </table>
</div>
<h3>为什么 MySQL 的索引是 B+ 树</h3>
<ul>
  <li><strong>一个结点能放更多索引项</strong>：内部结点不存记录，只存 key + 指针，同样的块能装更多路，树更矮。</li>
  <li><strong>范围查询天然高效</strong>：<code>WHERE id BETWEEN 100 AND 200</code> 只要定位到起点叶子，然后沿叶子链表顺序扫，不用反复回根。</li>
  <li><strong>查询性能稳定</strong>：所有查询都要走到叶子，路径长度一致，没有「运气好命中上层」的抖动。</li>
</ul>
<div class="callout exam"><b>一句话记忆法：</b>B 树是「每个结点都可能是答案」，B+ 树是「答案只在叶子，内部结点只是路标，叶子之间还有一条链」。这句话能同时回答 408 选择题和面试追问。</div>
`,
    },
    {
      type: 'lab',
      id: 'bplus',
    },
    {
      type: 'section',
      id: 's5',
      title: '一张表收尾：B 树 / B+ 树 / 二叉排序树 / 红黑树怎么选',
      html: `
<div class="table-wrap">
  <table>
    <thead><tr><th>结构</th><th>查找</th><th>插入删除</th><th>适合场景</th></tr></thead>
    <tbody>
      <tr><td>二叉排序树</td><td>平均 O(log n)，最坏 O(n)</td><td>O(1) 挂节点</td><td>教学；有序数据会退化</td></tr>
      <tr><td>AVL / 红黑树</td><td>O(log n)</td><td>O(log n) + 旋转</td><td><strong>内存</strong>里的有序容器（std::map、Java TreeMap）</td></tr>
      <tr><td>B 树</td><td>O(log_m n)，IO = 树高</td><td>O(log_m n) + 分裂/合并</td><td>文件系统、部分数据库索引</td></tr>
      <tr><td>B+ 树</td><td>同上，且范围查询更快</td><td>同上</td><td><strong>磁盘</strong>上的索引（MySQL InnoDB）</td></tr>
      <tr><td>散列表</td><td>平均 O(1)，不支持范围</td><td>O(1)</td><td>等值查询、缓存</td></tr>
    </tbody>
  </table>
</div>
<div class="callout"><b>面试标准回答：</b>「内存里数据量小、随机访问便宜，用红黑树把树高压到 log₂n 就够了；磁盘上每次访问要按块算，所以要把结点做大、把树高压到 3 层，于是用 B/B+ 树。选 B+ 而不是 B，是因为内部结点不存记录、扇出更大，而且叶子有链表，范围查询不用回根。」</div>
<div class="callout exam"><b>本章小结：</b>408 只需要你拿下三件事——m 阶 B 树的关键字数范围（含根特例）、插入分裂时「上移中间关键字」、B+ 树与 B 树的五点区别。把右边三个动画拖两遍，比抄十遍定义管用。</div>
`,
    },
  ],
  labs: {
    'bt-search': {
      id: 'bt-search',
      title: '在 B 树里查找：一层一次 IO',
      desc: '从根开始，看每次比较如何决定下降方向，以及为什么比较次数最多等于树高。',
      inputs: [
        { key: 'nums', label: '建树序列', type: 'text', value: '5, 3, 8, 1, 9, 2, 7', wide: true },
        { key: 'key', label: '查找关键字', type: 'text', value: '9', wide: false },
      ],
      randomize: () => ({
        nums: Array.from({ length: 7 }, () => 1 + Math.floor(Math.random() * 20)).join(', '),
      }),
      build: ({ nums, key }) => {
        const list = parseNums(nums, 8);
        const target = Number(key);
        const order = 3;
        let root = { keys: [], children: [], leaf: true };
        list.forEach((k) => {
          root = insertKey(root, k, order);
        });
        const m = order;
        const frames = [];

        const render = (caption, { path = [], node = null, index = -1, note, stats = {}, codeLine }) => {
          const pathSet = new Set(path);
          const { els } = drawBTree(root, {
            stateOf: (n) => (n === node ? 'found' : pathSet.has(n) ? 'active' : 'idle'),
            hotKey: node && index >= 0 ? { node, index } : null,
          });
          const { nodes, height } = treeStats(root);
          const els2 = [
            ...stageTitle('B 树查找', `${m} 阶 B 树 · ${nodes} 个结点 · 高度 ${height}`),
            ...els,
            T(36, 486, note || '结点内顺序比较，命中即成功；否则沿区间对应的孩子下降', { size: 11, color: 'muted' }),
            tag(36, 456, `关键字 ${root.keys.length ? '已建树' : '空'}`, { color: 'cyan', size: 11 }),
            tag(150, 456, `已下降 ${path.length} 层`, { color: 'violet', size: 11 }),
          ];
          return frame(caption, els2, { stats: { 树高: height, 结点: nodes, ...stats }, codeLine: codeLine || 2 });
        };

        frames.push(
          render(`先按插入序列建好这棵 ${m} 阶 B 树。目标：查找 ${target}。`, {
            note: '所有叶子在同一层，所以每次查找的路径长度相同',
            codeLine: 1,
          })
        );

        let cur = root;
        let level = 1;
        while (cur) {
          const keysText = cur.keys.length ? cur.keys.join(' , ') : '∅';
          frames.push(
            render(`第 ${level} 层结点 [ ${keysText} ]：在结点内顺序比较 ${target}。`, {
              path: [...pathOf(root, cur)],
              node: cur,
              stats: { 层次: level },
              note: `结点内最多 ${m - 1} 个关键字，比完最多 ${m - 1} 次`,
              codeLine: 2,
            })
          );
          let next = null;
          let hi = -1;
          for (let i = 0; i < cur.keys.length; i += 1) {
            if (cur.keys[i] === target) {
              frames.push(
                render(`命中！${target} 就在第 ${level} 层的内部结点里——B 树的查找可以在非叶结点结束。`, {
                  path: [...pathOf(root, cur)],
                  node: cur,
                  index: i,
                  stats: { 层次: level, 结果: '成功' },
                  note: 'B+ 树在这里不行，它必须走到叶子',
                  codeLine: 4,
                })
              );
              return frames;
            }
            if (target < cur.keys[i]) {
              hi = i;
              break;
            }
          }
          const childIdx = hi === -1 ? cur.keys.length : hi;
          next = cur.children[childIdx] || null;
          frames.push(
            render(
              `${target} ${hi === -1 ? '大于结点内所有关键字' : `落在区间 ( ${hi === 0 ? '−∞' : cur.keys[hi - 1]} , ${cur.keys[hi]} )`}，沿第 ${childIdx + 1} 个孩子指针下降。`,
              {
                path: [...pathOf(root, cur)],
                node: cur,
                stats: { 层次: level, 下一个: childIdx + 1 },
                note: '一次下降 = 一次磁盘 IO',
                codeLine: 3,
              }
            )
          );
          cur = next;
          level += 1;
        }

        frames.push(
          render(`${target} 不在树中：走到了空指针，查找失败。共下降 ${level - 1} 层。`, {
            path: [],
            stats: { 层次: level - 1, 结果: '失败' },
            note: '失败路径同样要走到底，代价与成功查找同阶',
            codeLine: 5,
          })
        );
        return frames;
      },
      code: `class BNode:
    def __init__(self, leaf=True):
        self.keys = []          # 有序关键字
        self.children = []      # 子树，比 keys 多一个
        self.leaf = leaf


def search(node, key):
    """返回 (是否找到, 命中的结点, 该结点内的下标)"""
    depth = 1
    while node is not None:
        i = 0
        while i < len(node.keys) and key > node.keys[i]:
            i += 1
        if i < len(node.keys) and node.keys[i] == key:
            return True, node, i, depth     # 内部结点也可能命中
        if node.leaf:
            return False, None, -1, depth
        node = node.children[i]             # 沿区间对应的孩子下降
        depth += 1


# 3 阶 B 树：非根结点 1~2 个关键字、2~3 个孩子；根结点 1~2 个关键字`,
      note: '注意 while 的边界：i 停在「第一个不小于 key 的位置」，若该位置等于 key 就命中，否则沿 children[i] 下降。',
    },
    'bt-insert': {
      id: 'bt-insert',
      title: '插入与分裂：中间关键字往上跑',
      desc: '逐个插入关键字，看结点什么时候溢出、中间关键字怎么被提上去、树怎么长高。',
      inputs: [
        { key: 'nums', label: '插入序列', type: 'text', value: '5, 3, 8, 1, 9, 2, 7', wide: true },
        { key: 'order', label: '阶数 m', type: 'select', value: '3', options: [{ value: '3', label: '3 阶（2-3 树）' }, { value: '4', label: '4 阶' }] },
      ],
      randomize: () => ({
        nums: Array.from({ length: 7 }, () => 1 + Math.floor(Math.random() * 20)).join(', '),
      }),
      build: ({ nums, order }) => {
        const list = parseNums(nums, 7);
        const m = Number(order) || 3;
        const maxK = maxKeysOf(m);
        const minK = minKeysOf(m);
        const state = { root: { keys: [], children: [], leaf: true } };
        const snaps = [];
        let splits = 0;

        const snap = (caption, meta = {}) => snaps.push({ ...meta, caption });

        function splitChild(parent, idx) {
          const child = parent.children[idx];
          const mid = Math.floor(m / 2); // 溢出成 m 个关键字，取中间上移
          const up = child.keys[mid];
          const right = {
            keys: child.keys.slice(mid + 1),
            children: child.leaf ? [] : child.children.slice(mid + 1),
            leaf: child.leaf,
          };
          child.keys = child.keys.slice(0, mid);
          if (!child.leaf) child.children = child.children.slice(0, mid + 1);
          parent.keys.splice(idx, 0, up);
          parent.children.splice(idx + 1, 0, right);
          splits += 1;
          return { up, mid, left: child, right, parent };
        }

        function insertRec(node, key, path) {
          if (node.leaf) {
            let i = node.keys.length;
            while (i > 0 && node.keys[i - 1] > key) i -= 1;
            node.keys.splice(i, 0, key);
            snap(`到达叶结点，把 ${key} 插到第 ${i + 1} 个位置。`, {
              hot: node,
              hotKey: i,
              kind: 'insert',
              note: node.keys.length > maxK ? '关键字数超过 m−1，即将分裂' : '插入后仍不超过 m−1，结束',
              path,
            });
            return;
          }
          let i = 0;
          while (i < node.keys.length && key > node.keys[i]) i += 1;
          snap(`在结点 [ ${node.keys.join(' , ')} ] 里定位：${key} 应该走第 ${i + 1} 个孩子。`, {
            hot: node,
            kind: 'descend',
            path,
            note: '插入只会落在叶结点',
          });
          insertRec(node.children[i], key, [...path, i]);
          const child = node.children[i];
          if (child.keys.length > maxK) {
            snap(`第 ${i + 1} 个孩子有 ${child.keys.length} 个关键字，超过 ${maxK} 个上限 → 准备分裂。`, {
              hot: child,
              kind: 'overflow',
              path: [...path, i],
              note: '溢出的是孩子结点，由父结点来拆',
            });
            const info = splitChild(node, i);
            snap(`分裂完成：中间关键字 ${info.up} 上移到父结点，左右两半各成新结点。`, {
              hot: node,
              hotKey: node.keys.indexOf(info.up),
              kind: 'split',
              path,
              note: `左 ${info.left.keys.length} 个 / 右 ${info.right.keys.length} 个关键字`,
            });
          }
        }

        snap('从空树开始，逐个插入关键字。每次插入都先下探到叶结点。', { path: [], note: `${m} 阶：结点最多 ${maxK} 个关键字，非根最少 ${minK} 个` });

        list.forEach((k) => {
          insertRec(state.root, k, []);
          if (state.root.keys.length > maxK) {
            const info = splitChild({ keys: [], children: [state.root], leaf: false }, 0);
            const newRoot = info.parent;
            state.root = newRoot;
            snap(`根结点也溢出了：新建一个根，中间关键字 ${info.up} 升为新的根，树高 +1。`, {
              hot: newRoot,
              hotKey: 0,
              kind: 'newroot',
              path: [],
              note: '树高只会在根分裂时增加，一次只加 1',
            });
          }
        });

        snap('全部插入完成。注意所有叶结点仍然在同一层——这是 B 树始终平衡的原因。', {
          path: [],
          note: `共发生 ${splits} 次分裂`,
        });

        return snaps.map((s) => {
          const { root: tree, map } = cloneTree(state.root);
          const hot = s.hot ? map.get(s.hot) : null;
          const { els } = drawBTree(tree, {
            stateOf: (n) => (n === hot ? (s.kind === 'split' ? 'found' : 'compare') : 'idle'),
            hotKey: hot && s.hotKey !== undefined ? { node: hot, index: s.hotKey } : null,
          });
          const { nodes, height } = treeStats(tree);
          const els2 = [
            ...stageTitle('B 树插入 · 溢出分裂', `${m} 阶 · 结点最多 ${maxK} 个关键字 · 非根最少 ${minK} 个`),
            ...els,
            line(60, 452, 940, 452, { color: 'line', width: 1, dashed: true }),
            T(60, 470, s.note || '', { size: 11, color: 'muted' }),
            tag(60, 494, `结点 ${nodes}`, { color: 'cyan', size: 11 }),
            tag(160, 494, `高度 ${height}`, { color: 'violet', size: 11 }),
            tag(260, 494, `分裂 ${splits} 次`, { color: 'amber', size: 11 }),
            T(380, 494, `每个结点内关键字有序，n 个关键字对应 n+1 个孩子`, { size: 11, color: 'muted' }),
          ];
          return frame(s.caption, els2, {
            stats: { 结点: nodes, 高度: height, 分裂: splits },
            codeLine: s.kind === 'split' || s.kind === 'overflow' || s.kind === 'newroot' ? 14 : s.kind === 'insert' ? 5 : 2,
          });
        });
      },
      code: `# 3 阶 B 树：最多 2 个关键字、3 个孩子；非根最少 1 个关键字
# 插入总是落在叶结点；结点关键字数 > m-1 时分裂，中间关键字上移

def split_child(parent, i, m):
    child = parent.children[i]
    mid = m // 2                       # 溢出成 m 个，取中间
    up = child.keys[mid]
    right = BNode(child.leaf)
    right.keys = child.keys[mid + 1:]
    if not child.leaf:
        right.children = child.children[mid + 1:]
        child.children = child.children[:mid + 1]
    child.keys = child.keys[:mid]
    parent.keys.insert(i, up)          # 中间关键字升到父结点
    parent.children.insert(i + 1, right)
    return up


def insert(node, key, m):
    if node.leaf:
        i = len(node.keys)
        while i > 0 and node.keys[i - 1] > key:
            i -= 1
        node.keys.insert(i, key)
    else:
        i = 0
        while i < len(node.keys) and key > node.keys[i]:
            i += 1
        insert(node.children[i], key, m)
        if len(node.children[i].keys) > m - 1:     # 回溯路上分裂
            split_child(node, i, m)


def insert_root(root, key, m):
    insert(root, key, m)
    if len(root.keys) > m - 1:         # 根也溢出了：长高一层
        new_root = BNode(False)
        new_root.children.append(root)
        split_child(new_root, 0, m)
        return new_root
    return root`,
      note: '分裂放在「递归返回之后」做，这是最省心的写法：先把关键字塞到叶子，再让路上的父结点逐个处理溢出。',
    },
    bplus: {
      id: 'bplus',
      title: 'B+ 树：叶子链表把范围查询变顺序扫描',
      desc: '内部结点只存路标，叶子存全部关键字并用链表串起来。看一次范围查询怎么只扫叶子。',
      inputs: [
        { key: 'lo', label: '范围起点', type: 'number', value: 10, min: 0, max: 30 },
        { key: 'hi', label: '范围终点', type: 'number', value: 22, min: 0, max: 30 },
      ],
      randomize: () => {
        const a = 1 + Math.floor(Math.random() * 12);
        return { lo: a, hi: a + 8 + Math.floor(Math.random() * 6) };
      },
      build: ({ lo, hi }) => {
        const L = Math.min(Number(lo), Number(hi));
        const R = Math.max(Number(lo), Number(hi));
        // 固定的 3 阶 B+ 树：根 [10, 20]，三片叶子，叶子间有 next 链
        const leaves = [
          { keys: [1, 4, 7], label: '叶 1' },
          { keys: [10, 13, 16], label: '叶 2' },
          { keys: [20, 23, 26], label: '叶 3' },
        ];
        const rootKeys = [10, 20];
        const frames = [];
        let scanned = 0;
        let io = 0;

        const leafY = 336;
        const leafW = 176;
        const leafX = (i) => 92 + i * 264;

        const draw = (caption, { activeLeaf = -1, rangeStart = -1, rangeEnd = -1, doneLeaves = [], note, codeLine }) => {
          const els = [
            ...stageTitle('B+ 树 · 范围查询', `查询 [${L}, ${R}]：内部结点只当路标，答案都在叶子`),
            // 根
            rect(400, 128, 200, 40, { color: 'line', radius: 8, width: 1.7 }),
            line(467, 128, 467, 168, { color: 'line', width: 1 }),
            line(533, 128, 533, 168, { color: 'line', width: 1 }),
            T(434, 148, rootKeys[0], { size: 12, mono: true, align: 'center' }),
            T(500, 148, rootKeys[1], { size: 12, mono: true, align: 'center' }),
            T(566, 148, '…', { size: 12, color: 'muted', align: 'center' }),
            arrow(420, 168, 180, leafY, { color: 'line', width: 1.3 }),
            arrow(500, 168, 444, leafY, { color: 'line', width: 1.3 }),
            arrow(580, 168, 708, leafY, { color: 'line', width: 1.3 }),
          ];
          leaves.forEach((leaf, i) => {
            const x = leafX(i);
            const isActive = i === activeLeaf;
            const isDone = doneLeaves.includes(i);
            els.push(
              rect(x, leafY, leafW, 42, {
                color: isActive ? 'cyan' : isDone ? 'green' : 'line',
                radius: 8,
                width: 1.7,
                fill: isActive ? 'rgba(34,211,238,0.16)' : isDone ? 'rgba(52,211,153,0.16)' : undefined,
              })
            );
            leaf.keys.forEach((k, j) => {
              const kw = leafW / leaf.keys.length;
              if (j > 0) els.push(line(x + j * kw, leafY, x + j * kw, leafY + 42, { color: 'line', width: 1 }));
              const inRange = k >= rangeStart && k <= rangeEnd;
              els.push(
                T(x + kw * (j + 0.5), leafY + 21, k, {
                  size: 12,
                  mono: true,
                  align: 'center',
                  color: inRange ? 'green' : 'text',
                  bold: inRange,
                })
              );
            });
            els.push(T(x + leafW / 2, leafY + 58, leaf.label, { size: 10.5, color: 'muted', align: 'center', mono: true }));
            if (i < leaves.length - 1) {
              els.push(arrow(x + leafW + 4, leafY + 21, x + leafW + 60, leafY + 21, { color: 'violet', width: 1.6 }));
              els.push(T(x + leafW + 32, leafY + 8, 'next', { size: 9.5, color: 'violet', align: 'center', mono: true }));
            }
          });
          els.push(
            T(36, 108, '根（只存索引，不存记录）', { size: 11, color: 'muted' }),
            T(36, leafY - 10, '叶子（存全部关键字 + 记录指针）', { size: 11, color: 'muted' }),
            tag(92, 452, `扫描关键字 ${scanned} 个`, { color: 'cyan', size: 11 }),
            tag(240, 452, `读页 ${io} 次`, { color: 'amber', size: 11 }),
            tag(370, 452, `范围 [${L}, ${R}]`, { color: 'violet', size: 11 }),
            T(92, 486, note || 'B+ 树的内部结点关键字会在叶子重复出现；n 个关键字对应 n 棵子树', { size: 11, color: 'muted' })
          );
          return frame(caption, els, {
            stats: { 读页: io, 扫描: scanned, 范围: `[${L}, ${R}]` },
            codeLine: codeLine || 1,
          });
        };

        frames.push(
          draw('结构先看清楚：3 个叶子按大小串成链表，根结点只放两个索引值 10 和 20。', {
            note: '注意根里的 10 和 20 在叶子里又出现了一次——这就是「关键字重复」',
            codeLine: 1,
          })
        );

        // 定位起点叶子
        io += 1;
        const startLeaf = L < 10 ? 0 : L < 20 ? 1 : 2;
        frames.push(
          draw(`从根开始：${L} ${L < 10 ? '< 10，走最左孩子' : L < 20 ? '落在 [10, 20) 之间，走中间孩子' : '≥ 20，走最右孩子'}，下降一层。`, {
            activeLeaf: startLeaf,
            rangeStart: L,
            rangeEnd: R,
            note: '内部结点只做导航，比较完就下降，不返回结果',
            codeLine: 3,
          })
        );

        // 沿叶子链表扫描
        for (let i = startLeaf; i < leaves.length; i += 1) {
          io += 1;
          const keys = leaves[i].keys;
          const hit = keys.filter((k) => k >= L && k <= R);
          scanned += keys.filter((k) => k <= R).length;
          frames.push(
            draw(
              hit.length
                ? `扫${leaves[i].label}：命中 ${hit.join('、')}，继续沿 next 指针往右。`
                : `扫${leaves[i].label}：没有落在 [${L}, ${R}] 里的关键字${keys.some((k) => k > R) ? '（第一个关键字已超过上界，可以停止）' : '，继续往右'}。`,
              {
                activeLeaf: i,
                rangeStart: L,
                rangeEnd: R,
                doneLeaves: Array.from({ length: i }, (_, x) => x),
                note: '范围查询只在叶子上走，从不回根——这是 B+ 树相对 B 树的最大优势',
                codeLine: 4,
              }
            )
          );
          if (keys[keys.length - 1] >= R) break;
        }

        frames.push(
          draw(`查询结束：只读了 ${io} 个页，扫了 ${scanned} 个关键字，全程不需要回到根结点。`, {
            rangeStart: L,
            rangeEnd: R,
            doneLeaves: leaves.map((_, i) => i),
            note: 'B 树做同样的事要反复从根下降，B+ 树一条链表走到底',
            codeLine: 5,
          })
        );
        return frames;
      },
      code: `-- B+ 树的范围查询（伪代码）
-- 1) 从根出发，用内部结点的索引值定位到「第一个可能包含 lo 的叶子」
node = root
while not node.is_leaf:
    i = 0
    while i < len(node.keys) and lo >= node.keys[i]:
        i += 1
    node = node.children[i]        # n 个关键字对应 n 棵子树

-- 2) 从这片叶子开始，沿叶子链表顺序扫描
while node is not None:
    for key in node.keys:
        if key > hi: return result     # 超过上界，提前结束
        if key >= lo: result.append(key)
    node = node.next                   # 叶子之间的链表指针

-- 结论：等值查询走一条根到叶的路径；
--       范围查询 = 一次下降 + 一段顺序扫描，不用回根`,
      note: '注意第一步的 while 条件用 >= 而不是 >：B+ 树内部结点存的是「右子树的最小值」，等于时应该往右走。',
    },
  },
  codes: [
    {
      name: 'C · 408 结点定义',
      lang: 'c',
      code: `/* 408 常考的 B 树结点定义（m 阶） */
#define M 3                    /* 3 阶 B 树：最多 2 个关键字、3 个孩子 */

typedef struct BTNode {
    int keynum;                /* 当前结点中的关键字个数 */
    struct BTNode *parent;     /* 双亲指针，便于分裂/合并时向上 */
    int key[M];                /* key[1..keynum] 存关键字，key[0] 可作哨兵 */
    struct BTNode *ptr[M];     /* ptr[0..keynum] 存孩子指针，比关键字多一个 */
} BTNode, *BTree;

/* 一个结点的关键字数范围：
   非根：ceil(M/2)-1 <= keynum <= M-1     -> 1 ~ 2
   根  ：1 <= keynum <= M-1（叶子可为 0）
   孩子数：keynum + 1，最多 M 个
*/

/* 查找：结点内顺序查找 + 沿区间下降 */
BTNode *search(BTree t, int k, int *pos) {
    BTNode *p = t;
    while (p != NULL) {
        int i = 0;
        while (i < p->keynum && k > p->key[i + 1]) i++;
        if (i < p->keynum && k == p->key[i + 1]) { *pos = i + 1; return p; }
        if (p->ptr[0] == NULL) return NULL;   /* 叶子，未命中 */
        p = p->ptr[i];
    }
    return NULL;
}`,
    },
    {
      name: 'Python · B 树插入与分裂',
      lang: 'py',
      code: `class BNode:
    def __init__(self, leaf=True):
        self.keys = []
        self.children = []
        self.leaf = leaf


def split_child(parent, i, m):
    """parent.children[i] 已溢出成 m 个关键字，把中间那个提上去"""
    child = parent.children[i]
    mid = m // 2
    up = child.keys[mid]
    right = BNode(child.leaf)
    right.keys = child.keys[mid + 1:]
    if not child.leaf:
        right.children = child.children[mid + 1:]
        child.children = child.children[:mid + 1]
    child.keys = child.keys[:mid]
    parent.keys.insert(i, up)
    parent.children.insert(i + 1, right)
    return up


def insert_non_full(node, key, m):
    if node.leaf:
        i = len(node.keys)
        while i > 0 and node.keys[i - 1] > key:
            i -= 1
        node.keys.insert(i, key)
        return
    i = 0
    while i < len(node.keys) and key > node.keys[i]:
        i += 1
    insert_non_full(node.children[i], key, m)
    if len(node.children[i].keys) > m - 1:
        split_child(node, i, m)


def insert(root, key, m):
    insert_non_full(root, key, m)
    if len(root.keys) > m - 1:
        new_root = BNode(False)
        new_root.children.append(root)
        split_child(new_root, 0, m)
        root = new_root
    return root


def height(node):
    h = 1
    while not node.leaf:
        node = node.children[0]
        h += 1
    return h`,
    },
  ],
  complexity: {
    title: 'B 树家族的代价：树高就是 IO 次数。',
    rows: [
      ['B 树查找', 'O(log_m n)', 'O(log_m n)', 'O(1)', '结点内顺序查找，下降层数 = IO 次数'],
      ['B 树插入', 'O(log_m n)', 'O(log_m n)', 'O(1)', '下探 + 沿途分裂，分裂最多沿树高发生'],
      ['B 树删除', 'O(log_m n)', 'O(log_m n)', 'O(1)', '借位或合并，可能沿路径向上传播'],
      ['B+ 树等值查询', 'O(log_m n)', 'O(log_m n)', 'O(1)', '必须走到叶子，路径长度固定'],
      ['B+ 树范围查询', 'O(log_m n + k)', 'O(log_m n + k)', 'O(1)', '一次下降 + 叶子链表扫描 k 条记录'],
    ],
  },
  exam: {
    points: [
      'm 阶 B 树的五条定义：最多 <code>m−1</code> 个关键字、<code>m</code> 棵子树；非根最少 <code>⌈m/2⌉−1</code> 个关键字；叶子同层',
      '<strong>根结点最少 1 个关键字</strong>（不是 <code>⌈m/2⌉−1</code>），这是最常见的挖坑点',
      '查找路径：结点内比较 + 沿区间下降，可能<strong>在内部结点命中</strong>',
      '插入落在叶结点；溢出成 <code>m</code> 个关键字时，<strong>中间</strong>关键字上移，左右分裂',
      '树高只在<strong>根分裂</strong>时 +1，且一次只加 1',
      'B+ 树与 B 树的五点区别：记录只在叶子、关键字重复、n 个关键字对 n 棵子树、必须到叶子、叶子有链表',
      '高度范围：最高 <code>log_{⌈m/2⌉}((n+1)/2)+1</code> 量级，最低约 <code>log_m(n+1)</code>',
    ],
    pitfalls: [
      '「m 阶」= 最多 <strong>m 棵子树</strong>，所以最多 <code>m−1</code> 个关键字，别把阶数当成关键字上限',
      '根结点的最小值是 <strong>1</strong> 个关键字，套用「非根最少」公式算根会错',
      '分裂上移的是<strong>中间位置</strong>的关键字，不是最大或最小',
      'B 树的<strong>所有叶子在同一层</strong>，所以任何查找路径长度相同；B+ 树同理',
      'B+ 树内部结点的关键字会在叶子<strong>再次出现</strong>，看到「重复」不要以为画错了',
    ],
  },
  interview: {
    points: [
      '「MySQL 为什么用 B+ 树而不是 B 树 / 红黑树 / 哈希」是后端必问题，答案要点：结点扇出、树高与 IO、范围查询、查询稳定性',
      '要能说出「一次 IO = 一个页（16KB）」，所以树高 3 层就能覆盖千万级数据',
      '哈希索引不支持范围查询与排序，这是它输给 B+ 树的地方',
      '能补充「聚簇索引 / 二级索引」的区别，以及为什么二级索引要回表',
      '手写 B 树不是面试要求，但「说出分裂规则」常作为追问',
    ],
    problems: [
      { name: '（无直接对应题）建议手推：3 阶 B 树插入 1~10 的形态', url: 'https://leetcode.cn/problemset/', diff: 'medium' },
      { name: '208. 实现 Trie（前缀树）——对比多路树的设计', url: 'https://leetcode.cn/problems/implement-trie-prefix-tree/', diff: 'medium' },
      { name: '（面试追问）InnoDB 为什么用 B+ 树做索引', url: 'https://dev.mysql.com/doc/refman/8.0/en/innodb-index-types.html', diff: 'medium' },
    ],
  },
  resources: pick('visualgo', 'usfca', 'hello', 'oi'),
  quiz: [
    {
      q: '一棵 3 阶 B 树，除根以外的每个结点最少有几个关键字？',
      options: ['0 个', '1 个', '2 个', '3 个'],
      answer: 1,
      type: 'concept',
      explain: '非根结点最少 ⌈m/2⌉−1 = ⌈3/2⌉−1 = 1 个关键字（对应 2 棵子树）。根结点特例也是 1 个，但两者下限恰好相同，容易掩盖「根不适用该公式」这个考点。',
    },
    {
      q: 'm 阶 B 树中，每个结点最多有多少棵子树？',
      options: ['m−1', 'm', 'm+1', '2m'],
      answer: 1,
      type: 'concept',
      explain: 'm 阶 = 最多 m 棵子树，对应最多 m−1 个关键字。注意「阶」说的是子树数上限，不是关键字数上限。',
    },
    {
      q: '在 3 阶 B 树中依次插入 1, 2, 3，插入 3 之后根结点的关键字是？',
      options: ['1, 2, 3', '2', '1, 2', '2, 3'],
      answer: 1,
      type: 'trace',
      explain: '插入 1、2 后根为 [1,2]；插入 3 后溢出成 [1,2,3]，取中间关键字 2 上移成为新根，左右各一个结点 [1] 和 [3]。所以根只有 2。',
    },
    {
      q: 'B 树插入导致树高增加，发生在什么情况下？',
      options: ['任何一次叶结点分裂', '根结点分裂时', '插入第一个关键字时', '删除后又插入时'],
      answer: 1,
      type: 'concept',
      explain: '只有根结点溢出分裂时，才会新建一个根，树高 +1。其他结点的分裂只是把关键字往上推，层数不变。',
    },
    {
      q: '关于 B 树的查找，下列说法正确的是？',
      options: [
        '必须走到叶结点才算成功',
        '可能在内部结点就命中并结束',
        '所有查找路径长度可以不同',
        '结点内只能用折半查找',
      ],
      answer: 1,
      type: 'concept',
      explain: 'B 树每个结点都存关键字（记录），所以可能在内部结点命中。B+ 树才必须走到叶子。另外所有叶子同层，路径长度是相同的。',
    },
    {
      q: 'B+ 树中，一个含 n 个关键字的内部结点有多少棵子树？',
      options: ['n−1', 'n', 'n+1', '2n'],
      answer: 1,
      type: 'concept',
      explain: 'B+ 树 n 个关键字对应 n 棵子树（每个关键字是右子树的最小值）；而 B 树 n 个关键字对应 n+1 棵子树。这是两棵树最本质的结构差异。',
    },
    {
      q: '下列哪一项<strong>不是</strong> B+ 树相对 B 树的优势？',
      options: [
        '内部结点不存记录，同样大小的块能容纳更多索引项',
        '叶子结点串成链表，范围查询只需顺序扫描',
        '所有查询都走到叶子，性能更稳定',
        '单点等值查询的比较次数一定比 B 树少',
      ],
      answer: 3,
      type: 'concept',
      explain: 'B+ 树等值查询必须走到叶子，路径固定；B 树有时能在上层命中，反而更快。所以「单点查询一定更快」是错的——B+ 树的优势在扇出、范围查询和稳定性。',
    },
    {
      q: '一棵 3 阶 B 树有 8 个关键字，其高度最高可能是？',
      options: ['2', '3', '4', '5'],
      answer: 2,
      type: 'trace',
      explain: '3 阶 B 树非根结点最少 1 个关键字。每层最少 1 个关键字时：第 1 层 1 个、第 2 层 2 个结点各 1 个、第 3 层 4 个结点各 1 个……累计 1+2+4=7 还不够 8，需要第 4 层。所以最高 4 层。',
    },
    {
      q: 'B 树删除关键字后，若结点关键字数低于下限，优先采取的操作是？',
      options: ['立即与兄弟合并', '先向兄弟借一个（借位/旋转）', '重建整棵树', '直接从根开始重新插入'],
      answer: 1,
      type: 'concept',
      explain: '顺序是「先借后并」：兄弟有多余关键字就借位（父结点的分隔关键字下移、兄弟的关键字上移），兄弟也不够才合并。合并会让父结点减少关键字，可能继续向上传播。',
    },
    {
      q: 'InnoDB 选择 B+ 树而不是 B 树作为索引结构，最核心的原因是？',
      options: [
        'B+ 树的代码实现更简单',
        'B+ 树内部结点扇出更大、树更矮，且叶子链表支持范围查询',
        'B 树不支持插入删除',
        'B 树的结点不能存指针',
      ],
      answer: 1,
      type: 'concept',
      explain: '内部结点只存 key + 指针 → 一个 16KB 页能放更多路 → 树高更低 → IO 更少；叶子链表让 BETWEEN / ORDER BY 变成顺序扫描。这两点正好命中磁盘索引的需求。',
    },
    {
      q: '3 阶 B 树中，一个非根内部结点最多可以有几个孩子？',
      options: ['2', '3', '4', '5'],
      answer: 1,
      type: 'concept',
      explain: 'm=3 时最多 3 个孩子、2 个关键字。孩子数 = 关键字数 + 1，所以 2 个关键字对应 3 个孩子。',
    },
    {
      q: 'B 树的所有叶结点必须满足？',
      options: ['关键字个数相同', '出现在同一层', '都存满 m−1 个关键字', '都是空结点且不带信息'],
      answer: 1,
      type: 'concept',
      explain: 'B 树的叶子必须在同一层（严格平衡），但各自的关键字个数可以不同（只要不少于下限）。408 教材里把最底层的失败结点看作「不带信息的叶结点」，那是外部结点的说法，别与「存关键字的叶结点」混淆。',
    },
  ],
};

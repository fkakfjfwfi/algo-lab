import { frame, T, circle, line, tag, stageTitle, heapLayout, bstLayout, arrayRow } from '../viz/kit.js';
import { W } from '../viz/engine.js';
import { pick } from './resources.js';
import { parseList } from './parse.js';

function treeFromArray(values) {
  return values.map((v, i) => ({
    v,
    i,
    left: 2 * i + 1 < values.length ? 2 * i + 1 : -1,
    right: 2 * i + 2 < values.length ? 2 * i + 2 : -1,
    parent: i === 0 ? -1 : Math.floor((i - 1) / 2),
  }));
}

function drawBinaryTree(values, opts = {}) {
  const nodes = heapLayout(values, { y0: opts.y0 ?? 105, dy: opts.dy ?? 72, r: opts.r || 20 });
  const els = [];
  nodes.forEach((node) => {
    const l = 2 * node.i + 1;
    const r = 2 * node.i + 2;
    [l, r].forEach((ci) => {
      if (ci < nodes.length) {
        els.push(line(node.x, node.y + 20, nodes[ci].x, nodes[ci].y - 20, { color: opts.edgeColor || 'line', width: 1.3 }));
      }
    });
  });
  nodes.forEach((node) => {
    els.push(
      circle(node.x, node.y, node.v, {
        r: opts.r || 20,
        state: opts.stateOf ? opts.stateOf(node.i) : 'idle',
        size: 12,
      })
    );
    if (opts.indexLabels) {
      els.push(T(node.x, node.y + 32, node.i, { size: 9, color: 'muted', align: 'center', mono: true }));
    }
  });
  return { els, nodes };
}

export default {
  id: 'ch08',
  slug: 'tree',
  num: 8,
  title: '树与二叉树',
  subtitle: '层次结构、四种遍历，以及搜索树与堆两种秩序',
  level: 4,
  minutes: 95,
  tags: ['408 必考', '面试高频', '递归'],
  lead:
    '树是算法里最重要的非线性结构：文件系统、DOM、数据库索引、编译器语法树都是树。二叉树又是树里最常考的一种。这一章先把「节点数、高度、完全二叉树编号」这些性质算清楚，再用动画走完前中后层四种遍历，最后落到二叉排序树与堆这两种「有秩序的树」。',
  goals: [
    '用 n₀ = n₂ + 1 等性质做节点数计算',
    '写出前 / 中 / 后 / 层序遍历，并说出各自用途',
    '由「前序 + 中序」或「后序 + 中序」还原二叉树',
    '手写 BST 插入 / 查找 / 删除，理解退化问题',
    '说清堆的上浮下沉、建堆 O(n) 与堆排序流程',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '树与二叉树的基本性质',
      html: `
<p>二叉树每个节点最多两个孩子，且左右孩子有顺序之分。几个必须记住的结论：</p>
<ul>
  <li>叶子节点数 <code>n₀</code> 与度为 2 的节点数 <code>n₂</code> 满足 <code>n₀ = n₂ + 1</code>。推导：节点总数 <code>n = n₀ + n₁ + n₂</code>，边数 <code>n − 1 = n₁ + 2n₂</code>，联立即得。</li>
  <li>第 i 层最多 <code>2^(i−1)</code> 个节点；高度为 h 的二叉树最多 <code>2^h − 1</code> 个节点。</li>
  <li>n 个节点的完全二叉树高度为 <code>⌊log₂n⌋ + 1</code>（或 <code>⌈log₂(n+1)⌉</code>）。</li>
  <li>完全二叉树按层编号（从 1 开始）：节点 i 的左孩子是 <code>2i</code>，右孩子是 <code>2i+1</code>，父节点是 <code>⌊i/2⌋</code>。</li>
  <li>n 个节点的二叉树有 <code>C(2n, n)/(n+1)</code> 种形态（卡特兰数），408 偶尔考小 n 的计数。</li>
</ul>
<div class="callout exam"><b>高频计算：</b>「一棵二叉树有 10 个度为 2 的节点，问叶子有多少个」——直接 <code>n₀ = n₂ + 1 = 11</code>。「有 n 个节点的完全二叉树，最后一个非叶节点编号是 ⌊n/2⌋」也是常考结论。</div>
<h3>存储方式</h3>
<ul>
  <li><strong>顺序存储</strong>：用数组按下标存，适合完全二叉树；普通二叉树会浪费大量空位。</li>
  <li><strong>链式存储</strong>：每个节点存 <code>left</code>、<code>right</code>（二叉链表），或再加 <code>parent</code>（三叉链表）。</li>
</ul>
<div class="table-wrap">
  <table>
    <thead><tr><th>概念</th><th>定义</th><th>408 常考</th></tr></thead>
    <tbody>
      <tr><td>满二叉树</td><td>每层都满，高度 h 有 2^h−1 个节点</td><td>叶子只在最后一层</td></tr>
      <tr><td>完全二叉树</td><td>除最后一层外全满，最后一层从左到右连续</td><td>可用数组存，编号关系成立</td></tr>
      <tr><td>二叉排序树</td><td>左子树 &lt; 根 &lt; 右子树</td><td>中序遍历有序</td></tr>
      <tr><td>平衡二叉树</td><td>左右子树高度差 ≤ 1</td><td>AVL 旋转，查找 O(log n)</td></tr>
      <tr><td>堆</td><td>完全二叉树 + 堆序（父 ≤ 子或父 ≥ 子）</td><td>数组存储，优先队列</td></tr>
    </tbody>
  </table>
</div>
`,
    },
    {
      type: 'section',
      id: 's2',
      title: '四种遍历：前、中、后、层',
      html: `
<p>遍历的本质是决定「什么时候访问根节点」：</p>
<ul>
  <li><strong>前序</strong>：根 → 左 → 右。用于复制树、序列化、打印目录结构。</li>
  <li><strong>中序</strong>：左 → 根 → 右。对二叉排序树来说，中序结果一定是升序。</li>
  <li><strong>后序</strong>：左 → 右 → 根。用于释放内存、计算子树信息（如高度、路径和）。</li>
  <li><strong>层序</strong>：用队列逐层访问，用于 BFS、按层打印、求最小深度。</li>
</ul>
<p>前三种的递归写法只差三行代码的顺序；层序需要队列：出队一个节点，访问它，再把左右孩子入队。</p>
<h3>由遍历序列还原二叉树</h3>
<ul>
  <li><strong>前序 + 中序</strong>：前序第一个是根，在中序里找到它，左边是左子树、右边是右子树，递归。</li>
  <li><strong>后序 + 中序</strong>：后序最后一个是根，同理。</li>
  <li><strong>前序 + 后序</strong>：<em>不能</em>唯一确定，因为无法区分只有一个孩子时它是左还是右。</li>
</ul>
<div class="callout exam"><b>408 必考：</b>给出两个序列还原树，或判断哪些序列组合可以唯一确定。记住「中序必须有」，因为只有中序能划分左右子树。</div>
<h3>非递归遍历</h3>
<p>前序用栈：弹出节点即访问，先把右孩子压栈、再压左孩子（这样左先出）。中序用栈：一路向左压栈，弹出访问后再转向右子树。后序最麻烦，可以按「根右左」遍历再反转，或用双栈。</p>
`,
    },
    {
      type: 'lab',
      id: 'traversal',
    },
    {
      type: 'section',
      id: 's3',
      title: '二叉排序树：插入、查找、删除',
      html: `
<p>BST 的规则：左子树所有节点小于根，右子树所有节点大于根。因此查找时每次可以排除一半（如果树平衡），中序遍历得到升序序列。</p>
<h3>插入</h3>
<p>从根开始比较：小于当前节点走左，大于走右，直到空位置挂上新节点。插入的节点一定成为叶子。</p>
<h3>删除（三种情况）</h3>
<ul>
  <li><strong>叶子</strong>：直接删。</li>
  <li><strong>只有一个孩子</strong>：用孩子替代它。</li>
  <li><strong>有两个孩子</strong>：用它<em>中序前驱</em>（左子树最大值）或<em>中序后继</em>（右子树最小值）替换它的值，再删除那个前驱 / 后继（它最多只有一个孩子）。</li>
</ul>
<h3>退化问题</h3>
<p>若按升序插入 1、2、3、4、5，BST 会退化成一条右斜链，查找变成 O(n)。平衡二叉树（AVL、红黑树）通过旋转维持高度 O(log n)，这就是数据库索引选择 B+ 树、Java 选择红黑树的原因。</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>操作</th><th>平均</th><th>最坏</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>查找</td><td>O(log n)</td><td>O(n)</td><td>退化成链</td></tr>
      <tr><td>插入</td><td>O(log n)</td><td>O(n)</td><td>先查找再挂叶子</td></tr>
      <tr><td>删除</td><td>O(log n)</td><td>O(n)</td><td>找前驱 / 后继</td></tr>
    </tbody>
  </table>
</div>
<div class="callout"><b>面试点：</b>「BST 查找为什么是 O(log n)」要补一句「平衡时」。如果面试官追问最坏情况，就举有序插入退化的例子，并提到 AVL / 红黑树。</div>
`,
    },
    {
      type: 'lab',
      id: 'bst',
    },
    {
      type: 'section',
      id: 's4',
      title: '堆：完全二叉树 + 堆序',
      html: `
<p>堆是一棵<strong>完全二叉树</strong>，并且每个节点都满足「父 ≤ 子」（小根堆）或「父 ≥ 子」（大根堆）。因为是完全二叉树，堆可以直接用数组存，父子下标关系就是 <code>2i+1</code>、<code>2i+2</code>、<code>(i−1)/2</code>。</p>
<h3>上浮与下沉</h3>
<ul>
  <li><strong>上浮（sift-up）</strong>：插入新元素时放到数组末尾，然后不断与父节点比较，若违反堆序就交换，直到根。O(log n)。</li>
  <li><strong>下沉（sift-down）</strong>：取出堆顶后，把末尾元素放到堆顶，然后与较小的孩子比较并交换，直到叶子。O(log n)。</li>
</ul>
<h3>建堆为什么是 O(n)</h3>
<p>从最后一个非叶节点开始，依次向前对每个节点下沉。看起来是 O(n log n)，但大部分节点都在底层、下沉距离很短。精确求和后总代价是 <code>O(n)</code>。这是 408 与面试都爱考的「反直觉」结论。</p>
<h3>堆排序</h3>
<ol>
  <li>建大根堆：O(n)。</li>
  <li>重复 n−1 次：把堆顶（最大值）与末尾交换，堆大小减一，对新堆顶下沉。每次 O(log n)。</li>
  <li>总时间 O(n log n)，空间 O(1)，不稳定。</li>
</ol>
<div class="callout exam"><b>408 常考：</b>给一个数组，判断它是不是堆；画出插入 / 删除后的堆；建堆的比较次数；堆排序每一趟的结果。注意「大根堆」用于升序排序，「小根堆」用于降序。</div>
<h3>优先队列</h3>
<p>堆是实现优先队列的标准结构：插入 O(log n)，取最值 O(1)，弹出 O(log n)。Python 的 <code>heapq</code> 是小根堆；要大根堆可以存负数。</p>
`,
    },
    {
      type: 'lab',
      id: 'heap',
    },
    {
      type: 'section',
      id: 's5',
      title: '408 考点汇总与易错',
      html: `
<h3>必背结论</h3>
<ul>
  <li><code>n₀ = n₂ + 1</code>；完全二叉树高度 <code>⌊log₂n⌋ + 1</code>。</li>
  <li>完全二叉树编号：左 <code>2i</code>、右 <code>2i+1</code>、父 <code>⌊i/2⌋</code>（1 起始）。</li>
  <li>中序遍历 BST 得到升序序列。</li>
  <li>前序 + 中序 / 后序 + 中序可唯一还原；前序 + 后序不行。</li>
  <li>堆建堆 O(n)，插入 / 删除 O(log n)，堆排序 O(n log n)。</li>
  <li>n 个节点的二叉树高度最小为 <code>⌈log₂(n+1)⌉</code>，最大为 n。</li>
</ul>
<h3>易错点</h3>
<ul>
  <li>把「满二叉树」与「完全二叉树」混为一谈。</li>
  <li>计算节点数时忘记 <code>n₀ = n₂ + 1</code> 的推导条件。</li>
  <li>层序遍历用栈（应该用队列）。</li>
  <li>堆删除时把末尾元素放到堆顶后忘记下沉。</li>
  <li>BST 删除有两个孩子的节点时，直接删除导致结构断裂。</li>
</ul>
<div class="callout exam"><b>答题技巧：</b>树的计算题先画图。把节点数、边数、度数写成方程，绝大多数题都能解。遍历题先标出根，再划左右子树，不要凭感觉写序列。</div>
`,
    },
  ],
  labs: {
    traversal: {
      id: 'traversal',
      title: '四种遍历：访问顺序如何产生',
      desc: '切换前序 / 中序 / 后序 / 层序，观察每个节点被访问的时机与最终序列。',
      inputs: [
        { key: 'order', label: '遍历方式', type: 'select', value: 'pre', options: [{ value: 'pre', label: '前序 根左右' }, { value: 'in', label: '中序 左根右' }, { value: 'post', label: '后序 左右根' }, { value: 'level', label: '层序 BFS' }] },
      ],
      build: ({ order }) => {
        const values = [8, 4, 12, 2, 6, 10, 14];
        const nodes = treeFromArray(values);
        const orderList = [];
        if (order === 'pre') {
          const dfs = (i) => {
            if (i < 0 || i >= values.length) return;
            orderList.push(i);
            dfs(nodes[i].left);
            dfs(nodes[i].right);
          };
          dfs(0);
        } else if (order === 'in') {
          const dfs = (i) => {
            if (i < 0 || i >= values.length) return;
            dfs(nodes[i].left);
            orderList.push(i);
            dfs(nodes[i].right);
          };
          dfs(0);
        } else if (order === 'post') {
          const dfs = (i) => {
            if (i < 0 || i >= values.length) return;
            dfs(nodes[i].left);
            dfs(nodes[i].right);
            orderList.push(i);
          };
          dfs(0);
        } else {
          const queue = [0];
          while (queue.length) {
            const i = queue.shift();
            orderList.push(i);
            if (nodes[i].left >= 0) queue.push(nodes[i].left);
            if (nodes[i].right >= 0) queue.push(nodes[i].right);
          }
        }

        const nameMap = { pre: '前序遍历', in: '中序遍历', post: '后序遍历', level: '层序遍历' };
        const frames = [];
        const visited = new Set();
        let last = -1;

        const render = (caption, current) => {
          const tree = drawBinaryTree(values, {
            stateOf: (i) => (i === current ? 'compare' : visited.has(i) ? 'done' : 'idle'),
            indexLabels: true,
            y0: 100,
            dy: 70,
          });
          const seq = orderList.filter((i) => visited.has(i)).map((i) => values[i]);
          const row = arrayRow(
            Array.from({ length: 7 }, (_, i) => (i < seq.length ? seq[i] : '')),
            {
              y: 372,
              w: 50,
              h: 44,
              gap: 8,
              states: Array.from({ length: 7 }, (_, i) => (i < seq.length ? (i === seq.length - 1 ? 'active' : 'done') : 'ghost')),
              indexLabels: false,
            }
          );
          const els = [
            ...stageTitle(`${nameMap[order]}`, order === 'level' ? '用队列逐层访问' : '递归：决定根在三步中的位置'),
            ...tree.els,
            T(60, 344, '访问序列', { size: 11, color: 'muted', mono: true }),
            ...row.els,
          ];
          if (last >= 0) {
            els.push(tag(760, 100, `上一个：${values[last]}`, { color: 'green', size: 11 }));
          }
          return frame(caption, els, { stats: { 已访问: seq.length, 当前: current >= 0 ? values[current] : '-' } });
        };

        frames.push(render(`准备${nameMap[order]}。${order === 'pre' ? '根最先访问。' : order === 'in' ? '左子树全部访问完才访问根。' : order === 'post' ? '两个子树都访问完才访问根。' : '用队列按层推进。'}`, -1));

        orderList.forEach((i, step) => {
          visited.add(i);
          last = i;
          frames.push(
            render(`第 ${step + 1} 步：访问 ${values[i]}${order === 'level' ? '（出队并访问，左右孩子入队）' : ''}。`, i)
          );
        });

        frames.push(
          render(`遍历完成，序列为 [${orderList.map((i) => values[i]).join(', ')}]。${order === 'in' ? '中序结果恰好升序，因为这是一棵 BST。' : ''}`, -1)
        );
        return frames;
      },
      code: `def preorder(root):
    if not root:
        return
    visit(root)          # 根
    preorder(root.left)  # 左
    preorder(root.right) # 右


def inorder(root):
    if not root:
        return
    inorder(root.left)
    visit(root)          # 根在中间
    inorder(root.right)


def postorder(root):
    if not root:
        return
    postorder(root.left)
    postorder(root.right)
    visit(root)          # 根在最后


def level_order(root):
    from collections import deque
    q = deque([root] if root else [])
    while q:
        node = q.popleft()
        visit(node)
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)`,
      note: '前中后序只差「visit(root)」放在哪一行。层序必须用队列，用栈会变成深度优先。',
    },
    bst: {
      id: 'bst',
      title: '二叉排序树：插入与查找路径',
      desc: '依次插入节点，观察每次比较如何决定向左还是向右，以及树的形态如何变化。',
      inputs: [{ key: 'nums', label: '插入序列', type: 'text', value: '50, 30, 70, 20, 40, 60, 80', wide: true }],
      randomize: () => ({ nums: [40, 20, 60, 10, 30, 50, 70].sort(() => Math.random() - 0.5).join(', ') }),
      build: ({ nums }) => {
        const list = parseList(nums, 8);
        const root = { v: list[0], left: null, right: null };
        const frames = [];
        let count = 1;
        let compares = 0;

        const height = (node) => (node ? 1 + Math.max(height(node.left), height(node.right)) : 0);

        const render = (caption, extra = {}) => {
          const { nodes, map } = bstLayout(root, { y0: 110, dy: 74, r: 20 });
          const els = [...stageTitle('二叉排序树', '左子树 < 根 < 右子树，中序遍历得到升序')];
          const walk = (node) => {
            if (!node) return;
            const p = map.get(node);
            [node.left, node.right].forEach((child) => {
              if (!child) return;
              const c = map.get(child);
              els.push(line(p.x, p.y + 20, c.x, c.y - 20, { color: 'line', width: 1.3 }));
            });
            walk(node.left);
            walk(node.right);
          };
          walk(root);
          [...map.entries()].forEach(([node, pos]) => {
            const isCur = extra.current === node;
            const isNew = extra.newNode === node;
            els.push(
              circle(pos.x, pos.y, node.v, {
                r: 20,
                state: isNew ? 'new' : isCur ? 'compare' : extra.path?.includes(node) ? 'active' : 'idle',
                size: 11.5,
              })
            );
          });
          els.push(
            tag(40, 486, `节点数 ${count}`, { color: 'cyan', size: 11 }),
            tag(160, 486, `高度 ${height(root)}`, { color: 'violet', size: 11 }),
            tag(280, 486, `比较 ${compares} 次`, { color: 'amber', size: 11 }),
            T(420, 486, extra.note || '小于当前节点走左，大于走右', { size: 11, color: 'muted' })
          );
          return frame(caption, els, { stats: { 节点: count, 高度: height(root), 比较: compares } });
        };

        frames.push(frame('初始：只把第一个元素作为根节点。', [
          ...stageTitle('二叉排序树', '左子树 < 根 < 右子树，中序遍历得到升序'),
          circle(W / 2, 190, root.v, { r: 21, state: 'new', size: 12 }),
          tag(40, 486, '节点数 1', { color: 'cyan', size: 11 }),
        ], { stats: { 节点: 1, 高度: 1 } }));

        for (let k = 1; k < list.length; k += 1) {
          const v = list[k];
          let cur = root;
          const path = [];
          while (true) {
            compares += 1;
            path.push(cur);
            frames.push(
              render(`插入 ${v}：与 ${cur.v} 比较，${v < cur.v ? '更小，走左子树' : '更大，走右子树'}。`, {
                current: cur,
                path: [...path],
                note: `比较 ${v} 与 ${cur.v}`,
              })
            );
            if (v < cur.v) {
              if (!cur.left) {
                cur.left = { v, left: null, right: null };
                const newNode = cur.left;
                count += 1;
                frames.push(render(`左孩子为空，把 ${v} 挂在这里，成为新的叶子节点。`, { newNode, path: [...path] }));
                break;
              }
              cur = cur.left;
            } else if (v > cur.v) {
              if (!cur.right) {
                cur.right = { v, left: null, right: null };
                const newNode = cur.right;
                count += 1;
                frames.push(render(`右孩子为空，把 ${v} 挂在这里，成为新的叶子节点。`, { newNode, path: [...path] }));
                break;
              }
              cur = cur.right;
            } else {
              frames.push(render(`${v} 已存在，BST 通常不插入重复值，跳过。`, { current: cur, path: [...path] }));
              break;
            }
          }
        }

        frames.push(
          render(`插入完成。当前高度 ${height(root)}，平均查找长度约为 O(log n)；若插入序列有序，树会退化成链，查找变为 O(n)。`, {
            note: '平衡树（AVL / 红黑树）通过旋转避免退化',
          })
        );
        return frames;
      },
      code: `class TreeNode:
    def __init__(self, v):
        self.v = v
        self.left = None
        self.right = None


def insert(root, v):
    if root is None:
        return TreeNode(v)
    if v < root.v:
        root.left = insert(root.left, v)
    elif v > root.v:
        root.right = insert(root.right, v)
    return root                 # 重复值不插入


def search(root, v):
    while root:
        if v == root.v:
            return True
        root = root.left if v < root.v else root.right
    return False`,
      note: '插入的节点一定成为叶子。BST 的查找路径与插入路径完全一致，比较次数就是路径长度。',
    },
    heap: {
      id: 'heap',
      title: '小根堆：插入与上浮',
      desc: '依次插入元素，新元素放在数组末尾，然后与父节点比较、上浮到正确位置。',
      inputs: [{ key: 'nums', label: '插入序列', type: 'text', value: '5, 3, 8, 1, 9, 2, 7', wide: true }],
      randomize: () => ({ nums: Array.from({ length: 7 }, () => 1 + Math.floor(Math.random() * 20)).join(', ') }),
      build: ({ nums }) => {
        const list = parseList(nums, 10);
        const heap = [];
        const frames = [];
        let compares = 0;

        const render = (caption, extra = {}) => {
          const tree = drawBinaryTree(heap, {
            stateOf: (i) => (i === extra.current ? 'compare' : extra.swap?.includes(i) ? 'active' : extra.newIndex === i ? 'new' : 'idle'),
            y0: 96,
            dy: 66,
            r: 19,
            indexLabels: true,
          });
          const row = arrayRow(heap, {
            y: 372,
            w: 46,
            h: 40,
            gap: 6,
            states: heap.map((_, i) => (i === extra.current ? 'compare' : extra.swap?.includes(i) ? 'active' : extra.newIndex === i ? 'new' : 'idle')),
            indexLabels: false,
          });
          const els = [
            ...stageTitle('小根堆 · sift-up', '完全二叉树 + 父节点不大于子节点'),
            ...tree.els,
            T(60, 344, '数组存储', { size: 11, color: 'muted', mono: true }),
            ...row.els,
            tag(40, 486, `元素 ${heap.length}`, { color: 'cyan', size: 11 }),
            tag(160, 486, `比较 ${compares} 次`, { color: 'amber', size: 11 }),
            T(300, 486, extra.note || '父 = (i−1)//2，左 = 2i+1，右 = 2i+2', { size: 11, color: 'muted' }),
          ];
          return frame(caption, els, { stats: { 大小: heap.length, 比较: compares } });
        };

        frames.push(frame('准备一个空堆。依次插入元素，每次插入后都通过上浮恢复堆序。', [
          ...stageTitle('小根堆 · sift-up', '完全二叉树 + 父节点不大于子节点'),
          T(60, 300, '空堆', { size: 14, color: 'muted', align: 'center' }),
        ], { stats: { 大小: 0 } }));

        list.forEach((v) => {
          heap.push(v);
          let i = heap.length - 1;
          frames.push(render(`插入 ${v}：先放到数组末尾（下标 ${i}），此时可能违反堆序。`, { newIndex: i, note: `${v} 暂时放在末尾` }));

          while (i > 0) {
            const parent = Math.floor((i - 1) / 2);
            compares += 1;
            frames.push(
              render(`比较 ${heap[i]} 与父节点 ${heap[parent]}（下标 ${parent}）。`, {
                current: i,
                swap: [i, parent],
                note: heap[i] < heap[parent] ? '子小于父，违反小根堆，需要交换' : '子不小于父，堆序满足，停止',
              })
            );
            if (heap[i] >= heap[parent]) break;
            [heap[i], heap[parent]] = [heap[parent], heap[i]];
            frames.push(render(`交换 ${heap[parent]} 与 ${heap[i]}，${v} 上浮到下标 ${parent}。`, { current: parent, swap: [i, parent] }));
            i = parent;
          }
          frames.push(render(`插入 ${v} 完成，堆序恢复。`, { newIndex: i }));
        });

        frames.push(
          render(`全部插入完成。数组 [${heap.join(', ')}] 满足：每个父节点都 ≤ 它的孩子。堆顶 ${heap[0]} 就是最小值。`, {
            note: '取最小值 O(1)，插入/删除 O(log n)',
          })
        );
        return frames;
      },
      code: `def heap_push(heap, x):
    heap.append(x)
    i = len(heap) - 1
    while i > 0:
        parent = (i - 1) // 2
        if heap[i] >= heap[parent]:
            break
        heap[i], heap[parent] = heap[parent], heap[i]
        i = parent


def heap_pop(heap):
    top = heap[0]
    last = heap.pop()
    if heap:
        heap[0] = last
        i = 0
        n = len(heap)
        while True:
            left, right = 2 * i + 1, 2 * i + 2
            small = i
            if left < n and heap[left] < heap[small]:
                small = left
            if right < n and heap[right] < heap[small]:
                small = right
            if small == i:
                break
            heap[i], heap[small] = heap[small], heap[i]
            i = small
    return top`,
      note: '上浮只看父节点，下沉要比较左右孩子中较小的那个。两者都是沿一条路径走，O(log n)。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def inorder(root, out=None):
    """中序遍历：BST 上得到升序"""
    if out is None:
        out = []
    if not root:
        return out
    inorder(root.left, out)
    out.append(root.val)
    inorder(root.right, out)
    return out


def level_order(root):
    """层序遍历：队列"""
    from collections import deque
    if not root:
        return []
    res, q = [], deque([root])
    while q:
        node = q.popleft()
        res.append(node.val)
        if node.left:
            q.append(node.left)
        if node.right:
            q.append(node.right)
    return res


def tree_height(root):
    if not root:
        return 0
    return 1 + max(tree_height(root.left), tree_height(root.right))


def is_balanced(root):
    """判断平衡二叉树：返回 (是否平衡, 高度)"""
    def check(node):
        if not node:
            return True, 0
        lb, lh = check(node.left)
        rb, rh = check(node.right)
        return lb and rb and abs(lh - rh) <= 1, 1 + max(lh, rh)

    return check(root)[0]


def build_from_pre_in(pre, ino):
    """由前序 + 中序还原二叉树"""
    if not pre:
        return None
    root_val = pre[0]
    idx = ino.index(root_val)
    root = TreeNode(root_val)
    root.left = build_from_pre_in(pre[1:idx + 1], ino[:idx])
    root.right = build_from_pre_in(pre[idx + 1:], ino[idx + 1:])
    return root`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 408 风格：二叉链表 */
typedef struct BiTNode {
    int data;
    struct BiTNode *lchild, *rchild;
} BiTNode, *BiTree;

/* 中序遍历（递归） */
void InOrder(BiTree T) {
    if (T == NULL) return;
    InOrder(T->lchild);
    visit(T);
    InOrder(T->rchild);
}

/* 中序遍历（非递归，用栈） */
void InOrder2(BiTree T) {
    InitStack(S);
    BiTree p = T;
    while (p != NULL || !IsEmpty(S)) {
        if (p != NULL) {
            Push(S, p);
            p = p->lchild;          /* 一路向左 */
        } else {
            Pop(S, p);
            visit(p);
            p = p->rchild;          /* 转向右子树 */
        }
    }
}

/* 求二叉树高度 */
int Height(BiTree T) {
    if (T == NULL) return 0;
    int l = Height(T->lchild);
    int r = Height(T->rchild);
    return (l > r ? l : r) + 1;
}

/* 层序遍历：用队列 */
void LevelOrder(BiTree T) {
    InitQueue(Q);
    if (T) EnQueue(Q, T);
    while (!IsEmpty(Q)) {
        DeQueue(Q, T);
        visit(T);
        if (T->lchild) EnQueue(Q, T->lchild);
        if (T->rchild) EnQueue(Q, T->rchild);
    }
}`,
    },
  ],
  complexity: {
    title: '二叉树相关操作复杂度',
    rows: [
      ['前 / 中 / 后序遍历', 'O(n)', 'O(n)', 'O(h)', 'h 为树高，递归栈'],
      ['层序遍历', 'O(n)', 'O(n)', 'O(w)', 'w 为最大宽度'],
      ['BST 查找（平衡）', 'O(log n)', 'O(n)', 'O(1)', '最坏退化成链'],
      ['BST 插入 / 删除', 'O(log n)', 'O(n)', 'O(1)', '平衡时对数'],
      ['堆插入 / 删除', 'O(log n)', 'O(log n)', 'O(1)', '沿一条路径上浮 / 下沉'],
      ['建堆', 'O(n)', 'O(n)', 'O(1)', '自底向下沉'],
      ['堆排序', 'O(n log n)', 'O(n log n)', 'O(1)', '不稳定'],
    ],
  },
  exam: {
    points: [
      'n₀ = n₂ + 1，完全二叉树高度与编号关系。',
      '前序 + 中序 / 后序 + 中序还原二叉树。',
      'BST 的插入、删除（三种情况）与中序有序性。',
      '堆的判定、插入上浮、删除下沉、建堆 O(n)。',
      '树 / 森林与二叉树的转换、哈夫曼树与带权路径长度。',
    ],
    pitfalls: [
      '把满二叉树当成完全二叉树。',
      '层序遍历错用栈。',
      'BST 删除两个孩子的节点时直接删，不找前驱 / 后继。',
      '堆排序时混淆大根堆与升序的关系（升序用大根堆）。',
    ],
  },
  interview: {
    points: [
      '递归遍历是基础，非递归中序要能写。',
      '树的高度、直径、最近公共祖先、层序按层输出是高频题。',
      'BST 题优先利用「中序有序」这一性质。',
      '堆用于 Top-K、合并 K 个链表、数据流中位数。',
    ],
    problems: [
      { name: '二叉树的中序遍历', diff: '简单', url: 'https://leetcode.cn/problems/binary-tree-inorder-traversal/' },
      { name: '二叉树的层序遍历', diff: '中等', url: 'https://leetcode.cn/problems/binary-tree-level-order-traversal/' },
      { name: '验证二叉搜索树', diff: '中等', url: 'https://leetcode.cn/problems/validate-binary-search-tree/' },
      { name: '二叉树的最近公共祖先', diff: '中等', url: 'https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/' },
      { name: '数组中的第 K 个最大元素', diff: '中等', url: 'https://leetcode.cn/problems/kth-largest-element-in-an-array/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: '一棵二叉树有 10 个度为 2 的节点，叶子节点有多少个？',
      options: ['9', '10', '11', '12'],
      answer: 2,
      explain: '由 n₀ = n₂ + 1 得叶子数 = 10 + 1 = 11。这个结论与度为 1 的节点数无关。',
    },
    {
      type: 'concept',
      q: '完全二叉树有 n 个节点，高度是？',
      options: ['n/2', '⌊log₂n⌋ + 1', '⌈log₂n⌉', 'n'],
      answer: 1,
      explain: '完全二叉树高度为 ⌊log₂n⌋ + 1，也等于 ⌈log₂(n+1)⌉。例如 n=7 时高度 3。',
    },
    {
      type: 'concept',
      q: '二叉排序树的中序遍历结果一定是？',
      options: ['降序', '升序', '与插入顺序一致', '随机'],
      answer: 1,
      explain: 'BST 满足左 < 根 < 右，中序按「左根右」访问，因此得到严格升序（无重复值时）。',
    },
    {
      type: 'concept',
      q: '由哪两组遍历序列可以唯一确定一棵二叉树？',
      options: ['前序 + 后序', '前序 + 中序', '层序 + 后序', '前序 + 层序'],
      answer: 1,
      explain: '中序能划分左右子树，所以「前序 + 中序」或「后序 + 中序」可以唯一还原。前序 + 后序无法区分只有一个孩子时的左右。',
    },
    {
      type: 'concept',
      q: '层序遍历应该使用什么数据结构？',
      options: ['栈', '队列', '堆', '哈希表'],
      answer: 1,
      explain: '层序需要先进先出，用队列。用栈会变成深度优先，得到前序或后序的变体。',
    },
    {
      type: 'concept',
      q: '向小根堆插入元素后，恢复堆序的操作是？',
      options: ['下沉', '上浮', '旋转', '重新建堆'],
      answer: 1,
      explain: '新元素放在数组末尾，然后不断与父节点比较并交换，即上浮（sift-up），最多 log n 次。',
    },
    {
      type: 'concept',
      q: '建堆的时间复杂度是？',
      options: ['O(n)', 'O(n log n)', 'O(log n)', 'O(n²)'],
      answer: 0,
      explain: '从最后一个非叶节点开始下沉，大部分节点在底层、下沉距离短，求和后总代价为 O(n)。这是反直觉但重要的结论。',
    },
    {
      type: 'trace',
      q: '小根堆数组 [1,3,2,9,5,8]，插入 0 后数组形态是？',
      options: ['[0,3,1,9,5,8,2]', '[0,1,2,3,5,8,9]', '[0,2,1,9,5,8,3]', '[1,0,2,9,5,8,3]'],
      answer: 0,
      explain: '0 放在末尾（下标 6），与父节点 2（下标 2）交换，再与父节点 1（下标 0）交换，最终数组为 [0,3,1,9,5,8,2]。',
    },
    {
      type: 'concept',
      q: 'BST 删除一个有两个孩子的节点，通常的做法是？',
      options: ['直接删除整棵子树', '用它中序前驱或后继的值替换，再删除前驱/后继', '把左孩子接到父节点', '把树重新建一遍'],
      answer: 1,
      explain: '中序前驱是左子树最大值、后继是右子树最小值，它们最多只有一个孩子，替换后转化为简单删除。',
    },
    {
      type: 'concept',
      q: '堆排序（升序）应该使用？',
      options: ['小根堆', '大根堆', '任意堆', '不需要堆'],
      answer: 1,
      explain: '升序排序用大根堆：每次把堆顶最大值换到末尾，再对剩余部分下沉，最终得到升序数组。',
    },
    {
      type: 'code',
      q: '对下面二叉树执行中序遍历，输出序列是？\n\n      4\n     / \\\n    2   6\n   / \\\n  1   3',
      options: ['4 2 1 3 6', '1 2 3 4 6', '1 3 2 6 4', '4 2 6 1 3'],
      answer: 1,
      explain: '中序是「左 → 根 → 右」：先访问左子树得到 1、2、3，再访问根 4，最后访问右子树 6，序列为 1 2 3 4 6。',
    },
  ],
  resources: pick('hello', 'visualgo', 'usfca', 'zju', 'oi'),
};

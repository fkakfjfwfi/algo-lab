import { frame, T, circle, line, tag, stageTitle, rect } from '../viz/kit.js';
import { pick } from './resources.js';

export default {
  id: 'ch07',
  slug: 'recursion',
  num: 7,
  title: '递归与分治',
  subtitle: '把大问题交给同一种小问题，再用栈把它们收回来',
  level: 3,
  minutes: 70,
  tags: ['408 算法设计', '面试高频', '分治'],
  lead:
    '递归不是「函数自己调用自己」这么简单，它是一种把问题规模缩小的建模方式。写对递归只需要三件事：终止条件、递推关系、状态回退。写快递归则需要看清调用树，避免重复计算。这一章用斐波那契调用树和汉诺塔，把「递归的执行过程」和「分治的拆分过程」分别可视化。',
  goals: [
    '写出递归的三要素，并能把递归展开成调用树',
    '分析递归的时间复杂度与空间复杂度（含调用栈）',
    '理解分治的「分、治、合」三步，能写出快速幂',
    '说清递归的重复计算问题，用记忆化消除它',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '递归的三要素与调用栈',
      html: `
<p>任何正确的递归都必须回答三个问题：</p>
<ol>
  <li><strong>终止条件</strong>：什么时候不再递归，直接返回。少了它就会无限递归、栈溢出。</li>
  <li><strong>递推关系</strong>：大问题如何由更小的问题组合而成。例如 <code>fib(n) = fib(n−1) + fib(n−2)</code>。</li>
  <li><strong>状态回退</strong>：回溯类递归在返回前要撤销本层的修改，保证兄弟分支看到的是干净状态。</li>
</ol>
<h3>调用栈里发生了什么</h3>
<p>每次调用都会压入一个<strong>栈帧</strong>，保存参数、局部变量、返回地址。函数返回时栈帧弹出，把结果交还给上一层。所以递归的空间复杂度至少是 <code>O(递归深度)</code>。</p>
<div class="callout warn"><b>栈溢出：</b>Python 默认递归深度约 1000，超过就抛 RecursionError。DFS 很深的图、退化成链的树都可能触发；可以改成显式栈迭代，或调整递归深度限制（不推荐在生产环境这么做）。</div>
<h3>递归不一定慢，但重复递归一定慢</h3>
<p>朴素斐波那契递归的调用次数呈指数增长，因为 <code>fib(n−2)</code> 会被重复计算很多次。加上记忆化（缓存已算过的结果）后，每个状态只算一次，复杂度降为 <code>O(n)</code>。这正是动态规划的前身。</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>版本</th><th>时间</th><th>空间</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>朴素递归</td><td>O(2ⁿ)</td><td>O(n)</td><td>大量重复子问题</td></tr>
      <tr><td>记忆化递归</td><td>O(n)</td><td>O(n)</td><td>自顶向下 + 缓存</td></tr>
      <tr><td>递推（迭代）</td><td>O(n)</td><td>O(1)</td><td>自底向上，只存前两项</td></tr>
    </tbody>
  </table>
</div>
`,
    },
    {
      type: 'lab',
      id: 'fib',
    },
    {
      type: 'section',
      id: 's2',
      title: '分治：分、治、合',
      html: `
<p>分治是递归的一种「结构性」用法，三步走：</p>
<ol>
  <li><strong>分（Divide）</strong>：把原问题拆成若干规模更小的子问题。</li>
  <li><strong>治（Conquer）</strong>：递归求解子问题；足够小时直接求解。</li>
  <li><strong>合（Combine）</strong>：把子问题的解合并成原问题的解。</li>
</ol>
<p>归并排序和快速排序都是分治：归并的「合」是 merge，快排的「分」是 partition。二分查找也是分治的退化形式——只递归一个子问题，所以复杂度是 log 而不是 n log n。</p>
<h3>分治的复杂度直觉</h3>
<p>若每次把问题分成 <code>a</code> 个规模为 <code>n/b</code> 的子问题，合并代价为 <code>O(n^d)</code>，则：</p>
<ul>
  <li><code>a = b^d</code>：总代价 <code>O(n^d log n)</code>（归并排序：a=2，b=2，d=1）。</li>
  <li><code>a &lt; b^d</code>：总代价由合并主导，<code>O(n^d)</code>。</li>
  <li><code>a &gt; b^d</code>：总代价由叶子主导，<code>O(n^(log_b a))</code>。</li>
</ul>
<p>这是主定理的简化版，足够解释常见分治算法。408 不要求证明，但面试可能问到。</p>
<h3>快速幂：分治的极简范例</h3>
<p>计算 <code>xⁿ</code> 时，若 n 为偶数，<code>xⁿ = (x^(n/2))²</code>；若 n 为奇数，<code>xⁿ = x · x^(n−1)</code>。每次规模减半，时间从 O(n) 降到 <code>O(log n)</code>。</p>
<div class="callout"><b>汉诺塔：</b>把 n 个盘从 A 移到 C，借助 B，可以拆成「n−1 个盘 A→B」「最大盘 A→C」「n−1 个盘 B→C」。移动次数满足 T(n)=2T(n−1)+1，解得 2ⁿ−1。它是理解递归拆分最直观的例子。</div>
`,
    },
    {
      type: 'lab',
      id: 'hanoi',
    },
    {
      type: 'section',
      id: 's3',
      title: '递归的四个坑',
      html: `
<h3>1. 重复计算</h3>
<p>斐波那契是典型。判断方法：画出调用树，看是否有相同参数的节点重复出现。有就加缓存（记忆化），或改成自底向上的递推。</p>
<h3>2. 递归深度过大</h3>
<p>深度为 n 的递归占 O(n) 栈空间。链表过长、图退化成链时会栈溢出。解决方式：改成显式栈迭代，或用 BFS。</p>
<h3>3. 状态没有回退</h3>
<p>回溯（排列、组合、N 皇后）中，进入分支前修改状态，返回后必须恢复。漏掉恢复会导致后续分支拿到脏数据，结果全错。</p>
<h3>4. 终止条件写错</h3>
<p>边界差一（如 <code>n &lt;= 1</code> 写成 <code>n &lt; 1</code>）、空输入未处理，都会导致无限递归或错误结果。写完先用最小输入手推一遍。</p>
<div class="callout exam"><b>408 考法：</b>给递归函数写执行结果、求调用次数、把递归改写成非递归。改写时用栈模拟系统调用栈：压入参数与「当前进行到哪一步」的标志。</div>
<h3>递归 vs 迭代怎么选</h3>
<ul>
  <li>问题天然递归（树、图、分治、回溯）→ 递归，代码清晰。</li>
  <li>深度可能很大、或性能敏感 → 迭代。</li>
  <li>有重复子问题 → 记忆化递归或 DP。</li>
</ul>
`,
    },
    {
      type: 'section',
      id: 's4',
      title: '面试与 408 的表达方式',
      html: `
<h3>面试答题结构</h3>
<ol>
  <li>先说递推关系与终止条件（这一步能体现你是否真的理解）。</li>
  <li>再写代码，注意边界。</li>
  <li>最后分析复杂度：时间看调用树节点数，空间看最大递归深度。</li>
</ol>
<h3>常见追问</h3>
<ul>
  <li>「会不会栈溢出？」——回答最大深度与输入规模的关系。</li>
  <li>「怎么优化？」——记忆化、改迭代、剪枝。</li>
  <li>「为什么这里有重复计算？」——画出调用树，指出相同参数的节点。</li>
</ul>
<div class="callout"><b>408 提醒：</b>递归题一定要写终止条件，并且说明「递归深度为 n，空间复杂度 O(n)」。很多同学只写时间 O(n)，漏掉栈空间，会被扣分。</div>
<h3>把递归改写成非递归</h3>
<p>以二叉树中序遍历为例：用显式栈保存「还没访问完的祖先」，一路向左压栈，弹出时访问并转向右子树。核心是把「系统帮你保存的返回地址」换成你自己维护的栈。</p>
`,
    },
  ],
  labs: {
    fib: {
      id: 'fib',
      title: '递归调用树：fib(n) 到底算了多少次',
      desc: '一步步展开调用与返回，数清重复子问题的规模。',
      inputs: [{ key: 'n', label: 'n', type: 'number', value: 4, min: 2, max: 6 }],
      build: ({ n }) => {
        const N = Math.max(2, Math.min(6, Number(n) || 4));
        let uid = 0;
        const build = (k) => {
          const node = { id: uid++, k, children: [] };
          if (k > 1) node.children = [build(k - 1), build(k - 2)];
          return node;
        };
        const root = build(N);

        // 布局：叶子等距，父节点取子节点中点
        let leafCount = 0;
        const countLeaves = (node) => {
          if (!node.children.length) leafCount += 1;
          else node.children.forEach(countLeaves);
        };
        countLeaves(root);
        const x0 = 90;
        const x1 = 910;
        const gap = leafCount > 1 ? (x1 - x0) / (leafCount - 1) : 0;
        let cursor = 0;
        const assign = (node, depth) => {
          node.depth = depth;
          node.y = 96 + depth * 64;
          if (!node.children.length) {
            node.x = leafCount === 1 ? (x0 + x1) / 2 : x0 + cursor * gap;
            cursor += 1;
          } else {
            node.children.forEach((c) => assign(c, depth + 1));
            node.x = (node.children[0].x + node.children[1].x) / 2;
          }
        };
        assign(root, 0);

        const allNodes = [];
        const collect = (node) => {
          allNodes.push(node);
          node.children.forEach(collect);
        };
        collect(root);

        const frames = [];
        const values = new Map();
        const done = new Set();
        const active = new Set();
        let calls = 0;
        let depth = 0;

        const render = (caption, current, extra = {}) => {
          const els = [
            ...stageTitle('fib(n) 调用树', '同一个 fib(2) 会被重复调用多次，这就是指数复杂度的来源'),
          ];
          allNodes.forEach((node) => {
            const state = node === current ? 'compare' : active.has(node.id) ? 'active' : done.has(node.id) ? 'done' : 'idle';
            els.push(
              circle(node.x, node.y, `f(${node.k})`, {
                r: Math.max(17, 22 - node.depth),
                state,
                size: 10.5,
              })
            );
            if (values.has(node.id)) {
              els.push(T(node.x, node.y + 30, `= ${values.get(node.id)}`, { size: 10, color: 'green', align: 'center', mono: true }));
            }
            node.children.forEach((child) => {
              els.push(
                line(node.x, node.y + 20, child.x, child.y - 20, {
                  color: active.has(node.id) && active.has(child.id) ? 'cyan' : 'line',
                  width: 1.2,
                })
              );
            });
          });
          els.push(
            tag(40, 486, `调用次数 ${calls}`, { color: 'amber', size: 11 }),
            tag(180, 486, `最大深度 ${depth}`, { color: 'violet', size: 11 }),
            tag(330, 486, extra.label || '蓝色 = 正在执行', { color: 'muted', size: 11 })
          );
          return frame(caption, els, { stats: { 调用: calls, 深度: depth }, codeLine: extra.codeLine });
        };

        const walk = (node) => {
          calls += 1;
          active.add(node.id);
          depth = Math.max(depth, node.depth + 1);
          frames.push(
            render(`调用 fib(${node.k})，进入新的一层。参数入栈，等待子问题的结果。`, node, {
              codeLine: node.k <= 1 ? [2, 3] : [5],
            })
          );

          let value;
          if (node.k <= 1) {
            value = node.k;
            active.delete(node.id);
            values.set(node.id, value);
            done.add(node.id);
            frames.push(render(`命中终止条件：fib(${node.k}) 直接返回 ${value}。`, node, { codeLine: [3] }));
            return value;
          }

          const a = walk(node.children[0]);
          const b = walk(node.children[1]);
          value = a + b;
          active.delete(node.id);
          values.set(node.id, value);
          done.add(node.id);
          frames.push(
            render(`fib(${node.k}) = fib(${node.k - 1}) + fib(${node.k - 2}) = ${a} + ${b} = ${value}，返回上一层。`, node, {
              codeLine: [6],
            })
          );
          return value;
        };

        frames.push(render(`准备计算 fib(${N})。调用树会先一路向左，再回溯计算右子树。`, null, { codeLine: [1] }));
        walk(root);
        frames.push(
          render(
            `计算完成，fib(${N}) = ${values.get(root.id)}。总共发生了 ${calls} 次调用，其中大量 fib(2)、fib(1) 被重复计算。加记忆化后每个状态只算一次，复杂度降为 O(n)。`,
            root,
            { codeLine: [1], label: '绿色 = 已返回' }
          )
        );
        return frames;
      },
      code: `def fib(n):
    if n <= 1:              # 终止条件
        return n
    return fib(n - 1) + fib(n - 2)   # 递推关系

# 调用树中 fib(2) 会被重复调用多次
# 时间 O(2^n)，空间 O(n)（递归栈）

def fib_memo(n, memo=None):
    if memo is None:
        memo = {}
    if n <= 1:
        return n
    if n in memo:           # 命中缓存
        return memo[n]
    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]`,
      note: '递归的空间复杂度取决于最大深度，不是调用总次数。fib(n) 的树有指数个节点，但深度只有 n。',
    },
    hanoi: {
      id: 'hanoi',
      title: '汉诺塔：分治的拆分过程',
      desc: 'n 个盘从 A 移到 C，借助 B。观察每次递归如何把「n−1 个盘」整体搬运。',
      inputs: [{ key: 'n', label: '盘数 n', type: 'number', value: 3, min: 2, max: 4 }],
      build: ({ n }) => {
        const N = Math.max(2, Math.min(4, Number(n) || 3));
        const pegs = { A: [], B: [], C: [] };
        for (let i = N; i >= 1; i -= 1) pegs.A.push(i);

        const frames = [];
        let moves = 0;
        const pegX = { A: 220, B: 500, C: 780 };
        const baseY = 420;
        const diskH = 26;
        const maxW = 176;

        const render = (caption, opts = {}) => {
          const els = [
            ...stageTitle('汉诺塔', `目标：把 ${N} 个盘从 A 移到 C，每次只能移一个且大盘不能压小盘`),
          ];
          ['A', 'B', 'C'].forEach((name) => {
            const x = pegX[name];
            els.push(line(x, 160, x, baseY, { color: 'line', width: 3 }));
            els.push(line(x - 110, baseY, x + 110, baseY, { color: 'line', width: 4 }));
            els.push(T(x, baseY + 24, name, { size: 14, color: opts.from === name || opts.to === name ? 'cyan' : 'muted', align: 'center', mono: true, bold: true }));
            pegs[name].forEach((size, idx) => {
              const w = 44 + (size / N) * (maxW - 44);
              const y = baseY - (idx + 1) * diskH;
              const active = opts.disk === size;
              els.push(
                rect(x - w / 2, y, w, diskH - 4, {
                  color: active ? 'cyan' : 'line',
                  fill: active ? 'rgba(34,211,238,0.18)' : name === 'A' ? 'rgba(34,211,238,0.06)' : name === 'B' ? 'rgba(167,139,250,0.07)' : 'rgba(52,211,153,0.07)',
                  radius: 7,
                })
              );
              els.push(T(x, y + (diskH - 4) / 2, size, { size: 11, color: 'text', align: 'center', mono: true, bold: true }));
            });
          });
          els.push(
            tag(40, 486, `移动次数 ${moves}`, { color: 'amber', size: 11 }),
            tag(190, 486, `理论最少 ${2 ** N - 1} 次`, { color: 'violet', size: 11 }),
            T(400, 486, opts.note || '递归：先移 n−1 个到辅助柱，再移最大盘，最后移回 n−1 个', { size: 11, color: 'muted' })
          );
          return frame(caption, els, { stats: { 盘数: N, 移动: moves }, codeLine: opts.codeLine });
        };

        frames.push(
          render(`初始：${N} 个盘都在 A 上，从上到下由小到大。要把它们整体搬到 C。`, {
            codeLine: [1],
            note: '注意：最底下的盘最大，必须先把它上面的 n−1 个盘全部移走',
          })
        );

        const hanoi = (k, from, to, via) => {
          if (k === 0) return;
          hanoi(k - 1, from, via, to);
          const disk = pegs[from].pop();
          pegs[to].push(disk);
          moves += 1;
          frames.push(
            render(`第 ${moves} 步：把盘 ${disk} 从 ${from} 移到 ${to}。`, {
              from,
              to,
              disk,
              codeLine: [5, 6],
              note: k === 1 ? '只剩一个盘，直接移动' : `移完最大的盘 ${k} 后，还要把 ${k - 1} 个盘从 ${via} 移到 ${to}`,
            })
          );
          hanoi(k - 1, via, to, from);
        };

        hanoi(N, 'A', 'C', 'B');
        frames.push(
          render(`完成！共移动 ${moves} 次，恰好等于 2^${N} − 1 = ${2 ** N - 1}。递推式 T(n)=2T(n−1)+1，解得 T(n)=2ⁿ−1。`, {
            codeLine: [7],
            note: '移动次数呈指数增长：n=64 时约 1.8×10^19 次，这就是传说中「世界末日」的由来',
          })
        );
        return frames;
      },
      code: `def hanoi(n, from_peg, to_peg, via_peg):
    if n == 0:                     # 终止条件
        return
    hanoi(n - 1, from_peg, via_peg, to_peg)  # 1. n-1 个移到辅助柱
    print(f"move disk {n}: {from_peg} -> {to_peg}")  # 2. 最大盘直接移
    hanoi(n - 1, via_peg, to_peg, from_peg)  # 3. n-1 个移到目标柱

# T(n) = 2T(n-1) + 1, T(0) = 0
# 解得 T(n) = 2^n - 1
# 空间 O(n)：递归深度为 n`,
      note: '汉诺塔的每一步都只移动一个盘，但整体思路是「把 n−1 个盘当成一个整体」。这正是分治的思维。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `def factorial(n):
    """阶乘：时间 O(n)，空间 O(n)（递归栈）"""
    if n <= 1:
        return 1
    return n * factorial(n - 1)


def fib_memo(n, memo=None):
    """记忆化斐波那契：时间 O(n)，空间 O(n)"""
    if memo is None:
        memo = {}
    if n <= 1:
        return n
    if n in memo:
        return memo[n]
    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]


def power(x, n):
    """快速幂：分治，时间 O(log n)"""
    if n == 0:
        return 1
    if n < 0:
        return 1 / power(x, -n)
    half = power(x, n // 2)
    if n % 2 == 0:
        return half * half
    return half * half * x


def merge_sort(nums):
    """分治排序：分 → 递归 → 合"""
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    return merge(left, right)


def generate_parentheses(n):
    """回溯：进入分支时加括号，返回时撤销"""
    res = []

    def dfs(path, open_cnt, close_cnt):
        if len(path) == 2 * n:
            res.append(path)
            return
        if open_cnt < n:
            dfs(path + "(", open_cnt + 1, close_cnt)
        if close_cnt < open_cnt:
            dfs(path + ")", open_cnt, close_cnt + 1)

    dfs("", 0, 0)
    return res`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 408 风格：递归求阶乘 */
int Factorial(int n) {
    if (n <= 1) return 1;          /* 终止条件 */
    return n * Factorial(n - 1);   /* 递推 */
}

/* 汉诺塔 */
void Hanoi(int n, char from, char to, char via) {
    if (n == 0) return;
    Hanoi(n - 1, from, via, to);
    printf("move %d: %c -> %c\\n", n, from, to);
    Hanoi(n - 1, via, to, from);
}

/* 快速幂：x^n */
long long FastPow(long long x, int n) {
    if (n == 0) return 1;
    long long half = FastPow(x, n / 2);
    if (n % 2 == 0) return half * half;
    return half * half * x;
}

/* 递归求二叉树高度 */
int TreeHeight(BiTree T) {
    if (T == NULL) return 0;
    int lh = TreeHeight(T->lchild);
    int rh = TreeHeight(T->rchild);
    return (lh > rh ? lh : rh) + 1;
}`,
    },
  ],
  complexity: {
    title: '常见递归 / 分治复杂度',
    rows: [
      ['阶乘递归', 'O(n)', 'O(n)', 'O(n)', '单链调用'],
      ['朴素斐波那契', 'O(2ⁿ)', 'O(2ⁿ)', 'O(n)', '重复子问题'],
      ['记忆化斐波那契', 'O(n)', 'O(n)', 'O(n)', '每个状态一次'],
      ['快速幂', 'O(log n)', 'O(log n)', 'O(log n)', '递归深度 log n'],
      ['汉诺塔', 'O(2ⁿ)', 'O(2ⁿ)', 'O(n)', '移动 2ⁿ−1 次'],
      ['归并排序', 'O(n log n)', 'O(n log n)', 'O(n)', '递归深度 log n'],
    ],
  },
  exam: {
    points: [
      '给递归函数，求调用次数、输出结果或时间复杂度。',
      '把递归改写为非递归（用栈模拟）。',
      '汉诺塔移动次数 2ⁿ−1 与递推式。',
      '递归算法的空间复杂度要算调用栈。',
      '树、图的递归遍历是 408 算法大题的基础。',
    ],
    pitfalls: [
      '漏写终止条件或边界差一。',
      '只算时间不算递归栈空间。',
      '回溯时忘记恢复状态。',
      '认为递归一定比迭代慢（对分治问题不一定）。',
    ],
  },
  interview: {
    points: [
      '先说递推关系与终止条件，再写代码。',
      '能画出调用树，解释重复计算与剪枝。',
      '回溯题强调「选择 → 递归 → 撤销选择」三步。',
      '分析复杂度时区分「调用次数」与「递归深度」。',
    ],
    problems: [
      { name: 'Pow(x, n)', diff: '中等', url: 'https://leetcode.cn/problems/powx-n/' },
      { name: '括号生成', diff: '中等', url: 'https://leetcode.cn/problems/generate-parentheses/' },
      { name: '全排列', diff: '中等', url: 'https://leetcode.cn/problems/permutations/' },
      { name: '子集', diff: '中等', url: 'https://leetcode.cn/problems/subsets/' },
      { name: '合并 K 个升序链表', diff: '困难', url: 'https://leetcode.cn/problems/merge-k-sorted-lists/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: '递归函数必须包含的要素是？',
      options: ['循环', '终止条件与递推关系', '全局变量', '数组'],
      answer: 1,
      explain: '递归必须有终止条件（否则无限递归）和递推关系（否则无法把大问题分解为小问题）。',
    },
    {
      type: 'concept',
      q: '朴素递归斐波那契的时间复杂度是？',
      options: ['O(n)', 'O(n log n)', 'O(2ⁿ)', 'O(n²)'],
      answer: 2,
      explain: '调用树呈指数增长，fib(n−2) 被大量重复计算，总调用次数约为 O(2ⁿ)。加记忆化后降为 O(n)。',
    },
    {
      type: 'concept',
      q: '递归算法的空间复杂度通常至少是？',
      options: ['O(1)', 'O(log n)', 'O(递归深度)', 'O(调用总次数)'],
      answer: 2,
      explain: '每层调用占一个栈帧，最大同时存在的栈帧数等于递归深度，因此空间至少 O(深度)。',
    },
    {
      type: 'trace',
      q: '汉诺塔 n 个盘最少需要移动多少次？',
      options: ['n', 'n²', '2ⁿ − 1', 'n!'],
      answer: 2,
      explain: '递推式 T(n)=2T(n−1)+1，T(1)=1，解得 T(n)=2ⁿ−1。n=3 时是 7 次。',
    },
    {
      type: 'concept',
      q: '分治算法的三个步骤是？',
      options: ['排序、查找、输出', '分、治、合', '入栈、出栈、访问', '比较、交换、移动'],
      answer: 1,
      explain: '分（拆分子问题）、治（递归求解）、合（合并结果）。归并排序的「合」是 merge，快排的「分」是 partition。',
    },
    {
      type: 'concept',
      q: '快速幂把 xⁿ 的复杂度从 O(n) 降到 O(log n)，依赖的关键性质是？',
      options: ['xⁿ = x + x^(n−1)', 'xⁿ = (x^(n/2))²', 'xⁿ = x · n', 'xⁿ = nˣ'],
      answer: 1,
      explain: '每次把指数减半，先算 x^(n/2) 再平方，规模减半所以是 O(log n)。奇数时多乘一个 x。',
    },
    {
      type: 'concept',
      q: '回溯算法中，递归返回前必须做什么？',
      options: ['清空所有变量', '撤销本层对状态的修改', '重新排序', '输出结果'],
      answer: 1,
      explain: '回溯是「选择 → 递归 → 撤销选择」。若不撤销，兄弟分支会看到被污染的状态，导致结果错误。',
    },
    {
      type: 'trace',
      q: 'fib(4) 的朴素递归中，fib(2) 被调用了多少次？',
      options: ['1', '2', '3', '4'],
      answer: 1,
      explain: 'fib(4) → fib(3)+fib(2)；fib(3) → fib(2)+fib(1)。所以 fib(2) 一共出现 2 次（一次在 fib(4) 右子树，一次在 fib(3) 左子树）。',
    },
    {
      type: 'concept',
      q: '递归深度过大导致栈溢出，最直接的解决办法是？',
      options: ['增加全局变量', '改成显式栈迭代或改用 BFS', '把递归函数改名', '减少参数'],
      answer: 1,
      explain: '栈溢出源于调用栈帧过多。用显式栈模拟递归，或改用 BFS，可以把空间从递归深度转移到堆上的容器。',
    },
    {
      type: 'concept',
      q: '归并排序的递归式 T(n)=2T(n/2)+O(n)，空间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 2,
      explain: '合并需要 O(n) 的临时数组，递归栈是 O(log n)，两者取大，总空间 O(n)。',
    },
    {
      type: 'code',
      q: '下面函数调用 f(3) 的返回值是？\n\n def f(n):\n     if n <= 1:\n         return 1\n     return n * f(n - 1)',
      options: ['3', '6', '9', '1'],
      answer: 1,
      explain: 'f(3) = 3 × f(2) = 3 × 2 × f(1) = 3 × 2 × 1 = 6，即 3 的阶乘。递归在 n ≤ 1 时终止。',
    },
  ],
  resources: pick('hello', 'visualgo', 'mit6006', 'zju', 'oi'),
};

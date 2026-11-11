import { frame, T, tag, stageTitle, arrayRow, tableEls, rect } from '../viz/kit.js';
import { pick } from './resources.js';
import { parseList } from './parse.js';

export default {
  id: 'ch10',
  slug: 'dp',
  num: 10,
  title: '动态规划',
  subtitle: '把重复的子问题存起来：状态、转移、边界、顺序',
  level: 5,
  minutes: 100,
  tags: ['面试高频', '408 算法设计', '状态转移'],
  lead:
    '动态规划是面试的分水岭，也是 408 算法设计题的拔高内容。它不神秘：先写递归，发现大量重复子问题，就把结果存进表里；再把「自顶向下」改成「自底向上」。难点在于定义状态和写对转移方程。这一章用爬楼梯和 0-1 背包两张表，把「填表」的过程完整走一遍。',
  goals: [
    '识别一个问题是否具备重叠子问题与最优子结构',
    '用「状态定义 + 转移方程 + 边界 + 遍历顺序」四步法设计 DP',
    '手写爬楼梯、0-1 背包、LIS 的状态与转移',
    '解释 0-1 背包一维数组为什么必须倒序遍历',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '从递归到 DP：四步法',
      html: `
<p>以爬楼梯为例：每次可以爬 1 阶或 2 阶，问爬到第 n 阶有多少种方法。设 <code>f(n)</code> 为方案数。最后一步要么从 n−1 跨 1 阶，要么从 n−2 跨 2 阶，所以：</p>
<p style="text-align:center"><code>f(n) = f(n−1) + f(n−2)</code>，<code>f(1) = 1</code>，<code>f(2) = 2</code></p>
<p>这已经是完整的递推关系。朴素递归会重复计算 <code>f(n−2)</code>，复杂度 O(2ⁿ)；把结果存进数组，复杂度降为 O(n)。</p>
<h3>DP 的四个要素</h3>
<ol>
  <li><strong>状态定义</strong>：<code>dp[i]</code> 表示什么。必须无歧义，例如「爬到第 i 阶的方案数」。</li>
  <li><strong>转移方程</strong>：<code>dp[i]</code> 如何由更小的状态得到。</li>
  <li><strong>边界条件</strong>：最小的几个状态，直接给出答案。</li>
  <li><strong>遍历顺序</strong>：保证计算 <code>dp[i]</code> 时，依赖的状态已经算好。</li>
</ol>
<h3>两个前提</h3>
<ul>
  <li><strong>重叠子问题</strong>：递归树中同一个状态被反复求解。没有重叠就不需要 DP，直接分治即可。</li>
  <li><strong>最优子结构</strong>：大问题的最优解由子问题的最优解构成。若子问题的最优解无法组合出大问题的最优解，DP 不成立。</li>
</ul>
<div class="callout"><b>和贪心的区别：</b>贪心每步选局部最优，不回头；DP 会保留所有子问题的结果，全局比较。能用贪心做的题通常也能 DP，但 DP 更慢、更稳。</div>
<h3>自顶向下 vs 自底向上</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>方式</th><th>写法</th><th>优点</th><th>缺点</th></tr></thead>
    <tbody>
      <tr><td>记忆化递归</td><td>递归 + 缓存</td><td>只算需要的状态，直观</td><td>递归栈开销，可能栈溢出</td></tr>
      <tr><td>递推</td><td>循环填表</td><td>无递归、常数小、可滚动数组</td><td>需要想清楚遍历顺序</td></tr>
    </tbody>
  </table>
</div>
`,
    },
    {
      type: 'lab',
      id: 'stairs',
    },
    {
      type: 'section',
      id: 's2',
      title: '0-1 背包：最经典的二维 DP',
      html: `
<p>有 n 件物品，第 i 件重 <code>w[i]</code>、价值 <code>v[i]</code>，背包容量 C。每件物品只能选或不选，求最大价值。</p>
<h3>状态与转移</h3>
<p>定义 <code>dp[i][c]</code>：考虑前 i 件物品、容量为 c 时的最大价值。</p>
<ul>
  <li><strong>不选第 i 件</strong>：<code>dp[i−1][c]</code>。</li>
  <li><strong>选第 i 件</strong>（前提 <code>c ≥ w[i]</code>）：<code>dp[i−1][c−w[i]] + v[i]</code>。</li>
  <li>两者取最大：<code>dp[i][c] = max(dp[i−1][c], dp[i−1][c−w[i]] + v[i])</code>。</li>
</ul>
<p>边界：<code>dp[0][c] = 0</code>（没有物品时价值为 0）。答案是 <code>dp[n][C]</code>。</p>
<p>时间复杂度 <code>O(nC)</code>，空间 <code>O(nC)</code>，可以滚动成一维 <code>O(C)</code>。</p>
<h3>一维优化：为什么必须倒序</h3>
<p>一维写法：<code>dp[c] = max(dp[c], dp[c−w[i]] + v[i])</code>。如果 <code>c</code> 从 0 正序遍历，<code>dp[c−w[i]]</code> 可能已经在本轮被更新过，相当于同一件物品被选了多次——那就变成了<strong>完全背包</strong>。倒序遍历保证 <code>dp[c−w[i]]</code> 还是上一轮的值，才是 0-1 背包。</p>
<div class="callout exam"><b>408 / 面试高频：</b>「0-1 背包一维数组为什么倒序」是经典追问。答案就是「防止同一物品被重复选取」。完全背包则正序，因为允许重复选。</div>
<h3>回溯选了哪些物品</h3>
<p>从 <code>dp[n][C]</code> 出发：若 <code>dp[i][c] != dp[i−1][c]</code>，说明第 i 件被选了，记录后令 <code>c -= w[i]</code>，再令 <code>i -= 1</code>。这就是动画最后一步做的回溯。</p>
<h3>背包家族</h3>
<ul>
  <li><strong>0-1 背包</strong>：每件最多一次，倒序。</li>
  <li><strong>完全背包</strong>：每件无限次，正序。</li>
  <li><strong>多重背包</strong>：每件有限次，可二进制拆分。</li>
  <li><strong>分组背包</strong>：每组最多选一个。</li>
</ul>
`,
    },
    {
      type: 'lab',
      id: 'knapsack',
    },
    {
      type: 'section',
      id: 's3',
      title: '线性 DP、区间 DP 与状态设计',
      html: `
<h3>线性 DP</h3>
<p>状态沿一个维度线性推进，例如最长递增子序列 LIS：</p>
<ul>
  <li>定义 <code>dp[i]</code> 为「以 nums[i] 结尾的最长递增子序列长度」。</li>
  <li>转移：<code>dp[i] = max(dp[j]) + 1</code>，其中 <code>j &lt; i</code> 且 <code>nums[j] &lt; nums[i]</code>。</li>
  <li>答案：<code>max(dp)</code>。时间 O(n²)，用二分 + 贪心可优化到 O(n log n)。</li>
</ul>
<p>编辑距离：<code>dp[i][j]</code> 表示 word1 前 i 个字符变成 word2 前 j 个字符的最少操作数，转移考虑插入、删除、替换三种操作，时间 O(mn)。</p>
<h3>区间 DP</h3>
<p>状态是区间 <code>[l, r]</code>，按区间长度从小到大枚举。典型题：最长回文子序列、戳气球、矩阵链乘。转移通常在「最后一次操作」处枚举分割点 k。</p>
<h3>状态设计的三条经验</h3>
<ol>
  <li><strong>问什么就定义什么</strong>，但有时需要加一维「以 i 结尾」「是否持有」「是否被选」。</li>
  <li><strong>状态要能唯一描述一个阶段</strong>，且后续决策只依赖状态，不依赖怎么走到这里（无后效性）。</li>
  <li><strong>先写暴力递归，再观察参数</strong>。递归函数有几个可变参数，状态通常就有几维。</li>
</ol>
<div class="callout warn"><b>无后效性：</b>如果当前状态无法概括历史信息，后续决策会依赖「怎么走到这里」，说明状态定义不完整。例如股票问题里，必须记录「是否持有股票」，否则无法决定能否卖出。</div>
<h3>408 视角</h3>
<p>408 数据结构大纲不直接考 DP，但算法设计题可能出现「求最优值」的场景（如最短路径、最优合并）。答题时写出状态定义与转移方程，即使代码没写完也能拿大部分分。</p>
`,
    },
    {
      type: 'section',
      id: 's4',
      title: '刷题路线与面试表达',
      html: `
<h3>按类型刷，不要按题号刷</h3>
<ol>
  <li><strong>入门</strong>：爬楼梯、斐波那契、打家劫舍、最大子数组和。</li>
  <li><strong>线性</strong>：LIS、编辑距离、最长公共子序列。</li>
  <li><strong>背包</strong>：0-1、完全、分割等和子集、零钱兑换。</li>
  <li><strong>区间</strong>：最长回文子序列、戳气球。</li>
  <li><strong>树形</strong>：打家劫舍 III、二叉树最大路径和。</li>
  <li><strong>状态压缩</strong>：旅行商、状压入门题。</li>
</ol>
<h3>面试表达模板</h3>
<ol>
  <li>「我用 dp[i] 表示……」（状态定义）</li>
  <li>「转移有两种情况……取最大 / 最小 / 求和」（转移方程）</li>
  <li>「边界是……」（初始化）</li>
  <li>「按 i 从小到大遍历，因为 dp[i] 依赖 dp[i−1]」（顺序）</li>
  <li>「时间 O(...)，空间 O(...)，可以用滚动数组优化到 O(...)」（复杂度）</li>
</ol>
<div class="callout"><b>卡住时：</b>先写暴力递归，画出递归树，看有哪些重复状态；把「函数参数」作为状态维度，把「返回值」作为 dp 值。这是最可靠的设计方法，比背题型有用。</div>
<h3>常见错误</h3>
<ul>
  <li>状态定义有歧义，导致转移写不出来。</li>
  <li>边界没有初始化，数组越界或结果偏小。</li>
  <li>遍历顺序错误，用到了还没算的状态。</li>
  <li>0-1 背包一维写成正序，变成完全背包。</li>
  <li>求方案数时忘记取模。</li>
</ul>
`,
    },
  ],
  labs: {
    stairs: {
      id: 'stairs',
      title: '爬楼梯：从递归到填表',
      desc: 'dp[i] 只依赖前两项。观察表格如何从左到右填满，以及重复计算如何被消除。',
      inputs: [{ key: 'n', label: '台阶数 n', type: 'number', value: 8, min: 2, max: 12 }],
      build: ({ n }) => {
        const N = Math.max(2, Math.min(12, Number(n) || 8));
        const dp = new Array(N + 1).fill(0);
        dp[1] = 1;
        dp[2] = 2;
        const frames = [];
        let filled = 2;

        const render = (caption, opts = {}) => {
          const values = Array.from({ length: N + 1 }, (_, i) => (i === 0 ? 0 : i <= filled ? dp[i] : ''));
          const row = arrayRow(values, {
            y: 220,
            w: 54,
            h: 54,
            gap: 8,
            states: values.map((_, i) => (i === opts.current ? 'active' : i === opts.a || i === opts.b ? 'compare' : i <= filled ? 'done' : 'ghost')),
            indexLabels: true,
          });
          const els = [
            ...stageTitle('爬楼梯 · 一维 DP', 'dp[i] = dp[i−1] + dp[i−2]，每次可以走 1 阶或 2 阶'),
            ...row.els,
            T(row.startX, row.y + row.h + 62, 'dp[i] 表示爬到第 i 阶的方案数', { size: 11.5, color: 'muted' }),
            T(row.startX, row.y + row.h + 92, opts.note || '边界：dp[1] = 1，dp[2] = 2', { size: 12, color: 'amber', mono: true }),
          ];
          if (opts.current) {
            els.push(
              rect(row.cellX(opts.current) - 3, row.y - 3, row.w + 6, row.h + 6, { color: 'cyan', radius: 11, dashed: true }),
              tag(row.centerX(opts.current), row.y - 40, `dp[${opts.current}] = ${dp[opts.current]}`, { color: 'cyan', align: 'center' })
            );
          }
          return frame(caption, els, { stats: { i: opts.current ?? '-', 方案数: opts.current ? dp[opts.current] : '-' }, codeLine: opts.codeLine });
        };

        const initialValues = Array.from({ length: N + 1 }, (_, i) => (i <= 2 ? dp[i] : ''));
        frames.push(
          frame('先确定边界：dp[1] = 1（走 1 阶），dp[2] = 2（1+1 或 2）。', [
            ...stageTitle('爬楼梯 · 一维 DP', 'dp[i] = dp[i−1] + dp[i−2]'),
            ...arrayRow(initialValues, {
              y: 220,
              w: 54,
              h: 54,
              gap: 8,
              states: initialValues.map((_, i) => (i <= 2 ? 'done' : 'ghost')),
            }).els,
            T(120, 320, 'dp[1] = 1，dp[2] = 2', { size: 12, color: 'amber', mono: true }),
          ], { stats: { n: N, 已填: 2 }, codeLine: [2, 3] })
        );

        for (let i = 3; i <= N; i += 1) {
          dp[i] = dp[i - 1] + dp[i - 2];
          filled = i;
          frames.push(
            render(`计算 dp[${i}]：它等于 dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}。`, {
              current: i,
              a: i - 1,
              b: i - 2,
              codeLine: [5],
              note: `只用到前两项，不需要保存整张表 → 可以滚动成两个变量`,
            })
          );
        }

        frames.push(
          render(`填表完成，dp[${N}] = ${dp[N]}。时间 O(n)，空间 O(n)；滚动数组可优化到 O(1)。`, {
            current: N,
            codeLine: [6],
            note: '若用朴素递归，同样的问题会被重复计算成 O(2^n)',
          })
        );
        return frames;
      },
      code: `def climb_stairs(n):
    if n <= 2:
        return n
    dp = [0] * (n + 1)
    dp[1], dp[2] = 1, 2
    for i in range(3, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]


def climb_stairs_opt(n):
    """滚动变量：空间 O(1)"""
    if n <= 2:
        return n
    a, b = 1, 2          # dp[1], dp[2]
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,
      note: '状态定义决定了转移方程。这里 dp[i] 是「到达第 i 阶的方案数」，不是「迈出第 i 步的方案数」。',
    },
    knapsack: {
      id: 'knapsack',
      title: '0-1 背包：二维表格逐格填充',
      desc: '每格比较「不选」与「选」两种方案，填充完整张表，再回溯出选了哪些物品。',
      inputs: [
        { key: 'weights', label: '重量', type: 'text', value: '2, 3, 4, 5', wide: true },
        { key: 'values', label: '价值', type: 'text', value: '3, 4, 5, 8', wide: true },
        { key: 'cap', label: '容量 C', type: 'number', value: 8, min: 2, max: 8 },
      ],
      build: ({ weights, values, cap }) => {
        const w = parseList(weights, 4);
        const v = parseList(values, 4);
        const n = Math.min(w.length, v.length);
        const C = Math.max(2, Math.min(8, Number(cap) || 8));
        const dp = Array.from({ length: n + 1 }, () => new Array(C + 1).fill(0));
        const frames = [];
        let best = 0;

        const matrix = () => dp.map((row) => row.map((x) => x));

        const render = (caption, opts = {}) => {
          const states = dp.map((row) => row.map(() => 'idle'));
          if (opts.sources) opts.sources.forEach(([r, c]) => { states[r][c] = 'compare'; });
          if (opts.current) states[opts.current[0]][opts.current[1]] = 'active';
          if (opts.path) opts.path.forEach(([r, c]) => { states[r][c] = 'found'; });
          const els = [
            ...stageTitle('0-1 背包', `容量 ${C}，物品 ${n} 件；dp[i][c] = 前 i 件在容量 c 下的最大价值`),
            ...tableEls(matrix(), {
              x: 150,
              y: 96,
              cw: 54,
              ch: 38,
              colHeaders: Array.from({ length: C + 1 }, (_, c) => c),
              rowHeaders: Array.from({ length: n + 1 }, (_, r) => (r === 0 ? '∅' : `w${r}=${w[r - 1]}`)),
              states,
              size: 11.5,
            }),
            tag(700, 110, `当前最大值 ${best}`, { color: 'green', size: 11 }),
            T(700, 146, opts.note || 'dp[i][c] = max(不选, 选)', { size: 11.5, color: 'muted', mono: true }),
            T(700, 176, opts.formula || '', { size: 11, color: 'amber', mono: true }),
          ];
          if (opts.selected?.length) {
            els.push(
              tag(700, 212, '已选物品', { color: 'cyan', size: 10.5 }),
              T(700, 240, opts.selected.join('  '), { size: 11.5, color: 'text', mono: true })
            );
          }
          els.push(
            T(150, 470, `物品：重量 [${w.join(', ')}]  价值 [${v.join(', ')}]`, { size: 11, color: 'muted', mono: true })
          );
          return frame(caption, els, { stats: { i: opts.current ? opts.current[0] : '-', c: opts.current ? opts.current[1] : '-', 最大值: best }, codeLine: opts.codeLine });
        };

        frames.push(
          render('第 0 行表示「没有物品」，所有容量下价值都是 0。从第 1 件物品开始逐行填充。', {
            note: '每一格只依赖「上一行同列」与「上一行左侧某列」',
            codeLine: [1, 2],
          })
        );

        for (let i = 1; i <= n; i += 1) {
          for (let c = 0; c <= C; c += 1) {
            const skip = dp[i - 1][c];
            if (w[i - 1] <= c) {
              const take = dp[i - 1][c - w[i - 1]] + v[i - 1];
              dp[i][c] = Math.max(skip, take);
              best = Math.max(best, dp[i][c]);
              frames.push(
                render(
                  `物品 ${i}（w=${w[i - 1]}, v=${v[i - 1]}），容量 ${c}：不选 = ${skip}，选 = dp[${i - 1}][${c - w[i - 1]}] + ${v[i - 1]} = ${take}，取较大者 ${dp[i][c]}。`,
                  {
                    sources: [[i - 1, c], [i - 1, c - w[i - 1]]],
                    current: [i, c],
                    formula: `dp[${i}][${c}] = max(${skip}, ${take}) = ${dp[i][c]}`,
                    codeLine: [5, 6],
                  }
                )
              );
            } else {
              dp[i][c] = skip;
              best = Math.max(best, dp[i][c]);
              frames.push(
                render(`物品 ${i} 重 ${w[i - 1]} > 容量 ${c}，装不下，只能不选：dp[${i}][${c}] = ${skip}。`, {
                  sources: [[i - 1, c]],
                  current: [i, c],
                  formula: `dp[${i}][${c}] = dp[${i - 1}][${c}] = ${skip}`,
                  codeLine: [3, 4],
                })
              );
            }
          }
        }

        frames.push(
          render(`表格填完，答案是 dp[${n}][${C}] = ${dp[n][C]}。时间 O(nC) = O(${n}×${C})，空间 O(nC)。`, {
            current: [n, C],
            note: '注意：这里求的是「最大价值」，不是方案数',
            codeLine: [8],
          })
        );

        // 回溯
        const selected = [];
        const path = [];
        let c = C;
        for (let i = n; i >= 1; i -= 1) {
          path.push([i, c]);
          if (dp[i][c] !== dp[i - 1][c]) {
            selected.push(`物品${i}(w${w[i - 1]},v${v[i - 1]})`);
            frames.push(
              render(`回溯：dp[${i}][${c}] = ${dp[i][c]} ≠ dp[${i - 1}][${c}] = ${dp[i - 1][c]}，说明物品 ${i} 被选中，容量减去 ${w[i - 1]} 变为 ${c - w[i - 1]}。`, {
                current: [i, c],
                path: [...path],
                selected: [...selected],
                note: '回溯是判断「选没选」的标准方法',
                codeLine: [10, 11, 12],
              })
            );
            c -= w[i - 1];
            if (c < 0) break;
          }
        }
        frames.push(
          render(`回溯完成：选中 ${selected.length ? selected.join('、') : '无'}，总价值 ${dp[n][C]}。`, {
            path,
            selected,
            note: '一维优化时容量必须倒序遍历，否则同一物品会被重复选',
            codeLine: [13],
          })
        );
        return frames;
      },
      code: `def knapsack_2d(weights, values, capacity):
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        wi, vi = weights[i - 1], values[i - 1]
        for c in range(capacity + 1):
            if wi > c:
                dp[i][c] = dp[i - 1][c]        # 装不下
            else:
                dp[i][c] = max(dp[i - 1][c],   # 不选
                               dp[i - 1][c - wi] + vi)  # 选
    return dp[n][capacity]


def knapsack_1d(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for wi, vi in zip(weights, values):
        for c in range(capacity, wi - 1, -1):   # 必须倒序
            dp[c] = max(dp[c], dp[c - wi] + vi)
    return dp[capacity]`,
      note: '二维转一维时，内层容量必须从大到小。正序会让 dp[c−w] 用到本轮刚更新的值，等于物品可重复选。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `def climb_stairs(n):
    """爬楼梯：dp[i] = dp[i-1] + dp[i-2]"""
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b


def rob(nums):
    """打家劫舍：不能偷相邻"""
    prev, cur = 0, 0
    for x in nums:
        prev, cur = cur, max(cur, prev + x)
    return cur


def length_of_lis(nums):
    """最长递增子序列：O(n²) 版本"""
    if not nums:
        return 0
    dp = [1] * len(nums)
    for i in range(1, len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)


def lcs(a, b):
    """最长公共子序列"""
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]


def edit_distance(a, b):
    """编辑距离：插入 / 删除 / 替换"""
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 408 风格：斐波那契（滚动变量） */
int Fib(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1, c;
    for (int i = 2; i <= n; i++) {
        c = a + b;
        a = b;
        b = c;
    }
    return b;
}

/* 0-1 背包：二维表 */
int Knapsack(int w[], int v[], int n, int C) {
    int dp[n + 1][C + 1];
    for (int c = 0; c <= C; c++) dp[0][c] = 0;
    for (int i = 1; i <= n; i++) {
        for (int c = 0; c <= C; c++) {
            dp[i][c] = dp[i - 1][c];              /* 不选 */
            if (w[i - 1] <= c) {
                int take = dp[i - 1][c - w[i - 1]] + v[i - 1];
                if (take > dp[i][c]) dp[i][c] = take;
            }
        }
    }
    return dp[n][C];
}

/* 一维滚动：容量必须倒序 */
int Knapsack1D(int w[], int v[], int n, int C) {
    int dp[C + 1];
    for (int c = 0; c <= C; c++) dp[c] = 0;
    for (int i = 0; i < n; i++)
        for (int c = C; c >= w[i]; c--)
            if (dp[c - w[i]] + v[i] > dp[c])
                dp[c] = dp[c - w[i]] + v[i];
    return dp[C];
}`,
    },
  ],
  complexity: {
    title: '常见 DP 状态与复杂度',
    rows: [
      ['爬楼梯 / 斐波那契', 'O(n)', 'O(n)', 'O(1)', '滚动两个变量'],
      ['0-1 背包（二维）', 'O(nC)', 'O(nC)', 'O(nC)', '可滚动到 O(C)'],
      ['0-1 背包（一维）', 'O(nC)', 'O(nC)', 'O(C)', '容量必须倒序'],
      ['最长递增子序列', 'O(n²)', 'O(n²)', 'O(n)', '贪心 + 二分可 O(n log n)'],
      ['最长公共子序列', 'O(mn)', 'O(mn)', 'O(mn)', '可滚动到 O(n)'],
      ['编辑距离', 'O(mn)', 'O(mn)', 'O(mn)', '三种操作取最小'],
      ['区间 DP', 'O(n²)~O(n³)', 'O(n³)', 'O(n²)', '按区间长度枚举'],
    ],
  },
  exam: {
    points: [
      '状态定义、转移方程、边界、遍历顺序四步法。',
      '0-1 背包二维表与一维滚动数组的写法。',
      '为什么一维背包容量要倒序。',
      'LIS、LCS、编辑距离的转移方程。',
      '408 算法设计题中「最优值」问题可用 DP 拿步骤分。',
    ],
    pitfalls: [
      '状态定义模糊，导致转移缺项。',
      '边界未初始化（dp[0]、第 0 行、第 0 列）。',
      '遍历顺序错误，用到未计算的状态。',
      '0-1 背包一维写成正序。',
      '求方案数时忘记取模或重复计数。',
    ],
  },
  interview: {
    points: [
      '先说状态定义，再说转移，最后说复杂度与优化。',
      '卡住时回到暴力递归，把参数变成状态维度。',
      '能用滚动数组优化空间，是加分项。',
      '面试高频：爬楼梯、打家劫舍、LIS、LCS、编辑距离、背包。',
    ],
    problems: [
      { name: '爬楼梯', diff: '简单', url: 'https://leetcode.cn/problems/climbing-stairs/' },
      { name: '打家劫舍', diff: '中等', url: 'https://leetcode.cn/problems/house-robber/' },
      { name: '最长递增子序列', diff: '中等', url: 'https://leetcode.cn/problems/longest-increasing-subsequence/' },
      { name: '最长公共子序列', diff: '中等', url: 'https://leetcode.cn/problems/longest-common-subsequence/' },
      { name: '零钱兑换', diff: '中等', url: 'https://leetcode.cn/problems/coin-change/' },
      { name: '分割等和子集', diff: '中等', url: 'https://leetcode.cn/problems/partition-equal-subset-sum/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: '动态规划适用的两个核心前提是？',
      options: ['数据有序 + 可随机访问', '重叠子问题 + 最优子结构', '贪心选择 + 无后效性', '递归 + 分治'],
      answer: 1,
      explain: '重叠子问题保证「存表」有意义，最优子结构保证「由子问题最优解组合出大问题最优解」。两者缺一，DP 不成立。',
    },
    {
      type: 'trace',
      q: '爬楼梯 n = 5，dp[1]=1、dp[2]=2，dp[5] 是多少？',
      options: ['5', '8', '13', '21'],
      answer: 1,
      explain: 'dp[3]=3，dp[4]=5，dp[5]=8。序列 1,2,3,5,8 正是斐波那契的位移。',
    },
    {
      type: 'concept',
      q: '0-1 背包一维数组为什么容量要倒序遍历？',
      options: ['为了更快', '防止同一物品被重复选取', '为了让数组有序', '避免整数溢出'],
      answer: 1,
      explain: '正序时 dp[c−w] 可能已经在本轮更新，相当于同一物品被选多次。倒序保证用到的是上一轮的值。',
    },
    {
      type: 'concept',
      q: '0-1 背包二维 DP 的时间复杂度是？',
      options: ['O(n)', 'O(C)', 'O(nC)', 'O(n²C)'],
      answer: 2,
      explain: '共 n 行、C+1 列，每格 O(1) 计算，总时间 O(nC)。',
    },
    {
      type: 'concept',
      q: 'DAG 上求最长路径可以用？',
      options: ['Dijkstra', '拓扑排序 + DP', 'Kruskal', 'Floyd'],
      answer: 1,
      explain: '按拓扑序递推，保证前驱的状态已算好，时间复杂度 O(V+E)。这是 DAG 上 DP 的标准做法。',
    },
    {
      type: 'concept',
      q: 'LIS 的 dp[i] 定义是？',
      options: ['前 i 个元素的最长递增子序列长度', '以 nums[i] 结尾的最长递增子序列长度', 'nums[i] 之前比它小的元素个数', '整个数组的 LIS 长度'],
      answer: 1,
      explain: '必须定义为「以 i 结尾」，才能写出 dp[i] = max(dp[j]) + 1 的转移。若定义为「前 i 个」，转移无法保证递增性质。',
    },
    {
      type: 'concept',
      q: '记忆化递归与递推的关系是？',
      options: ['完全无关', '记忆化是自顶向下，递推是自底向上，本质相同', '递推一定更快', '记忆化不能处理背包'],
      answer: 1,
      explain: '两者都保存子问题结果，只是计算方向不同。记忆化只算需要的状态，递推需要按顺序填满所有状态。',
    },
    {
      type: 'trace',
      q: 'dp[i][c] 表示前 i 件物品容量 c 的最大价值，dp[i][c] 可能依赖哪些格子？',
      options: ['dp[i-1][c] 和 dp[i-1][c-w]', 'dp[i][c-1] 和 dp[i-1][c]', 'dp[i-1][c+1]', '只有 dp[i][c-1]'],
      answer: 0,
      explain: '不选第 i 件看 dp[i−1][c]；选第 i 件看 dp[i−1][c−w[i]] + v[i]。两者都在上一行，所以可以滚动成一维。',
    },
    {
      type: 'concept',
      q: '完全背包与 0-1 背包的一维写法区别是？',
      options: ['完全背包容量正序，0-1 背包倒序', '完全背包倒序，0-1 背包正序', '没有区别', '完全背包不能一维'],
      answer: 0,
      explain: '完全背包允许同一物品多次选取，正序让本轮更新过的值继续参与，正好实现「可重复」；0-1 背包必须倒序避免重复。',
    },
    {
      type: 'concept',
      q: 'DP 的「无后效性」是指？',
      options: ['状态只与当前有关，后续决策不依赖怎么走到这里', '每个状态只算一次', '不能有循环', '必须用二维数组'],
      answer: 0,
      explain: '无后效性要求状态能完整概括历史信息。如果后续决策依赖「路径怎么来的」，说明状态维度不足，需要补充信息。',
    },
    {
      type: 'code',
      q: '下面代码执行后 dp[4] 的值是？\n\n dp = [0] * 5\n dp[1] = 1\n for i in range(2, 5):\n     dp[i] = dp[i - 1] + i',
      options: ['4', '6', '10', '15'],
      answer: 2,
      explain: 'dp[2] = dp[1] + 2 = 3；dp[3] = 3 + 3 = 6；dp[4] = 6 + 4 = 10。注意循环范围是 2 到 4。',
    },
  ],
  resources: pick('hello', 'oi', 'leetcode150', 'leetcode75', 'mit6006'),
};

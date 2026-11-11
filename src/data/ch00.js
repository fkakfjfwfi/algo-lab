import { frame, T, line, tag, stageTitle } from '../viz/kit.js';
import { W } from '../viz/engine.js';
import { pick } from './resources.js';

const fmt = (n) => {
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`;
  if (n >= 1e4) return `${Math.round(n / 1e3)}k`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}k`;
  return String(Math.round(n));
};

const CURVES = [
  { label: 'O(1)', color: 'green', fn: () => 1, caption: 'O(1) 常数阶：不管 n 多大，只做固定次数的操作，比如取数组首元素。' },
  { label: 'O(log n)', color: 'cyan', fn: (n) => Math.log2(n + 1), caption: 'O(log n) 对数阶：每一步把问题规模减半，n=64 时大约只需 6 次。' },
  { label: 'O(n)', color: 'blue', fn: (n) => n, caption: 'O(n) 线性阶：n 翻倍，操作次数也翻倍，比如遍历一遍数组。' },
  { label: 'O(n log n)', color: 'violet', fn: (n) => n * Math.log2(n + 1), caption: 'O(n log n)：排序算法的主战场，比线性略贵，但完全可接受。' },
  { label: 'O(n²)', color: 'rose', fn: (n) => n * n, caption: 'O(n²) 平方阶：两层循环。n=64 已经要 4096 次，前面几条曲线几乎被压成一条直线。' },
];

const axesEls = (maxN, maxY) => {
  const x = 130;
  const y = 430;
  const w = 740;
  const h = 300;
  const els = [
    line(x, y, x + w, y, { color: 'line', width: 1.5 }),
    line(x, y, x, y - h, { color: 'line', width: 1.5 }),
    T(x + w, y + 24, '输入规模 n', { size: 11.5, color: 'muted', align: 'right', mono: true }),
    T(x - 12, y - h - 6, '操作次数', { size: 11.5, color: 'muted', mono: true }),
  ];
  for (let i = 0; i <= 4; i += 1) {
    const gx = x + (w / 4) * i;
    els.push(line(gx, y, gx, y + 4, { color: 'line' }));
    els.push(T(gx, y + 16, Math.round((maxN / 4) * i), { size: 10, color: 'muted', align: 'center', mono: true }));
    const gy = y - (h / 4) * i;
    els.push(line(x - 4, gy, x, gy, { color: 'line' }));
    els.push(T(x - 10, gy, fmt((maxY / 4) * i), { size: 10, color: 'muted', align: 'right', mono: true }));
  }
  return els;
};

export default {
  id: 'ch00',
  slug: 'complexity',
  num: 0,
  title: '复杂度与算法分析',
  subtitle: '先学会衡量好坏，再开始学算法',
  level: 1,
  minutes: 55,
  tags: ['零基础', '408 必考', '面试必问'],
  lead:
    '同一道题，有人写出跑 0.01 秒的程序，有人写出的版本要跑十分钟。区别不在手速，而在能不能估出「数据变大时，代价会怎么涨」。这一章把大 O、最好/最坏/平均、空间复杂度和刷题时的时间预算一次讲透，后面十章都会反复用到。',
  goals: [
    '看到一个循环或递归，能直接写出时间复杂度',
    '区分 O、Ω、Θ，理解「忽略常数与低阶项」为什么合理',
    '说清最好、最坏、平均与均摊复杂度的差别',
    '根据数据范围 n 反推题目可接受的复杂度',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '为什么复杂度比「能跑通」更重要',
      html: `
<p>先看一个具体场景：在一亿个整数里找一个目标值。</p>
<ul>
  <li><strong>顺序查找</strong>：从头到尾逐个比较，最坏要比较 1 亿次。假设每秒一亿次比较，大约 1 秒。</li>
  <li><strong>哈希表</strong>：先花时间建表，之后平均 1 次比较就能命中，查询几乎瞬间完成。</li>
</ul>
<p>两者的差距不是「写法优雅」造成的，而是<em>操作次数随数据规模增长的方式</em>不同。复杂度分析就是把这个「增长方式」抽出来，用一个与机器无关的记号描述它。</p>
<h3>算法不只是「步骤」，还要满足三件事</h3>
<ul>
  <li><strong>有穷性</strong>：有限步之内结束，不能死循环。</li>
  <li><strong>正确性</strong>：对所有合法输入都给出正确结果，而不只是样例。</li>
  <li><strong>效率</strong>：在正确的前提下，时间与空间消耗可接受。</li>
</ul>
<div class="callout"><b>提示：</b>复杂度分析不关心「你用的是 i7 还是树莓派」。它只回答一个问题——当输入规模 n 翻倍、翻十倍时，工作量会怎么变。</div>
<p>很多人学算法时跳过这一步，直接背代码，结果题目一变就写不出来。真正稳定的能力是：<strong>先估复杂度，再决定用什么结构</strong>。比如看到 n 到 10<sup>5</sup>，就知道 O(n²) 大概率过不了，必须往 O(n log n) 或 O(n) 上想。</p>
`,
    },
    {
      type: 'lab',
      id: 'growth',
    },
    {
      type: 'section',
      id: 's2',
      title: '大 O 记号：只关心增长趋势',
      html: `
<p>大 O 的严格定义是：存在正常数 c 和 n₀，使得当 n &gt; n₀ 时，<code>f(n) ≤ c · g(n)</code>，就记作 <code>f(n) = O(g(n))</code>。翻译成人话：<strong>n 足够大以后，f 的增长不会超过 g 的某个常数倍</strong>。</p>
<p>因此下面这些写法全都成立，但只有最后一个才是我们想要的「最紧的上界」：</p>
<ul>
  <li><code>3n² + 5n + 7 = O(n³)</code> —— 成立，但太松，没有信息量。</li>
  <li><code>3n² + 5n + 7 = O(n²)</code> —— 正确，也是标准答案。</li>
  <li><code>3n² + 5n + 7 = O(n log n)</code> —— 不成立，因为 n² 增长更快。</li>
</ul>
<h3>三条化简规则</h3>
<ul>
  <li><strong>去掉常数系数</strong>：<code>O(3n)</code> 写成 <code>O(n)</code>，常数只影响机器上的快慢，不影响增长趋势。</li>
  <li><strong>只留最高阶</strong>：<code>O(n² + n + 100)</code> 写成 <code>O(n²)</code>，低阶项在大 n 面前可以忽略。</li>
  <li><strong>嵌套相乘、并列相加</strong>：两层嵌套循环是 <code>O(n·m)</code>；两段独立循环取较大者，<code>O(n) + O(n²) = O(n²)</code>。</li>
</ul>
<div class="table-wrap">
  <table>
    <thead><tr><th>复杂度</th><th>n = 10</th><th>n = 1,000</th><th>n = 1,000,000</th><th>典型来源</th></tr></thead>
    <tbody>
      <tr><td><code>O(1)</code></td><td>1</td><td>1</td><td>1</td><td>数组下标访问、哈希查找</td></tr>
      <tr><td><code>O(log n)</code></td><td>≈3</td><td>≈10</td><td>≈20</td><td>二分查找、平衡树高度</td></tr>
      <tr><td><code>O(n)</code></td><td>10</td><td>1,000</td><td>1,000,000</td><td>一次遍历、计数</td></tr>
      <tr><td><code>O(n log n)</code></td><td>≈33</td><td>≈10,000</td><td>≈2×10<sup>7</sup></td><td>归并/快速排序、堆排序</td></tr>
      <tr><td><code>O(n²)</code></td><td>100</td><td>1,000,000</td><td>10<sup>12</sup></td><td>双重循环、冒泡排序</td></tr>
      <tr><td><code>O(2ⁿ)</code></td><td>1,024</td><td>天文数字</td><td>不可计算</td><td>朴素递归求斐波那契、子集枚举</td></tr>
    </tbody>
  </table>
</div>
<div class="callout exam"><b>408 考法：</b>给一段循环或递归代码，问时间复杂度；或反过来，给出复杂度问哪个算法符合。递归式 <code>T(n) = 2T(n/2) + O(n)</code> 是归并排序，解得 <code>O(n log n)</code>，属于高频结论，建议直接记熟。</div>
<p>另外记住两个「方向相反」的符号：<strong>Ω</strong> 是下界（至少这么慢），<strong>Θ</strong> 是紧确界（上下界同阶）。平时说「这个算法是 O(n log n)」，规范写法其实是 Θ(n log n)，只是工程和面试里习惯用 O。</p>
`,
    },
    {
      type: 'lab',
      id: 'loop',
    },
    {
      type: 'section',
      id: 's3',
      title: '最好、最坏、平均与均摊',
      html: `
<p>同一段代码，不同输入的代价可能差很多。以顺序查找为例：</p>
<ul>
  <li><strong>最好情况</strong>：目标就在第一个位置，比较 1 次，<code>O(1)</code>。</li>
  <li><strong>最坏情况</strong>：目标在末尾或不存在，比较 n 次，<code>O(n)</code>。</li>
  <li><strong>平均情况</strong>：假设目标等概率出现在任意位置且一定存在，平均比较 <code>(n+1)/2</code> 次，仍是 <code>O(n)</code>。</li>
</ul>
<p>面试里问「复杂度是多少」，默认回答<strong>最坏情况</strong>，因为它才是性能保证。若答最好情况，等于没说。</p>
<h3>均摊分析：偶尔贵一次，但平摊下来便宜</h3>
<p>Python 的 <code>list.append</code> 看起来偶尔要扩容搬移整个数组，为什么说它是 O(1)？因为扩容按 2 倍增长：n 次 append 总共搬移约 2n 次，平摊到每次操作是常数。这就是<strong>均摊复杂度</strong>，也是动态数组、哈希表扩容、并查集路径压缩的分析方式。</p>
<h3>空间复杂度：别忘了递归栈</h3>
<p>空间复杂度只统计<strong>输入数据之外</strong>额外申请的辅助空间：</p>
<ul>
  <li>原地交换两个变量：<code>O(1)</code>。</li>
  <li>新建一个长度为 n 的数组：<code>O(n)</code>。</li>
  <li>递归深度为 n、每层只存常数个变量：<code>O(n)</code>，因为系统调用栈占空间。</li>
  <li>归并排序需要临时数组：<code>O(n)</code>；快速排序平均递归深度 <code>O(log n)</code>，最坏 <code>O(n)</code>。</li>
</ul>
<div class="callout warn"><b>易错：</b>「原地」不等于 O(1) 空间。快速排序是原地排序（不申请与 n 同阶的数组），但递归栈仍要 <code>O(log n)</code>。408 选择题常在这里挖坑。</div>
`,
    },
    {
      type: 'section',
      id: 's4',
      title: '怎么用复杂度反推解法：刷题时间预算',
      html: `
<p>竞赛和面试平台通常给 1 秒左右的时限，C++ 每秒大约能跑 10<sup>8</sup> 次简单操作，Python 约 10<sup>7</sup> 次。于是「数据范围」几乎直接告诉你该用什么复杂度的算法：</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>n 的范围</th><th>可接受的复杂度</th><th>通常对应的解法</th></tr></thead>
    <tbody>
      <tr><td>n ≤ 10</td><td><code>O(n!)</code>、<code>O(2ⁿ)</code></td><td>全排列、子集枚举、朴素回溯</td></tr>
      <tr><td>n ≤ 20</td><td><code>O(2ⁿ)</code>、<code>O(n·2ⁿ)</code></td><td>状态压缩 DP</td></tr>
      <tr><td>n ≤ 500</td><td><code>O(n³)</code></td><td>区间 DP、Floyd</td></tr>
      <tr><td>n ≤ 5,000</td><td><code>O(n²)</code></td><td>双重循环、朴素 DP</td></tr>
      <tr><td>n ≤ 10<sup>5</sup> ~ 10<sup>6</sup></td><td><code>O(n log n)</code>、<code>O(n)</code></td><td>排序、二分、双指针、哈希、单调栈</td></tr>
      <tr><td>n ≥ 10<sup>8</sup></td><td><code>O(log n)</code>、<code>O(1)</code></td><td>数学公式、二分答案、矩阵快速幂</td></tr>
    </tbody>
  </table>
</div>
<p>养成一个习惯：读完题先看数据范围，在草稿上写下「目标复杂度」，再去想算法。这比一上来就想「用什么数据结构」高效得多。</p>
<h3>408 与面试的侧重点不同</h3>
<ul>
  <li><strong>408</strong>：偏重手算。给你代码段，数清楚基本语句执行多少次，写出 O 结果；也会考平均移动次数、比较次数这类具体量。</li>
  <li><strong>面试</strong>：偏重权衡。你需要在 O(n²) 的直观解基础上，说清瓶颈在哪、用什么结构降到 O(n log n)，并能分析空间代价。</li>
</ul>
<div class="callout"><b>本章小结：</b>复杂度是一种「预测能力」。你现在能做的最有价值的事，是看到任何一段代码都能在 10 秒内说出它的时间与空间量级。后面的每个数据结构，都会配一张复杂度表，请对照着记。</div>
`,
    },
  ],
  labs: {
    growth: {
      id: 'growth',
      title: '增长曲线实验室',
      desc: '逐个加入常见复杂度，观察 n 变大时它们的差距是怎么被拉开的。',
      inputs: [
        { key: 'maxN', label: '最大规模 n', type: 'select', value: '64', options: [{ value: '32', label: '32' }, { value: '64', label: '64' }, { value: '100', label: '100' }] },
      ],
      build: ({ maxN }) => {
        const nMax = Number(maxN) || 64;
        const maxY = nMax * nMax;
        const frames = [];
        const x = 130;
        const y = 430;
        const w = 740;
        const h = 300;

        frames.push(
          frame('先看坐标系：横轴是输入规模 n，纵轴是操作次数。下面每播放一步，就加入一条复杂度曲线。', [
            ...stageTitle('增长曲线 · Growth Curves', `n 从 0 到 ${nMax}，纵轴上限 ${fmt(maxY)}`),
            ...axesEls(nMax, maxY),
          ])
        );

        CURVES.forEach((curve, ci) => {
          const els = [...stageTitle('增长曲线 · Growth Curves', `n 从 0 到 ${nMax}，纵轴上限 ${fmt(maxY)}`), ...axesEls(nMax, maxY)];
          let d = '';
          const steps = 90;
          for (let i = 0; i <= steps; i += 1) {
            const n = (i / steps) * nMax;
            const v = Math.min(curve.fn(n), maxY);
            const px = x + (n / nMax) * w;
            const py = y - (v / maxY) * h;
            d += `${i === 0 ? 'M' : 'L'}${px.toFixed(1)},${py.toFixed(1)} `;
          }
          els.push({ t: 'path', d, color: curve.color, width: ci === 4 ? 3 : 2.2 });
          els.push(
            ...CURVES.slice(0, ci + 1).map((c, idx) => [
              line(36 + (idx % 3) * 320, 466 + Math.floor(idx / 3) * 26, 52 + (idx % 3) * 320, 466 + Math.floor(idx / 3) * 26, {
                color: c.color,
                width: c === curve ? 3.4 : 2,
              }),
              T(60 + (idx % 3) * 320, 466 + Math.floor(idx / 3) * 26, `${c.label} ≈ ${fmt(c.fn(nMax))} 次`, {
                size: 11,
                color: c === curve ? 'text' : 'muted',
                mono: true,
              }),
            ]).flat()
          );
          if (ci === 4) {
            els.push(
              tag(760, 152, 'n 翻倍 → 操作 ×4', { color: 'rose', align: 'center', size: 11 })
            );
          }
          frames.push(frame(curve.caption, els, { stats: { 曲线: curve.label, 'n =': nMax, 操作: fmt(curve.fn(nMax)) } }));
        });
        return frames;
      },
      code: `# 复杂度不是运行时间，而是操作次数的增长趋势
# 下面五个函数分别对应五条曲线

def constant(n):        # O(1)
    return 1

def logarithmic(n):     # O(log n)
    count = 0
    while n > 1:
        n = n // 2
        count += 1
    return count

def linear(n):          # O(n)
    return n

def linearithmic(n):    # O(n log n)
    count = 0
    for i in range(n):
        j = n
        while j > 1:
            j = j // 2
            count += 1
    return count

def quadratic(n):       # O(n²)
    count = 0
    for i in range(n):
        for j in range(n):
            count += 1
    return count`,
      note: '注意 O(n log n) 的写法：外层 n 次，内层每次把 j 减半，合起来约 n·log₂n 次。',
    },
    loop: {
      id: 'loop',
      title: '数循环：从代码到复杂度',
      desc: '把双层循环的每一次执行画成网格，数清楚到底执行了多少次。',
      inputs: [
        { key: 'n', label: 'n', type: 'number', value: 6, min: 3, max: 9 },
      ],
      randomize: () => ({ n: String(3 + Math.floor(Math.random() * 7)) }),
      build: ({ n }) => {
        const size = Math.max(3, Math.min(9, Number(n) || 6));
        const cellW = 46;
        const gap = 6;
        const gridW = size * cellW + (size - 1) * gap;
        const startX = (W - gridW) / 2 + 20;
        const startY = 126;
        const frames = [];
        let count = 0;

        const grid = (ci, cj, phase) => {
          const els = [
            ...stageTitle('数循环 · 执行次数网格', `for i in range(n): for j in range(i): total += 1`),
            T(startX - 18, startY - 24, 'j →', { size: 10.5, color: 'muted', align: 'right', mono: true }),
            T(startX - 18, startY + 10, 'i ↓', { size: 10.5, color: 'muted', align: 'right', mono: true }),
          ];
          for (let c = 0; c < size; c += 1) {
            els.push(T(startX + c * (cellW + gap) + cellW / 2, startY - 24, c, { size: 10, color: 'muted', align: 'center', mono: true }));
          }
          for (let r = 0; r < size; r += 1) {
            els.push(T(startX - 40, startY + r * (cellW + gap) + 23, `i=${r}`, { size: 10, color: 'muted', mono: true, align: 'right' }));
            for (let c = 0; c < size; c += 1) {
              const done = r < ci || (r === ci && c < cj);
              const current = r === ci && c === cj;
              const never = c >= r;
              els.push({
                t: 'cell',
                x: startX + c * (cellW + gap),
                y: startY + r * (cellW + gap),
                w: cellW,
                h: cellW,
                label: never ? '×' : current ? '+' : done ? '·' : '',
                state: current ? 'active' : never ? 'ghost' : done ? 'done' : 'idle',
                size: 15,
              });
            }
          }
          els.push(
            tag(startX + gridW + 40, startY + 6, `阶段：${phase}`, { color: 'violet', size: 11 }),
            T(startX + gridW + 40, startY + 34, `执行次数`, { size: 10.5, color: 'muted', mono: true }),
            T(startX + gridW + 40, startY + 62, `${count}`, { size: 26, color: 'cyan', mono: true, bold: true })
          );
          return els;
        };

        frames.push(frame('网格的每一行代表外层 i 的一次取值。列 j 只有在 j < i 时才会执行，所以对角线及以上永远打 ×。', grid(-1, -1, '准备'), { stats: { n: size } }));

        for (let i = 0; i < size; i += 1) {
          for (let j = 0; j < i; j += 1) {
            count += 1;
            frames.push(
              frame(`i = ${i}，j = ${j}：满足 j < i，执行 total += 1，累计 ${count} 次。`, grid(i, j, `i=${i}, j=${j}`), {
                stats: { i, j, 累计: count },
                codeLine: [3, 4, 5],
              })
            );
          }
          frames.push(
            frame(`i = ${i} 这一行结束，内层共执行了 ${i} 次。换下一行。`, grid(i, i, '换行'), {
              stats: { i, 本行: i, 累计: count },
              codeLine: [3],
            })
          );
        }

        const total = (size * (size - 1)) / 2;
        frames.push(
          frame(
            `全部结束：1 + 2 + … + (n−1) = n(n−1)/2 = ${total} 次。去掉常系数 1/2 与低阶项，时间复杂度 O(n²)。`,
            [
              ...grid(size - 1, size - 1, '完成'),
              T(startX, startY + gridW + 52, `1 + 2 + … + (${size}−1) = ${total} ≈ n²/2  →  O(n²)`, {
                size: 15,
                color: 'green',
                mono: true,
                bold: true,
              }),
            ],
            { stats: { 总次数: total, 复杂度: 'O(n²)' }, codeLine: [1] }
          )
        );
        return frames;
      },
      code: `def count_pairs(n):
    total = 0
    for i in range(n):        # 执行 n 次
        for j in range(i):    # 执行 i 次 (i = 0..n-1)
            total += 1        # 共 0+1+...+(n-1) 次
    return total

# 总次数 = n(n-1)/2 = n²/2 - n/2
# 去掉常数因子和低阶项 → O(n²)`,
      note: '数循环的关键：内层循环的执行次数可能依赖外层变量。先写出求和式，再化简，不要凭感觉。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `def max_value(nums):
    """一次遍历求最大值：时间 O(n)，空间 O(1)"""
    if not nums:
        raise ValueError("empty")
    best = nums[0]
    for x in nums[1:]:
        if x > best:
            best = x
    return best


def count_pairs(n):
    """两层循环：时间 O(n²)，空间 O(1)"""
    total = 0
    for i in range(n):
        for j in range(i):
            total += 1
    return total


def fib_naive(n):
    """朴素递归：时间 O(2^n)，空间 O(n)（递归栈）"""
    if n <= 1:
        return n
    return fib_naive(n - 1) + fib_naive(n - 2)


def has_duplicate(nums):
    """哈希表判重：时间 O(n)，空间 O(n)"""
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 408 风格：顺序表求最大值，时间 O(n)，空间 O(1) */
int MaxValue(int a[], int n) {
    int best = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > best) best = a[i];
    }
    return best;
}

/* 两层循环，执行 n(n-1)/2 次，O(n²) */
int CountPairs(int n) {
    int total = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++)
            total++;
    return total;
}

/* 递归求斐波那契：调用次数呈指数增长，O(2^n) */
int Fib(int n) {
    if (n <= 1) return n;
    return Fib(n - 1) + Fib(n - 2);
}`,
    },
  ],
  complexity: {
    title: '本章常见量级速查',
    rows: [
      ['单层循环遍历', 'O(n)', 'O(n)', 'O(1)', '只用一个计数器'],
      ['双层嵌套循环', 'O(n²)', 'O(n²)', 'O(1)', '内层次数依赖外层时要求和'],
      ['每次规模减半', 'O(log n)', 'O(log n)', 'O(1)', '二分、位运算、快速幂'],
      ['分治后合并 O(n)', 'O(n log n)', 'O(n log n)', 'O(n)', '归并排序、快速排序平均'],
      ['朴素递归斐波那契', 'O(2ⁿ)', 'O(2ⁿ)', 'O(n)', '可用记忆化降为 O(n)'],
    ],
  },
  exam: {
    points: [
      '给代码段数基本语句执行次数，写出 O 结果（几乎每年选择题都有）。',
      '递归式 T(n)=2T(n/2)+O(n) 对应归并排序，结果 O(n log n)。',
      '顺序表插入平均移动 n/2 次，删除平均移动 (n−1)/2 次。',
      '空间复杂度要把递归调用栈算进去；「原地」不等于 O(1)。',
      '区分 O（上界）、Ω（下界）、Θ（紧确界），选择题会给反例让你判断。',
    ],
    pitfalls: [
      '把 O(3n) 写成 O(3n)，没有去掉常数。',
      '嵌套循环直接相乘，忽略了内层实际执行次数（如 for j in range(i)）。',
      '认为递归一定比循环慢；尾递归可改写成循环，复杂度不一定变差。',
    ],
  },
  interview: {
    points: [
      '写完代码主动报复杂度，并说明「瓶颈在哪一步」。',
      '被问优化时，先指出当前复杂度，再说目标复杂度与对应数据结构。',
      '区分平均与最坏：哈希表平均 O(1)，最坏 O(n)（大量冲突时）。',
      '空间换时间是常见答法，但要能说出额外空间的具体量级。',
    ],
    problems: [
      { name: '只出现一次的数字', diff: '简单', url: 'https://leetcode.cn/problems/single-number/' },
      { name: '多数元素', diff: '简单', url: 'https://leetcode.cn/problems/majority-element/' },
      { name: '移动零', diff: '简单', url: 'https://leetcode.cn/problems/move-zeroes/' },
      { name: '找到所有数组中消失的数字', diff: '简单', url: 'https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: '下列复杂度中，当 n 增大时增长最快的是？',
      options: ['O(n log n)', 'O(n²)', 'O(2ⁿ)', 'O(n!)'],
      answer: 3,
      explain: '阶乘的增长快于指数。n=10 时 10! 已经是 362 万，而 2¹⁰ 只是 1024。常见增长速度排序：O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(n³) &lt; O(2ⁿ) &lt; O(n!)。',
    },
    {
      type: 'trace',
      q: '代码 for i in range(n): for j in range(n): count += 1 的时间复杂度是？',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(2ⁿ)'],
      answer: 2,
      explain: '外层执行 n 次，内层每次也执行 n 次，总次数 n×n = n²，因此是 O(n²)。',
    },
    {
      type: 'trace',
      q: '代码 for i in range(n): j = 1; while j < n: j *= 2 的时间复杂度是？',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      answer: 1,
      explain: '外层 n 次；内层 j 每次翻倍，从 1 到 n 只需约 log₂n 次。相乘得到 O(n log n)。这正是一层层「线性 × 对数」的典型形态。',
    },
    {
      type: 'concept',
      q: '归并排序的递归式 T(n) = 2T(n/2) + O(n)，它的时间复杂度是？',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      answer: 1,
      explain: '递归树每层合并总代价 O(n)，共 log n 层，因此总代价 O(n log n)。这是 408 与面试都高频的结论，建议直接记住。',
    },
    {
      type: 'concept',
      q: '在长度为 n 的顺序表中顺序查找一个一定存在的元素，平均比较次数约为？',
      options: ['1', 'n/2', '(n+1)/2', 'n'],
      answer: 2,
      explain: '目标等概率出现在第 1 到第 n 个位置，比较次数分别为 1..n，平均为 (1+2+…+n)/n = (n+1)/2。虽然仍是 O(n)，但具体次数要会算，408 常考。',
    },
    {
      type: 'concept',
      q: '递归深度为 n、每层只使用常数个变量的递归函数，空间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      explain: '每层调用都要在系统调用栈上保存返回地址和局部变量，n 层递归就占 O(n) 空间。这是「递归不省空间」的典型例子。',
    },
    {
      type: 'concept',
      q: '关于动态数组（如 Python list）的 append，正确的说法是？',
      options: ['每次都是 O(n)', '每次都是 O(1)', '均摊 O(1)，个别扩容时 O(n)', '均摊 O(log n)'],
      answer: 2,
      explain: '扩容时确实要搬移全部元素，代价 O(n)；但容量按倍数增长，n 次 append 的总搬移量是 O(n)，平摊到每次是 O(1)。这就是均摊分析。',
    },
    {
      type: 'concept',
      q: 'n = 100,000，时限 1 秒，下面哪种复杂度最稳妥？',
      options: ['O(n²)', 'O(n log n)', 'O(n³)', 'O(2ⁿ)'],
      answer: 1,
      explain: 'n=10⁵ 时 O(n²) 是 10¹⁰ 次操作，必然超时；O(n log n) 约 1.7×10⁶ 次，非常安全。看到 10⁵ 量级就应优先考虑排序、二分、双指针、哈希等 O(n log n) 或 O(n) 解法。',
    },
    {
      type: 'concept',
      q: '下面关于大 O 记号的说法，正确的是？',
      options: ['大 O 描述的是程序在具体机器上的运行秒数', '大 O 保留常数系数才准确', '大 O 描述 n 足够大时增长趋势的上界', '两个 O(n) 的算法实际速度一定相同'],
      answer: 2,
      explain: '大 O 是与机器无关的渐近上界，忽略常数与低阶项。两个同为 O(n) 的算法可以相差常数倍，实际速度不同，但增长趋势一致。',
    },
    {
      type: 'code',
      q: '下面代码的返回值是多少（n = 5）？\n\n total = 0\n for i in range(n):\n     total += i',
      options: ['5', '10', '15', '25'],
      answer: 1,
      explain: 'i 取 0,1,2,3,4，累加结果为 10，也就是 n(n−1)/2 = 5×4/2 = 10。这正是理解 O(n²) 计数循环的基础。',
    },
  ],
  resources: pick('hello', 'oi', 'visualgo', 'mit6006', 'zju'),
};

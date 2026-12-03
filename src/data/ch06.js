import { frame, T, pointer, bracket, stageTitle, arrayRow } from '../viz/kit.js';
import { pick } from './resources.js';
import { parseList } from './parse.js';

export default {
  id: 'ch06',
  slug: 'binary-search',
  num: 6,
  title: '折半查找（二分查找）',
  subtitle: '每次排除一半，但写对边界比背模板更难',
  level: 3,
  minutes: 60,
  tags: ['408 查找', '面试高频', 'O(log n)'],
  lead:
    '二分查找的思想只有一句话：每次比较中间元素，排除一半候选。但真正写代码时，mid 加一减一、循环条件是 < 还是 <=、区间是闭还是开，任何一个细节错了都会死循环或漏答案。这一章用两个动画把「标准二分」和「找第一个满足条件的位置」彻底拆开，并补上 408 的判定树与 ASL。',
  goals: [
    '写出不会死循环的标准二分，并说清循环不变式',
    '区分「找目标值」与「找第一个 ≥ target 的位置」两种模板',
    '解释为什么 mid 要写 lo + (hi − lo) // 2',
    '画出折半查找判定树，计算成功 / 失败 ASL',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '标准二分：区间、mid、终止条件',
      html: `
<p>二分查找有两个前提：<strong>数据有序</strong>，且支持<strong>随机访问</strong>（数组可以，链表不行，因为找中点要 O(n)）。</p>
<p>下面是最常用的一种写法，区间取闭区间 <code>[lo, hi]</code>：</p>
<pre style="background:var(--panel-hover);border:1px solid var(--line);border-radius:10px;padding:12px 14px;overflow:auto"><code>lo, hi = 0, len(nums) - 1
while lo &lt;= hi:
    mid = lo + (hi - lo) // 2
    if nums[mid] == target:
        return mid
    if nums[mid] &lt; target:
        lo = mid + 1
    else:
        hi = mid - 1
return -1</code></pre>
<h3>三个必须想清楚的点</h3>
<ul>
  <li><strong>循环条件为什么是 lo &lt;= hi</strong>：区间是闭的，lo == hi 时还有一个元素没检查，必须再进一次循环。</li>
  <li><strong>为什么是 mid ± 1</strong>：mid 已经比较过，不可能是答案，所以新区间要排除它。写成 lo = mid 会在只剩两个元素时死循环。</li>
  <li><strong>为什么 mid 不写 (lo + hi) // 2</strong>：在 C / Java 中 lo + hi 可能溢出 int。Python 没有溢出问题，但养成 <code>lo + (hi − lo) // 2</code> 的习惯更稳妥。</li>
</ul>
<div class="callout"><b>循环不变式：</b>每一轮开始时，若目标存在，它一定在闭区间 [lo, hi] 内。循环结束时区间为空，说明目标不存在。</div>
<h3>复杂度</h3>
<p>每次区间长度减半，最多 <code>⌈log₂(n+1)⌉</code> 次比较，时间 <code>O(log n)</code>，空间 <code>O(1)</code>。n = 10⁶ 时最多约 20 次比较，这就是二分可怕的地方。</p>
<h3>二分的本质不是「有序」</h3>
<p>更准确地说，二分要求数据具有<strong>单调性 / 二段性</strong>：存在一个分界点，使得分界点一侧全部满足条件、另一侧全部不满足。有序只是最常见的单调性。理解这一点，才能做「二分答案」类题目。</p>
`,
    },
    {
      type: 'lab',
      id: 'search',
    },
    {
      type: 'section',
      id: 's2',
      title: 'lower_bound：找第一个满足条件的位置',
      html: `
<p>标准二分只回答「在不在、在哪」。但很多题问的是：「第一个大于等于 target 的位置」「最后一个小于等于 target 的位置」「最小的可行解」。这时需要另一种模板。</p>
<h3>模板：找第一个 ≥ target 的下标</h3>
<pre style="background:var(--panel-hover);border:1px solid var(--line);border-radius:10px;padding:12px 14px;overflow:auto"><code>lo, hi = 0, len(nums)          # 区间 [lo, hi)
while lo &lt; hi:
    mid = (lo + hi) // 2
    if nums[mid] &gt;= target:
        hi = mid              # mid 可能是答案，保留
    else:
        lo = mid + 1
return lo                     # 第一个 ≥ target 的位置，可能等于 n</code></pre>
<p>注意这里用的是<strong>左闭右开</strong>区间：<code>hi</code> 一开始是 <code>n</code>，表示「没有答案」的哨兵位置。循环结束时 <code>lo == hi</code>，它就是答案。</p>
<h3>两种模板的对应关系</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>需求</th><th>判断条件</th><th>更新</th><th>返回</th></tr></thead>
    <tbody>
      <tr><td>第一个 ≥ target</td><td><code>nums[mid] >= target</code></td><td><code>hi = mid</code> / <code>lo = mid + 1</code></td><td><code>lo</code></td></tr>
      <tr><td>第一个 &gt; target</td><td><code>nums[mid] > target</code></td><td><code>hi = mid</code> / <code>lo = mid + 1</code></td><td><code>lo</code></td></tr>
      <tr><td>最后一个 ≤ target</td><td>反向思考：等价于「第一个 &gt; target」再减一</td><td>—</td><td><code>lo − 1</code></td></tr>
    </tbody>
  </table>
</div>
<div class="callout warn"><b>边界：</b><code>lower_bound</code> 可能返回 n（所有元素都小于 target）。调用方必须判断 <code>lo == n</code>，否则会越界。这是面试里最常见的扣分点。</div>
<h3>二分答案</h3>
<p>当题目要求「最小化最大值」「最大化最小值」时，可以二分答案 x，写一个 <code>check(x)</code> 判断是否可行，把最优化问题转成判定问题。前提是可行性关于 x 单调：x 越大越容易满足（或越难），才具备二段性。</p>
<p>典型题：「分割数组的最大值」「爱吃香蕉的珂珂」「在 D 天内送达包裹的能力」。这类题的难点不在二分，而在写出正确的 <code>check</code>。</p>
`,
    },
    {
      type: 'lab',
      id: 'lower',
    },
    {
      type: 'section',
      id: 's3',
      title: '408 视角：判定树与 ASL',
      html: `
<p>折半查找的过程可以画成一棵<strong>判定树</strong>：每个节点是一次比较，左子树是「小于」，右子树是「大于」。树的高度决定最大比较次数。</p>
<h3>性质</h3>
<ul>
  <li>n 个节点的判定树高度为 <code>⌈log₂(n+1)⌉</code>（或写成 <code>⌊log₂n⌋ + 1</code>）。</li>
  <li>最多比较次数 = 树高。</li>
  <li>成功 ASL = Σ(每个节点的层数) / n。</li>
  <li>失败 ASL 要补上外部失败节点，按「从根走到空指针的比较次数」计算。</li>
</ul>
<h3>例子：n = 11</h3>
<p>判定树前四层节点数分别为 1、2、4、4（最后一层不满）：</p>
<p style="text-align:center"><code>ASL成功 = (1×1 + 2×2 + 3×4 + 4×4) / 11 = 33/11 = 3</code></p>
<p>最大比较次数为 4，所以失败时最多也比较 4 次。</p>
<div class="callout exam"><b>408 常考：</b>「对长度为 n 的有序表进行折半查找，最多比较次数是多少」——答案 <code>⌈log₂(n+1)⌉</code>。n=1000 时约 10 次。还会让你画出判定树并求 ASL，注意是按「层数」算，不是按节点编号。</div>
<h3>折半查找 vs 二叉排序树</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th></th><th>折半查找</th><th>二叉排序树</th></tr></thead>
    <tbody>
      <tr><td>存储</td><td>顺序表（数组）</td><td>链式存储</td></tr>
      <tr><td>插入删除</td><td>O(n)</td><td>O(log n)（平衡时）</td></tr>
      <tr><td>查找</td><td>O(log n)</td><td>平均 O(log n)，最坏 O(n)</td></tr>
      <tr><td>适用</td><td>静态数据</td><td>动态数据</td></tr>
    </tbody>
  </table>
</div>
<p>一句话：数据不动就二分，数据频繁增删就用平衡树或哈希。</p>
`,
    },
    {
      type: 'section',
      id: 's4',
      title: '常见错误与调试方法',
      html: `
<h3>五类死循环 / 漏解</h3>
<ul>
  <li><code>while lo &lt; hi</code> 却写 <code>hi = mid − 1</code>，导致区间收缩过头，漏掉答案。</li>
  <li><code>while lo &lt;= hi</code> 却写 <code>lo = mid</code>，只剩两个元素时 mid 一直等于 lo，死循环。</li>
  <li>区间是左闭右开，却返回 <code>lo − 1</code> 或初始化成 <code>n − 1</code>。</li>
  <li>有重复元素时，标准二分找到的「某一个」不一定是第一个 / 最后一个。</li>
  <li>二分答案时 <code>check</code> 写错，或上下界没有覆盖全部可能。</li>
</ul>
<h3>手推三步法</h3>
<ol>
  <li>用长度 0、1、2 的数组各手推一遍，检查是否越界、是否死循环。</li>
  <li>写出循环不变式，确认每次收缩都没有排除掉可能的答案。</li>
  <li>确认返回值的语义（下标？插入位置？是否存在？）。</li>
</ol>
<div class="callout"><b>实用建议：</b>面试时先写标准二分，再根据题目改成 lower_bound。不要一上来就追求「万能模板」，先把语义说清楚，比套模板更不容易错。</div>
<h3>Python 内置工具</h3>
<p><code>bisect_left(a, x)</code> 返回第一个 ≥ x 的位置，<code>bisect_right(a, x)</code> 返回第一个 &gt; x 的位置。手写时对不上，可以用它做对照测试。</p>
`,
    },
  ],
  labs: {
    search: {
      id: 'search',
      title: '标准二分：区间如何对半收缩',
      desc: '观察 lo / hi / mid 的移动，以及每一轮排除了多少候选。',
      inputs: [
        { key: 'nums', label: '有序数组（自动排序）', type: 'text', value: '1, 3, 5, 7, 9, 11, 13, 15', wide: true },
        { key: 'target', label: 'target', type: 'number', value: 7 },
      ],
      randomize: () => {
        const arr = Array.from({ length: 8 }, () => 1 + Math.floor(Math.random() * 20)).sort((a, b) => a - b);
        return { nums: arr.join(', '), target: String(arr[Math.floor(Math.random() * arr.length)]) };
      },
      build: ({ nums, target }) => {
        const arr = parseList(nums, 12).sort((a, b) => a - b);
        const t = Number(target);
        if (!Number.isFinite(t)) throw new Error('target 必须是数字');
        const n = arr.length;
        const frames = [];
        let lo = 0;
        let hi = n - 1;
        let compares = 0;
        let found = -1;

        const render = (caption, mid, opts = {}) => {
          const states = arr.map((_, i) => {
            if (i === mid) return opts.found ? 'found' : 'compare';
            if (i < lo || i > hi) return 'ghost';
            return 'range';
          });
          const row = arrayRow(arr, { y: 200, states, w: 52, h: 52 });
          const els = [...stageTitle('标准二分查找', `target = ${t}，闭区间 [lo, hi]`), ...row.els];
          if (hi >= lo) {
            els.push(bracket(row.cellX(lo), row.cellX(hi) + row.w, row.y + row.h + 42, `候选 [${lo}, ${hi}]`, 'blue'));
            els.push(pointer(row.centerX(lo), row.y - 12, `lo=${lo}`, { color: 'cyan' }));
            els.push(pointer(row.centerX(hi), row.y - 44, `hi=${hi}`, { color: 'violet' }));
          }
          if (mid >= 0 && mid < n) {
            els.push(pointer(row.centerX(mid), row.y + row.h + 92, `mid=${mid}`, { color: 'amber' }));
          }
          els.push(
            T(row.startX, row.y + row.h + 140, `比较次数：${compares}`, { size: 12.5, color: 'amber', mono: true }),
            T(row.startX, row.y + row.h + 164, '每轮排除一半，最多 ⌈log₂(n+1)⌉ 次比较', { size: 11.5, color: 'muted' })
          );
          return frame(caption, els, { stats: { lo, hi, mid: mid >= 0 ? arr[mid] : '-', 比较: compares }, codeLine: opts.codeLine });
        };

        frames.push(render(`初始：lo = 0，hi = ${n - 1}，候选区间覆盖整个数组。`, -1, { codeLine: [1, 2] }));

        while (lo <= hi) {
          const mid = lo + Math.floor((hi - lo) / 2);
          compares += 1;
          frames.push(render(`取中点 mid = ${mid}，arr[${mid}] = ${arr[mid]}，与 target = ${t} 比较。`, mid, { codeLine: [4, 5] }));
          if (arr[mid] === t) {
            found = mid;
            frames.push(render(`arr[${mid}] == target，找到目标，返回下标 ${mid}。`, mid, { found: true, codeLine: [6, 7] }));
            break;
          }
          if (arr[mid] < t) {
            frames.push(render(`arr[${mid}] = ${arr[mid]} < ${t}，目标只可能在右半边，lo = mid + 1 = ${mid + 1}。`, mid, { codeLine: [8, 9] }));
            lo = mid + 1;
          } else {
            frames.push(render(`arr[${mid}] = ${arr[mid]} > ${t}，目标只可能在左半边，hi = mid − 1 = ${mid - 1}。`, mid, { codeLine: [10, 11] }));
            hi = mid - 1;
          }
        }

        if (found < 0) {
          frames.push(render(`lo > hi，候选区间为空，说明 ${t} 不存在，返回 −1。`, -1, { codeLine: [12] }));
        } else {
          frames.push(
            render(`回顾：${n} 个元素只用了 ${compares} 次比较。二分的时间复杂度 O(log n)，空间 O(1)。`, found, {
              found: true,
              codeLine: [6],
            })
          );
        }
        return frames;
      },
      code: `def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:                 # 闭区间，lo == hi 仍要检查
        mid = lo + (hi - lo) // 2   # 防止整数溢出
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1            # 排除 mid
        else:
            hi = mid - 1            # 排除 mid
    return -1`,
      note: '闭区间 [lo, hi] 配 while lo <= hi、mid ± 1，是配套的，不能混用。混用就会出现死循环或漏解。',
    },
    lower: {
      id: 'lower',
      title: 'lower_bound：第一个 ≥ target 的位置',
      desc: '与标准二分不同，找到一个候选后不能立刻返回，要继续压缩右边界，直到区间为空。',
      inputs: [
        { key: 'nums', label: '有序数组（可含重复）', type: 'text', value: '1, 3, 3, 5, 7, 7, 9', wide: true },
        { key: 'target', label: 'target', type: 'number', value: 6 },
      ],
      randomize: () => {
        const arr = Array.from({ length: 7 }, () => 1 + Math.floor(Math.random() * 8)).sort((a, b) => a - b);
        return { nums: arr.join(', '), target: String(1 + Math.floor(Math.random() * 8)) };
      },
      build: ({ nums, target }) => {
        const arr = parseList(nums, 12).sort((a, b) => a - b);
        const t = Number(target);
        if (!Number.isFinite(t)) throw new Error('target 必须是数字');
        const n = arr.length;
        const frames = [];
        let lo = 0;
        let hi = n; // [lo, hi)
        let ans = -1;

        const render = (caption, mid, opts = {}) => {
          const states = arr.map((_, i) => {
            if (i === mid) return opts.found ? 'found' : 'compare';
            if (i >= lo && i < hi) return 'range';
            if (i === ans) return 'found';
            return 'ghost';
          });
          const row = arrayRow(arr, { y: 200, states, w: 52, h: 52 });
          const els = [...stageTitle('lower_bound', `找第一个 ≥ ${t} 的位置，区间 [lo, hi)`), ...row.els];
          if (lo < hi) {
            els.push(pointer(row.centerX(lo), row.y - 12, `lo=${lo}`, { color: 'cyan' }));
            els.push(pointer(row.centerX(Math.min(hi, n - 1)), row.y - 44, `hi=${hi}`, { color: 'violet' }));
          }
          if (mid >= 0 && mid < n) els.push(pointer(row.centerX(mid), row.y + row.h + 92, `mid=${mid}`, { color: 'amber' }));
          if (ans >= 0) els.push(bracket(row.cellX(ans), row.cellX(ans) + row.w, row.y + row.h + 42, '当前答案', 'green'));
          els.push(
            T(row.startX, row.y + row.h + 140, `候选答案 ans = ${ans < 0 ? '未找到' : ans}`, { size: 12.5, color: 'amber', mono: true }),
            T(row.startX, row.y + row.h + 164, '条件 nums[mid] ≥ target 成立时，mid 可能是答案，保留并继续向左找', { size: 11.5, color: 'muted' })
          );
          return frame(caption, els, { stats: { lo, hi, ans: ans < 0 ? '-' : ans }, codeLine: opts.codeLine });
        };

        frames.push(render(`初始：lo = 0，hi = ${n}（哨兵位置），ans 未定。区间左闭右开。`, -1, { codeLine: [1, 2] }));

        while (lo < hi) {
          const mid = Math.floor((lo + hi) / 2);
          const ok = arr[mid] >= t;
          frames.push(
            render(`mid = ${mid}，arr[${mid}] = ${arr[mid]}，判断是否 ≥ ${t}：${ok ? '成立' : '不成立'}。`, mid, { codeLine: [3, 4] })
          );
          if (ok) {
            ans = mid;
            hi = mid;
            frames.push(render(`成立，说明答案不可能在 mid 右边，hi = mid = ${mid}，并记录 ans = ${mid}。`, mid, { codeLine: [5] }));
          } else {
            lo = mid + 1;
            frames.push(render(`不成立，答案一定在 mid 右边，lo = mid + 1 = ${mid + 1}。`, mid, { codeLine: [6, 7] }));
          }
        }

        frames.push(
          render(
            `lo == hi == ${lo}，区间为空。${lo === n ? '所有元素都小于 target，返回 n（表示插入到末尾）。' : `第一个 ≥ ${t} 的位置是 ${lo}，arr[${lo}] = ${arr[lo]}。`}`,
            -1,
            { codeLine: [8] }
          )
        );
        return frames;
      },
      code: `def lower_bound(nums, target):
    lo, hi = 0, len(nums)        # 左闭右开 [lo, hi)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            hi = mid             # mid 可能是答案，不能排除
        else:
            lo = mid + 1
    return lo                    # 可能等于 len(nums)

# 变体：第一个 > target → 把 >= 改成 >
# 最后一个 <= target → lower_bound(> target) - 1`,
      note: '与标准二分最大的区别：找到 mid 满足条件后不返回，而是收缩右边界，继续找更靠左的答案。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `from bisect import bisect_left, bisect_right


def binary_search(nums, target):
    """标准二分：返回任一匹配下标，找不到返回 -1"""
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1


def lower_bound(nums, target):
    """第一个 >= target 的位置，可能等于 len(nums)"""
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            hi = mid
        else:
            lo = mid + 1
    return lo


def search_range(nums, target):
    """在排序数组中查找目标值的左右边界"""
    left = bisect_left(nums, target)
    if left == len(nums) or nums[left] != target:
        return [-1, -1]
    right = bisect_right(nums, target) - 1
    return [left, right]


def guess_number(n, pick):
    """二分答案：猜数字"""
    lo, hi = 1, n
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid == pick:
            return mid
        if mid < pick:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 408 风格：折半查找，返回下标，失败返回 -1 */
int BinarySearch(int a[], int n, int key) {
    int lo = 0, hi = n - 1, mid;
    while (lo <= hi) {
        mid = lo + (hi - lo) / 2;      /* 防溢出 */
        if (a[mid] == key) return mid;
        else if (a[mid] < key) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

/* lower_bound：第一个 >= key 的位置 */
int LowerBound(int a[], int n, int key) {
    int lo = 0, hi = n;                /* [lo, hi) */
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] >= key) hi = mid;
        else lo = mid + 1;
    }
    return lo;                         /* 可能等于 n */
}

/* 最多比较次数：ceil(log2(n+1)) */
/* n = 1000 时最多 10 次 */`,
    },
  ],
  complexity: {
    title: '查找算法对比',
    rows: [
      ['折半查找（数组）', 'O(log n)', 'O(log n)', 'O(1)', '要求有序 + 随机访问'],
      ['顺序查找', 'O(n)', 'O(n)', 'O(1)', '无要求'],
      ['二叉排序树查找', 'O(log n)', 'O(n)', 'O(1)', '可能退化成链'],
      ['哈希查找', 'O(1)', 'O(n)', 'O(n)', '平均常数，最坏线性'],
      ['lower_bound', 'O(log n)', 'O(log n)', 'O(1)', '第一个满足条件的位置'],
    ],
  },
  exam: {
    points: [
      '折半查找最多比较次数 ⌈log₂(n+1)⌉。',
      '判定树的构造与成功 / 失败 ASL 计算。',
      '折半查找只适用于顺序存储的有序表，链表不行。',
      '二分查找与二叉排序树在动态插入删除场景下的取舍。',
      '有序表插入元素后仍保持有序，最少比较次数与移动次数。',
    ],
    pitfalls: [
      '把 while lo < hi 与 hi = mid − 1 混用导致漏解。',
      'mid 写成 (lo + hi) / 2 在 C 中溢出。',
      '认为二分一定要求「严格递增」，其实有重复值也可以（只是返回值语义不同）。',
      'lower_bound 返回 n 时忘记判越界。',
    ],
  },
  interview: {
    points: [
      '写二分先说明区间定义（闭 / 左闭右开）与返回值语义。',
      '能用 lower_bound 解决「第一个 / 最后一个」类问题。',
      '二分答案题要能写出单调的 check 函数。',
      '主动用长度 0、1、2 的测试用例验证边界。',
    ],
    problems: [
      { name: '二分查找', diff: '简单', url: 'https://leetcode.cn/problems/binary-search/' },
      { name: '在排序数组中查找元素的第一个和最后一个位置', diff: '中等', url: 'https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/' },
      { name: '搜索旋转排序数组', diff: '中等', url: 'https://leetcode.cn/problems/search-in-rotated-sorted-array/' },
      { name: '寻找旋转排序数组中的最小值', diff: '中等', url: 'https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/' },
      { name: '爱吃香蕉的珂珂', diff: '中等', url: 'https://leetcode.cn/problems/koko-eating-bananas/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: '二分查找要求数据满足的两个条件是？',
      options: ['有序 + 链式存储', '有序 + 支持随机访问', '无序 + 支持随机访问', '元素互不相同 + 有序'],
      answer: 1,
      explain: '二分需要快速定位中点（随机访问）并依靠单调性排除一半候选（有序）。链表找中点是 O(n)，不适合二分。',
    },
    {
      type: 'trace',
      q: '对长度 1000 的有序表折半查找，最多比较多少次？',
      options: ['10', '100', '500', '1000'],
      answer: 0,
      explain: '最多比较次数为 ⌈log₂(1000+1)⌉ = 10。2⁹ = 512，2¹⁰ = 1024，所以需要 10 次。',
    },
    {
      type: 'code',
      q: '闭区间二分中，循环条件写成 while lo <= hi，那么更新应该是？',
      options: ['lo = mid, hi = mid', 'lo = mid + 1, hi = mid - 1', 'lo = mid - 1, hi = mid + 1', 'lo = mid + 1, hi = mid'],
      answer: 1,
      explain: 'mid 已经比较过，必须排除。闭区间配 mid ± 1，否则只剩两个元素时会死循环。',
    },
    {
      type: 'concept',
      q: 'mid = lo + (hi − lo) // 2 相比 (lo + hi) // 2 的好处是？',
      options: ['更快', '避免 lo + hi 整数溢出', '结果更精确', '支持负数'],
      answer: 1,
      explain: '在 C / Java 中 lo + hi 可能超出 int 范围导致负数。减法形式先算差值，不会溢出。Python 无此问题，但习惯更通用。',
    },
    {
      type: 'concept',
      q: 'lower_bound 返回值的含义是？',
      options: ['第一个等于 target 的下标', '第一个大于等于 target 的下标', '最后一个等于 target 的下标', 'target 出现的次数'],
      answer: 1,
      explain: 'lower_bound 返回第一个 ≥ target 的位置；若所有元素都小于 target，返回 n（越界哨兵）。',
    },
    {
      type: 'trace',
      q: '数组 [1,3,3,5,7,7,9]，lower_bound(6) 返回？',
      options: ['3', '4', '5', '7'],
      answer: 1,
      explain: '第一个 ≥ 6 的元素是 7，位于下标 4。注意不是第一个 7 的左边，而是第一个满足条件的下标。',
    },
    {
      type: 'concept',
      q: 'n = 11 的折半查找判定树，成功 ASL 是？',
      options: ['2', '2.5', '3', '3.5'],
      answer: 2,
      explain: '四层节点数为 1、2、4、4，ASL = (1×1 + 2×2 + 3×4 + 4×4)/11 = 33/11 = 3。',
    },
    {
      type: 'concept',
      q: '二分答案适用的问题通常具有什么特征？',
      options: ['答案是字符串', '可行性关于答案单调', '数据无序', '必须用递归'],
      answer: 1,
      explain: '只有「答案 x 越大越容易满足（或越难满足）」这种单调性，才能二分。否则无法通过一次判定排除一半。',
    },
    {
      type: 'concept',
      q: '折半查找与二叉排序树查找相比，主要劣势是？',
      options: ['查找更慢', '插入删除需要 O(n)', '不能处理重复元素', '空间更大'],
      answer: 1,
      explain: '折半查找依赖有序数组，插入删除要搬移元素，O(n)；二叉排序树插入删除 O(log n)（平衡时），适合动态数据。',
    },
    {
      type: 'trace',
      q: '数组 [1,2,3,4,5]，查找 5，标准闭区间二分第一次 mid 是？',
      options: ['1', '2', '3', '4'],
      answer: 1,
      explain: 'lo=0，hi=4，mid = 0 + (4−0)//2 = 2，对应值 3。所以第一次比较的是 3。',
    },
  ],
  resources: pick('hello', 'visualgo', 'oi', 'leetcode150', 'zju'),
};

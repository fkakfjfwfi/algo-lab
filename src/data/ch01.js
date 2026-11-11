import { frame, T, pointer, bracket, tag, stageTitle, arrayRow } from '../viz/kit.js';
import { pick } from './resources.js';
import { parseList } from './parse.js';

/** 通用的数组绘制：空位用 "" 表示 */
function drawArray(values, opts = {}) {
  return arrayRow(values, {
    y: opts.y ?? 200,
    w: 54,
    h: 54,
    gap: 10,
    indexLabels: true,
    states: opts.states,
    notes: opts.notes,
    label: (i) => (values[i] === '' || values[i] === null ? '' : values[i]),
  });
}

export default {
  id: 'ch01',
  slug: 'array',
  num: 1,
  title: '数组与双指针',
  subtitle: '连续内存、随机访问，以及把 O(n²) 压成 O(n) 的两种套路',
  level: 1,
  minutes: 70,
  tags: ['408 线性表', '面试高频', '双指针'],
  lead:
    '数组是最简单也最容易低估的结构：它的强项是 O(1) 随机访问，弱项是中间插入删除要整体搬移。围绕这个特点，工程师发明了对撞指针、快慢指针和滑动窗口——这三种套路能解决面试中大量「数组 / 字符串」题，也是理解后续链表、栈、哈希的起点。',
  goals: [
    '用地址公式解释数组为什么能 O(1) 随机访问',
    '手算顺序表插入 / 删除的搬移次数与平均复杂度',
    '看到「有序数组 + 找一对数」能立刻想到对撞指针',
    '写出滑动窗口模板，并说清 left 为什么只会右移',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '数组的物理结构：连续内存带来的红利与代价',
      html: `
<p>数组在内存里是一段<strong>连续</strong>的空间。若首地址是 <code>base</code>，每个元素占 <code>w</code> 字节，那么第 i 个元素的地址是：</p>
<p style="text-align:center"><code>addr(i) = base + i × w</code></p>
<p>这个公式只做一次乘法和一次加法，与 i 无关，所以<strong>按下标访问是 O(1)</strong>。哈希表、堆、并查集都建立在「能瞬间定位第 i 个格子」这个能力上。</p>
<h3>代价一：中间插入 / 删除要搬移</h3>
<p>在下标 i 处插入一个元素，必须把 i 及其后的所有元素整体右移一格；删除则要左移。设表长为 n：</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>操作</th><th>搬移元素个数</th><th>平均搬移次数</th><th>时间复杂度</th></tr></thead>
    <tbody>
      <tr><td>在下标 i 插入</td><td>n − i</td><td>n/2</td><td><code>O(n)</code></td></tr>
      <tr><td>删除下标 i</td><td>n − i − 1</td><td>(n−1)/2</td><td><code>O(n)</code></td></tr>
      <tr><td>按值查找（无序）</td><td>—</td><td>(n+1)/2 次比较</td><td><code>O(n)</code></td></tr>
      <tr><td>按下标访问 / 修改</td><td>0</td><td>0</td><td><code>O(1)</code></td></tr>
    </tbody>
  </table>
</div>
<div class="callout exam"><b>408 必背：</b>顺序表插入平均移动 <code>n/2</code> 次，删除平均移动 <code>(n−1)/2</code> 次。这里的「平均」默认每个位置等概率。注意插入位置有 n+1 个可选，删除位置只有 n 个。</div>
<h3>代价二：扩容时需要整体搬迁</h3>
<p>静态数组容量固定，动态数组（Python list、C++ vector）满了就申请一块更大的空间、把旧数据复制过去。因为采用<strong>成倍扩容</strong>，n 次追加的总搬移是 O(n)，均摊下来每次是 O(1)——但单次扩容仍是 O(n)。</p>
<p>正因为连续内存有「中间改动贵」的问题，链表才被发明出来：用指针把分散的节点串起来，插入删除变成 O(1)，代价是失去随机访问。下一章会详细对比。</p>
`,
    },
    {
      type: 'lab',
      id: 'shift',
    },
    {
      type: 'section',
      id: 's2',
      title: '双指针之一：对撞指针',
      html: `
<p>看一道题：<strong>有序数组</strong>中找两个数，使它们的和等于 target。</p>
<p>暴力做法是枚举所有数对，O(n²)。但「有序」这个条件还没用上。设两个指针分别指向头和尾：</p>
<ul>
  <li>若 <code>nums[lo] + nums[hi] == target</code>，找到答案。</li>
  <li>若和<strong>小于</strong> target：由于数组有序，<code>nums[lo]</code> 与任何更小的数相加只会更小，所以 <code>lo</code> 可以安全右移。</li>
  <li>若和<strong>大于</strong> target：同理 <code>hi</code> 可以安全左移。</li>
</ul>
<p>每次移动都排除掉一整行或一整列候选，最多移动 n 次，复杂度 <code>O(n)</code>，额外空间 <code>O(1)</code>。</p>
<div class="callout"><b>双指针的本质：</b>用「单调性」换取「排除」。能排除，才敢一次跳过一大片；如果数组无序，这个排除就不成立，必须先排序（O(n log n)）或改用哈希（O(n) 空间）。</div>
<h3>另一类：快慢指针</h3>
<p>两个指针同向移动但速度不同，常用来：</p>
<ul>
  <li><strong>原地删除</strong>：慢指针写、快指针读，把保留的元素依次写到前面，空间 O(1)。</li>
  <li><strong>找中点 / 判环</strong>：链表章节的主力工具，快指针一次两步，慢指针一步。</li>
</ul>
<p>面试里「移动零」「删除有序数组中的重复项」「移除元素」都是快慢指针的直接应用，模板几乎一样：<code>if 保留条件: nums[slow] = nums[fast]; slow += 1</code>。</p>
`,
    },
    {
      type: 'lab',
      id: 'twosum',
    },
    {
      type: 'section',
      id: 's3',
      title: '双指针之二：滑动窗口',
      html: `
<p>当题目要求「<strong>连续子数组 / 子串</strong>满足某条件」时，暴力枚举左右端点仍是 O(n²)。滑动窗口把「枚举所有区间」改成「维护一个区间」：右端负责扩张，左端负责收缩，两端都只向右走，所以总共 O(n)。</p>
<p>以「最长无重复字符子串」为例，维护窗口 <code>[left, right]</code> 与一个集合 <code>seen</code>：</p>
<ol>
  <li>右端加入字符 <code>ch</code>；若 <code>ch</code> 已在窗口内，说明窗口不合法了。</li>
  <li>不断从左边吐出字符，直到 <code>ch</code> 不再重复。</li>
  <li>此时窗口合法，用 <code>right − left + 1</code> 更新答案。</li>
</ol>
<p>正确性的关键：<strong>left 永远不会回退</strong>。因为若区间 [l, r] 有重复，那么任何包含它的更大区间也有重复，左端只可能继续右移。</p>
<div class="callout warn"><b>常见错误：</b>只在 <code>if</code> 里移一次左指针。重复字符可能在窗口里出现多次，必须用 <code>while</code> 收缩到合法为止。另一种写法是记录字符最后出现的位置，直接把 left 跳到 <code>last[ch] + 1</code>（注意不能回退）。</div>
<h3>什么时候想到滑动窗口</h3>
<ul>
  <li>题目出现「连续子数组 / 子串」。</li>
  <li>要求「最长 / 最短 / 恰好」满足某条件。</li>
  <li>窗口扩张时条件单调变差，收缩时单调变好（这样才能用 while 修）。</li>
</ul>
<p>如果数组包含负数、导致窗口和不具备单调性，滑动窗口就会失效，需要换前缀和 + 哈希。</p>
`,
    },
    {
      type: 'lab',
      id: 'window',
    },
    {
      type: 'section',
      id: 's4',
      title: '408 视角：顺序表的高频考法',
      html: `
<p>408 把数组叫「顺序表」，重点不在刷题技巧，而在<strong>手写基本操作 + 算复杂度</strong>。以下四个模板建议能默写：</p>
<h3>1. 插入与删除</h3>
<p>注意边界：插入位置合法范围是 <code>1 ≤ i ≤ length+1</code>（教材多用 1 起始），删除是 <code>1 ≤ i ≤ length</code>。循环方向不能错——插入从后往前，删除从前往后，否则会覆盖数据。</p>
<h3>2. 原地删除所有值为 x 的元素</h3>
<p>用「计数器 k」记录不等于 x 的个数：遍历一次，遇到不等于 x 的就写到 <code>a[k++]</code>。时间 O(n)，空间 O(1)。这是快慢指针的 408 版本。</p>
<h3>3. 合并两个有序顺序表</h3>
<p>从后往前填充结果数组，可以避免额外空间与元素搬移；若允许 O(n) 辅助空间，则双指针从前往后归并即可。这是归并排序的雏形。</p>
<h3>4. 循环左移 / 右移 k 位</h3>
<p>经典三次翻转法：整体翻转、前 k 个翻转、后 n−k 个翻转，时间 O(n)，空间 O(1)。也可以用辅助数组 O(n) 空间直接定位，但 408 更爱考原地版本。</p>
<div class="callout exam"><b>答题规范：</b>408 算法题按步骤给分。先写清「思路 + 复杂度」，再写代码，最后补上边界处理（空表、越界、只有一个元素）。只写代码不写思路，容易丢一半分。</div>
`,
    },
  ],
  labs: {
    shift: {
      id: 'shift',
      title: '插入 / 删除：看清搬移过程',
      desc: '在指定下标插入或删除元素，观察哪些格子被移动、一共搬了几次。',
      inputs: [
        { key: 'nums', label: '数组', type: 'text', value: '5, 2, 8, 1, 9', wide: true },
        { key: 'index', label: '下标 i', type: 'number', value: 2, min: 0, max: 9 },
        { key: 'value', label: '插入值', type: 'number', value: 7 },
        { key: 'mode', label: '操作', type: 'select', value: 'insert', options: [{ value: 'insert', label: '插入' }, { value: 'delete', label: '删除' }] },
      ],
      build: ({ nums, index, value, mode }) => {
        const arr = parseList(nums);
        const n = arr.length;
        const isInsert = mode === 'insert';
        let i = Math.max(0, Math.min(isInsert ? n : n - 1, Number(index)));
        const frames = [];
        let moves = 0;
        const state = new Array(isInsert ? n + 1 : n).fill('idle');
        const working = [...arr];
        if (isInsert) working.push('');

        const base = (extraStates = {}, caption, stats, codeLine) => {
          const states = [...state];
          Object.entries(extraStates).forEach(([k, v]) => {
            states[Number(k)] = v;
          });
          const row = drawArray(working, { states });
          const els = [
            ...stageTitle(isInsert ? '顺序表插入' : '顺序表删除', `长度 n = ${n}，操作下标 i = ${i}`),
            ...row.els,
            pointer(row.centerX(i), row.y - 12, 'i', { color: 'violet' }),
            tag(row.startX, row.y - 62, isInsert ? `插入 ${value}` : `删除 arr[${i}]`, { color: isInsert ? 'cyan' : 'rose' }),
          ];
          els.push(
            T(row.startX, row.y + row.h + 58, `搬移次数：${moves}`, { size: 13, color: 'amber', mono: true }),
            T(row.startX, row.y + row.h + 82, isInsert ? '插入：下标 i 及其后面的元素整体右移' : '删除：下标 i 后面的元素整体左移', {
              size: 11.5,
              color: 'muted',
            })
          );
          return frame(caption, els, { stats, codeLine });
        };

        state[i] = 'pivot';
        frames.push(
          base(
            {},
            isInsert
              ? `要在下标 ${i} 插入 ${value}：先把第 ${i} 到第 ${n - 1} 个元素整体右移一位，腾出位置。`
              : `要删除下标 ${i} 的元素：把第 ${i + 1} 到第 ${n - 1} 个元素整体左移一位，覆盖它。`,
            { 长度: n, 搬移: 0 },
            [2, 3]
          )
        );

        if (isInsert) {
          for (let k = n - 1; k >= i; k -= 1) {
            working[k + 1] = working[k];
            working[k] = '';
            moves += 1;
            state.fill('idle');
            state[k + 1] = 'done';
            state[k] = 'active';
            frames.push(
              base({}, `把 arr[${k}] = ${working[k + 1]} 右移到下标 ${k + 1}，已搬移 ${moves} 次。`, { 长度: n, 搬移: moves }, [2, 3])
            );
          }
          working[i] = Number(value);
          state.fill('idle');
          state[i] = 'new';
          frames.push(
            base({}, `空位腾好了，把 ${value} 写入下标 ${i}。长度变为 ${n + 1}。`, { 长度: n + 1, 搬移: moves }, [4, 5])
          );
          frames.push(
            base(
              {},
              `完成。本次插入共搬移 ${moves} 次，最坏（插在头部）搬移 n 次，所以插入是 O(n)。`,
              { 长度: n + 1, 搬移: moves, 复杂度: 'O(n)' },
              [1]
            )
          );
        } else {
          state[i] = 'compare';
          for (let k = i + 1; k < n; k += 1) {
            working[k - 1] = working[k];
            working[k] = '';
            moves += 1;
            state.fill('idle');
            state[k - 1] = 'done';
            state[k] = 'active';
            frames.push(
              base({}, `把 arr[${k}] = ${working[k - 1]} 左移到下标 ${k - 1}，覆盖前一个位置，已搬移 ${moves} 次。`, { 长度: n, 搬移: moves }, [2, 3])
            );
          }
          state.fill('idle');
          state[n - 1] = 'ghost';
          frames.push(
            base({}, `末尾多出一个空位，长度变为 ${n - 1}。删除完成。`, { 长度: n - 1, 搬移: moves }, [4])
          );
          frames.push(
            base(
              {},
              `本次删除共搬移 ${moves} 次；删头部最坏搬移 n−1 次，因此删除同样是 O(n)。`,
              { 长度: n - 1, 搬移: moves, 复杂度: 'O(n)' },
              [1]
            )
          );
        }
        return frames;
      },
      code: `def insert_at(nums, i, value):
    n = len(nums)
    nums.append(0)                 # 末尾腾一个位置
    for k in range(n, i, -1):      # 从后往前，避免覆盖
        nums[k] = nums[k - 1]      # 右移一位
    nums[i] = value
    return nums


def delete_at(nums, i):
    n = len(nums)
    for k in range(i + 1, n):      # 从前往后，避免覆盖
        nums[k - 1] = nums[k]      # 左移一位
    nums.pop()                     # 长度减一
    return nums`,
      note: '循环方向由「不能覆盖还没搬的数据」决定：插入必须从后往前，删除必须从前往后。',
    },
    twosum: {
      id: 'twosum',
      title: '对撞指针：有序数组两数之和',
      desc: '输入会自动排序。观察 lo / hi 如何根据当前和与 target 的大小关系移动。',
      inputs: [
        { key: 'nums', label: '数组（自动排序）', type: 'text', value: '1, 3, 4, 7, 9, 11', wide: true },
        { key: 'target', label: 'target', type: 'number', value: 13 },
      ],
      randomize: () => {
        const arr = Array.from({ length: 7 }, () => 1 + Math.floor(Math.random() * 14));
        const a = arr[Math.floor(Math.random() * arr.length)];
        const b = arr[Math.floor(Math.random() * arr.length)];
        return { nums: arr.join(', '), target: String(a + b) };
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

        const render = (states, caption, extra = {}) => {
          const row = drawArray(arr, { states });
          const els = [
            ...stageTitle('对撞指针 · 两数之和', `target = ${t}，数组已升序`),
            ...row.els,
            bracket(row.cellX(lo), row.cellX(hi) + row.w, row.y + row.h + 42, `候选区间 [${lo}, ${hi}]`, 'blue'),
          ];
          if (lo < n) els.push(pointer(row.centerX(lo), row.y - 12, `lo=${lo}`, { color: 'cyan' }));
          if (hi >= 0) els.push(pointer(row.centerX(hi), row.y - 12, `hi=${hi}`, { color: 'violet' }));
          els.push(
            T(row.startX, row.y + row.h + 100, `比较次数：${compares}`, { size: 12.5, color: 'amber', mono: true }),
            T(row.startX, row.y + row.h + 124, '每次移动都排除一整行 / 一整列候选，因此总移动不超过 n 次', { size: 11.5, color: 'muted' })
          );
          return frame(caption, els, { stats: { lo, hi, 比较: compares, ...(extra.stats || {}) }, codeLine: extra.codeLine });
        };

        frames.push(
          render(
            stateFrom(n, { 0: 'active', [n - 1]: 'pivot' }),
            `初始：lo 指向最小值，hi 指向最大值。若两数之和等于 ${t}，这就是唯一可能同时包含它们的区间。`,
            { codeLine: [2] }
          )
        );

        let found = false;
        while (lo < hi) {
          const sum = arr[lo] + arr[hi];
          compares += 1;
          const states = stateFrom(n, { [lo]: 'active', [hi]: 'pivot' });
          if (sum === t) {
            frames.push(
              render(
                { ...states, [lo]: 'found', [hi]: 'found' },
                `arr[${lo}] + arr[${hi}] = ${arr[lo]} + ${arr[hi]} = ${sum} = target，找到答案，返回下标 [${lo}, ${hi}]。`,
                { codeLine: [4, 5], stats: { 和: sum } }
              )
            );
            found = true;
            break;
          }
          if (sum < t) {
            frames.push(
              render(
                { ...states, [hi]: 'idle' },
                `arr[${lo}] + arr[${hi}] = ${sum} < ${t}。最小值加最大值都偏小，说明 arr[lo] 与任何数组合都不可能达标，lo 右移。`,
                { codeLine: [6, 7], stats: { 和: sum } }
              )
            );
            lo += 1;
          } else {
            frames.push(
              render(
                { ...states, [lo]: 'idle' },
                `arr[${lo}] + arr[${hi}] = ${sum} > ${t}。最大值加最小值都偏大，说明 arr[hi] 与任何数组合都不可能达标，hi 左移。`,
                { codeLine: [8, 9], stats: { 和: sum } }
              )
            );
            hi -= 1;
          }
        }

        if (!found) {
          frames.push(
            render(
              stateFrom(n, lo < n ? { [lo]: 'compare' } : {}),
              `lo 与 hi 相遇仍未找到和等于 ${t} 的两个数，返回空结果。总共只比较了 ${compares} 次，时间复杂度 O(n)。`,
              { codeLine: [10], stats: { 结果: '无解' } }
            )
          );
        } else {
          frames.push(
            render(
              stateFrom(n, { [lo]: 'found', [hi]: 'found' }),
              `整个过程只移动了不到 n 步：O(n) 时间、O(1) 额外空间。若数组无序，需先排序，总代价 O(n log n)。`,
              { codeLine: [1], stats: { 结果: `[${lo}, ${hi}]` } }
            )
          );
        }
        return frames;
      },
      code: `def two_sum_sorted(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        s = nums[lo] + nums[hi]
        if s == target:
            return [lo, hi]
        if s < target:
            lo += 1          # 和太小，左端右移
        else:
            hi -= 1          # 和太大，右端左移
    return []`,
      note: '对撞指针要求数据有序。若题目给的是无序数组且要求返回原下标，通常改用哈希表一次遍历。',
    },
    window: {
      id: 'window',
      title: '滑动窗口：最长无重复子串',
      desc: '观察右端如何扩张、左端如何在出现重复时收缩，窗口长度如何更新答案。',
      inputs: [
        { key: 'text', label: '字符串', type: 'text', value: 'abcabcbb', wide: true },
      ],
      randomize: () => {
        const pool = 'abcde';
        let s = '';
        for (let i = 0; i < 8; i += 1) s += pool[Math.floor(Math.random() * pool.length)];
        return { text: s };
      },
      build: ({ text }) => {
        const s = String(text || '').slice(0, 12);
        if (!s.length) throw new Error('请输入字符串');
        const chars = s.split('');
        const n = chars.length;
        const frames = [];
        const seen = new Map();
        let left = 0;
        let best = 0;
        let bestRange = [0, 0];

        const render = (caption, extra = {}) => {
          const states = chars.map((ch, i) => (i < left || i > extra.right ? 'ghost' : i === extra.right ? 'active' : 'done'));
          if (extra.dup !== undefined) states[extra.dup] = 'compare';
          const row = drawArray(chars, { states });
          const els = [
            ...stageTitle('滑动窗口 · 最长无重复子串', `s = "${s}"`),
            ...row.els,
          ];
          if (extra.right < n) {
            els.push(bracket(row.cellX(left), row.cellX(extra.right) + row.w, row.y + row.h + 42, `窗口 [${left}, ${extra.right}]`, 'cyan'));
            els.push(pointer(row.centerX(left), row.y - 12, 'left', { color: 'cyan' }));
            els.push(pointer(row.centerX(extra.right), row.y - 12, 'right', { color: 'violet' }));
          }
          els.push(
            tag(row.startX, row.y + row.h + 82, `窗口内：${chars.slice(left, (extra.right ?? -1) + 1).join('') || '空'}`, { color: 'cyan', size: 11 }),
            T(row.startX, row.y + row.h + 112, `最长长度：${best}`, { size: 13, color: 'green', mono: true, bold: true }),
            T(row.startX + 150, row.y + row.h + 112, `长度公式：right − left + 1`, { size: 11.5, color: 'muted', mono: true })
          );
          return frame(caption, els, {
            stats: { left, right: extra.right ?? '-', 最长: best },
            codeLine: extra.codeLine,
          });
        };

        frames.push(render('初始：left = right = 0，窗口为空，seen 为空集合。', { right: -1, codeLine: [2, 3] }));

        for (let right = 0; right < n; right += 1) {
          const ch = chars[right];
          if (seen.has(ch)) {
            const dup = seen.get(ch);
            frames.push(
              render(`准备纳入 "${ch}"，但它已经在下标 ${dup} 出现过，窗口不合法，需要从左边收缩。`, {
                right,
                dup,
                codeLine: [5, 6],
              })
            );
            while (left <= dup) {
              seen.delete(chars[left]);
              left += 1;
              frames.push(
                render(`从左边移除 "${chars[left - 1]}"，left 右移到 ${left}。left 只会前进，不会回退。`, {
                  right,
                  codeLine: [6, 7],
                })
              );
            }
          }
          seen.set(ch, right);
          const len = right - left + 1;
          if (len > best) {
            best = len;
            bestRange = [left, right];
          }
          frames.push(
            render(`把 "${ch}" 加入窗口，当前长度 ${len}（${left}..${right}），${len >= best ? '刷新最长记录。' : '未超过历史最长。'}`, {
              right,
              codeLine: [8, 9],
            })
          );
        }

        frames.push(
          render(
            `扫描结束，最长无重复子串长度为 ${best}，对应区间 [${bestRange[0]}, ${bestRange[1]}] = "${s.slice(bestRange[0], bestRange[1] + 1)}"。right 走 n 步、left 也最多走 n 步，总计 O(n)。`,
            { right: n - 1, codeLine: [10] }
          )
        );
        return frames;
      },
      code: `def longest_unique(s):
    seen = set()          # 窗口内的字符
    left = 0
    best = 0
    for right, ch in enumerate(s):
        while ch in seen:         # 出现重复，收缩左端
            seen.remove(s[left])
            left += 1
        seen.add(ch)              # 纳入右端字符
        best = max(best, right - left + 1)
    return best`,
      note: 'left 和 right 都只单调右移，各走 n 步，所以总复杂度 O(n)，不是 O(n²)。这是滑动窗口能成立的核心。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `def move_zeroes(nums):
    """快慢指针原地移动零：时间 O(n)，空间 O(1)"""
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            nums[slow], nums[fast] = nums[fast], nums[slow]
            slow += 1
    return nums


def two_sum_sorted(nums, target):
    """有序数组两数之和：对撞指针 O(n)"""
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        s = nums[lo] + nums[hi]
        if s == target:
            return [lo, hi]
        if s < target:
            lo += 1
        else:
            hi -= 1
    return []


def longest_unique(s):
    """最长无重复子串：滑动窗口 O(n)"""
    seen = set()
    left = 0
    best = 0
    for right, ch in enumerate(s):
        while ch in seen:
            seen.remove(s[left])
            left += 1
        seen.add(ch)
        best = max(best, right - left + 1)
    return best


def remove_element(nums, val):
    """原地删除所有 val，返回新长度：快慢指针 O(n) / O(1)"""
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != val:
            nums[slow] = nums[fast]
            slow += 1
    return slow`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 408 风格：顺序表插入，1 <= i <= length+1 */
bool ListInsert(SqList *L, int i, int e) {
    if (i < 1 || i > L->length + 1) return false;
    if (L->length >= MaxSize) return false;
    for (int j = L->length; j >= i; j--)   /* 从后往前右移 */
        L->data[j] = L->data[j - 1];
    L->data[i - 1] = e;
    L->length++;
    return true;
}

/* 408 风格：删除下标 i 的元素，并用 e 带回 */
bool ListDelete(SqList *L, int i, int *e) {
    if (i < 1 || i > L->length) return false;
    *e = L->data[i - 1];
    for (int j = i; j < L->length; j++)    /* 从前往后左移 */
        L->data[j - 1] = L->data[j];
    L->length--;
    return true;
}

/* 快慢指针：原地删除所有值为 x 的元素 */
int RemoveAll(SqList *L, int x) {
    int k = 0;
    for (int i = 0; i < L->length; i++)
        if (L->data[i] != x)
            L->data[k++] = L->data[i];
    L->length = k;
    return k;
}`,
    },
  ],
  complexity: {
    title: '数组 / 顺序表操作复杂度',
    rows: [
      ['按下标访问 a[i]', 'O(1)', 'O(1)', 'O(1)', '地址公式直接定位'],
      ['在尾部追加', 'O(1) 均摊', 'O(n) 扩容时', 'O(1)', '成倍扩容使均摊为常数'],
      ['在下标 i 插入', 'O(n)', 'O(n)', 'O(1)', '平均移动 n/2 次'],
      ['删除下标 i', 'O(n)', 'O(n)', 'O(1)', '平均移动 (n−1)/2 次'],
      ['无序查找', 'O(n)', 'O(n)', 'O(1)', '平均比较 (n+1)/2 次'],
      ['有序数组二分查找', 'O(log n)', 'O(log n)', 'O(1)', '下一专题详细讲'],
    ],
  },
  exam: {
    points: [
      '顺序表插入 / 删除的循环方向与边界条件，常考代码填空。',
      '平均移动次数：插入 n/2，删除 (n−1)/2，要会推导。',
      '合并两个有序顺序表、原地删除、循环移位是算法设计题常客。',
      '顺序表与链表的对比表（存储、访问、插入删除、空间）几乎年年出现。',
      '注意数组下标从 0 开始，408 教材顺序表位序从 1 开始，读题时转换清楚。',
    ],
    pitfalls: [
      '插入时从前往后搬，导致数据被覆盖。',
      '忘记检查表满 / 表空与下标越界。',
      '把「按值查找」的平均比较次数写成 n/2（应为 (n+1)/2）。',
    ],
  },
  interview: {
    points: [
      '「有序」是双指针的信号；「连续子串」是滑动窗口的信号。',
      '滑动窗口要能解释 left 的单调性，这是正确性证明的核心。',
      '能写 O(1) 空间版本时优先写，面试官常追问「不申请新数组怎么做」。',
      'Python 里注意 list 切片会复制，O(n) 空间；原地交换才是 O(1)。',
    ],
    problems: [
      { name: '两数之和 II - 输入有序数组', diff: '中等', url: 'https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/' },
      { name: '移动零', diff: '简单', url: 'https://leetcode.cn/problems/move-zeroes/' },
      { name: '长度最小的子数组', diff: '中等', url: 'https://leetcode.cn/problems/minimum-size-subarray-sum/' },
      { name: '无重复字符的最长子串', diff: '中等', url: 'https://leetcode.cn/problems/longest-substring-without-repeating-characters/' },
      { name: '找到字符串中所有字母异位词', diff: '中等', url: 'https://leetcode.cn/problems/find-all-anagrams-in-a-string/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: '数组能 O(1) 随机访问的根本原因是？',
      options: ['数组元素有序', '元素在内存中连续存放，可用地址公式直接计算', '数组长度固定', 'CPU 缓存命中率高'],
      answer: 1,
      explain: '连续存放使得第 i 个元素的地址 = base + i × 元素大小，一次乘加即可定位。有序、长度固定都不是必要条件。',
    },
    {
      type: 'trace',
      q: '长度为 10 的顺序表，在下标 0 处插入一个元素，需要搬移多少个元素？',
      options: ['0', '9', '10', '11'],
      answer: 2,
      explain: '在下标 0 插入，原来的 10 个元素全部要右移一位，共搬移 10 个。插入位置从 0 到 n 共 n+1 种，最坏搬移 n 次。',
    },
    {
      type: 'trace',
      q: '长度为 10 的顺序表，删除下标 9 的元素，需要搬移多少个元素？',
      options: ['0', '1', '9', '10'],
      answer: 0,
      explain: '删除最后一个元素后面没有元素需要左移，搬移 0 次。删除下标 i 搬移 n−i−1 个，i=9 时为 0。',
    },
    {
      type: 'concept',
      q: '顺序表删除操作的平均移动次数是？',
      options: ['n/2', '(n−1)/2', '(n+1)/2', 'n'],
      answer: 1,
      explain: '删除位置有 n 种，删除第 i 个（从 1 数）需移动 n−i 个，总和为 n(n−1)/2，平均为 (n−1)/2。',
    },
    {
      type: 'concept',
      q: '有序数组两数之和使用对撞指针，时间复杂度是？',
      options: ['O(log n)', 'O(n)', 'O(n log n)', 'O(n²)'],
      answer: 1,
      explain: 'lo 只右移、hi 只左移，最多共移动 n 次，每次 O(1)，因此 O(n)。若数组无序，需要先排序，总代价 O(n log n)。',
    },
    {
      type: 'trace',
      q: '有序数组 [1,3,4,7,9,11]，target = 13，第一步应该？',
      options: ['lo 右移', 'hi 左移', '同时移动', '直接返回'],
      answer: 0,
      explain: 'arr[0] + arr[5] = 1 + 11 = 12 < 13，当前和偏小。最小值加最大值都不够，说明 arr[lo] 与任何更小的数组合都不可能达标，因此 lo 右移。',
    },
    {
      type: 'concept',
      q: '滑动窗口求最长无重复子串时，left 指针为什么可以只右移不回退？',
      options: ['因为字符串有序', '因为包含重复字符的更大区间仍然不合法', '因为 left 记录的是最大值', '因为哈希表会自动去重'],
      answer: 1,
      explain: '若区间 [l, r] 内有重复字符，那么任何包含它的更大区间也一定有重复。因此左端没必要回退，只可能继续右移，这保证了总复杂度 O(n)。',
    },
    {
      type: 'code',
      q: '下面代码中 slow 指针的最终值（nums = [0,1,0,3,12]）是？\n\n slow = 0\n for fast in range(len(nums)):\n     if nums[fast] != 0:\n         nums[slow], nums[fast] = nums[fast], nums[slow]\n         slow += 1',
      options: ['2', '3', '5', '0'],
      answer: 1,
      explain: '非零元素有 1、3、12 三个，每遇到一个 slow 加一，最终 slow = 3。此时数组变为 [1,3,12,0,0]，slow 恰好等于非零元素个数。',
    },
    {
      type: 'concept',
      q: '什么情况下滑动窗口会失效？',
      options: ['数组元素全为正数', '数组包含负数，导致窗口和不具备单调性', '字符串只含小写字母', '数组长度小于 10'],
      answer: 1,
      explain: '滑动窗口依赖「扩张使条件单调变差、收缩使条件单调变好」。含负数时，窗口和不再单调，右移可能变小，就需要前缀和 + 哈希等其它方法。',
    },
    {
      type: 'trace',
      q: '字符串 "abcabcbb" 的最长无重复子串长度是？',
      options: ['2', '3', '4', '8'],
      answer: 1,
      explain: '最长的是 "abc"，长度为 3。窗口扫到第二个 a 时需要收缩到 b，之后 c、b 重复继续收缩，最终答案 3。',
    },
  ],
  resources: pick('hello', 'visualgo', 'leetcode150', 'zju', 'pta'),
};

function stateFrom(n, marks) {
  const arr = new Array(n).fill('idle');
  Object.entries(marks).forEach(([k, v]) => {
    arr[Number(k)] = v;
  });
  return arr;
}

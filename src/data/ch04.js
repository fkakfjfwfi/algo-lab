import { frame, T, cell, arrow, tag, stageTitle, rect, arrayRow, pointer } from '../viz/kit.js';
import { pick } from './resources.js';
import { parseList } from './parse.js';

export default {
  id: 'ch04',
  slug: 'hash',
  num: 4,
  title: '散列表（哈希表）',
  subtitle: '用空间换时间，把查找从 O(n) 压到平均 O(1)',
  level: 2,
  minutes: 65,
  tags: ['408 查找', '面试高频', 'O(1)'],
  lead:
    '哈希表的想法很直接：不比较，直接算。用一个哈希函数把键映射到数组下标，理想情况下一次就能定位。难点全在「冲突」——不同的键算出了同一个位置。这一章讲清哈希函数、拉链法与开放定址、装填因子、平均查找长度，以及面试里最常见的「用哈希把 O(n²) 降成 O(n)」。',
  goals: [
    '写出除留余数法哈希函数，解释表长为什么常取质数',
    '说清拉链法与线性探测的区别、优缺点',
    '手算成功 / 失败平均查找长度 ASL',
    '在题目里识别「可以用哈希换时间」的信号',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '哈希函数与冲突：把键变成下标',
      html: `
<p>哈希表用一个函数 <code>h(key)</code> 把键映射到 <code>[0, m−1]</code> 的槽位，理想情况下查找、插入、删除都是 <code>O(1)</code>。但不同键可能映射到同一槽位，这叫<strong>冲突</strong>。冲突无法彻底避免，只能设计得让它尽量少、并准备好处理办法。</p>
<h3>常见哈希函数</h3>
<ul>
  <li><strong>除留余数法</strong>：<code>h(k) = k % m</code>。最常用。表长 m 通常取<em>质数</em>，且不要让 m 含有小质因子（如 2、3），否则规律性强的键会集中冲突。</li>
  <li><strong>直接定址法</strong>：<code>h(k) = a·k + b</code>。无冲突，但要求键的范围不大，否则浪费空间。</li>
  <li><strong>平方取中法</strong>：把键平方后取中间几位，分布更均匀。</li>
  <li><strong>数字分析法</strong>：分析键的各位分布，选分布均匀的几位作为地址。</li>
</ul>
<h3>装填因子 α</h3>
<p><code>α = 表中记录数 n / 表长 m</code>。α 越大，冲突越多，查找越慢；α 越小，空间浪费越多。工程上通常把 α 控制在 0.75 以下，超过就扩容并<strong>重新哈希</strong>（rehash）。</p>
<div class="callout"><b>关键认知：</b>哈希表的 O(1) 是<strong>平均</strong>复杂度，不是最坏。最坏情况下所有键都冲突，退化成链表，查找 O(n)。面试说「哈希表 O(1)」时，补一句「平均」更严谨。</div>
<h3>两种冲突处理</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>方式</th><th>做法</th><th>优点</th><th>缺点</th></tr></thead>
    <tbody>
      <tr><td>拉链法</td><td>每个槽位挂一条链表 / 红黑树</td><td>删除简单，α 可以大于 1，冲突多也不崩</td><td>有指针开销，缓存不友好</td></tr>
      <tr><td>开放定址（线性探测）</td><td>冲突了就往后找空位</td><td>无指针，空间紧凑，缓存友好</td><td>容易「堆积」，删除要打标记，α 必须小于 1</td></tr>
      <tr><td>开放定址（平方探测）</td><td>按 1²、−1²、2²、−2²… 跳</td><td>减轻堆积</td><td>不一定能探测到所有槽位</td></tr>
    </tbody>
  </table>
</div>
<p>Java 的 HashMap 在链表长度超过 8 且表长足够时会把链表转成红黑树，把最坏情况从 O(n) 降到 O(log n)，这是「拉链法 + 树化」的工程优化。</p>
`,
    },
    {
      type: 'lab',
      id: 'chain',
    },
    {
      type: 'section',
      id: 's2',
      title: '平均查找长度 ASL：408 必考的计算',
      html: `
<p>ASL（Average Search Length）是查找过程中<strong>平均比较次数</strong>，分成功与失败两种。408 几乎每年都有一道哈希表 ASL 的小题。</p>
<h3>拉链法</h3>
<p>成功 ASL = 每个元素在它所在链中的位置之和 ÷ 元素个数。例如表长 7，插入后三条链长度分别为 3、2、1：</p>
<p style="text-align:center"><code>ASL成功 = (1+2+3 + 1+2 + 1) / 6 = 10/6 ≈ 1.67</code></p>
<p>注意：链表中第 1 个节点的查找长度是 1，第 2 个是 2，依此类推。所以「头插法」会让后插入的元素更靠前、查找更短，但计算时按最终结构算，不看插入顺序。</p>
<h3>线性探测</h3>
<p>记录每个关键字实际存放的位置，成功 ASL 按「从哈希地址开始探测了几次」计算；失败 ASL 则从每个可能的哈希地址出发，数到第一个空位为止，再对表长求平均。</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>下标</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
    <tbody>
      <tr><td>关键字</td><td>7</td><td>14</td><td></td><td>21</td><td>28</td><td></td><td>35</td></tr>
      <tr><td>探测次数</td><td>1</td><td>1</td><td>—</td><td>2</td><td>3</td><td>—</td><td>3</td></tr>
    </tbody>
  </table>
</div>
<p>若 <code>h(k)=k%7</code>，则成功 ASL = (1+1+2+3+3)/5 = 2。失败 ASL 要从 0..6 每个地址出发数到空位：地址 0 探 1 次到 1 空？不，1 有元素…依次类推，最后除以 7。计算时不要漏掉「空位本身也算一次比较」。</p>
<div class="callout exam"><b>408 技巧：</b>先画出最终的哈希表结构，再逐个元素数「第几次比较找到」。失败 ASL 的分子是「从每个哈希地址出发，到遇到空位为止的探测次数之和」，分母是表长（不是元素个数）。</div>
<h3>查找效率小结</h3>
<ul>
  <li>哈希表查找效率取决于<strong>哈希函数、冲突处理方法、装填因子</strong>，与元素总数 n 没有直接的线性关系。</li>
  <li>拉链法 α 可以大于 1；开放定址法必须 α &lt; 1。</li>
  <li>哈希表不适合范围查询与有序遍历——它只擅长「精确命中」。</li>
</ul>
`,
    },
    {
      type: 'section',
      id: 's3',
      title: '工程用法：哈希表真正解决的问题',
      html: `
<p>面试里哈希表很少单独考实现，更多是作为<strong>「把查找变成 O(1)」的工具</strong>出现。看到下面这些信号，就应该想到哈希：</p>
<ul>
  <li>需要判断「某个值是否出现过」→ 集合。</li>
  <li>需要记录「某个值出现了几次」→ 计数映射。</li>
  <li>需要找「与当前值配对的另一个值」→ 边遍历边存，查 complement。</li>
  <li>需要按 key 快速取 value（缓存、索引）→ 字典。</li>
</ul>
<h3>经典：两数之和</h3>
<p>暴力枚举所有数对是 O(n²)。换一个角度：遍历到 <code>x</code> 时，只需要知道 <code>target − x</code> 之前有没有出现过。用哈希表存「值 → 下标」，一次遍历即可，O(n) 时间、O(n) 空间。</p>
<h3>Python 里的哈希结构</h3>
<ul>
  <li><code>dict</code>：键值映射，平均 O(1) 增删改查，保持插入顺序。</li>
  <li><code>set</code>：只有键的哈希表，用于去重与存在性判断。</li>
  <li><code>collections.Counter</code>：计数器，统计频次。</li>
  <li><code>collections.defaultdict</code>：带默认值的字典，避免 KeyError。</li>
</ul>
<div class="callout warn"><b>注意：</b>可变对象（list、dict）不能作为 dict 的键，因为哈希值会变。键必须是可哈希的（int、str、tuple 等）。</div>
<h3>什么时候不该用哈希</h3>
<p>如果题目要求 O(1) 额外空间，或者需要有序输出、范围查询，哈希就不合适。此时考虑排序 + 双指针、原地标记、位运算等方案。</p>
`,
    },
    {
      type: 'lab',
      id: 'twosum',
    },
    {
      type: 'section',
      id: 's4',
      title: '408 考点与答题模板',
      html: `
<h3>高频考法</h3>
<ul>
  <li>给定关键字序列、表长与哈希函数，画出拉链法 / 线性探测后的表。</li>
  <li>计算成功 ASL 与失败 ASL。</li>
  <li>判断装填因子、表长选择对冲突的影响。</li>
  <li>比较哈希查找与折半查找、二叉排序树查找的适用场景。</li>
</ul>
<h3>易错点</h3>
<ul>
  <li>把失败 ASL 的分母写成元素个数（应为表长）。</li>
  <li>线性探测删除元素时直接置空，导致后续查找断链；正确做法是打「删除标记」。这正是开放定址法删除麻烦的原因。</li>
  <li>认为哈希表查找一定是 O(1)，忽略最坏情况。</li>
  <li>表长取偶数或 3 的倍数，导致分布不均（除留余数法常取质数）。</li>
</ul>
<div class="callout exam"><b>答题步骤：</b>① 写出哈希函数；② 逐個计算地址并处理冲突；③ 画表；④ 按定义数比较次数；⑤ 求平均。每一步都写清楚，过程分很值钱。</div>
<h3>与其它查找结构的对比</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>结构</th><th>查找</th><th>插入删除</th><th>有序性</th><th>适用</th></tr></thead>
    <tbody>
      <tr><td>顺序表</td><td>O(n)</td><td>O(n)</td><td>可有序</td><td>小数据、简单场景</td></tr>
      <tr><td>有序表 + 二分</td><td>O(log n)</td><td>O(n)</td><td>有序</td><td>静态数据、范围查询</td></tr>
      <tr><td>二叉排序树（平衡）</td><td>O(log n)</td><td>O(log n)</td><td>有序</td><td>动态数据、范围查询</td></tr>
      <tr><td>哈希表</td><td>平均 O(1)</td><td>平均 O(1)</td><td>无序</td><td>精确查找、去重、计数</td></tr>
    </tbody>
  </table>
</div>
`,
    },
  ],
  labs: {
    chain: {
      id: 'chain',
      title: '拉链法：哈希映射与冲突',
      desc: '键对表长取模得到槽位，冲突的键挂到同一条链上。观察每个键的落点与查找长度。',
      inputs: [
        { key: 'keys', label: '关键字序列', type: 'text', value: '12, 25, 37, 18, 29, 41', wide: true },
        { key: 'size', label: '表长 m', type: 'number', value: 7, min: 3, max: 8 },
      ],
      randomize: () => {
        const keys = Array.from({ length: 7 }, () => 10 + Math.floor(Math.random() * 40));
        return { keys: keys.join(', '), size: String(5 + Math.floor(Math.random() * 3)) };
      },
      build: ({ keys, size }) => {
        const list = parseList(keys, 8);
        const m = Math.max(3, Math.min(8, Number(size) || 7));
        const buckets = Array.from({ length: m }, () => []);
        const frames = [];
        const rowY = 86;
        const rowH = 48;
        const bucketX = 250;

        let totalCompare = 0;
        let inserted = 0;

        const render = (caption, highlight = -1, extra = {}) => {
          const els = [
            ...stageTitle('拉链法哈希表', `h(k) = k % ${m}，冲突的键挂到同一槽位的链表上`),
            T(bucketX - 18, 66, '下标', { size: 10, color: 'muted', align: 'right', mono: true }),
            T(bucketX + 70, 66, '链', { size: 10, color: 'muted', mono: true }),
          ];
          buckets.forEach((chain, i) => {
            const y = rowY + i * rowH;
            els.push(
              rect(bucketX, y, 64, 38, {
                color: i === highlight ? 'cyan' : 'line',
                fill: i === highlight ? 'rgba(34,211,238,0.12)' : undefined,
                radius: 6,
              })
            );
            els.push(T(bucketX + 32, y + 19, i, { size: 13, color: i === highlight ? 'cyan' : 'text', align: 'center', mono: true }));
            if (chain.length) {
              els.push(arrow(bucketX + 66, y + 19, bucketX + 82, y + 19, { color: 'line', width: 1.2 }));
            } else {
              els.push(T(bucketX + 90, y + 19, 'null', { size: 10.5, color: 'muted', mono: true }));
            }
            chain.forEach((v, ci) => {
              const x = bucketX + 86 + ci * 62;
              els.push(
                cell(x, y, v, {
                  w: 54,
                  h: 38,
                  state: extra.newNode && extra.newNode.bucket === i && extra.newNode.pos === ci ? 'new' : 'done',
                  size: 13,
                })
              );
              if (ci < chain.length - 1) {
                els.push(arrow(x + 56, y + 19, x + 60, y + 19, { color: 'line', head: false }));
              }
            });
          });

          const alpha = (inserted / m).toFixed(2);
          els.push(
            tag(700, 96, `已插入 ${inserted} 个`, { color: 'cyan', size: 11 }),
            T(700, 132, `装填因子 α = n/m`, { size: 11, color: 'muted', mono: true }),
            T(700, 158, `α = ${inserted}/${m} = ${alpha}`, { size: 13, color: 'violet', mono: true }),
            T(700, 196, `成功 ASL`, { size: 11, color: 'muted', mono: true }),
            T(700, 224, inserted ? (totalCompare / inserted).toFixed(2) : '—', { size: 24, color: 'green', mono: true, bold: true }),
            T(700, 258, '= Σ链中位置 / n', { size: 10.5, color: 'muted', mono: true })
          );
          return frame(caption, els, {
            stats: { 表长: m, 已插入: inserted, α: alpha },
            codeLine: extra.codeLine,
          });
        };

        frames.push(render(`初始：${m} 个槽位都为空。准备依次插入关键字，每个键先算 h(k) = k % m。`, -1, { codeLine: [1, 2] }));

        list.forEach((k) => {
          const idx = ((k % m) + m) % m;
          frames.push(
            render(`计算 h(${k}) = ${k} % ${m} = ${idx}，定位到下标 ${idx} 的槽位。`, idx, { codeLine: [3, 4] })
          );
          const pos = buckets[idx].length;
          buckets[idx].push(k);
          inserted += 1;
          totalCompare += pos + 1;
          frames.push(
            render(
              pos === 0
                ? `下标 ${idx} 为空，${k} 直接挂上，查找长度 1。`
                : `下标 ${idx} 已有 ${pos} 个元素，发生冲突。${k} 追加到链尾，它的查找长度是 ${pos + 1}。`,
              idx,
              { newNode: { bucket: idx, pos }, codeLine: [5, 6] }
            )
          );
        });

        frames.push(
          render(
            `插入完成。成功 ASL = 所有元素查找长度之和 ÷ 元素个数 = ${totalCompare}/${inserted} ≈ ${(totalCompare / inserted).toFixed(2)}。冲突越多，ASL 越大。`,
            -1,
            { codeLine: [7] }
          )
        );
        return frames;
      },
      code: `def build_hash_table(keys, m):
    table = [[] for _ in range(m)]   # 每个槽位一条链
    for k in keys:
        idx = k % m                  # 除留余数法
        table[idx].append(k)         # 冲突则追加到链尾
    return table

# 成功 ASL = Σ(每个元素在链中的位置) / 元素个数
# 装填因子 α = n / m；α 越大，冲突越多
# 表长 m 常取质数，让键分布更均匀`,
      note: '把新元素插到链头还是链尾会影响查找长度。工程上常用头插（O(1)），但 408 计算 ASL 时以题目给定的最终结构为准。',
    },
    twosum: {
      id: 'twosum',
      title: '两数之和：用哈希把 O(n²) 降到 O(n)',
      desc: '边遍历边把「值 → 下标」放进哈希表，每次先查 complement 是否已经出现。',
      inputs: [
        { key: 'nums', label: '数组', type: 'text', value: '2, 7, 11, 15, 3, 6', wide: true },
        { key: 'target', label: 'target', type: 'number', value: 9 },
      ],
      randomize: () => {
        const arr = Array.from({ length: 6 }, () => 1 + Math.floor(Math.random() * 12));
        const i = Math.floor(Math.random() * arr.length);
        let j = Math.floor(Math.random() * arr.length);
        if (j === i) j = (j + 1) % arr.length;
        return { nums: arr.join(', '), target: String(arr[i] + arr[j]) };
      },
      build: ({ nums, target }) => {
        const arr = parseList(nums, 9);
        const t = Number(target);
        if (!Number.isFinite(t)) throw new Error('target 必须是数字');
        const map = new Map();
        const frames = [];
        let found = null;

        const render = (caption, idx, extra = {}) => {
          const states = arr.map((_, i) => (i === idx ? 'active' : map.has(arr[i]) ? 'done' : 'idle'));
          if (extra.pair) {
            states[extra.pair[0]] = 'found';
            states[extra.pair[1]] = 'found';
          }
          const row = arrayRow(arr, { y: 150, states, w: 52, h: 52 });
          const els = [
            ...stageTitle('两数之和 · 哈希表', `target = ${t}，需要找 x + y = target`),
            ...row.els,
          ];
          if (idx >= 0 && idx < arr.length) {
            els.push(pointer(row.centerX(idx), row.y - 12, `i=${idx}`, { color: 'cyan' }));
          }
          els.push(
            tag(60, 300, `哈希表（值 → 下标）`, { color: 'violet', size: 11 }),
            T(60, 330, map.size ? '' : '（空）', { size: 11, color: 'muted', mono: true })
          );
          [...map.entries()].slice(0, 7).forEach(([v, i], k) => {
            els.push(
              rect(60 + (k % 4) * 150, 348 + Math.floor(k / 4) * 44, 132, 34, { color: 'line', radius: 6 }),
              T(72 + (k % 4) * 150, 365 + Math.floor(k / 4) * 44, `${v} → ${i}`, { size: 12, color: 'text', mono: true })
            );
          });
          if (idx >= 0 && idx < arr.length) {
            els.push(
              T(660, 330, `当前 x = ${arr[idx]}`, { size: 12, color: 'cyan', mono: true }),
              T(660, 356, `需要 complement = ${t - arr[idx]}`, { size: 12, color: 'amber', mono: true }),
              T(660, 382, map.has(t - arr[idx]) ? `已存在，下标 ${map.get(t - arr[idx])}` : '不在表中，继续', {
                size: 11.5,
                color: map.has(t - arr[idx]) ? 'green' : 'muted',
                mono: true,
              })
            );
          }
          return frame(caption, els, {
            stats: { 已存: map.size, 当前: idx >= 0 ? arr[idx] : '-' },
            codeLine: extra.codeLine,
          });
        };

        frames.push(render('准备一个空哈希表。遍历数组，每个元素先查 complement 是否出现过，再把自己放进去。', -1, { codeLine: [2, 3] }));

        for (let i = 0; i < arr.length; i += 1) {
          const need = t - arr[i];
          frames.push(
            render(`i = ${i}，x = ${arr[i]}，检查 complement = ${t} − ${arr[i]} = ${need} 是否在哈希表中。`, i, { codeLine: [4, 5] })
          );
          if (map.has(need)) {
            found = [map.get(need), i];
            frames.push(
              render(`哈希表中存在 ${need}（下标 ${map.get(need)}），找到答案：[${map.get(need)}, ${i}]。整个过程只遍历一次。`, i, {
                pair: found,
                codeLine: [6, 7],
              })
            );
            break;
          }
          map.set(arr[i], i);
          frames.push(
            render(`没有找到 ${need}，把当前值 ${arr[i]} → 下标 ${i} 存入哈希表，供后面的元素查询。`, i, { codeLine: [8, 9] })
          );
        }

        if (!found) {
          frames.push(render('遍历结束仍未找到两个数之和等于 target，返回空结果。时间复杂度 O(n)，空间 O(n)。', -1, { codeLine: [10] }));
        } else {
          frames.push(
            render(`答案 [${found[0]}, ${found[1]}]，对应值 ${arr[found[0]]} + ${arr[found[1]]} = ${t}。空间换时间，把暴力 O(n²) 降为 O(n)。`, found[1], {
              pair: found,
              codeLine: [7],
            })
          );
        }
        return frames;
      },
      code: `def two_sum(nums, target):
    seen = {}                      # 值 -> 下标
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:           # 先查，避免自己配自己
            return [seen[need], i]
        seen[x] = i                # 再存
    return []

# 时间 O(n)，空间 O(n)
# 暴力双循环是 O(n²)，哈希表用空间换时间`,
      note: '必须先查再存，否则当 target = 2x 时会把同一个元素用两次。这是本题最常见的边界错误。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `def char_count(s):
    """计数：O(n) 时间 / O(k) 空间，k 为不同字符数"""
    cnt = {}
    for ch in s:
        cnt[ch] = cnt.get(ch, 0) + 1
    return cnt


def two_sum(nums, target):
    """两数之和：哈希表一次遍历 O(n)"""
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []


def first_unique_char(s):
    """第一个不重复字符：两次遍历 + 哈希"""
    cnt = {}
    for ch in s:
        cnt[ch] = cnt.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if cnt[ch] == 1:
            return i
    return -1


def group_anagrams(words):
    """字母异位词分组：排序后的字符串作为键"""
    groups = {}
    for w in words:
        key = ''.join(sorted(w))
        groups.setdefault(key, []).append(w)
    return list(groups.values())


class ChainHash:
    """拉链法哈希表：表长取质数"""
    def __init__(self, m=7):
        self.m = m
        self.table = [[] for _ in range(m)]

    def insert(self, key):
        self.table[key % self.m].append(key)

    def contains(self, key):
        return key in self.table[key % self.m]`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 408 风格：拉链法哈希表 */
#define M 13                      /* 表长取质数 */

typedef struct Node {
    int key;
    struct Node *next;
} Node;

typedef struct {
    Node *head[M];
} HashTable;

int Hash(int key) {
    return key % M;
}

void Insert(HashTable *H, int key) {
    int idx = Hash(key);
    Node *p = (Node *)malloc(sizeof(Node));
    p->key = key;
    p->next = H->head[idx];       /* 头插到链上 */
    H->head[idx] = p;
}

Node *Search(HashTable *H, int key) {
    int idx = Hash(key);
    for (Node *p = H->head[idx]; p != NULL; p = p->next)
        if (p->key == key) return p;
    return NULL;
}

/* 线性探测：冲突则看下一个位置 */
int ProbeInsert(int table[], int m, int key) {
    int idx = key % m;
    while (table[idx] != EMPTY)
        idx = (idx + 1) % m;
    table[idx] = key;
    return idx;
}`,
    },
  ],
  complexity: {
    title: '哈希表操作复杂度',
    rows: [
      ['查找', 'O(1)', 'O(n)', 'O(n)', '最坏退化为链表'],
      ['插入', 'O(1)', 'O(n)', 'O(n)', '扩容 rehash 时 O(n)'],
      ['删除', 'O(1)', 'O(n)', 'O(n)', '开放定址法删除需打标记'],
      ['拉链法建表', 'O(n)', 'O(n)', 'O(n)', '含 n 个节点与 m 个桶'],
      ['开放定址探测', 'O(1/(1−α))', 'O(n)', 'O(m)', 'α 接近 1 时急剧变慢'],
    ],
  },
  exam: {
    points: [
      '除留余数法的表长通常取质数；装填因子 α = n/m。',
      '拉链法成功 ASL 的计算：Σ 每个元素在链中的位置 / n。',
      '线性探测的探测序列、成功与失败 ASL 计算。',
      '开放定址法删除需要标记，不能直接置空。',
      '哈希表与折半查找、二叉排序树的适用场景对比。',
    ],
    pitfalls: [
      '失败 ASL 的分母写成元素个数（应为表长）。',
      '线性探测时取模写错，越界没有回绕。',
      '把哈希查找当成严格 O(1)，忽略冲突与最坏情况。',
      '认为拉链法的 α 必须小于 1。',
    ],
  },
  interview: {
    points: [
      '说清哈希表平均 O(1) 的前提与最坏 O(n) 的原因。',
      '两数之和、字母异位词、最长连续序列都是哈希的典型应用。',
      '能和排序 + 双指针方案做取舍：空间换时间 vs 时间换空间。',
      '了解 HashMap 的扩容、负载因子与树化，能加分。',
    ],
    problems: [
      { name: '两数之和', diff: '简单', url: 'https://leetcode.cn/problems/two-sum/' },
      { name: '字母异位词分组', diff: '中等', url: 'https://leetcode.cn/problems/group-anagrams/' },
      { name: '最长连续序列', diff: '中等', url: 'https://leetcode.cn/problems/longest-consecutive-sequence/' },
      { name: '前 K 个高频元素', diff: '中等', url: 'https://leetcode.cn/problems/top-k-frequent-elements/' },
      { name: '和为 K 的子数组', diff: '中等', url: 'https://leetcode.cn/problems/subarray-sum-equals-k/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: '除留余数法 h(k) = k % m 中，表长 m 通常取？',
      options: ['偶数', '2 的幂', '质数', '任意整数都可以'],
      answer: 2,
      explain: '取质数能让键的分布更均匀，减少规律性冲突。若取 2 的幂，键的低位规律会直接反映到地址上。',
    },
    {
      type: 'concept',
      q: '装填因子 α 的定义是？',
      options: ['表长 / 元素个数', '元素个数 / 表长', '冲突次数 / 表长', '链的最大长度'],
      answer: 1,
      explain: 'α = n / m，即已存记录数与表长之比，衡量表的拥挤程度。α 越大冲突越多。',
    },
    {
      type: 'concept',
      q: '拉链法与开放定址法相比，最主要的优势是？',
      options: ['空间更省', '删除简单，且装填因子可以大于 1', '查找一定更快', '不需要哈希函数'],
      answer: 1,
      explain: '拉链法删除只需摘链；开放定址法删除要打标记，且 α 必须小于 1。拉链法的代价是有指针开销。',
    },
    {
      type: 'trace',
      q: '表长 7，h(k)=k%7，依次插入 12、25、37，拉链法下 12、25、37 分别落在哪些下标？',
      options: ['5、4、2', '5、5、2', '2、4、5', '5、4、3'],
      answer: 0,
      explain: '12%7=5，25%7=4，37%7=2。三者落在不同槽位，没有冲突。',
    },
    {
      type: 'trace',
      q: '拉链法某槽位的链为 37 → 12 → 5，查找 5 需要比较几次？',
      options: ['1', '2', '3', '4'],
      answer: 2,
      explain: '从链头开始比较：37（第 1 次）、12（第 2 次）、5（第 3 次），所以查找长度是 3。',
    },
    {
      type: 'concept',
      q: '开放定址法删除元素时，为什么不能直接把槽位置空？',
      options: ['会浪费空间', '会破坏后续元素的查找路径', '会导致哈希函数失效', '因为置空不是 O(1)'],
      answer: 1,
      explain: '线性探测依靠连续的非空槽位寻找目标，直接置空会让后面的元素「看起来不存在」，查找提前失败。正确做法是打删除标记。',
    },
    {
      type: 'concept',
      q: '哈希表查找的最坏时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      explain: '所有键都冲突到同一个槽位时，拉链法退化成链表，查找需要 O(n)。平均情况才是 O(1)。',
    },
    {
      type: 'code',
      q: '两数之和哈希解法中，为什么必须先查 complement 再存当前值？',
      options: ['为了节省空间', '避免同一个元素被使用两次', '因为哈希表不能重复插入', '为了让代码更短'],
      answer: 1,
      explain: '若 target = 2x，先存再查会把当前元素自己当成配对元素。先查后存能保证两个下标不同。',
    },
    {
      type: 'concept',
      q: '下面哪种需求最适合用哈希表？',
      options: ['按分数区间查询学生', '判断某个单词是否出现过', '按字典序输出所有单词', '找第 k 小的数'],
      answer: 1,
      explain: '哈希表擅长精确命中与存在性判断。范围查询、有序输出需要有序结构；第 k 小通常用堆或快速选择。',
    },
    {
      type: 'concept',
      q: '哈希表扩容（rehash）时，单次操作的时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      explain: '扩容需要重新计算所有元素的位置并搬迁，单次 O(n)；但按倍数扩容后，n 次插入的总代价是 O(n)，均摊 O(1)。',
    },
  ],
  resources: pick('hello', 'visualgo', 'usfca', 'leetcode150', 'algoPy'),
};

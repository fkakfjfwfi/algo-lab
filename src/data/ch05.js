import { frame, T, line, pointer, bracket, stageTitle, arrayRow } from '../viz/kit.js';
import { W } from '../viz/engine.js';
import { pick } from './resources.js';
import { parseList } from './parse.js';

export default {
  id: 'ch05',
  slug: 'sorting',
  num: 5,
  title: '排序',
  subtitle: '从 O(n²) 到 O(n log n)：比较、交换、分治的三条主线',
  level: 3,
  minutes: 90,
  tags: ['408 必考', '面试高频', '分治'],
  lead:
    '排序是算法课里最「值得动手」的一章：同一组数据，不同算法的比较次数、交换次数、稳定性、空间开销都不一样。408 会考「一趟排序后的结果」「哪种排序稳定」「比较次数是多少」，面试会让你手写快排并解释最坏情况。这一章用三个动画把冒泡、快排分区、归并合并拆开看清楚。',
  goals: [
    '说出八大排序的时间 / 空间 / 稳定性，并解释原因',
    '手写冒泡、插入、选择排序，识别它们的优化点',
    '独立写出快速排序的 partition，并说明最坏 O(n²) 的触发条件',
    '写出归并排序的 merge，理解它为什么稳定、为什么需要 O(n) 空间',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: 'O(n²) 三兄弟：冒泡、插入、选择',
      html: `
<p>这三种排序都把数组分成「已排序区」和「未排序区」，区别在于如何扩大已排序区：</p>
<ul>
  <li><strong>冒泡排序</strong>：相邻比较，逆序就交换。每一趟把当前最大值「冒」到末尾。可以加一个「本趟是否发生交换」的标记，若没有交换说明已经有序，提前结束。</li>
  <li><strong>插入排序</strong>：把当前元素插入到前面已排序区的正确位置，像整理扑克牌。数据越接近有序，插入排序越快，最好情况 O(n)。</li>
  <li><strong>选择排序</strong>：每一趟从未排序区选出最小值，与未排序区第一个位置交换。交换次数最少（最多 n−1 次），但比较次数固定为 n(n−1)/2。</li>
</ul>
<div class="table-wrap">
  <table>
    <thead><tr><th>算法</th><th>最好</th><th>平均</th><th>最坏</th><th>空间</th><th>稳定</th><th>特点</th></tr></thead>
    <tbody>
      <tr><td>冒泡</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>可提前终止</td></tr>
      <tr><td>插入</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>近乎有序时极快</td></tr>
      <tr><td>选择</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>不稳定</td><td>交换次数最少</td></tr>
    </tbody>
  </table>
</div>
<h3>稳定性是什么意思</h3>
<p>若两个元素的值相等，排序前后它们的相对顺序不变，这个算法就是<strong>稳定</strong>的。例如按成绩排序后，同分学生仍保持原来的名单顺序。稳定性的实际价值在于「多关键字排序」：先按次要关键字排，再按主要关键字排，稳定算法能保留上一次的顺序。</p>
<div class="callout warn"><b>选择排序为什么不稳定：</b>它把最小值与未排序区第一个元素交换，可能把前面相等元素的相对顺序打乱。例如 [2a, 2b, 1]，第一趟把 1 与 2a 交换，得到 [1, 2b, 2a]，2a 与 2b 的顺序反了。</div>
<h3>插入排序的工程价值</h3>
<p>虽然平均 O(n²)，但插入排序常数小、对近乎有序的数据接近 O(n)，所以很多标准库在小区间（如长度 &lt; 16）会退化成插入排序。Python 的 Timsort 就是「归并 + 插入」的混合算法。</p>
`,
    },
    {
      type: 'lab',
      id: 'bubble',
    },
    {
      type: 'section',
      id: 's2',
      title: '快速排序：分区是全部的灵魂',
      html: `
<p>快排的流程只有两步：<strong>选一个基准 pivot，把数组分成「小于等于 pivot」和「大于 pivot」两部分</strong>，然后对两部分递归。真正的难点是「原地分区」。</p>
<h3>Lomuto 分区（最直观）</h3>
<p>取最后一个元素为 pivot，维护一个边界 <code>i</code>，表示「小于等于 pivot 的区域」的末尾：</p>
<pre style="background:var(--panel-hover);border:1px solid var(--line);border-radius:10px;padding:12px 14px;overflow:auto"><code>i = lo - 1
for j in range(lo, hi):
    if arr[j] &lt;= pivot:
        i += 1
        swap(arr[i], arr[j])
swap(arr[i + 1], arr[hi])
return i + 1</code></pre>
<p>扫描结束后，<code>i+1</code> 就是 pivot 的最终位置：它左边的都不大于它，右边的都大于它。这个位置一旦确定，就不会再变。</p>
<h3>复杂度与最坏情况</h3>
<ul>
  <li><strong>平均</strong>：每次大致平分，递归深度 log n，每层扫描 O(n)，总 O(n log n)。</li>
  <li><strong>最坏</strong>：数组已经有序或全部相等，且固定取首 / 尾为 pivot，每次只分出一个元素，退化成 O(n²)。</li>
  <li><strong>空间</strong>：递归栈平均 O(log n)，最坏 O(n)。</li>
  <li><strong>稳定性</strong>：不稳定，分区时的长距离交换会打乱相等元素。</li>
</ul>
<div class="callout"><b>工程优化：</b>① 随机选 pivot 或三数取中，避免有序数据退化；② 小区间改用插入排序；③ 三路分区（&lt;、=、&gt;）处理大量重复元素。C++ 的 std::sort 就是「快排 + 插入 + 堆排序」的混合。</div>
<h3>为什么快排通常比归并快</h3>
<p>两者都是 O(n log n)，但快排是原地排序、常数小、内存访问连续，缓存友好；归并需要额外数组与复制。代价是快排最坏 O(n²) 且不稳定。</p>
`,
    },
    {
      type: 'lab',
      id: 'quick',
    },
    {
      type: 'section',
      id: 's3',
      title: '归并排序：稳定、可外排，但要点空间',
      html: `
<p>归并排序是分治的教科书案例：把数组从中间切开，分别排序，再把两个有序数组合并成一个有序数组。合并两个有序数组只需要 O(n) 时间，递归深度 log n，所以总复杂度 O(n log n)。</p>
<h3>合并的正确性</h3>
<p>两个子数组都有序，每次取两边头部较小的那个放入结果，剩下的元素一定不小于已放入的。当一边取完，把另一边剩余部分直接接上即可。因为每次都是「小于等于时取左边」，相等元素的相对顺序得以保留，所以归并排序是<strong>稳定</strong>的。</p>
<h3>代价</h3>
<ul>
  <li><strong>空间</strong>：需要一个与 n 同阶的临时数组，O(n)。这是它相比快排最大的劣势。</li>
  <li><strong>数据移动</strong>：每层都要复制回原数组，常数比快排大。</li>
  <li><strong>优势</strong>：稳定；最坏也是 O(n log n)，没有退化风险；天然适合<strong>外部排序</strong>（数据在磁盘上，分块读入内存归并）。</li>
</ul>
<h3>408 常考：归并趟数</h3>
<p>对 n 个元素做二路归并，需要 <code>⌈log₂n⌉</code> 趟。例如 n=8 需要 3 趟，n=9 需要 4 趟。每趟 O(n)，总 O(n log n)。</p>
<div class="callout exam"><b>外部排序：</b>408 会考「多路归并」与「败者树」。k 路归并时，每选出一个最小元素需要比较 k−1 次；用败者树可以降到 log₂k 次。归并趟数约为 ⌈log_k(归并段数)⌉。</div>
<h3>归并 vs 快排怎么选</h3>
<ul>
  <li>需要稳定、或数据在链表 / 磁盘上 → 归并。</li>
  <li>内存排序、追求常数与缓存友好 → 快排。</li>
  <li>需要最坏情况保证 → 堆排序或归并。</li>
</ul>
`,
    },
    {
      type: 'lab',
      id: 'merge',
    },
    {
      type: 'section',
      id: 's4',
      title: '八大排序总表与 408 答题要点',
      html: `
<div class="table-wrap">
  <table>
    <thead><tr><th>算法</th><th>平均</th><th>最坏</th><th>空间</th><th>稳定</th><th>适用场景</th></tr></thead>
    <tbody>
      <tr><td>直接插入</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>n 小、近乎有序</td></tr>
      <tr><td>折半插入</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>减少比较次数，移动不变</td></tr>
      <tr><td>希尔排序</td><td>约 O(n^1.3)</td><td>O(n²)</td><td>O(1)</td><td>不稳定</td><td>中等规模、原地</td></tr>
      <tr><td>冒泡</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>教学、可提前终止</td></tr>
      <tr><td>快速</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>不稳定</td><td>通用内存排序</td></tr>
      <tr><td>简单选择</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>不稳定</td><td>交换次数敏感</td></tr>
      <tr><td>堆排序</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>不稳定</td><td>最坏情况保证、Top-K</td></tr>
      <tr><td>归并</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>稳定</td><td>稳定排序、外部排序</td></tr>
      <tr><td>基数排序</td><td>O(d(n+r))</td><td>O(d(n+r))</td><td>O(n+r)</td><td>稳定</td><td>整数 / 定长字符串</td></tr>
    </tbody>
  </table>
</div>
<h3>408 常见问法</h3>
<ul>
  <li><strong>「第 k 趟排序后的结果」</strong>：要能识别是哪种排序。冒泡 / 选择每一趟确定一个最值；插入每一趟扩大有序区；快排每一趟确定 pivot 的最终位置。</li>
  <li><strong>「比较次数与初始序列无关的是」</strong>：简单选择排序（固定 n(n−1)/2）与折半插入排序（比较次数与初始序列关系小）。</li>
  <li><strong>「稳定性判断」</strong>：不稳定的是快排、选择、希尔、堆；稳定的是插入、冒泡、归并、基数。</li>
  <li><strong>「元素基本有序时最快」</strong>：插入排序 O(n)；此时快排反而可能退化。</li>
</ul>
<div class="callout exam"><b>记忆口诀：</b>「快选希堆不稳定」——快速、选择、希尔、堆排序不稳定，其余稳定。归并和基数稳定，但有额外空间。</div>
<h3>面试怎么答</h3>
<p>被问「你了解哪些排序」时，不要背表。按「场景 → 选择 → 代价」组织：数据量小用插入；需要稳定用归并；追求通用性能用快排；要求最坏保证用堆排；整数范围小用计数 / 基数。能说出取舍，比背复杂度更有说服力。</p>
`,
    },
  ],
  labs: {
    bubble: {
      id: 'bubble',
      title: '冒泡排序：相邻比较与提前终止',
      desc: '每一趟把当前最大值冒到末尾。观察已排序区如何扩大，以及一趟无交换时为什么可以停。',
      inputs: [{ key: 'nums', label: '数组', type: 'text', value: '5, 1, 4, 2, 8, 3', wide: true }],
      randomize: () => ({ nums: Array.from({ length: 6 }, () => 1 + Math.floor(Math.random() * 9)).join(', ') }),
      build: ({ nums }) => {
        const arr = parseList(nums, 8);
        const n = arr.length;
        const frames = [];
        let compares = 0;
        let swaps = 0;
        let sortedFrom = n;

        const render = (caption, opts = {}) => {
          const states = arr.map((_, i) => {
            if (opts.j !== undefined && opts.j >= 0 && (i === opts.j || i === opts.j + 1)) {
              return opts.swap ? 'compare' : 'active';
            }
            if (i >= sortedFrom) return 'done';
            return 'idle';
          });
          const row = arrayRow(arr, { y: 200, states, w: 54, h: 54 });
          const els = [...stageTitle('冒泡排序', '每趟把当前最大值冒到右端'), ...row.els];
          if (opts.j !== undefined && opts.j >= 0) {
            els.push(pointer(row.centerX(opts.j), row.y - 12, 'j', { color: 'cyan' }));
          }
          if (opts.j !== undefined && opts.j + 1 < n) {
            els.push(pointer(row.centerX(opts.j + 1), row.y - 44, 'j+1', { color: 'violet' }));
          }
          if (sortedFrom < n) {
            els.push(bracket(row.cellX(sortedFrom), row.endX, row.y + row.h + 40, '已排序区', 'green'));
          }
          els.push(
            T(row.startX, row.y + row.h + 92, `比较 ${compares} 次 · 交换 ${swaps} 次`, { size: 12.5, color: 'amber', mono: true }),
            T(row.startX, row.y + row.h + 116, opts.note || '相邻两个比较，逆序才交换', { size: 11.5, color: 'muted' })
          );
          return frame(caption, els, { stats: { 趟: opts.pass ?? '-', 比较: compares, 交换: swaps }, codeLine: opts.codeLine });
        };

        frames.push(render('初始数组。每一趟从左到右比较相邻元素，逆序就交换，一趟结束最大值会停在未排序区末尾。', { codeLine: [1, 2] }));

        for (let pass = 0; pass < n - 1; pass += 1) {
          let swapped = false;
          for (let j = 0; j < n - 1 - pass; j += 1) {
            compares += 1;
            frames.push(
              render(`第 ${pass + 1} 趟：比较 arr[${j}] = ${arr[j]} 与 arr[${j + 1}] = ${arr[j + 1]}。`, {
                j,
                pass: pass + 1,
                codeLine: [4],
              })
            );
            if (arr[j] > arr[j + 1]) {
              [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
              swaps += 1;
              swapped = true;
              frames.push(
                render(`${arr[j + 1]} > ${arr[j]}，逆序，交换后变成 ${arr[j]}, ${arr[j + 1]}。`, {
                  j,
                  pass: pass + 1,
                  swap: true,
                  codeLine: [5, 6],
                })
              );
            }
          }
          sortedFrom = n - 1 - pass;
          frames.push(
            render(`第 ${pass + 1} 趟结束：${arr[sortedFrom]} 已归位，已排序区从下标 ${sortedFrom} 开始。`, {
              j: -1,
              pass: pass + 1,
              codeLine: [2],
            })
          );
          if (!swapped) {
            frames.push(
              render(`本趟没有发生任何交换，说明数组已经有序，可以提前结束。最好情况 O(n)。`, {
                j: -1,
                pass: pass + 1,
                codeLine: [8],
                note: '提前终止优化：swapped == False 就 break',
              })
            );
            sortedFrom = 0;
            break;
          }
        }

        frames.push(
          render(`排序完成：${arr.join(', ')}。共比较 ${compares} 次、交换 ${swaps} 次。平均与最坏 O(n²)，空间 O(1)，稳定。`, {
            j: -1,
            codeLine: [9],
          })
        );
        return frames;
      },
      code: `def bubble_sort(nums):
    n = len(nums)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):     # 末尾 i 个已排好
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swapped = True
        if not swapped:                # 本趟无交换 → 已有序
            break
    return nums`,
      note: '冒泡是稳定排序：只有严格大于才交换，相等元素不会改变相对顺序。加 swapped 标记后，最好情况降为 O(n)。',
    },
    quick: {
      id: 'quick',
      title: '快速排序：一趟分区',
      desc: '取末尾为 pivot，用边界 i 把数组分成两段。看 pivot 如何落到最终位置。',
      inputs: [{ key: 'nums', label: '数组', type: 'text', value: '7, 3, 9, 2, 6, 1, 8', wide: true }],
      randomize: () => ({ nums: Array.from({ length: 7 }, () => 1 + Math.floor(Math.random() * 12)).join(', ') }),
      build: ({ nums }) => {
        const arr = parseList(nums, 8);
        const n = arr.length;
        const frames = [];
        const pivot = arr[n - 1];
        let i = -1;
        let compares = 0;
        let swaps = 0;
        let doneIndex = -1;

        const render = (caption, j, opts = {}) => {
          const states = arr.map((_, k) => {
            if (k === n - 1) return 'pivot';
            if (k === j) return opts.bad ? 'compare' : 'active';
            if (doneIndex >= 0) {
              if (k < doneIndex) return 'done';
              if (k > doneIndex) return 'range';
            }
            if (k <= i) return 'done';
            return 'idle';
          });
          const row = arrayRow(arr, { y: 200, states, w: 54, h: 54 });
          const els = [...stageTitle('快速排序 · Lomuto 分区', `pivot = ${pivot}（末尾元素），i 是「≤ pivot 区」的右边界`), ...row.els];
          if (i >= 0) els.push(bracket(row.cellX(0), row.cellX(i) + row.w, row.y + row.h + 40, `≤ pivot（i=${i}）`, 'green'));
          if (i + 1 < n - 1) els.push(bracket(row.cellX(i + 1), row.cellX(n - 2) + row.w, row.y + row.h + 78, '> pivot / 未扫描', 'blue'));
          if (j >= 0 && j < n) els.push(pointer(row.centerX(j), row.y - 12, `j=${j}`, { color: 'cyan' }));
          if (i >= 0) els.push(pointer(row.centerX(i), row.y - 44, `i=${i}`, { color: 'green' }));
          els.push(
            T(row.startX, row.y + row.h + 130, `比较 ${compares} 次 · 交换 ${swaps} 次`, { size: 12.5, color: 'amber', mono: true }),
            T(row.startX, row.y + row.h + 154, opts.note || 'arr[j] ≤ pivot 时，i 先右移，再交换 arr[i] 与 arr[j]', { size: 11.5, color: 'muted' })
          );
          return frame(caption, els, { stats: { pivot, i, j: j >= 0 ? j : '-', 比较: compares }, codeLine: opts.codeLine });
        };

        frames.push(render(`初始：pivot = ${pivot}，i = −1，j 从 0 开始扫描。i 表示「小于等于 pivot 的区域」的最后一个下标。`, -1, { codeLine: [1, 2, 3] }));

        for (let j = 0; j < n - 1; j += 1) {
          compares += 1;
          frames.push(
            render(`j = ${j}：比较 arr[${j}] = ${arr[j]} 与 pivot = ${pivot}。`, j, {
              bad: arr[j] > pivot,
              codeLine: [4],
              note: arr[j] <= pivot ? '不大于 pivot，需要把它放进左侧区域' : '大于 pivot，留在右侧，j 继续前进',
            })
          );
          if (arr[j] <= pivot) {
            i += 1;
            if (i !== j) {
              [arr[i], arr[j]] = [arr[j], arr[i]];
              swaps += 1;
              frames.push(
                render(`arr[${j}] ≤ pivot：i 右移到 ${i}，交换 arr[${i}] 与 arr[${j}]，把较小值换到左侧。`, j, {
                  codeLine: [5, 6],
                })
              );
            } else {
              frames.push(render(`arr[${j}] ≤ pivot：i 右移到 ${i}，恰好等于 j，不需要交换。`, j, { codeLine: [5] }));
            }
          }
        }

        [arr[i + 1], arr[n - 1]] = [arr[n - 1], arr[i + 1]];
        swaps += 1;
        doneIndex = i + 1;
        frames.push(
          render(`扫描结束，把 pivot 与 arr[${i + 1}] 交换。pivot 落到下标 ${i + 1}，左边都不大于它，右边都大于它。`, -1, {
            codeLine: [7, 8],
          })
        );
        frames.push(
          render(
            `分区完成，返回 ${i + 1}。接下来对 [0, ${i}] 与 [${i + 2}, ${n - 1}] 递归执行同样的分区。平均 O(n log n)，最坏 O(n²)。`,
            -1,
            { codeLine: [9], note: 'pivot 的位置一旦确定，就不会再移动' }
          )
        );
        return frames;
      },
      code: `def partition(nums, lo, hi):
    pivot = nums[hi]        # 取末尾为基准
    i = lo - 1              # ≤ pivot 区域的右边界
    for j in range(lo, hi):
        if nums[j] <= pivot:
            i += 1
            nums[i], nums[j] = nums[j], nums[i]
    nums[i + 1], nums[hi] = nums[hi], nums[i + 1]
    return i + 1            # pivot 的最终位置


def quick_sort(nums, lo=0, hi=None):
    if hi is None:
        hi = len(nums) - 1
    if lo >= hi:
        return nums
    p = partition(nums, lo, hi)
    quick_sort(nums, lo, p - 1)
    quick_sort(nums, p + 1, hi)
    return nums`,
      note: 'Lomuto 分区在数组已有序且固定取末尾为 pivot 时退化为 O(n²)。随机选 pivot 或三数取中可以避免。',
    },
    merge: {
      id: 'merge',
      title: '归并排序：合并两个有序段',
      desc: '左右两段各自有序，用 i / j 双指针每次取较小者，写入结果数组。',
      inputs: [{ key: 'nums', label: '数组（自动分成两段并各自排序）', type: 'text', value: '4, 7, 9, 1, 3, 8', wide: true }],
      randomize: () => ({ nums: Array.from({ length: 8 }, () => 1 + Math.floor(Math.random() * 15)).join(', ') }),
      build: ({ nums }) => {
        const raw = parseList(nums, 10);
        const mid = Math.ceil(raw.length / 2);
        const left = raw.slice(0, mid).sort((a, b) => a - b);
        const right = raw.slice(mid).sort((a, b) => a - b);
        const frames = [];
        const result = [];
        let i = 0;
        let j = 0;
        let compares = 0;

        const render = (caption, opts = {}) => {
          const leftRow = arrayRow(left, {
            x: (W - Math.max(left.length * 64, 300)) / 2,
            y: 120,
            w: 56,
            h: 48,
            states: left.map((_, k) => (k === i ? 'active' : k < i ? 'done' : 'idle')),
          });
          const rightRow = arrayRow(right, {
            x: (W - Math.max(right.length * 64, 300)) / 2,
            y: 214,
            w: 56,
            h: 48,
            states: right.map((_, k) => (k === j ? 'active' : k < j ? 'done' : 'idle')),
          });
          const resultWidth = Math.max(left.length + right.length, 1);
          const resultRow = arrayRow(
            Array.from({ length: left.length + right.length }, (_, k) => (k < result.length ? result[k] : '')),
            {
              x: (W - (resultWidth * 64 - 8)) / 2,
              y: 352,
              w: 56,
              h: 48,
              states: Array.from({ length: left.length + right.length }, (_, k) =>
                k < result.length ? (k === result.length - 1 && opts.writing ? 'new' : 'done') : 'ghost'
              ),
            }
          );
          const els = [
            ...stageTitle('归并排序 · merge', '两个有序段合并为一个有序段，O(n)'),
            T(60, 96, '左段', { size: 11, color: 'cyan', mono: true }),
            ...leftRow.els,
            T(60, 190, '右段', { size: 11, color: 'violet', mono: true }),
            ...rightRow.els,
            T(60, 328, '结果', { size: 11, color: 'green', mono: true }),
            ...resultRow.els,
          ];
          if (i < left.length) els.push(pointer(leftRow.centerX(i), leftRow.y - 12, `i=${i}`, { color: 'cyan' }));
          if (j < right.length) els.push(pointer(rightRow.centerX(j), rightRow.y - 12, `j=${j}`, { color: 'violet' }));
          els.push(
            T(60, 470, `比较 ${compares} 次 · 已合并 ${result.length} 个`, { size: 12, color: 'amber', mono: true }),
            T(60, 494, opts.note || '每次比较两段头部，取较小者写入结果', { size: 11.5, color: 'muted' })
          );
          return frame(caption, els, {
            stats: { i, j, 已合并: result.length },
            codeLine: opts.codeLine,
          });
        };

        frames.push(
          render(`把数组切成两段并分别排好：左段 [${left.join(', ')}]，右段 [${right.join(', ')}]。现在合并它们。`, {
            codeLine: [1, 2, 3],
          })
        );

        while (i < left.length && j < right.length) {
          compares += 1;
          const takeLeft = left[i] <= right[j];
          frames.push(
            render(`比较 ${left[i]} 与 ${right[j]}：${takeLeft ? `${left[i]} 更小（相等也取左边，保证稳定）` : `${right[j]} 更小`}。`, {
              codeLine: [4, 5],
              note: takeLeft ? '≤ 时优先取左段，这是稳定性的来源' : '取右段头部',
            })
          );
          result.push(takeLeft ? left[i] : right[j]);
          if (takeLeft) i += 1;
          else j += 1;
          frames.push(render(`把 ${result[result.length - 1]} 写入结果数组。`, { writing: true, codeLine: [6] }));
        }

        while (i < left.length) {
          result.push(left[i]);
          i += 1;
          frames.push(render(`右段已取完，把左段剩余的 ${result[result.length - 1]} 直接接到结果末尾。`, { writing: true, codeLine: [7] }));
        }
        while (j < right.length) {
          result.push(right[j]);
          j += 1;
          frames.push(render(`左段已取完，把右段剩余的 ${result[result.length - 1]} 直接接到结果末尾。`, { writing: true, codeLine: [7] }));
        }

        frames.push(
          render(`合并完成：[${result.join(', ')}]。合并一次 O(n)，递归 log n 层，总 O(n log n)；需要 O(n) 临时空间，稳定。`, {
            codeLine: [8],
          })
        );
        return frames;
      },
      code: `def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:       # 相等取左，保证稳定
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])           # 接上剩余部分
    result.extend(right[j:])
    return result


def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    return merge(left, right)`,
      note: '合并两个有序数组时，相等元素取左边，才能保持原相对顺序。若取右边，归并排序就不稳定了。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `def insertion_sort(nums):
    """插入排序：最好 O(n)，平均/最坏 O(n²)，稳定"""
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
    return nums


def selection_sort(nums):
    """选择排序：比较次数固定 n(n-1)/2，不稳定"""
    n = len(nums)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if nums[j] < nums[min_idx]:
                min_idx = j
        nums[i], nums[min_idx] = nums[min_idx], nums[i]
    return nums


def quick_sort(nums, lo=0, hi=None):
    if hi is None:
        hi = len(nums) - 1
    if lo >= hi:
        return nums
    p = partition(nums, lo, hi)
    quick_sort(nums, lo, p - 1)
    quick_sort(nums, p + 1, hi)
    return nums


def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))


def heap_sort(nums):
    """堆排序：最坏也是 O(n log n)，不稳定，O(1) 空间"""
    import heapq
    h = nums[:]
    heapq.heapify(h)
    return [heapq.heappop(h) for _ in range(len(h))]`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 408 风格：直接插入排序 */
void InsertSort(int a[], int n) {
    int i, j, key;
    for (i = 1; i < n; i++) {
        key = a[i];
        for (j = i - 1; j >= 0 && a[j] > key; j--)
            a[j + 1] = a[j];      /* 后移 */
        a[j + 1] = key;
    }
}

/* 快速排序：Lomuto 分区 */
int Partition(int a[], int lo, int hi) {
    int pivot = a[hi];
    int i = lo - 1;
    for (int j = lo; j < hi; j++) {
        if (a[j] <= pivot) {
            i++;
            int t = a[i]; a[i] = a[j]; a[j] = t;
        }
    }
    int t = a[i + 1]; a[i + 1] = a[hi]; a[hi] = t;
    return i + 1;
}

void QuickSort(int a[], int lo, int hi) {
    if (lo >= hi) return;
    int p = Partition(a, lo, hi);
    QuickSort(a, lo, p - 1);
    QuickSort(a, p + 1, hi);
}

/* 归并：合并两段有序区间 */
void Merge(int a[], int tmp[], int lo, int mid, int hi) {
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi)
        tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi)  tmp[k++] = a[j++];
    for (i = lo; i <= hi; i++) a[i] = tmp[i];
}`,
    },
  ],
  complexity: {
    title: '常见排序算法对照',
    rows: [
      ['插入排序', 'O(n²)', 'O(n²)', 'O(1)', '稳定，近乎有序时 O(n)'],
      ['冒泡排序', 'O(n²)', 'O(n²)', 'O(1)', '稳定，可提前终止'],
      ['选择排序', 'O(n²)', 'O(n²)', 'O(1)', '不稳定，比较次数固定'],
      ['快速排序', 'O(n log n)', 'O(n²)', 'O(log n)', '不稳定，最坏退化'],
      ['归并排序', 'O(n log n)', 'O(n log n)', 'O(n)', '稳定，可外部排序'],
      ['堆排序', 'O(n log n)', 'O(n log n)', 'O(1)', '不稳定，最坏有保证'],
    ],
  },
  exam: {
    points: [
      '给出一趟排序结果，判断是哪种排序算法。',
      '稳定性判断：「快选希堆不稳定」。',
      '比较次数与初始序列无关：简单选择排序。',
      '元素基本有序时最快：直接插入排序。',
      '归并趟数 ⌈log₂n⌉；外部排序多路归并与败者树。',
    ],
    pitfalls: [
      '把快排的最坏 O(n²) 说成 O(n log n)。',
      '认为归并排序空间是 O(1)。',
      '混淆「一趟」与「一次比较」，尤其在选择排序里。',
      '以为稳定排序一定更快；稳定性与速度无关。',
    ],
  },
  interview: {
    points: [
      '快排 partition 必须能白板手写，边界 lo <= hi 要想清楚。',
      '被问「为什么快排最坏 O(n²)」时，举已排序数组 + 固定 pivot 的例子。',
      '能说出 Timsort、std::sort 的混合策略会加分。',
      'Top-K 用堆或快速选择，不必全排序。',
    ],
    problems: [
      { name: '数组中的第 K 个最大元素', diff: '中等', url: 'https://leetcode.cn/problems/kth-largest-element-in-an-array/' },
      { name: '颜色分类', diff: '中等', url: 'https://leetcode.cn/problems/sort-colors/' },
      { name: '合并区间', diff: '中等', url: 'https://leetcode.cn/problems/merge-intervals/' },
      { name: '最大数', diff: '中等', url: 'https://leetcode.cn/problems/largest-number/' },
      { name: '排序数组', diff: '中等', url: 'https://leetcode.cn/problems/sort-an-array/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: '下列排序算法中，哪一个是稳定的？',
      options: ['快速排序', '选择排序', '归并排序', '堆排序'],
      answer: 2,
      explain: '归并排序在合并时相等元素取左边，保持原顺序，因此稳定。快排、选择、堆排都不稳定。',
    },
    {
      type: 'concept',
      q: '元素基本有序时，哪种排序最快？',
      options: ['快速排序', '直接插入排序', '选择排序', '归并排序'],
      answer: 1,
      explain: '插入排序在近乎有序时，每个元素几乎不需要移动，接近 O(n)。此时固定取末尾为 pivot 的快排反而可能退化。',
    },
    {
      type: 'trace',
      q: '冒泡排序第一趟结束后，数组 [5,1,4,2,8] 变成？',
      options: ['1,4,2,5,8', '1,5,4,2,8', '1,2,4,5,8', '1,4,5,2,8'],
      answer: 0,
      explain: '依次比较交换：5/1→1,5,4,2,8；5/4→1,4,5,2,8；5/2→1,4,2,5,8；5/8 不换。结果为 1,4,2,5,8。',
    },
    {
      type: 'concept',
      q: '快速排序最坏 O(n²) 的典型触发条件是？',
      options: ['数据完全随机', '每次 pivot 都取到最小或最大值', '数据量很小', '存在重复元素'],
      answer: 1,
      explain: '若每次分区只能分出一个元素（pivot 总是最值），递归深度变为 n，总代价 O(n²)。已排序数组 + 固定取首/尾就是典型场景。',
    },
    {
      type: 'concept',
      q: '归并排序的空间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 2,
      explain: '合并时需要与原数组同阶的临时数组，因此是 O(n)。递归栈是 O(log n)，但被 O(n) 主导。',
    },
    {
      type: 'concept',
      q: '比较次数与初始序列无关的排序算法是？',
      options: ['冒泡排序', '快速排序', '简单选择排序', '插入排序'],
      answer: 2,
      explain: '简单选择排序无论数据如何，都要从未排序区找最小值，比较次数固定为 n(n−1)/2。',
    },
    {
      type: 'trace',
      q: '对 9 个元素做二路归并，需要多少趟？',
      options: ['2', '3', '4', '9'],
      answer: 2,
      explain: '归并趟数为 ⌈log₂9⌉ = 4。2 趟只能覆盖 4 路，3 趟覆盖 8 路，9 个元素需要 4 趟。',
    },
    {
      type: 'code',
      q: '快速排序中 swap(arr[i+1], arr[hi]) 的作用是？',
      options: ['随机化 pivot', '把 pivot 放到最终位置', '交换两个相等的元素', '恢复数组顺序'],
      answer: 1,
      explain: '扫描结束后，i+1 是第一个大于 pivot 的位置，把 pivot 与它交换，pivot 左侧都不大于它、右侧都大于它，位置确定。',
    },
    {
      type: 'concept',
      q: '堆排序相比快速排序的最大优势是？',
      options: ['更快', '稳定', '最坏也是 O(n log n)', '空间更小'],
      answer: 2,
      explain: '堆排序的最好、平均、最坏都是 O(n log n)，没有退化风险；快排最坏 O(n²)。两者空间都是 O(1)（不计递归栈）。',
    },
    {
      type: 'concept',
      q: '若要求排序稳定且数据在磁盘上分块存放，应优先选？',
      options: ['快速排序', '堆排序', '归并排序', '选择排序'],
      answer: 2,
      explain: '归并排序稳定，且天然适合外部排序：分块读入内存排序后，多路归并写回磁盘。',
    },
  ],
  resources: pick('hello', 'visualgo', 'usfca', 'mit6006', 'zju'),
};

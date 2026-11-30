import { frame, T, cell, circle, arrow, line, rect, tag, pointer, stageTitle, legend, arrayRow, bracket, tableEls } from '../viz/kit.js';
import { W } from '../viz/engine.js';
import { pick } from './resources.js';

/* ------------------------------------------------------------------ *
 * 串与模式匹配（408 第 4 章 · 王道/严蔚敏两套下标约定都给了）
 * ------------------------------------------------------------------ */

const clean = (s) => String(s || '').replace(/[\s,]/g, '');

/** 0-based 前缀函数 pi[i] = p[0..i] 的最长公共前后缀长度 */
function computePi(p) {
  const m = p.length;
  const pi = new Array(m).fill(0);
  let k = 0;
  for (let i = 1; i < m; i += 1) {
    while (k > 0 && p[i] !== p[k]) k = pi[k - 1];
    if (p[i] === p[k]) k += 1;
    pi[i] = k;
  }
  return pi;
}

/** 408 教材式 next（下标从 1 开始，next[1] = 0），返回 [next1..nextm] 的 0-based 数组便于画表 */
function computeNext(p) {
  const pi = computePi(p);
  const next = new Array(p.length).fill(0);
  next[0] = 0; // next[1] = 0
  for (let j = 1; j < p.length; j += 1) next[j] = pi[j - 1] + 1; // next[j+1] = pi[j] + 1
  return next;
}

/** nextval：把“跳过去还是同一个字符”的无效跳转压掉 */
function computeNextval(p) {
  const next = computeNext(p);
  const nextval = new Array(p.length).fill(0);
  nextval[0] = 0;
  for (let j = 1; j < p.length; j += 1) {
    const k = next[j] - 1; // 转到 0-based 下标
    if (k >= 0 && p[j] === p[k]) nextval[j] = nextval[k];
    else nextval[j] = next[j];
  }
  return nextval;
}

export default {
  id: 'ch11',
  slug: 'string',
  num: 11,
  title: '串与模式匹配',
  subtitle: 'KMP 不是玄学：next 数组就是「已经匹配的那一段里，最长公共前后缀有多长」',
  level: 3,
  minutes: 65,
  tags: ['教材覆盖', '串', '面试低频'],
  lead:
    '408 统考大纲没有单列「串」，但王道、严蔚敏两本教材都把它作为独立一章，KMP 与 next 数组是必讲内容——真题里直接考 next 手算的频率不高，可一旦出现就是纯记忆分；自命题院校和复试反而常考。这一章用三个动画把「为什么能跳」「跳到哪」算给你看，并同时给出王道（下标从 1，next[1]=0）和 0-based 前缀函数两种写法，考试和刷题两不误。',
  goals: [
    '说清串的三种存储结构（定长顺序 / 堆分配 / 块链）各自的特点',
    '手算任意模式串的 next 与 nextval 数组，两种下标约定都能对上',
    '解释 KMP 为什么能把朴素匹配的 O(n·m) 降到 O(n+m)',
    '看到失配时能立刻说出主串指针不回退、模式串指针跳到哪',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '串是什么：它是「线性表的特例」，但存储方式另有讲究',
      html: `
<p>串（string）是零个或多个字符组成的有限序列。逻辑上它就是元素为字符的线性表，所以顺序存储、链式存储都能用；但串的操作单位往往是「一整段子串」，判断相等、取子串、拼接都按块来做，于是存储结构上多出几种专门设计。</p>
<div class="callout"><b>先说清楚考试定位：</b>408 统考大纲的数据结构部分只列了线性表、栈队列和数组、树与二叉树、图、查找、排序六块，<strong>没有单列「串」</strong>。但王道教材第 4 章就是串，部分院校自命题会考 next 数组。所以这一章按「教材必学、统考低频、自命题可能考」来对待——next 手算是纯记忆题，学会一次终身受用。</div>
<div class="table-wrap">
  <table>
    <thead><tr><th>存储结构</th><th>怎么存</th><th>优缺点</th></tr></thead>
    <tbody>
      <tr><td><strong>定长顺序存储</strong></td><td>一个 <code>char[MAXLEN]</code>，下标 0 存长度或用 <code>\\0</code> 结尾</td><td>最简单；长度固定，超长会被截断（408 常考「截断」）</td></tr>
      <tr><td><strong>堆分配存储</strong></td><td><code>malloc</code> 一块连续空间 + 记录长度，如 C++ 的 <code>std::string</code></td><td>长度可变，实际工程主流；需要手动管理内存</td></tr>
      <tr><td><strong>块链存储</strong></td><td>每个结点存若干个字符（如 4 个）+ 一个 next 指针</td><td>插入删除方便；<strong>存储密度低</strong>，指针本身占空间</td></tr>
    </tbody>
  </table>
</div>
<div class="callout exam"><b>408 考法：</b>「块链存储的存储密度」是选择题常客——结点存 4 个字符、1 个指针（4 字节）时，存储密度只有 4/(4+4)=50%，比顺序存储低。另外「串的长度」按字符个数算，不含结尾标记。</div>
<h3>几个必须分清的术语</h3>
<ul>
  <li><strong>子串</strong>：串中任意连续字符组成的子序列，<strong>必须连续</strong>；子序列可以不连续。</li>
  <li><strong>空串</strong>：长度为 0 的串，记作 <code>''</code>；<strong>空格串</strong>：由一个或多个空格组成，长度不为 0。两者不同。</li>
  <li><strong>串相等</strong>：长度相同且对应位置字符全相同。</li>
  <li><strong>模式匹配</strong>：在主串（目标串）S 中找模式串 P 第一次出现的位置，找不到返回 0。</li>
</ul>
<p>后面整章都在解决最后一个问题。先记住一个数：如果主串长 n、模式串长 m，朴素做法最坏要比较 <code>m × (n − m + 1)</code> 次——这就是 KMP 要打败的东西。</p>
`,
    },
    {
      type: 'lab',
      id: 'naive',
    },
    {
      type: 'section',
      id: 's2',
      title: '朴素匹配：每次失配都把主串指针拨回去重来',
      html: `
<p>朴素（BF，Brute Force）算法的逻辑很直白：把模式串对齐到主串的第 0 位，逐位比较；一旦失配，主串指针退回本次比较的起点后一位，模式串指针归零，重新对齐再比。</p>
<pre><code>for (i = 0; i &lt;= n - m; i++)        // 枚举对齐位置
    for (j = 0; j &lt; m; j++)         // 逐位比较
        if (S[i + j] != P[j]) break;
    if (j == m) return i;           // 全部匹配
return -1;</code></pre>
<p>问题出在<strong>回退</strong>：主串里已经比较过的字符，下一轮又要重新比一遍。最坏情况是主串 <code>aaaa...ab</code>、模式串 <code>aaab</code>，每一轮都要比到最后一个字符才发现不对，于是复杂度是 <code>O(n·m)</code>。</p>
<div class="callout warn"><b>易错：</b>朴素匹配的「最坏比较次数」是 <code>m·(n−m+1)</code>，不是 <code>m·n</code>。对齐位置只有 <code>n−m+1</code> 个，这个细节 408 选择题会抠。</div>
<h3>能不能不回退？</h3>
<p>关键观察：失配之前，主串和模式串的那一段是<strong>完全一样</strong>的。也就是说，模式串自己已经「告诉」了我们那一段内容长什么样。既然如此，主串指针根本不需要退——只要把模式串往后挪到一个「已经匹配过的部分还能继续用」的位置就行。这个位置，就是 next 数组。</p>
`,
    },
    {
      type: 'lab',
      id: 'kmp',
    },
    {
      type: 'section',
      id: 's3',
      title: 'KMP 的核心：失配后模式串该挪到哪',
      html: `
<p>设定：主串指针 <code>i</code> 指向当前比较位，模式串指针 <code>j</code>。当 <code>S[i] ≠ P[j]</code> 失配时，我们已经知道 <code>S[i−j .. i−1] == P[0 .. j−1]</code>。</p>
<p>现在要找一个新的 <code>j'</code>，使得 <code>P[0 .. j'−1]</code> 恰好等于 <code>S[i−j' .. i−1]</code>，这样 <code>i</code> 不用动就能接着比。而 <code>S[i−j' .. i−1]</code> 又等于 <code>P[j−j' .. j−1]</code>（因为这段本来就和模式串相同）。于是问题变成：</p>
<div class="callout"><b>找最长的 j'：</b>使 <code>P[0 .. j'−1] == P[j−j' .. j−1]</code>——也就是 <strong>P[0..j−1] 的最长公共前后缀</strong>（真前缀与真后缀相等且最长）。这个长度就是新的 <code>j'</code>，记作 <code>next[j]</code>。</div>
<p>一句话：<strong>next[j] 的含义是「失配在位置 j 时，模式串应该跳到下标几继续比较」</strong>。它只跟模式串自己有关，跟主串无关，所以可以预处理一次、反复使用。</p>
<h3>两种下标约定，考场上要看清</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>约定</th><th>定义</th><th>next[第一个字符]</th><th>常见出处</th></tr></thead>
    <tbody>
      <tr><td>0-based 前缀函数 <code>pi</code></td><td><code>pi[i]</code> = P[0..i] 的最长公共前后缀长度</td><td><code>pi[0] = 0</code></td><td>LeetCode、竞赛、几乎所有现代实现</td></tr>
      <tr><td>408 教材式 <code>next</code></td><td><code>next[j]</code> = 失配于第 j 个字符（从 1 数）时跳到的位置</td><td><code>next[1] = 0</code></td><td>王道《数据结构》、严蔚敏教材</td></tr>
    </tbody>
  </table>
</div>
<p>两者只差一个「右移 + 加 1」：<code>next[j+1] = pi[j] + 1</code>。做题时先在心里算出 pi，再平移，比硬背规则可靠得多。</p>
<div class="callout exam"><b>408 手算流程（next）：</b>①<code>next[1] = 0</code>；②对第 j 个字符，看它前面那段 <code>P[1..j−1]</code> 的最长公共前后缀长度 k；③<code>next[j] = k + 1</code>。注意是「前面那段」，不含当前位置的字符。</div>
`,
    },
    {
      type: 'lab',
      id: 'next',
    },
    {
      type: 'section',
      id: 's4',
      title: 'nextval：把「跳了还是同一个字符」的多余跳转压掉',
      html: `
<p>next 数组有个瑕疵。假设模式串是 <code>aaaab</code>，失配时 next 让 j 从 5 跳到 4，可 <code>P[4]</code> 还是 <code>'a'</code>，跟刚才失配的那个字符一模一样，必然再失配一次，白跳。</p>
<p>nextval 的修正规则：<strong>如果跳过去之后的字符和当前字符相同，就继续往前跳，直到不同为止</strong>。写成递推：</p>
<pre><code>nextval[1] = 0;
for (j = 2; j &lt;= m; j++)
    if (P[j] == P[next[j]]) nextval[j] = nextval[next[j]];
    else                    nextval[j] = next[j];</code></pre>
<div class="table-wrap">
  <table>
    <thead><tr><th>模式串</th><th>next（1-based）</th><th>nextval</th><th>省掉的比较</th></tr></thead>
    <tbody>
      <tr><td><code>ababaa</code></td><td>0 1 1 2 3 4</td><td>0 1 0 1 0 4</td><td>失配于第 3/5 位时不再原地打转</td></tr>
      <tr><td><code>aaaab</code></td><td>0 1 2 3 4</td><td>0 0 0 0 4</td><td>连跳三次压成一次</td></tr>
    </tbody>
  </table>
</div>
<div class="callout warn"><b>最容易错的一步：</b>比较的是 <code>P[j]</code> 与 <code>P[next[j]]</code>——<strong>当前位置字符</strong>与<strong>跳转目标位置的字符</strong>。不是与 <code>P[j−1]</code> 比，也不是与前缀长度比。手算时把两行写出来逐格对，最稳。</div>
<h3>复杂度：为什么是 O(n+m) 而不是 O(n·m)</h3>
<ul>
  <li><strong>求 next / nextval</strong>：扫一遍模式串，<code>O(m)</code>，额外空间 <code>O(m)</code>。</li>
  <li><strong>匹配</strong>：主串指针 <code>i</code> 只增不减，最多走 n 步；<code>j</code> 的回退总次数也被 <code>i</code> 的推进「预付」了（均摊分析），合计 <code>O(n)</code>。总时间 <code>O(n+m)</code>。</li>
</ul>
<div class="callout"><b>面试里怎么讲：</b>「KMP 用 O(m) 的预处理，换掉了朴素算法里主串指针的回退。i 单调不减是关键——每次 j 回退消耗的潜力，都是之前 i 前进时积累的，所以均摊 O(n)。」这句话说出来，比背代码有说服力。</div>
`,
    },
    {
      type: 'section',
      id: 's5',
      title: '工程里它在哪：为什么 grep 不用 KMP',
      html: `
<p>KMP 是教科书级的漂亮算法，但真实工程里用得比你想的少：</p>
<ul>
  <li><strong>语言内置的 <code>indexOf</code> / <code>find</code></strong>：短串多用朴素或 BM（Boyer-Moore）的简化版，长串才会切到更复杂的多模式算法。</li>
  <li><strong><code>grep</code> / <code>ripgrep</code></strong>：单模式用 BM 或 Two-Way，多模式（<code>grep -E</code>）用 Aho-Corasick——KMP 只能处理一个模式串，多模式要把 next 的思想推广成自动机。</li>
  <li><strong>KMP 真正的价值</strong>：它把「最长公共前后缀」这个概念讲透了。这个思想后面反复出现——字符串周期（LeetCode 459 重复子串）、回文前缀、AC 自动机的 fail 指针、甚至 Z 函数，都是它的亲戚。</li>
</ul>
<div class="callout exam"><b>本章小结：</b>408 只需要你做到三件事——能手算 next、能手算 nextval、能说清失配时指针怎么动。把右边三个动画各拖两遍，再回头做一遍真题，这块就稳了。</div>
`,
    },
  ],
  labs: {
    naive: {
      id: 'naive',
      title: '朴素匹配：一次失配，主串退回重来',
      desc: '把模式串逐位对齐到主串，观察每次失配后主串指针是怎么被拨回去的。',
      inputs: [
        { key: 'text', label: '主串 S', type: 'text', value: 'ababcabcacbab', wide: true },
        { key: 'pat', label: '模式串 P', type: 'text', value: 'abcac', wide: false },
      ],
      randomize: () => {
        const pool = 'abc';
        const gen = (len) => Array.from({ length: len }, () => pool[Math.floor(Math.random() * pool.length)]).join('');
        return { text: gen(13), pat: gen(4) };
      },
      build: ({ text, pat }) => {
        const hay = clean(text).slice(0, 13) || 'ababcabcacbab';
        const needle = clean(pat).slice(0, 5) || 'abcac';
        const n = hay.length;
        const m = needle.length;
        const frames = [];
        let compares = 0;
        let offset = 0;
        let matched = false;

        const draw = (caption, cur, o = {}) => {
          const hayRow = arrayRow(hay.split(''), {
            y: 176,
            w: 42,
            h: 42,
            gap: 5,
            indexLabels: true,
            states: hay.split('').map((_, i) => {
              if (o.foundAt !== undefined) return i >= o.foundAt && i < o.foundAt + m ? 'found' : 'idle';
              if (i >= offset && i < offset + (cur || 0)) return 'done';
              if (i === offset + (cur || 0)) return 'compare';
              return 'idle';
            }),
          });
          const needleX = hayRow.cellX(offset);
          const patRow = arrayRow(needle.split(''), {
            y: 306,
            w: 42,
            h: 42,
            gap: 5,
            x: needleX,
            indexLabels: false,
            states: needle
              .split('')
              .map((_, j) => (o.patState ? o.patState[j] : j < (cur || 0) ? 'done' : 'idle')),
          });
          const els = [
            ...stageTitle('朴素匹配 · Brute Force', `S 长 ${n}，P 长 ${m}，当前对齐在 S[${offset}]`),
            T(36, 132, '主串 S', { size: 11, color: 'muted', mono: true }),
            T(36, 262, '模式串 P', { size: 11, color: 'muted', mono: true }),
            ...hayRow.els,
            ...patRow.els,
            pointer(hayRow.centerX(Math.min(n - 1, offset + (cur || 0))), 158, 'i'),
            pointer(patRow.centerX(Math.min(m - 1, cur || 0)), 288, 'j'),
            tag(36, 404, `对齐 ${offset + 1}/${Math.max(1, n - m + 1)}`, { color: 'cyan', size: 11 }),
            tag(168, 404, `比较 ${compares} 次`, { color: 'amber', size: 11 }),
            T(300, 404, o.note || '失配后 i 退回对齐起点后一位，j 归零', { size: 11, color: 'muted' }),
          ];
          if (matched) els.push(tag(560, 404, `匹配成功 @ ${offset}`, { color: 'green', size: 11 }));
          return frame(caption, els, {
            stats: { 对齐: `${offset}/${Math.max(1, n - m + 1)}`, 比较: compares, 状态: matched ? '已找到' : '未找到' },
            codeLine: o.codeLine || 2,
          });
        };

        frames.push(
          draw('把模式串对齐到主串第 0 位，准备逐位比较。朴素算法每次都从对齐位置开始扫。', 0, {
            patState: needle.split('').map(() => 'idle'),
            note: 'i 指向主串，j 指向模式串，两者同时右移',
            codeLine: 1,
          })
        );

        for (offset = 0; offset <= n - m; offset += 1) {
          let j = 0;
          const patState = needle.split('').map(() => 'idle');
          while (j < m && hay[offset + j] === needle[j]) {
            compares += 1;
            patState[j] = 'done';
            j += 1;
            if (j < m && hay[offset + j] !== needle[j]) break;
          }
          if (j < m) {
            compares += 1;
            patState[j] = 'compare';
          }
          if (j === m) {
            matched = true;
            frames.push(
              draw(`对齐在 ${offset}：${m} 位全部相同，匹配成功，返回位置 ${offset}。`, m, {
                patState: needle.split('').map(() => 'found'),
                foundAt: offset,
                codeLine: 4,
                note: 'j 走到 m 说明整段相等',
              })
            );
            break;
          }
          frames.push(
            draw(
              `对齐在 ${offset}：比较到第 ${j} 位时 S[${offset + j}]=${hay[offset + j]} ≠ P[${j}]=${needle[j]}，失配。`,
              j,
              { patState, codeLine: 3, note: `i 退回 ${offset + 1}，j 归零，从头再比` }
            )
          );
        }

        if (!matched) {
          frames.push(
            draw(`所有 ${n - m + 1} 个对齐位置都试过，没有匹配，返回 0。总比较 ${compares} 次。`, m, {
              patState: needle.split('').map(() => 'idle'),
              codeLine: 5,
              note: '最坏情况就是这种「每轮都比到最后才失配」',
            })
          );
        }
        return frames;
      },
      code: `def brute_force(text, pat):
    n, m = len(text), len(pat)
    for i in range(n - m + 1):        # 枚举所有对齐位置
        j = 0
        while j < m and text[i + j] == pat[j]:
            j += 1
        if j == m:                    # 整段都比完了
            return i
    return -1                         # 找不到

# 最坏情况：text = 'aaaa...ab', pat = 'aaab'
# 每轮都要比到最后一位才失配 -> m * (n - m + 1) 次比较`,
      note: '注意 while 的条件：j < m 必须在前面，否则 text[i+j] 会越界。这个短路顺序是面试白板上的高频翻车点。',
    },
    kmp: {
      id: 'kmp',
      title: 'KMP 匹配：主串指针永不回退',
      desc: '同一个失配场景，看 KMP 怎么靠 next 数组把模式串整体右移，而不是让主串退回去。',
      inputs: [
        { key: 'text', label: '主串 S', type: 'text', value: 'ababcabcacbab', wide: true },
        { key: 'pat', label: '模式串 P', type: 'text', value: 'abcac', wide: false },
      ],
      randomize: () => {
        const pool = 'ab';
        const gen = (len) => Array.from({ length: len }, () => pool[Math.floor(Math.random() * pool.length)]).join('');
        return { text: gen(12), pat: gen(5) };
      },
      build: ({ text, pat }) => {
        const hay = clean(text).slice(0, 13) || 'ababcabcacbab';
        const needle = clean(pat).slice(0, 5) || 'abcac';
        const pi = computePi(needle);
        const next = computeNext(needle);
        const frames = [];
        let compares = 0;
        let falls = 0;

        const draw = (caption, { i = 0, j = 0, offset = 0, doneTo = 0, mismatch = -1, found = false, note, codeLine }) => {
          const hayRow = arrayRow(hay.split(''), {
            y: 168,
            w: 42,
            h: 42,
            gap: 5,
            indexLabels: true,
            states: hay.split('').map((_, idx) => {
              if (found) return idx >= offset && idx < offset + needle.length ? 'found' : 'idle';
              if (idx < offset) return 'done';
              if (idx < offset + doneTo) return 'done';
              if (idx === i) return 'compare';
              return 'idle';
            }),
          });
          const patRow = arrayRow(needle.split(''), {
            y: 292,
            w: 42,
            h: 42,
            gap: 5,
            x: hayRow.cellX(offset),
            indexLabels: false,
            states: needle
              .split('')
              .map((_, k) => (found ? 'found' : k === mismatch ? 'compare' : k < doneTo ? 'done' : 'idle')),
          });
          const els = [
            ...stageTitle('KMP · 主串指针 i 只前进', `已比较 ${compares} 次，j 回退 ${falls} 次，模式串当前对齐 S[${offset}]`),
            T(36, 124, '主串 S', { size: 11, color: 'muted', mono: true }),
            T(36, 248, '模式串 P', { size: 11, color: 'muted', mono: true }),
            ...hayRow.els,
            ...patRow.els,
            pointer(hayRow.centerX(Math.min(hay.length - 1, i)), 150, 'i'),
            pointer(patRow.centerX(Math.min(needle.length - 1, j)), 274, 'j'),
            tag(36, 392, `next: ${next.join(' ')}`, { color: 'violet', size: 11 }),
            tag(36, 416, `pi:   ${pi.join(' ')}`, { color: 'cyan', size: 11 }),
            T(36, 444, note || '失配时 j = next[j]（0-based 用 pi[j-1]），i 不动', { size: 11, color: 'muted' }),
          ];
          if (found) els.push(tag(hayRow.centerX(offset) - 20, 130, 'MATCH', { color: 'green', size: 11 }));
          return frame(caption, els, {
            stats: { 比较: compares, 回退: falls, 对齐: offset, 结果: found ? '命中' : '搜索中' },
            codeLine: codeLine || 1,
          });
        };

        frames.push(
          draw('预处理出 next 数组后，主串指针 i 从头开始，模式串对齐到 0 位。', {
            i: 0,
            j: 0,
            offset: 0,
            note: 'next 只跟模式串有关，主串再长也只需算一次',
            codeLine: 1,
          })
        );

        let i = 0;
        let j = 0;
        let offset = 0;
        let found = false;
        while (i < hay.length) {
          if (hay[i] === needle[j]) {
            compares += 1;
            j += 1;
            i += 1;
            frames.push(
              draw(`S[${i - 1}]=${hay[i - 1]} 与 P[${j - 1}]=${needle[j - 1]} 相同，i 和 j 一起右移。`, {
                i: Math.min(i, hay.length - 1),
                j: Math.min(j, needle.length - 1),
                offset,
                doneTo: j,
                codeLine: 3,
                note: j === needle.length ? 'j 到头了 —— 匹配成功' : '继续比较下一位',
              })
            );
            if (j === needle.length) {
              found = true;
              frames.push(
                draw(`j 走到 ${needle.length}，匹配成功，起始位置 ${offset}。总比较 ${compares} 次。`, {
                  i: i - 1,
                  j: j - 1,
                  offset,
                  doneTo: needle.length,
                  found: true,
                  codeLine: 3,
                  note: '朴素算法在同一主串上要比较 20+ 次',
                })
              );
              break;
            }
          } else {
            compares += 1;
            if (j === 0) {
              i += 1;
              frames.push(
                draw(`S[${i - 1}] 与 P[0] 就不同，且 j 已经在 0，只能让主串右移一位。`, {
                  i: Math.min(i, hay.length - 1),
                  j: 0,
                  offset: i,
                  mismatch: 0,
                  codeLine: 4,
                  note: 'j=0 时 next 已经跳无可跳',
                })
              );
              offset = i;
            } else {
              const jump = pi[j - 1]; // 0-based：new j
              falls += 1;
              frames.push(
                draw(`S[${i}]=${hay[i]} 与 P[${j}]=${needle[j]} 失配：已匹配的 P[0..${j - 1}] 最长公共前后缀长 ${jump}，j 从 ${j} 跳到 ${jump}，i 原地不动。`, {
                  i,
                  j,
                  offset,
                  doneTo: j,
                  mismatch: j,
                  codeLine: 5,
                  note: `这一段的前后缀都是 "${needle.slice(0, jump)}"，可以直接复用`,
                })
              );
              offset += j - jump;
              j = jump;
            }
          }
        }

        if (!found) {
          frames.push(
            draw(`主串扫描结束，没有找到模式串。共比较 ${compares} 次。`, {
              i: hay.length - 1,
              j: 0,
              offset,
              codeLine: 6,
              note: 'i 全程只前进，一次都没回退',
            })
          );
        }
        return frames;
      },
      code: `def build_pi(p):
    """pi[i] = p[0..i] 的最长公共前后缀长度（0-based）"""
    m = len(p)
    pi = [0] * m
    k = 0
    for i in range(1, m):
        while k > 0 and p[i] != p[k]:
            k = pi[k - 1]           # 跳回次长前后缀
        if p[i] == p[k]:
            k += 1
        pi[i] = k
    return pi


def kmp(text, pat):
    if not pat:
        return 0
    pi = build_pi(pat)
    j = 0                           # 模式串指针
    for i in range(len(text)):      # 主串指针只前进
        while j > 0 and text[i] != pat[j]:
            j = pi[j - 1]           # 失配：j 回退，i 不动
        if text[i] == pat[j]:
            j += 1
        if j == len(pat):
            return i - j + 1        # 匹配成功
    return -1`,
      note: '这段是 0-based 版本，回退用 pi[j-1]。考试写 1-based 的 next 版本时，回退改成 j = next[j]，答案一样。',
    },
    next: {
      id: 'next',
      title: 'next / nextval 数组：一格一格算出来',
      desc: '左侧是模式串，下面逐行填 pi、next（408 版）和 nextval，看清楚每一步在比哪两个字符。',
      inputs: [
        { key: 'pat', label: '模式串 P', type: 'text', value: 'ababaa', wide: true },
      ],
      randomize: () => {
        const pool = 'ab';
        return { pat: Array.from({ length: 5 + Math.floor(Math.random() * 3) }, () => pool[Math.floor(Math.random() * pool.length)]).join('') };
      },
      build: ({ pat }) => {
        const p = clean(pat).slice(0, 8) || 'ababaa';
        const m = p.length;
        const pi = computePi(p);
        const next = computeNext(p);
        const nextval = computeNextval(p);
        const frames = [];

        const rowAt = (y) => arrayRow(p.split(''), { y, w: 46, h: 42, gap: 6, indexLabels: y === 148 });

        const draw = (caption, { i = 0, k = 0, filled = 0, cmp = -1, note, codeLine }) => {
          const rowP = arrayRow(p.split(''), {
            y: 148,
            w: 46,
            h: 42,
            gap: 6,
            indexLabels: true,
            states: p
              .split('')
              .map((_, idx) => (idx === i ? 'compare' : idx === k && cmp !== -1 ? 'pivot' : idx < filled ? 'done' : 'idle')),
          });
          const els = [
            ...stageTitle('next 数组生成', `P = ${p}，长度 ${m}。比较 P[i] 与 P[k]，k 就是当前最长公共前后缀长度`),
            T(36, 104, '模式串 P', { size: 11, color: 'muted', mono: true }),
            ...rowP.els,
            pointer(rowP.centerX(Math.min(m - 1, i)), i === k ? 118 : 130, 'i'),
            pointer(rowP.centerX(Math.min(m - 1, k)), i === k ? 118 : 112, 'k'),
            bracket(rowP.cellX(0) - 2, rowP.cellX(Math.max(0, k - 1)) + 46 + 2, 214, k ? `前缀 "${p.slice(0, k)}"` : '无前缀', 'cyan'),
            bracket(
              rowP.cellX(Math.max(0, i - k)) - 2,
              rowP.cellX(i - 1) + 46 + 2,
              214,
              k ? `后缀 "${p.slice(i - k, i)}"` : '无后缀',
              'violet'
            ),
            T(36, 258, 'pi[i]  (0-based 最长公共前后缀)', { size: 10.5, color: 'cyan', mono: true }),
            ...arrayRow(pi.map((v, idx) => (idx <= filled - 1 ? v : '·')), { y: 272, w: 46, h: 34, gap: 6, indexLabels: false }).els,
            T(36, 344, 'next  (408 版，下标从 1，next[1]=0)', { size: 10.5, color: 'violet', mono: true }),
            ...arrayRow(next.map((v, idx) => (idx <= filled - 1 ? v : '·')), { y: 358, w: 46, h: 34, gap: 6, indexLabels: false }).els,
            T(36, 430, 'nextval  (压掉无效跳转)', { size: 10.5, color: 'amber', mono: true }),
            ...arrayRow(nextval.map((v, idx) => (idx <= filled - 1 ? v : '·')), { y: 444, w: 46, h: 34, gap: 6, indexLabels: false }).els,
            T(36, 486, note || 'pi 右移一位再加 1 就是 next', { size: 11, color: 'muted' }),
          ];
          return frame(caption, els, { stats: { i, k, 已填: filled, 当前字符: p[i] || '—' }, codeLine: codeLine || 1 });
        };

        frames.push(
          draw('先固定两个基准：pi[0]=0、next[1]=0。i 从 1 开始，k 记录当前最长公共前后缀长度。', {
            i: 0,
            k: 0,
            filled: 1,
            codeLine: 1,
            note: '第一个字符没有真前缀，所以恒为 0',
          })
        );

        let k = 0;
        for (let i = 1; i < m; i += 1) {
          while (k > 0 && p[i] !== p[k]) {
            const old = k;
            k = pi[k - 1];
            frames.push(
              draw(`P[${i}]=${p[i]} ≠ P[${k}]=${p[old]}，失配：k 从 ${old} 回退到 ${k}（用 pi[k-1] 找次长前后缀）。`, {
                i,
                k,
                filled: i,
                cmp: 1,
                codeLine: 3,
                note: '这一步和 KMP 匹配时的回退是同一个动作',
              })
            );
          }
          if (p[i] === p[k]) {
            k += 1;
            frames.push(
              draw(`P[${i}]=${p[i]} 与 P[${k - 1}]=${p[k - 1]} 相同，公共前后缀长度加到 ${k}。`, {
                i,
                k,
                filled: i + 1,
                cmp: 1,
                codeLine: 4,
                note: `前缀 "${p.slice(0, k)}" 与后缀 "${p.slice(i - k + 1, i + 1)}" 相等`,
              })
            );
          } else {
            frames.push(
              draw(`P[${i}]=${p[i]} 与 P[${k}]=${p[k]} 不同且 k 已为 0，这一位的最长公共前后缀长度为 0。`, {
                i,
                k: 0,
                filled: i + 1,
                cmp: 1,
                codeLine: 5,
              })
            );
          }
          pi[i] = k;
        }

        frames.push(
          draw(`算完了：pi 右移一位加 1 得到 next，再按「跳过去字符相同就继续跳」得到 nextval。`, {
            i: m - 1,
            k: 0,
            filled: m,
            codeLine: 7,
            note: `next  = ${next.join(' ')}  |  nextval = ${nextval.join(' ')}`,
          })
        );
        return frames;
      },
      code: `def build_pi_next_nextval(p):
    m = len(p)
    pi = [0] * m
    k = 0
    for i in range(1, m):
        while k > 0 and p[i] != p[k]:
            k = pi[k - 1]
        if p[i] == p[k]:
            k += 1
        pi[i] = k

    # 408 版 next：下标从 1 开始，next[1] = 0
    # next[j+1] = pi[j] + 1
    nxt = [0] * m
    for j in range(1, m):
        nxt[j] = pi[j - 1] + 1

    # nextval：跳过去的字符若和当前相同，就继续往前跳
    nxtval = [0] * m
    for j in range(1, m):
        k = nxt[j] - 1                 # 注意转成 0-based 下标
        if k >= 0 and p[j] == p[k]:
            nxtval[j] = nxtval[k]
        else:
            nxtval[j] = nxt[j]
    return pi, nxt, nxtval


print(build_pi_next_nextval('ababaa'))
# pi     [0, 0, 1, 2, 3, 1]
# next   [0, 1, 1, 2, 3, 4]
# nextval[0, 1, 0, 1, 0, 4]`,
      note: '考场手算建议按这个顺序：先写 pi（最长公共前后缀），再平移出 next，最后用「同则再跳」出 nextval。三步都比死记规则稳。',
    },
  },
  codes: [
    {
      name: 'Python · KMP',
      lang: 'py',
      code: `def build_pi(p):
    m = len(p)
    pi = [0] * m
    k = 0
    for i in range(1, m):
        while k > 0 and p[i] != p[k]:
            k = pi[k - 1]
        if p[i] == p[k]:
            k += 1
        pi[i] = k
    return pi


def kmp(text, pat):
    if not pat:
        return 0
    pi = build_pi(pat)
    j = 0
    for i, ch in enumerate(text):
        while j > 0 and ch != pat[j]:
            j = pi[j - 1]
        if ch == pat[j]:
            j += 1
        if j == len(pat):
            return i - j + 1
    return -1


def build_nextval(p):
    pi = build_pi(p)
    nxt = [0] * len(p)
    for j in range(1, len(p)):
        nxt[j] = pi[j - 1] + 1
    nxtval = [0] * len(p)
    for j in range(1, len(p)):
        k = nxt[j] - 1
        nxtval[j] = nxtval[k] if k >= 0 and p[j] == p[k] else nxt[j]
    return nxt, nxtval`,
    },
    {
      name: 'C · 408 答题风格',
      lang: 'c',
      code: `/* 408 答题规范：下标从 1 开始，P[0] 可存长度或不用 */
void get_next(char P[], int next[], int m) {
    int i = 1, j = 0;               /* next[1] = 0 */
    next[1] = 0;
    while (i < m) {
        if (j == 0 || P[i] == P[j]) {
            i++; j++;
            next[i] = j;            /* next[i+1] = j+1 */
        } else {
            j = next[j];            /* 失配：j 回退，i 不动 */
        }
    }
}

void get_nextval(char P[], int nextval[], int m) {
    int i = 1, j = 0;
    nextval[1] = 0;
    while (i < m) {
        if (j == 0 || P[i] == P[j]) {
            i++; j++;
            if (P[i] != P[j]) nextval[i] = j;     /* 跳过去后字符不同 */
            else              nextval[i] = nextval[j]; /* 相同则继续往前跳 */
        } else {
            j = nextval[j];
        }
    }
}

int index_kmp(char S[], int n, char P[], int m, int next[]) {
    int i = 1, j = 1;
    while (i <= n && j <= m) {
        if (j == 0 || S[i] == P[j]) { i++; j++; }
        else j = next[j];           /* 主串指针 i 永不回退 */
    }
    if (j > m) return i - m;        /* 匹配成功，返回起始位置 */
    return 0;                       /* 失败返回 0 */
}
/* 复杂度：求 next O(m)，匹配 O(n+m)，空间 O(m) */`,
    },
  ],
  complexity: {
    title: '朴素匹配 vs KMP：时间花在哪一目了然。',
    rows: [
      ['朴素匹配（最坏）', 'O(n·m)', 'O(n·m)', 'O(1)', '每轮失配都把 i 拨回去'],
      ['朴素匹配（最好）', 'O(m)', 'O(n·m)', 'O(1)', '第一个对齐位置就命中'],
      ['KMP 匹配', 'O(n+m)', 'O(n+m)', 'O(m)', 'i 单调前进，j 均摊回退'],
      ['求 next', 'O(m)', 'O(m)', 'O(m)', '只扫一遍模式串'],
      ['求 nextval', 'O(m)', 'O(m)', 'O(m)', '在 next 基础上加判断'],
    ],
  },
  exam: {
    points: [
      '串的三种存储结构：定长顺序、堆分配、块链，以及块链「存储密度低」的特点',
      '朴素匹配最坏比较次数 <code>m(n−m+1)</code>，时间复杂度 <code>O(n·m)</code>',
      'next 数组的含义与手算：<code>next[1]=0</code>，<code>next[j]</code> = 前一段最长公共前后缀长度 + 1',
      'nextval 递推：<code>P[j] == P[next[j]]</code> 时继承 <code>nextval[next[j]]</code>，否则用 <code>next[j]</code>',
      'KMP 失配时主串指针 <code>i</code> 不回退，只回退模式串指针 <code>j</code>',
      'KMP 时间 <code>O(n+m)</code>、空间 <code>O(m)</code>',
    ],
    pitfalls: [
      'next 与 nextval 的下标基准容易混：教材从 1 开始且 <code>next[1]=0</code>，LeetCode 代码从 0 开始且 <code>pi[0]=0</code>，差一次右移',
      '手算 next 时用的是「当前位置之前那段」的最长公共前后缀，<strong>不含当前字符</strong>',
      'nextval 比较的是 <code>P[j]</code> 与 <code>P[next[j]]</code>，不是与 <code>P[j−1]</code> 比',
      '模式串长度大于主串时直接返回 0，不要进循环',
      '「空串」长度为 0，「空格串」长度不为 0，两者不能混',
    ],
  },
  interview: {
    points: [
      '能一句话讲清 next 的物理含义（最长公共前后缀），比背代码加分',
      '被问「为什么是 O(n+m)」要会均摊论证：i 单调不减，j 的回退总量被 i 的前进预付',
      '字符串题在面试里更常考「用 KMP 思想解周期/回文」，比如重复子串、最短回文串',
      '工程追问：为什么 grep 用 BM/Aho-Corasick 而不是 KMP（多模式与实战常数）',
      '能说出 KMP 的 fail 指针是 AC 自动机的前身，属于加分回答',
    ],
    problems: [
      { name: '28. 找出字符串中第一个匹配项的下标', url: 'https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/', diff: 'easy' },
      { name: '459. 重复的子字符串', url: 'https://leetcode.cn/problems/repeated-substring-pattern/', diff: 'easy' },
      { name: '214. 最短回文串', url: 'https://leetcode.cn/problems/shortest-palindrome/', diff: 'hard' },
      { name: '1392. 最长快乐前缀', url: 'https://leetcode.cn/problems/longest-happy-prefix/', diff: 'hard' },
    ],
  },
  resources: pick('hello', 'oi', 'leetcode150', 'zju'),
  quiz: [
    {
      q: '串的块链存储中，若每个结点存 4 个字符、指针占 4 字节，则存储密度约为？',
      options: ['25%', '50%', '80%', '100%'],
      answer: 1,
      type: 'concept',
      explain: '存储密度 = 数据本身占用 / 结点总占用 = 4 / (4 + 4) = 50%。块链存储的代价就是指针开销，密度低于顺序存储。',
    },
    {
      q: '主串长度 n、模式串长度 m 时，朴素匹配算法最坏情况下的比较次数是？',
      options: ['n·m', 'm(n−m+1)', 'n(n−m+1)', '(n−m+1)'],
      answer: 1,
      type: 'trace',
      explain: '对齐位置只有 n−m+1 个，每个位置最坏比较 m 次，所以是 m(n−m+1)。注意不是 n·m。',
    },
    {
      q: '模式串 P = "ababaa"，按 408 教材约定（下标从 1，next[1]=0）求 next 数组，结果是？',
      options: ['0 1 1 2 3 4', '0 1 2 3 4 5', '0 1 1 2 3 1', '0 0 1 2 3 4'],
      answer: 0,
      type: 'trace',
      explain: '先求 pi（最长公共前后缀）= [0,0,1,2,3,1]，右移一位加 1 得 next = [0,1,1,2,3,4]。第三个选项是漏了「加 1」的错误答案。',
    },
    {
      q: '同一个模式串 "ababaa" 的 nextval 数组是？',
      options: ['0 1 0 1 0 4', '0 1 2 3 4 5', '0 0 0 0 0 4', '0 1 1 2 3 4'],
      answer: 0,
      type: 'trace',
      explain: 'nextval[1]=0；j=3 时 P[3]="a" 与 P[next[3]]=P[1]="a" 相同，故继承 nextval[1]=0；j=5 同理继承 nextval[3]=0；j=6 时 P[6]="a" 与 P[next[6]]=P[4]="b" 不同，保留 next[6]=4。结果 0 1 0 1 0 4。',
    },
    {
      q: '模式串 "aaaab" 的 nextval 数组是？',
      options: ['0 1 2 3 4', '0 0 0 0 4', '0 1 1 1 4', '0 0 1 2 4'],
      answer: 1,
      type: 'trace',
      explain: 'next = [0,1,2,3,4]。前四位字符都是 a，跳过去还是 a，于是层层继承 nextval[1]=0，只剩最后一位 b 保留 4。这正是 nextval 省掉多余比较的地方。',
    },
    {
      q: 'KMP 算法中，当 S[i] ≠ P[j] 且 j > 0 时，指针如何移动？',
      options: [
        'i 加 1，j 归零',
        'i 回退到本次对齐起点后一位，j 归零',
        'i 不动，j 回退到 next[j]',
        'i 和 j 同时回退一位',
      ],
      answer: 2,
      type: 'concept',
      explain: 'KMP 的核心就是主串指针 i 永不回退，只把模式串指针 j 跳到 next[j]。这也是它比朴素匹配快的原因。',
    },
    {
      q: 'KMP 算法的时间复杂度与空间复杂度分别是？',
      options: ['O(n·m)、O(1)', 'O(n+m)、O(m)', 'O(n+m)、O(1)', 'O(n·log m)、O(m)'],
      answer: 1,
      type: 'concept',
      explain: '预处理 next 数组 O(m) 时间与 O(m) 空间，匹配过程 O(n) 均摊，合计 O(n+m) 时间、O(m) 空间。nextval 不改变量级。',
    },
    {
      q: 'next[j] 的定义，最准确的描述是？',
      options: [
        'P[0..j−1] 中与主串相同的最长前缀长度',
        'P[0..j] 的最长公共前后缀长度',
        '失配在位置 j 时，模式串应跳到继续比较的位置',
        '模式串在位置 j 之前出现过的次数',
      ],
      answer: 2,
      type: 'concept',
      explain: 'next[j] 是「跳转目标」：失配于 j 时跳到 next[j] 继续比。数学上它等于 P[0..j−1] 的最长公共前后缀长度 + 1（1-based），但定义的本质是跳转位置。选项 B 混淆了 pi 与 next 的区间。',
    },
    {
      q: '若模式串长度 m 大于主串长度 n，KMP 的正确行为是？',
      options: ['返回 0，不进入比较循环', '仍然可以从主串中截取子串匹配', '报错', '返回 n−m'],
      answer: 0,
      type: 'code',
      explain: 'm > n 时不可能匹配，直接返回 0（找不到）。注意 408 约定返回值 0 表示失败，不是返回 −1。',
    },
    {
      q: '为什么说 next 数组「只与模式串有关」？',
      options: [
        '因为它只记录模式串的字符个数',
        '因为它只用到模式串自身的前后缀相等关系，与主串内容无关',
        '因为主串长度总是大于模式串',
        '因为 next 数组由编译器生成',
      ],
      answer: 1,
      type: 'concept',
      explain: 'next 的推导只依赖 P 内部「真前缀与真后缀相等」的结构，所以同一模式串在主串上可以反复使用同一份 next。',
    },
    {
      q: '在主串 "ababcabcacbab" 中找 "abcac"，朴素匹配第一次成功时的对齐位置是？',
      options: ['4', '5', '6', '7'],
      answer: 1,
      type: 'trace',
      explain: '从 0 开始逐位对齐：0 位 ababc → 失配；1 位 babca → 失配；…到 5 位时 S[5..9]="abcac" 全部相同，返回 5。',
    },
    {
      q: '关于 nextval，下列说法正确的是？',
      options: [
        'nextval 一定比 next 小或相等',
        'nextval 只对全相同字符的模式串有效',
        'nextval 会改变匹配的时间复杂度量级',
        'nextval 需要额外 O(n) 空间',
      ],
      answer: 0,
      type: 'concept',
      explain: 'nextval 只会把「跳过去还是同一个字符」的跳转继续前压，所以数值不会变大（相等或更小）。它不改变 O(n+m)/O(m) 的量级，也不多占空间。',
    },
  ],
};

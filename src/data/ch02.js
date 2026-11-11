import { frame, T, cell, line, arrow, pointer, tag, stageTitle, rect } from '../viz/kit.js';
import { W } from '../viz/engine.js';
import { pick } from './resources.js';
import { parseList } from './parse.js';

/** 链表绘制：links[i] 指向下一个节点下标，-1 表示 null */
function drawList(values, links, opts = {}) {
  const w = 60;
  const h = 44;
  const gap = 46;
  const n = values.length;
  const width = n * w + (n - 1) * gap;
  const startX = opts.x ?? (W - width) / 2;
  const y = opts.y ?? 210;
  const els = [];
  const centerX = (i) => startX + i * (w + gap) + w / 2;
  const nodeRight = (i) => startX + i * (w + gap) + w;

  if (opts.head !== undefined && opts.head >= 0) {
    els.push(pointer(centerX(opts.head), y - 14, 'head', { color: 'cyan' }));
  }

  values.forEach((v, i) => {
    const x = startX + i * (w + gap);
    const state = opts.states?.[i] || 'idle';
    els.push(cell(x, y, v, { w, h, state, size: 15 }));
    els.push(line(x + w - 17, y, x + w - 17, y + h, { color: 'line' }));
    els.push(T(x + w - 8.5, y + h / 2, '•', { size: 16, color: 'muted', align: 'center' }));
  });

  links.forEach((target, i) => {
    const sx = nodeRight(i) + 2;
    const sy = y + h / 2;
    if (target < 0 || target >= n) {
      els.push(T(sx + 22, sy, 'null', { size: 11, color: 'muted', mono: true }));
      els.push(arrow(sx, sy, sx + 15, sy, { color: 'line', width: 1.2 }));
      return;
    }
    const tx = centerX(target);
    const ty = y + h / 2;
    const curve = target > i ? (target === i + 1 ? 0 : -46) : 52;
    els.push(
      arrow(sx, sy, tx + (target > i ? -4 : 4), ty, {
        color: target < i ? 'amber' : 'line',
        width: 1.5,
        curve,
        dashed: opts.dashedLinks?.includes(i),
      })
    );
  });

  if (opts.labels) {
    Object.entries(opts.labels).forEach(([key, info]) => {
      if (info.index >= 0 && info.index < n) {
        els.push(pointer(centerX(info.index), y - 40, info.text, { color: info.color || key }));
      }
    });
  }
  return { els, startX, y, w, h, gap, centerX, endX: startX + width };
}

export default {
  id: 'ch02',
  slug: 'linked-list',
  num: 2,
  title: '链表',
  subtitle: '用指针换取插入删除的自由，以及三件套 / 快慢指针两大基本功',
  level: 2,
  minutes: 75,
  tags: ['408 线性表', '面试高频', '指针'],
  lead:
    '链表把「相邻」从物理位置变成了指针关系：节点可以散落在内存各处，插入删除只需改几个指针，但按下标访问必须从头走。它是理解树、图、LRU 缓存、内存分配的地基，也是 408 算法大题出现频率最高的结构。',
  goals: [
    '说清头指针、头结点、首元结点的区别，能画出带头结点的空表',
    '手写单链表反转，并解释 prev / cur / next 三件套为什么不会断链',
    '用快慢指针找中点、判环、求入环点，能写出结论与推导',
    '比较顺序表与链表，在具体场景里选对结构',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '节点 + 指针：链表的物理结构',
      html: `
<p>单链表的每个节点由两部分组成：<strong>数据域</strong>存值，<strong>指针域</strong>存下一个节点的地址。逻辑上相邻的节点在内存里可以相隔很远，靠指针串起来。</p>
<ul>
  <li><strong>头指针</strong>：指向第一个节点的指针，是访问整条链表的唯一入口，必须有。</li>
  <li><strong>头结点</strong>：一个不存有效数据的附加节点，它的 next 指向首元结点。可有可无。</li>
  <li><strong>首元结点</strong>：真正存第一个元素的节点。</li>
</ul>
<div class="callout"><b>带头结点的好处：</b>插入 / 删除第一个位置时不需要特判头指针，代码统一成「找到前驱、改指针」。408 的算法题大多默认带头结点，答题时先说明你的假设。</div>
<h3>代价与收益</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>操作</th><th>顺序表</th><th>单链表</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>按下标访问</td><td><code>O(1)</code></td><td><code>O(n)</code></td><td>链表必须从头走</td></tr>
      <tr><td>按值查找</td><td><code>O(n)</code></td><td><code>O(n)</code></td><td>都要遍历，链表常数更大</td></tr>
      <tr><td>已知前驱插入</td><td><code>O(n)</code></td><td><code>O(1)</code></td><td>链表只改两个指针</td></tr>
      <tr><td>已知节点删除</td><td><code>O(n)</code></td><td><code>O(1)</code>（给前驱）</td><td>只给当前节点时可用「偷梁换柱」</td></tr>
      <tr><td>额外空间</td><td>可能有预留空闲区</td><td>每节点多一个指针</td><td>链表更灵活，但有指针开销</td></tr>
    </tbody>
  </table>
</div>
<p>注意「已知前驱」这个前提。如果只告诉你「删除值为 x 的节点」，还是要先 O(n) 找到它。面试里说「链表删除是 O(1)」时，要补上前提，否则容易被追问。</p>
<h3>建表的两种写法</h3>
<p><strong>头插法</strong>：每次把新节点插在头结点之后，建出来的链表与输入顺序<em>相反</em>。常用于「逆序」需求，也是反转链表的一种实现。<strong>尾插法</strong>：维护一个尾指针，按输入顺序追加，需要多一个 tail 指针。</p>
<p>408 常考「头插法建表后输出什么」，本质就是问你是否知道它会倒序。</p>
`,
    },
    {
      type: 'lab',
      id: 'reverse',
    },
    {
      type: 'section',
      id: 's2',
      title: '反转链表：三件套为什么有效',
      html: `
<p>反转的核心动作只有一句：<code>cur.next = prev</code>。但在改之前，必须先记住 <code>cur.next</code> 原来指向谁，否则后半条链就丢了。</p>
<pre style="background:var(--panel-hover);border:1px solid var(--line);border-radius:10px;padding:12px 14px;overflow:auto"><code>prev = None
cur = head
while cur:
    nxt = cur.next     # 1. 先保存后继
    cur.next = prev    # 2. 掉头
    prev = cur         # 3. prev 前进
    cur = nxt          # 4. cur 前进
return prev</code></pre>
<p>四步顺序不能交换：先改指针再保存后继，就会断链。</p>
<h3>循环不变式</h3>
<p>每一轮开始时，<code>prev</code> 指向「已经反转好的那一段」的头，<code>cur</code> 指向「尚未处理」的那一段的头。循环结束时 <code>cur</code> 为空，<code>prev</code> 就是新链表的头。</p>
<div class="callout warn"><b>边界：</b>空链表返回 None；只有一个节点时循环体执行一次后 prev 指向它，也正确。这两个情况不需要特判，但要在答题时说明「代码天然覆盖空表」。</div>
<h3>递归写法</h3>
<p>递归到最后一个节点，把它作为新头返回，然后在回溯时让 <code>head.next.next = head</code>、<code>head.next = None</code>。代码短，但空间是 <code>O(n)</code> 的递归栈；面试若要求 O(1) 空间，必须写迭代版。</p>
`,
    },
    {
      type: 'lab',
      id: 'cycle',
    },
    {
      type: 'section',
      id: 's3',
      title: '快慢指针：找中点、判环、求入环点',
      html: `
<p>两个指针同时从头出发，慢的一次走一步，快的一次走两步。这个简单设定能解决三类问题。</p>
<h3>1. 找中点</h3>
<p>快指针走到末尾时，慢指针恰好在中点。若节点数为偶数，慢指针停在「后半段的第一个」或「前半段的最后一个」，取决于快指针的终止条件，写代码时要明确自己要哪一个。</p>
<h3>2. 判断是否有环</h3>
<p>如果有环，快指针一定会在环里追上慢指针；如果无环，快指针先到达 null。复杂度 <code>O(n)</code> 时间、<code>O(1)</code> 空间——比用哈希集合记录访问过的节点更省空间。</p>
<h3>3. 求入环点（结论 + 推导）</h3>
<p>设头到入环点距离为 <code>a</code>，入环点到相遇点距离为 <code>b</code>，环长为 <code>L</code>。相遇时：</p>
<ul>
  <li>慢指针走了 <code>a + b</code>；</li>
  <li>快指针走了 <code>a + b + kL</code>（多绕了 k 圈）；</li>
  <li>快指针速度是慢的两倍，所以 <code>2(a + b) = a + b + kL</code>，化简得 <code>a = kL − b</code>。</li>
</ul>
<p>这意味着：<strong>从 head 出发走 a 步，与从相遇点出发绕环走 (kL−b) 步，会同时到达入环点</strong>。于是让一个指针回到 head，两个指针都每次走一步，再次相遇的位置就是入环点。</p>
<div class="callout exam"><b>408 考法：</b>除了判环，还会问「链表是否有环、环长、入环点」三连。答题时把上面的推导写出来，比只写代码得分高。</div>
<h3>其它快慢指针应用</h3>
<ul>
  <li>找倒数第 k 个节点：快指针先走 k 步，再一起走。</li>
  <li>删除倒数第 k 个：找到前驱后改指针，注意 k 等于表长时删的是头结点后的首元结点。</li>
  <li>判断回文链表：找中点 + 反转后半段 + 比较。</li>
</ul>
`,
    },
    {
      type: 'section',
      id: 's4',
      title: '408 链表算法题模板',
      html: `
<p>408 的链表大题通常要求「就地」完成，空间 O(1)，并且要写清思路。下面五个模板覆盖了绝大多数考法。</p>
<h3>1. 删除所有值为 x 的节点（带头结点）</h3>
<p>用 <code>p</code> 遍历、<code>pre</code> 记录前驱：若 <code>p->data == x</code>，则 <code>pre->next = p->next</code> 并释放 p；否则 <code>pre = p</code>。最后 <code>p</code> 前进。时间 O(n)。</p>
<h3>2. 头插法逆置</h3>
<p>摘下头结点，依次把原链表节点头插到它后面，最终得到逆序链表。比三指针反转更「408 风格」，空间 O(1)。</p>
<h3>3. 合并两个升序链表</h3>
<p>用尾指针 <code>tail</code> 串接较小的节点，最后把剩余段直接接上。时间 O(m+n)，空间 O(1)。这是归并排序链表版的基础。</p>
<h3>4. 找两个链表的公共节点</h3>
<p>先求长度差 d，长链表先走 d 步，再同步前进，第一个相同的节点就是公共起点。不要用「值相等」判断，要比指针。</p>
<h3>5. 删除有序表中的重复元素</h3>
<p>因为有序，重复元素一定相邻。一个指针遍历，遇到与上一个不同的就保留。时间 O(n)。</p>
<div class="callout exam"><b>答题结构：</b>① 说明链表是否带头结点；② 写思路与指针含义；③ 写代码；④ 写时间 / 空间复杂度；⑤ 处理空表与单节点。按这五步写，基本能拿满。</div>
`,
    },
  ],
  labs: {
    reverse: {
      id: 'reverse',
      title: '单链表反转：三指针逐步掉头',
      desc: '观察 prev / cur / next 如何移动，以及每条 next 指针在哪一刻被改写。',
      inputs: [{ key: 'nums', label: '节点值', type: 'text', value: '1, 2, 3, 4, 5', wide: true }],
      randomize: () => ({ nums: Array.from({ length: 5 }, () => 1 + Math.floor(Math.random() * 9)).join(', ') }),
      build: ({ nums }) => {
        const values = parseList(nums, 7);
        const n = values.length;
        const links = values.map((_, i) => (i < n - 1 ? i + 1 : -1));
        const frames = [];
        let prev = -1;
        let cur = 0;
        let step = 0;

        const render = (caption, opts = {}) => {
          const drawn = drawList(values, links, {
            head: opts.head ?? 0,
            labels: {
              prev: { index: prev, text: 'prev', color: 'green' },
              cur: { index: cur, text: 'cur', color: 'cyan' },
              next: { index: opts.next, text: 'next', color: 'violet' },
            },
            states: values.map((_, i) => (i === cur ? 'active' : i === prev ? 'done' : 'idle')),
          });
          return frame(caption, [
            ...stageTitle('反转单链表', '金色箭头表示已经掉头的指针'),
            ...drawn.els,
            T(36, 330, '关键：先保存 cur.next，再改 cur.next，否则后半段会丢失。', { size: 12, color: 'muted' }),
            T(36, 358, `已处理 ${step} 个节点`, { size: 12, color: 'amber', mono: true }),
          ], {
            stats: { prev: prev < 0 ? 'null' : values[prev], cur: cur < 0 ? 'null' : values[cur] },
            codeLine: opts.codeLine,
          });
        };

        frames.push(render('初始状态：prev = null，cur 指向头结点。准备开始逐节点掉头。', { codeLine: [2, 3] }));

        while (cur >= 0) {
          const next = links[cur];
          frames.push(render(`先保存 next = ${next < 0 ? 'null' : values[next]}，避免改指针后丢失后半段。`, { next, codeLine: [5] }));
          links[cur] = prev;
          step += 1;
          frames.push(render(`cur.next 改为指向 prev（${prev < 0 ? 'null' : values[prev]}），当前节点完成掉头。`, { next, codeLine: [6] }));
          prev = cur;
          cur = next;
          frames.push(render('prev 与 cur 同时前进一步，进入下一轮。', { codeLine: [7, 8] }));
        }

        frames.push(
          render(`cur 变成 null，循环结束。prev 指向原链表的尾结点，它就是新链表的头。`, {
            head: prev,
            codeLine: [9],
          })
        );
        return frames;
      },
      code: `def reverse_list(head):
    prev = None
    cur = head
    while cur:
        nxt = cur.next      # 1. 保存后继，防止断链
        cur.next = prev     # 2. 掉头
        prev = cur          # 3. prev 前进
        cur = nxt           # 4. cur 前进
    return prev             # prev 就是新头`,
      note: '四行的顺序是死规定：保存后继 → 掉头 → 移动 prev → 移动 cur。任何一步提前都会出错。',
    },
    cycle: {
      id: 'cycle',
      title: '快慢指针：判环与找入环点',
      desc: '指定尾节点回指的位置，观察 slow 与 fast 如何相遇；相遇后再用两个指针找入环点。',
      inputs: [
        { key: 'nums', label: '节点值', type: 'text', value: '3, 1, 4, 1, 5', wide: true },
        { key: 'entry', label: '尾节点指向下标（-1 = 无环）', type: 'number', value: 1, min: -1, max: 6 },
      ],
      build: ({ nums, entry }) => {
        const values = parseList(nums, 7);
        const n = values.length;
        let entryIdx = Number(entry);
        if (!Number.isFinite(entryIdx)) entryIdx = -1;
        if (entryIdx >= n) entryIdx = n - 1;
        if (entryIdx < -1) entryIdx = -1;

        const links = values.map((_, i) => (i < n - 1 ? i + 1 : entryIdx));
        const frames = [];
        let slow = 0;
        let fast = 0;
        let rounds = 0;
        let meet = -1;

        const render = (caption, opts = {}) => {
          const drawn = drawList(values, links, {
            labels: {
              slow: { index: slow, text: 'slow', color: 'cyan' },
              fast: { index: fast, text: 'fast', color: 'violet' },
            },
            states: values.map((_, i) => (i === slow && i === fast ? 'compare' : i === slow ? 'active' : i === fast ? 'pivot' : 'idle')),
            dashedLinks: entryIdx >= 0 ? [n - 1] : [],
          });
          const els = [
            ...stageTitle('快慢指针 · ' + (entryIdx >= 0 ? `有环（尾 → 下标 ${entryIdx}）` : '无环'), 'slow 每次 1 步，fast 每次 2 步'),
            ...drawn.els,
            T(36, 336, opts.note || '每轮先比较，再移动。', { size: 12.5, color: opts.noteColor || 'muted' }),
            T(36, 364, `轮次 ${rounds}`, { size: 12, color: 'amber', mono: true }),
          ];
          if (meet >= 0) {
            els.push(rect(drawn.centerX(meet) - 34, drawn.y - 62, 68, 148, { color: 'green', dashed: true, radius: 12, alpha: 0.9 }));
            els.push(tag(drawn.centerX(meet), drawn.y + 104, '相遇点', { color: 'green', align: 'center' }));
          }
          return frame(caption, els, {
            stats: { slow: slow >= 0 ? values[slow] : 'null', fast: fast >= 0 ? values[fast] : 'null', 轮次: rounds },
            codeLine: opts.codeLine,
          });
        };

        frames.push(render(entryIdx >= 0 ? `尾节点指回下标 ${entryIdx}，形成环。两个指针都从头出发。` : '尾节点指向 null，没有环。看看快指针如何先到达终点。', { codeLine: [2, 3] }));

        for (let i = 0; i < 16; i += 1) {
          if (fast < 0 || links[fast] < 0) {
            frames.push(render('fast 走到 null（或它的 next 是 null），说明链表无环，结束。', { codeLine: [4], note: '无环时 fast 一定先到达终点。' }));
            break;
          }
          slow = links[slow];
          fast = links[links[fast]];
          rounds += 1;
          if (slow === fast) {
            meet = slow;
            frames.push(render(`第 ${rounds} 轮后 slow 与 fast 在下标 ${slow} 相遇，确认有环。`, { codeLine: [4, 5], note: '相遇只说明有环，还不一定是入环点。', noteColor: 'green' }));
            break;
          }
          frames.push(render(`第 ${rounds} 轮：slow 到 ${values[slow]}，fast 到 ${values[fast]}，尚未相遇，继续。`, { codeLine: [4, 5] }));
        }

        if (meet >= 0) {
          let p1 = 0;
          let p2 = meet;
          frames.push(
            frame('结论：让 p1 回到 head，p2 留在相遇点，两者都每次走 1 步，再次相遇处就是入环点。', [
              ...stageTitle('找入环点', '依据 a = kL − b 的推导'),
              ...drawList(values, links, {
                labels: { p1: { index: p1, text: 'p1', color: 'cyan' }, p2: { index: p2, text: 'p2', color: 'violet' } },
                dashedLinks: [n - 1],
              }).els,
              T(36, 336, 'p1 从 head 出发，p2 从相遇点出发。', { size: 12.5, color: 'muted' }),
            ], { codeLine: [7, 8], stats: { p1: values[p1], p2: values[p2] } })
          );
          for (let i = 0; i < 12; i += 1) {
            p1 = links[p1];
            p2 = links[p2];
            if (p1 === p2) {
              frames.push(
                frame(`p1 与 p2 在下标 ${p1} 再次相遇，这里就是入环点。`, [
                  ...stageTitle('找入环点', '依据 a = kL − b 的推导'),
                  ...drawList(values, links, {
                    labels: { p1: { index: p1, text: '入环点', color: 'green' }, p2: { index: p2, text: 'p2', color: 'violet' } },
                    states: values.map((_, idx) => (idx === p1 ? 'found' : 'idle')),
                    dashedLinks: [n - 1],
                  }).els,
                ], { codeLine: [9], stats: { 入环点: p1 } })
              );
              break;
            }
          }
        }
        return frames;
      },
      code: `def detect_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next          # 每次 1 步
        fast = fast.next.next     # 每次 2 步
        if slow is fast:          # 相遇 → 有环
            p1, p2 = head, slow
            while p1 is not p2:   # 同速前进找入环点
                p1 = p1.next
                p2 = p2.next
            return p1             # 入环点
    return None                   # 无环`,
      note: '「先比较再移动」和「先移动再比较」都可以，但初始位置要一致；本动画从同一节点出发，所以先移动再比较。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val
        self.next = nxt


def build_by_tail(values):
    """尾插法建表：保持输入顺序，O(n)"""
    dummy = ListNode()
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def reverse_list(head):
    """迭代反转：时间 O(n)，空间 O(1)"""
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev


def middle_node(head):
    """快慢指针找中点（偶数个时返回后一个）"""
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow


def merge_two(a, b):
    """合并两个升序链表：时间 O(m+n)，空间 O(1)"""
    dummy = ListNode()
    tail = dummy
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next


def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 408 风格：带头结点的单链表 */
typedef struct LNode {
    int data;
    struct LNode *next;
} LNode, *LinkList;

/* 头插法建表：输入顺序与链表顺序相反 */
void CreateListHead(LinkList L, int a[], int n) {
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];
        s->next = L->next;
        L->next = s;
    }
}

/* 就地逆置：把原节点依次头插到头结点之后 */
void ReverseList(LinkList L) {
    LNode *p = L->next, *q;
    L->next = NULL;
    while (p != NULL) {
        q = p->next;       /* 保存后继 */
        p->next = L->next; /* 头插 */
        L->next = p;
        p = q;
    }
}

/* 删除所有值为 x 的节点，pre 为前驱 */
void DeleteX(LinkList L, int x) {
    LNode *pre = L, *p = L->next;
    while (p != NULL) {
        if (p->data == x) {
            pre->next = p->next;
            free(p);
            p = pre->next;
        } else {
            pre = p;
            p = p->next;
        }
    }
}`,
    },
  ],
  complexity: {
    title: '单链表操作复杂度',
    rows: [
      ['按下标 / 按值查找', 'O(n)', 'O(n)', 'O(1)', '必须从头遍历'],
      ['已知前驱插入', 'O(1)', 'O(1)', 'O(1)', '只改两个指针'],
      ['已知前驱删除', 'O(1)', 'O(1)', 'O(1)', '只改一个指针'],
      ['头插 / 尾插建表', 'O(n)', 'O(n)', 'O(1)', '尾插需维护 tail'],
      ['反转链表（迭代）', 'O(n)', 'O(n)', 'O(1)', '三指针'],
      ['快慢指针判环', 'O(n)', 'O(n)', 'O(1)', 'Floyd 算法'],
    ],
  },
  exam: {
    points: [
      '头插法建表得到逆序，尾插法保持顺序，年年考。',
      '就地逆置、删除指定值、合并有序链表、找公共节点是算法设计题高频。',
      '快慢指针判环与找入环点的推导要会写。',
      '带头结点与不带头结点的代码差异，答题前先声明假设。',
      '顺序表 vs 链表的对比（访问、插入删除、空间、缓存友好度）。',
    ],
    pitfalls: [
      '改指针前忘记保存后继，导致断链。',
      '删除节点后忘记 free / 更新前驱。',
      '把「已知前驱 O(1)」说成「链表删除一定 O(1)」。',
      '双链表删除时忘记同时改前驱的 next 和后继的 prev。',
    ],
  },
  interview: {
    points: [
      '反转、合并、判环是链表三件套，必须能白板手写。',
      'dummy 哨兵节点能消除头结点特判，写完主动提一句。',
      '提到 O(1) 空间时要确保真的没申请额外容器。',
      '复杂链表题先画图，再写代码，能显著降低出错率。',
    ],
    problems: [
      { name: '反转链表', diff: '简单', url: 'https://leetcode.cn/problems/reverse-linked-list/' },
      { name: '环形链表', diff: '简单', url: 'https://leetcode.cn/problems/linked-list-cycle/' },
      { name: '环形链表 II', diff: '中等', url: 'https://leetcode.cn/problems/linked-list-cycle-ii/' },
      { name: '合并两个有序链表', diff: '简单', url: 'https://leetcode.cn/problems/merge-two-sorted-lists/' },
      { name: '删除链表的倒数第 N 个结点', diff: '中等', url: 'https://leetcode.cn/problems/remove-nth-node-from-end-of-list/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: '带头结点的单链表为空时，头结点的 next 指向？',
      options: ['头结点自己', 'null', '首元结点', '尾结点'],
      answer: 1,
      explain: '空表的判定是 head->next == NULL。头结点始终存在，但不存有效数据，所以空表时它的 next 为空。',
    },
    {
      type: 'trace',
      q: '用头插法依次插入 1、2、3，最终链表从头到尾是？',
      options: ['1 → 2 → 3', '3 → 2 → 1', '2 → 1 → 3', '3 → 1 → 2'],
      answer: 1,
      explain: '头插法每次把新节点插在最前面，后插入的会在更前面，所以结果是 3 → 2 → 1，与输入顺序相反。',
    },
    {
      type: 'code',
      q: '反转链表时，为什么必须先执行 nxt = cur.next？',
      options: ['为了加快速度', '因为改完 cur.next 后就找不到原来的后继了', '为了让 prev 前进', '避免死循环'],
      answer: 1,
      explain: 'cur.next = prev 会覆盖原来的后继指针，如果之前没保存，后半条链就再也访问不到，造成断链。',
    },
    {
      type: 'trace',
      q: '链表 1→2→3→4→5，slow 每次 1 步、fast 每次 2 步，slow 最终停在哪里？',
      options: ['2', '3', '4', '5'],
      answer: 1,
      explain: 'fast 依次经过 3、5，此时 fast.next 为空，循环结束，slow 在 3，即中间节点。',
    },
    {
      type: 'concept',
      q: '判断链表有环，快慢指针相比哈希集合的优势是？',
      options: ['时间更快', '空间 O(1)', '能直接求出环长', '不需要遍历'],
      answer: 1,
      explain: '两者都是 O(n) 时间；哈希集合需要 O(n) 额外空间记录访问过的节点，而快慢指针只用两个指针，空间 O(1)。',
    },
    {
      type: 'concept',
      q: '快慢指针相遇后，如何求入环点？',
      options: ['相遇点就是入环点', '一个指针回到 head，两者同速前进，再次相遇处', 'fast 再走一圈', '无法求出'],
      answer: 1,
      explain: '由 2(a+b) = a+b+kL 得 a = kL−b。一个指针从 head 走 a 步，另一个从相遇点走 kL−b 步，都会到达入环点，因此同速前进再次相遇处即入环点。',
    },
    {
      type: 'concept',
      q: '单链表在「已知前驱节点」的情况下插入一个节点，时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 0,
      explain: '只需修改前驱的 next 和新节点的 next 两个指针，与链表长度无关，所以是 O(1)。但找这个前驱本身通常是 O(n)。',
    },
    {
      type: 'trace',
      q: '链表 1→2→3，删除值为 2 的节点后，1 的 next 指向？',
      options: ['null', '2', '3', '1'],
      answer: 2,
      explain: '删除节点 2 就是让 1 的 next 指向 2 的 next，即节点 3，然后把节点 2 释放。',
    },
    {
      type: 'concept',
      q: '与顺序表相比，链表最大的劣势是？',
      options: ['插入删除慢', '不能随机访问，且指针有额外空间开销', '不能存储字符串', '长度不能变化'],
      answer: 1,
      explain: '链表访问第 i 个元素必须从头走，O(n)；每个节点还要额外存指针。插入删除快、长度灵活是它的优势。',
    },
    {
      type: 'concept',
      q: '找链表倒数第 k 个节点，快慢指针的正确做法是？',
      options: ['快指针先走 k 步，再一起走', '慢指针先走 k 步', '两个指针都先走 k 步', '快指针走 k 步后停止'],
      answer: 0,
      explain: '快指针先走 k 步，然后快慢同时走。快指针到 null 时，慢指针正好在倒数第 k 个位置。',
    },
  ],
  resources: pick('hello', 'visualgo', 'usfca', 'leetcode150', 'zju'),
};

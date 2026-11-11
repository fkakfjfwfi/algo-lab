import { frame, T, cell, line, tag, stageTitle } from '../viz/kit.js';
import { W } from '../viz/engine.js';
import { pick } from './resources.js';

const SEP = /[\s,，、]+/;

export default {
  id: 'ch03',
  slug: 'stack-queue',
  num: 3,
  title: '栈与队列',
  subtitle: '一个后进先出，一个先进先出，却是无数算法的骨架',
  level: 2,
  minutes: 65,
  tags: ['408 必考', '面试高频', '单调栈'],
  lead:
    '栈和队列本身很简单，难的是「什么时候该用它们」。括号匹配、表达式求值、函数调用、撤销、BFS、滑动窗口最大值、单调栈——这些看起来毫无关系的场景，背后都是同一个受限的线性表。这一章把两种结构的实现、循环队列的判空判满、以及单调栈模板一次讲清。',
  goals: [
    '写出顺序栈 / 链栈的 push、pop、top，并说明复杂度',
    '推导循环队列的队空、队满条件与元素个数公式',
    '用栈解决括号匹配，并说明为什么必须用栈',
    '掌握单调栈模板，能求「下一个更大元素」',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '栈：只允许在一端操作',
      html: `
<p>栈是<strong>后进先出</strong>（LIFO）的线性表，只允许在栈顶插入和删除。用数组实现时，栈底固定在 0，栈顶指针 <code>top</code> 指向当前栈顶元素：</p>
<ul>
  <li><strong>入栈</strong>：<code>top += 1; data[top] = x</code>，先判栈满。</li>
  <li><strong>出栈</strong>：<code>x = data[top]; top -= 1</code>，先判栈空。</li>
  <li>时间复杂度均为 <code>O(1)</code>，空间 <code>O(n)</code>。</li>
</ul>
<div class="callout warn"><b>408 细节：</b>教材里 top 有两种约定——指向栈顶元素，或指向栈顶的下一个空位。读题时先看初始化是 <code>top = -1</code> 还是 <code>top = 0</code>，两种写法的入栈 / 出栈语句不同，选择题经常靠这个挖坑。</div>
<h3>为什么括号匹配必须用栈</h3>
<p>括号是「最近未匹配」优先：遇到右括号时，要配对的是<em>离它最近</em>的那个左括号。这与栈的后进先出一一对应。用队列会先弹出最早的左括号，显然错误。</p>
<h3>栈的其它经典用途</h3>
<ul>
  <li><strong>表达式求值</strong>：中缀转后缀（调度场算法），再用栈计算后缀表达式。</li>
  <li><strong>函数调用</strong>：每层调用压入一个栈帧，保存返回地址与局部变量；递归深度过大就会栈溢出。</li>
  <li><strong>撤销 / 后退</strong>：浏览器历史、编辑器的 undo 栈。</li>
  <li><strong>DFS</strong>：把递归改成显式栈，就是非递归的深度优先遍历。</li>
</ul>
`,
    },
    {
      type: 'lab',
      id: 'bracket',
    },
    {
      type: 'section',
      id: 's2',
      title: '队列与循环队列：408 的判空判满',
      html: `
<p>队列是<strong>先进先出</strong>（FIFO）的线性表，一端进（队尾 rear）、一端出（队头 front）。用普通数组实现时，随着出队，front 不断后移，前面会留下无法利用的空洞，这就是<strong>假溢出</strong>。解决办法是把数组看成环，让下标取模回绕。</p>
<h3>循环队列的三个公式</h3>
<p>约定：<code>front</code> 指向队头元素，<code>rear</code> 指向队尾元素的<em>下一个</em>位置，数组容量为 <code>MaxSize</code>。为了区分队空与队满，<strong>牺牲一个存储单元</strong>：</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>状态</th><th>条件</th><th>元素个数</th></tr></thead>
    <tbody>
      <tr><td>队空</td><td><code>front == rear</code></td><td>0</td></tr>
      <tr><td>队满</td><td><code>(rear + 1) % MaxSize == front</code></td><td>MaxSize − 1</td></tr>
      <tr><td>元素个数</td><td>—</td><td><code>(rear − front + MaxSize) % MaxSize</code></td></tr>
      <tr><td>入队</td><td>队未满</td><td><code>data[rear] = x; rear = (rear + 1) % MaxSize</code></td></tr>
      <tr><td>出队</td><td>队非空</td><td><code>x = data[front]; front = (front + 1) % MaxSize</code></td></tr>
    </tbody>
  </table>
</div>
<p>如果不牺牲单元，也可以用<strong>计数器 size</strong> 或<strong>标志位 tag</strong> 区分空与满：<code>size == 0</code> 为空，<code>size == MaxSize</code> 为满。408 两种写法都考过，看到题目给了哪个变量就按哪个来。</p>
<div class="callout exam"><b>必背：</b>元素个数公式 <code>(rear − front + MaxSize) % MaxSize</code>。选择题经常给 front、rear 与 MaxSize 让你算元素个数，或者判断队满。</div>
<h3>队列的经典用途</h3>
<ul>
  <li><strong>BFS</strong>：按层扩展，保证无权图最短路。</li>
  <li><strong>滑动窗口最大值</strong>：单调队列，O(n)。</li>
  <li><strong>任务调度 / 缓冲区</strong>：生产者消费者、打印队列。</li>
</ul>
`,
    },
    {
      type: 'lab',
      id: 'queue',
    },
    {
      type: 'section',
      id: 's3',
      title: '单调栈：用栈维护「下一个更大」',
      html: `
<p>问题：给数组，求每个元素右边第一个比它大的数。暴力 O(n²)。单调栈能做到 O(n)。</p>
<p>做法：维护一个<strong>从栈底到栈顶单调递减</strong>的栈，存下标。遍历每个元素 x：</p>
<ul>
  <li>只要栈顶元素小于 x，说明 x 就是栈顶元素的「下一个更大元素」，弹出并记录答案。</li>
  <li>然后把 x 入栈。</li>
</ul>
<p>每个元素最多入栈一次、出栈一次，所以总复杂度 <code>O(n)</code>。栈里存的是「还没找到答案的元素」，天然保持了「越靠右、越小」的顺序。</p>
<h3>什么时候用单调栈</h3>
<ul>
  <li>下一个更大 / 更小元素、每日温度、接雨水、柱状图中最大矩形。</li>
  <li>关键是判断「弹出时机」：求下一个更大用递减栈，求下一个更小用递增栈。</li>
</ul>
<div class="callout"><b>记忆法：</b>「新人比栈顶强，栈顶就出局」。求更大时，新元素大于栈顶就弹出；求更小时，新元素小于栈顶就弹出。</div>
<h3>用两个栈实现队列</h3>
<p>入队压入 in 栈；出队时若 out 栈为空，就把 in 栈全部倒入 out 栈，再弹出。每个元素最多被倒一次，均摊 O(1)。这是面试高频的「结构转换」题，考的是你对两种结构顺序关系的理解。</p>
`,
    },
    {
      type: 'section',
      id: 's4',
      title: '408 考点与易错点',
      html: `
<h3>必须会手算的题型</h3>
<ul>
  <li><strong>入栈 / 出栈序列合法性</strong>：给入栈顺序 1..n，判断某个输出序列是否可能。用模拟法：按输出序列依次匹配，不匹配就继续入栈，栈顶匹配则弹出。</li>
  <li><strong>循环队列元素个数</strong>：套公式 <code>(rear − front + MaxSize) % MaxSize</code>。</li>
  <li><strong>中缀转后缀</strong>：运算符优先级 + 栈；遇到右括号弹出到左括号。</li>
  <li><strong>后缀表达式求值</strong>：遇数字入栈，遇运算符弹出两个数计算后压回。</li>
</ul>
<h3>易错清单</h3>
<ul>
  <li>栈空时仍执行 pop，或栈满时仍 push。</li>
  <li>循环队列判满条件写成 <code>rear == front</code>，与队空混淆。</li>
  <li>误以为「栈只能顺序存储」；栈也可以用链表实现（链栈），插入删除都在表头。</li>
  <li>把队列的「假溢出」当成真正的空间不足。</li>
</ul>
<div class="callout exam"><b>答题技巧：</b>序列合法性题不要凭感觉，直接在草稿纸上模拟栈的变化。每次只做两个选择：继续入栈，或弹出栈顶。模拟到输出序列结束且栈空，就合法。</div>
`,
    },
  ],
  labs: {
    bracket: {
      id: 'bracket',
      title: '括号匹配：栈的最近匹配',
      desc: '逐字符扫描，左括号入栈，右括号与栈顶比对。看栈如何保证「最近未匹配优先」。',
      inputs: [{ key: 'expr', label: '括号串', type: 'text', value: '{[()()]}', wide: true }],
      randomize: () => {
        const pool = ['()', '[]', '{}', '([)]', '{[()]}', '((()))', '([{}])', '(()'];
        return { expr: pool[Math.floor(Math.random() * pool.length)] };
      },
      build: ({ expr }) => {
        const s = String(expr || '').slice(0, 14);
        if (!s.length) throw new Error('请输入括号串');
        const chars = s.split('');
        const pairs = { ')': '(', ']': '[', '}': '{' };
        const stack = [];
        const frames = [];
        let ok = true;

        const charW = Math.min(46, (W - 160) / chars.length);
        const startX = (W - (chars.length * (charW + 4) - 4)) / 2;
        const stackX = 400;
        const stackBottom = 440;

        const render = (caption, idx, extra = {}) => {
          const els = [
            ...stageTitle('括号匹配 · 栈', `扫描位置 ${idx < 0 ? '未开始' : idx}，栈内元素从下到上`),
          ];
          chars.forEach((ch, i) => {
            els.push(
              cell(startX + i * (charW + 4), 130, ch, {
                w: charW,
                h: 46,
                state: i === idx ? (extra.bad ? 'compare' : 'active') : i < idx ? 'done' : 'idle',
                size: 17,
              })
            );
            els.push(T(startX + i * (charW + 4) + charW / 2, 190, i, { size: 9.5, color: 'muted', align: 'center', mono: true }));
          });

          els.push(T(200, 264, '栈底', { size: 10.5, color: 'muted', mono: true, align: 'right' }));
          els.push(T(200, 420, '栈顶方向 ↑', { size: 10.5, color: 'muted', mono: true, align: 'right' }));
          els.push(line(210, 250, 210, 450, { color: 'line', dashed: true }));
          stack.forEach((ch, i) => {
            els.push(
              cell(stackX, stackBottom - (i + 1) * 50, ch, {
                w: 86,
                h: 44,
                state: extra.topIndex === i ? 'compare' : 'done',
                size: 18,
              })
            );
          });
          if (!stack.length) {
            els.push(T(stackX + 43, stackBottom - 25, '空栈', { size: 12, color: 'muted', align: 'center' }));
          }

          els.push(
            tag(680, 130, ok ? '当前状态：继续扫描' : '当前状态：匹配失败', { color: ok ? 'cyan' : 'rose', size: 11 }),
            T(680, 170, `栈深：${stack.length}`, { size: 12.5, color: 'amber', mono: true }),
            T(680, 198, '规则：左括号入栈；', { size: 11.5, color: 'muted' }),
            T(680, 218, '右括号必须与栈顶配对。', { size: 11.5, color: 'muted' })
          );
          return frame(caption, els, { stats: { 位置: idx < 0 ? '-' : idx, 栈深: stack.length }, codeLine: extra.codeLine });
        };

        frames.push(render('开始：栈为空，从左到右扫描每个字符。', -1, { codeLine: [2, 3] }));

        for (let i = 0; i < chars.length && ok; i += 1) {
          const ch = chars[i];
          if (pairs[ch] === undefined) {
            stack.push(ch);
            frames.push(render(`遇到左括号 "${ch}"，压入栈顶。`, i, { codeLine: [4, 5] }));
          } else {
            const top = stack[stack.length - 1];
            if (!stack.length || top !== pairs[ch]) {
              ok = false;
              frames.push(
                render(
                  `遇到右括号 "${ch}"，期望栈顶是 "${pairs[ch]}"，实际是 ${stack.length ? `"${top}"` : '空栈'}，匹配失败。`,
                  i,
                  { bad: true, codeLine: [6, 7], topIndex: stack.length - 1 }
                )
              );
            } else {
              frames.push(
                render(`遇到右括号 "${ch}"，与栈顶 "${top}" 配对成功，弹出栈顶。`, i, { codeLine: [8, 9], topIndex: stack.length - 1 })
              );
              stack.pop();
            }
          }
        }

        if (ok) {
          if (stack.length === 0) {
            frames.push(render('扫描结束且栈为空：所有括号都正确配对，返回 true。', chars.length - 1, { codeLine: [10] }));
          } else {
            frames.push(
              render(`扫描结束但栈里还剩 ${stack.length} 个左括号没有配对，返回 false。`, chars.length - 1, {
                bad: true,
                codeLine: [10],
              })
            );
          }
        }
        return frames;
      },
      code: `def is_valid(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in '([{':
            stack.append(ch)           # 左括号入栈
        else:
            if not stack or stack[-1] != pairs[ch]:
                return False           # 栈空或配对失败
            stack.pop()                # 配对成功，弹出
    return len(stack) == 0             # 左括号必须全部配对`,
      note: '用队列会先弹出最早的左括号，违反「最近匹配」；用栈才能保证右括号只和最近的左括号配对。',
    },
    queue: {
      id: 'queue',
      title: '循环队列：判空、判满与回绕',
      desc: '正数表示入队，减号表示出队。观察 front / rear 如何在环上回绕，以及队空队满的判定。',
      inputs: [
        { key: 'cap', label: '数组容量 MaxSize', type: 'number', value: 6, min: 3, max: 8 },
        { key: 'ops', label: '操作序列（数字=入队，- =出队）', type: 'text', value: '1, 2, 3, - , 4, 5, - , 6, 7', wide: true },
      ],
      build: ({ cap, ops }) => {
        const m = Math.max(3, Math.min(8, Number(cap) || 6));
        const tokens = String(ops)
          .split(SEP)
          .filter(Boolean);
        if (!tokens.length) throw new Error('请输入操作序列');
        if (tokens.length > 14) throw new Error('操作不要超过 14 个');

        const data = new Array(m).fill(null);
        let front = 0;
        let rear = 0;
        const frames = [];
        const center = { x: 500, y: 274 };
        const r = 152;
        const slot = 52;

        const slotPos = (i) => {
          const angle = -Math.PI / 2 + (i * 2 * Math.PI) / m;
          return { x: center.x + r * Math.cos(angle) - slot / 2, y: center.y + r * Math.sin(angle) - slot / 2 };
        };

        const render = (caption, highlight = -1, extra = {}) => {
          const els = [
            ...stageTitle('循环队列', `容量 ${m}，最多存 ${m - 1} 个元素（牺牲一个单元区分空满）`),
          ];
          els.push({ t: 'circle', cx: center.x, cy: center.y, r: r + 34, stroke: 'line', fill: 'transparent', label: '', size: 1 });
          els.push(T(center.x, center.y - 34, `元素个数`, { size: 10.5, color: 'muted', align: 'center' }));
          els.push(
            T(center.x, center.y - 4, `${(rear - front + m) % m}`, { size: 30, color: 'cyan', align: 'center', mono: true, bold: true })
          );
          els.push(
            T(center.x, center.y + 28, `(rear − front + ${m}) % ${m}`, { size: 11, color: 'muted', align: 'center', mono: true })
          );

          for (let i = 0; i < m; i += 1) {
            const pos = slotPos(i);
            const value = data[i];
            const isFront = i === front;
            const isRear = i === rear;
            els.push(
              cell(pos.x, pos.y, value === null ? '' : value, {
                w: slot,
                h: slot,
                state: i === highlight ? (extra.bad ? 'compare' : 'active') : value !== null ? 'done' : 'idle',
                size: 17,
              })
            );
            els.push(T(pos.x + slot / 2, pos.y + slot + 18, i, { size: 9.5, color: 'muted', align: 'center', mono: true }));
            if (isFront) {
              els.push(tag(pos.x + slot / 2, pos.y - 14, 'front', { color: 'cyan', align: 'center', size: 10 }));
            }
            if (isRear) {
              els.push(tag(pos.x + slot / 2, pos.y + slot + 40, 'rear', { color: 'violet', align: 'center', size: 10 }));
            }
          }

          const empty = front === rear;
          const full = (rear + 1) % m === front;
          els.push(
            tag(60, 110, empty ? '队空：front == rear' : full ? '队满：(rear+1) % m == front' : '状态：可读可写', {
              color: empty || full ? 'amber' : 'green',
              size: 11,
            }),
            T(60, 148, `front = ${front}`, { size: 12, color: 'cyan', mono: true }),
            T(60, 172, `rear = ${rear}`, { size: 12, color: 'violet', mono: true })
          );
          return frame(caption, els, {
            stats: { front, rear, 个数: (rear - front + m) % m, 操作: extra.op || '-' },
            codeLine: extra.codeLine,
          });
        };

        frames.push(render('初始：front == rear == 0，队空。注意队满时也会 front == rear，所以要牺牲一个单元。', -1, { codeLine: [4, 5] }));

        tokens.forEach((tk) => {
          if (tk === '-' || tk === '−') {
            if (front === rear) {
              frames.push(render('出队失败：front == rear，队空。', front, { bad: true, op: '出队', codeLine: [11, 12] }));
            } else {
              const val = data[front];
              data[front] = null;
              const old = front;
              front = (front + 1) % m;
              frames.push(render(`出队：取出 data[${old}] = ${val}，front 后移并取模回绕到 ${front}。`, old, { op: `出队 ${val}`, codeLine: [13, 14, 15] }));
            }
          } else {
            const val = Number(tk);
            if (!Number.isFinite(val)) return;
            if ((rear + 1) % m === front) {
              frames.push(render(`入队 ${val} 失败：队满，(rear+1) % m == front。容量 m 只能存 m−1 个元素。`, rear, { bad: true, op: '入队', codeLine: [6, 7] }));
            } else {
              const old = rear;
              data[rear] = val;
              rear = (rear + 1) % m;
              frames.push(render(`入队 ${val}：写入 data[${old}]，rear 后移并回绕到 ${rear}。`, old, { op: `入队 ${val}`, codeLine: [8, 9] }));
            }
          }
        });

        frames.push(
          render(`操作结束：共 ${(rear - front + m) % m} 个元素。元素个数 = (rear − front + m) % m。`, -1, { codeLine: [16] })
        );
        return frames;
      },
      code: `class CircularQueue:
    def __init__(self, m):
        self.m = m
        self.data = [None] * m
        self.front = 0        # 队头元素
        self.rear = 0         # 队尾的下一个空位

    def enqueue(self, x):
        if (self.rear + 1) % self.m == self.front:
            return False                    # 队满
        self.data[self.rear] = x
        self.rear = (self.rear + 1) % self.m
        return True

    def dequeue(self):
        if self.front == self.rear:
            return None                     # 队空
        x = self.data[self.front]
        self.data[self.front] = None
        self.front = (self.front + 1) % self.m
        return x

    def size(self):
        return (self.rear - self.front + self.m) % self.m`,
      note: '牺牲一个单元后，容量为 m 的数组最多存 m−1 个元素。如果不牺牲单元，就要额外维护 size 或 tag。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `def is_valid(s):
    """括号匹配：时间 O(n)，空间 O(n)"""
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in '([{':
            stack.append(ch)
        else:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
    return not stack


def next_greater(nums):
    """下一个更大元素：单调栈 O(n)"""
    n = len(nums)
    res = [-1] * n
    stack = []                     # 存下标，栈内从底到顶递减
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            res[stack.pop()] = x
        stack.append(i)
    return res


class MyQueue:
    """用两个栈实现队列，均摊 O(1)"""
    def __init__(self):
        self.in_stack = []
        self.out_stack = []

    def push(self, x):
        self.in_stack.append(x)

    def pop(self):
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())
        return self.out_stack.pop()

    def peek(self):
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())
        return self.out_stack[-1]`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 顺序栈：top 指向栈顶元素，初始为 -1 */
typedef struct {
    int data[MaxSize];
    int top;
} SqStack;

bool Push(SqStack *S, int x) {
    if (S->top == MaxSize - 1) return false;   /* 栈满 */
    S->data[++S->top] = x;
    return true;
}

bool Pop(SqStack *S, int *x) {
    if (S->top == -1) return false;            /* 栈空 */
    *x = S->data[S->top--];
    return true;
}

/* 循环队列：牺牲一个单元 */
typedef struct {
    int data[MaxSize];
    int front, rear;
} SqQueue;

bool EnQueue(SqQueue *Q, int x) {
    if ((Q->rear + 1) % MaxSize == Q->front) return false;
    Q->data[Q->rear] = x;
    Q->rear = (Q->rear + 1) % MaxSize;
    return true;
}

bool DeQueue(SqQueue *Q, int *x) {
    if (Q->front == Q->rear) return false;
    *x = Q->data[Q->front];
    Q->front = (Q->front + 1) % MaxSize;
    return true;
}

int QueueLength(SqQueue Q) {
    return (Q.rear - Q.front + MaxSize) % MaxSize;
}`,
    },
  ],
  complexity: {
    title: '栈 / 队列操作复杂度',
    rows: [
      ['顺序栈 push / pop', 'O(1)', 'O(1)', 'O(1)', '只改 top'],
      ['链栈 push / pop', 'O(1)', 'O(1)', 'O(1)', '在表头操作'],
      ['循环队列入队 / 出队', 'O(1)', 'O(1)', 'O(1)', '下标取模回绕'],
      ['括号匹配', 'O(n)', 'O(n)', 'O(n)', '栈深最多 n'],
      ['下一个更大元素（单调栈）', 'O(n)', 'O(n)', 'O(n)', '每元素进出栈各一次'],
      ['两个栈实现队列', '均摊 O(1)', 'O(n) 单次倒栈', 'O(n)', '每个元素最多倒一次'],
    ],
  },
  exam: {
    points: [
      '循环队列判空、判满、元素个数三个公式，几乎每年都考。',
      '入栈 / 出栈序列合法性判断，必须会模拟。',
      '中缀转后缀、后缀表达式求值的手工计算。',
      '栈与队列在树的遍历、图的 BFS / DFS 中的作用。',
      '共享栈、链栈的边界条件与 top 约定。',
    ],
    pitfalls: [
      '把队满条件写成 front == rear。',
      '忘记「牺牲一个单元」，导致容量算错。',
      '括号匹配遇到右括号时未先判空栈。',
      '中缀转后缀时把括号也输出到结果里。',
    ],
  },
  interview: {
    points: [
      '单调栈是面试高频，模板要能默写并解释均摊 O(n)。',
      '「用两个栈实现队列」「用两个队列实现栈」是结构转换经典题。',
      '最小栈：辅助栈同步记录当前最小值，O(1) 取 min。',
      '提到栈时补一句「递归本质上就是系统栈」，能体现理解深度。',
    ],
    problems: [
      { name: '有效的括号', diff: '简单', url: 'https://leetcode.cn/problems/valid-parentheses/' },
      { name: '每日温度', diff: '中等', url: 'https://leetcode.cn/problems/daily-temperatures/' },
      { name: '用栈实现队列', diff: '简单', url: 'https://leetcode.cn/problems/implement-queue-using-stacks/' },
      { name: '最小栈', diff: '中等', url: 'https://leetcode.cn/problems/min-stack/' },
      { name: '滑动窗口最大值', diff: '困难', url: 'https://leetcode.cn/problems/sliding-window-maximum/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: '栈的操作特点是？',
      options: ['先进先出', '后进先出', '随机存取', '双端进出'],
      answer: 1,
      explain: '栈只允许在栈顶插入和删除，最后压入的元素最先弹出，即 LIFO（后进先出）。',
    },
    {
      type: 'trace',
      q: '依次入栈 1、2、3，再连续出栈两次，得到的序列是？',
      options: ['1, 2', '2, 3', '3, 2', '3, 1'],
      answer: 2,
      explain: '入栈后栈顶是 3，第一次出栈得 3，第二次得 2。栈的输出顺序与输入顺序相反。',
    },
    {
      type: 'concept',
      q: '循环队列中，判断队满的条件（牺牲一个单元）是？',
      options: ['front == rear', '(rear + 1) % MaxSize == front', 'rear == MaxSize', 'front == 0'],
      answer: 1,
      explain: 'front == rear 是队空。为了区分，队满时 rear 的下一个位置就是 front，即 (rear + 1) % MaxSize == front。',
    },
    {
      type: 'trace',
      q: '循环队列 MaxSize = 8，front = 5，rear = 2，当前元素个数是？',
      options: ['3', '5', '6', '7'],
      answer: 1,
      explain: '(rear − front + MaxSize) % MaxSize = (2 − 5 + 8) % 8 = 5，共 5 个元素。',
    },
    {
      type: 'concept',
      q: '括号匹配必须使用栈，而不是队列，原因是？',
      options: ['栈更快', '右括号需要与最近的未匹配左括号配对', '队列不能存字符', '栈可以随机访问'],
      answer: 1,
      explain: '括号匹配遵循「最近未匹配优先」，正好对应栈的后进先出。队列会先弹出最早的左括号，顺序错误。',
    },
    {
      type: 'trace',
      q: '括号串 "([)]" 的匹配结果是？',
      options: ['合法', '不合法，因为 "(" 与 "]" 交叉', '合法但有多余括号', '无法判断'],
      answer: 1,
      explain: '扫描到 ")" 时，栈顶是 "["，与期望的 "(" 不符，立即判定不合法。这是典型的交叉错误。',
    },
    {
      type: 'concept',
      q: '单调栈求「下一个更大元素」的时间复杂度是？',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      answer: 0,
      explain: '每个元素最多入栈一次、出栈一次，总操作次数不超过 2n，因此是 O(n)。',
    },
    {
      type: 'concept',
      q: '用两个栈实现队列，出队操作的单次最坏复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      explain: '当 out 栈为空时，需要把 in 栈的 n 个元素全部倒入，单次 O(n)；但每个元素最多倒一次，所以均摊 O(1)。',
    },
    {
      type: 'concept',
      q: '递归调用之所以可能「栈溢出」，是因为？',
      options: ['递归函数写得太长', '每层调用都要占用系统调用栈空间', '递归不能用循环实现', '栈是先进先出的'],
      answer: 1,
      explain: '每层递归都会压入一个栈帧保存返回地址与局部变量，递归深度过大时栈空间耗尽，就是栈溢出。',
    },
    {
      type: 'code',
      q: '下面代码执行后，队列中的元素（从队头到队尾）是？\n\n q = deque()\n for x in [1, 2, 3]:\n     q.append(x)\n q.popleft()\n q.append(4)',
      options: ['1, 2, 3, 4', '2, 3, 4', '2, 3', '3, 4'],
      answer: 1,
      explain: '依次入队 1、2、3；popleft 弹出队头 1；再入队 4，队列变为 2、3、4。队列是先进先出，所以新元素只能排在队尾。',
    },
  ],
  resources: pick('hello', 'visualgo', 'usfca', 'leetcode150', 'zju'),
};

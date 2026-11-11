import { frame, T, circle, line, tag, stageTitle, rect } from '../viz/kit.js';
import { pick } from './resources.js';

const NODES = [
  { id: 'A', x: 120, y: 175 },
  { id: 'B', x: 270, y: 105 },
  { id: 'C', x: 270, y: 280 },
  { id: 'D', x: 420, y: 190 },
  { id: 'E', x: 565, y: 105 },
  { id: 'F', x: 565, y: 290 },
  { id: 'G', x: 690, y: 190 },
];

const EDGES = [
  ['A', 'B', 4],
  ['A', 'C', 2],
  ['B', 'C', 1],
  ['B', 'D', 5],
  ['C', 'D', 8],
  ['C', 'E', 10],
  ['D', 'E', 2],
  ['D', 'F', 6],
  ['E', 'F', 3],
  ['E', 'G', 4],
  ['F', 'G', 2],
];

function drawGraph(opts = {}) {
  const els = [];
  const pos = new Map(NODES.map((n) => [n.id, n]));
  const highlight = opts.highlightEdges || [];
  EDGES.forEach(([a, b, w]) => {
    const na = pos.get(a);
    const nb = pos.get(b);
    const dx = nb.x - na.x;
    const dy = nb.y - na.y;
    const len = Math.hypot(dx, dy) || 1;
    const isHi = highlight.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
    els.push(
      line(
        na.x + (dx / len) * 22,
        na.y + (dy / len) * 22,
        nb.x - (dx / len) * 22,
        nb.y - (dy / len) * 22,
        { color: isHi ? 'amber' : 'line', width: isHi ? 3 : 1.5 }
      )
    );
    if (opts.weights !== false) {
      els.push(
        T((na.x + nb.x) / 2, (na.y + nb.y) / 2 - 9, w, {
          size: 11,
          color: isHi ? 'amber' : 'muted',
          align: 'center',
          mono: true,
        })
      );
    }
  });
  NODES.forEach((n) => {
    const state = opts.stateOf ? opts.stateOf(n.id) : 'idle';
    els.push(circle(n.x, n.y, n.id, { r: 22, state, size: 14 }));
    if (opts.labels?.[n.id]) {
      els.push(T(n.x, n.y - 36, opts.labels[n.id], { size: 10, color: 'cyan', align: 'center', mono: true }));
    }
  });
  return { els, pos };
}

export default {
  id: 'ch09',
  slug: 'graph',
  num: 9,
  title: '图',
  subtitle: '点与边的关系网：遍历、最短路、拓扑排序',
  level: 5,
  minutes: 95,
  tags: ['408 必考', '面试高频', 'BFS / DFS'],
  lead:
    '图是现实世界最通用的建模方式：社交关系、路线规划、依赖关系、状态转移，都是图。图难在「选择」——用矩阵还是邻接表、BFS 还是 DFS、Dijkstra 还是 Floyd。这一章用动画把 BFS / DFS 的扩展顺序和 Dijkstra 的松弛过程走一遍，帮你把手算题变成直觉。',
  goals: [
    '根据稀疏 / 稠密选择邻接表或邻接矩阵，并算出空间',
    '手写 BFS 与 DFS，说明它们分别适合什么问题',
    '手工模拟 Dijkstra，写出每轮的 dist 与 prev',
    '判断有向图是否有环，写出拓扑排序序列',
  ],
  blocks: [
    {
      type: 'section',
      id: 's1',
      title: '图的存储：矩阵与邻接表',
      html: `
<p>图由顶点集合 V 与边集合 E 组成。按边是否有方向分有向图 / 无向图，按边是否有权重分带权图 / 无权图。</p>
<h3>两种存储方式</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th></th><th>邻接矩阵</th><th>邻接表</th></tr></thead>
    <tbody>
      <tr><td>空间</td><td><code>O(V²)</code></td><td><code>O(V + E)</code></td></tr>
      <tr><td>判断边 (u,v) 是否存在</td><td><code>O(1)</code></td><td><code>O(deg(u))</code></td></tr>
      <tr><td>遍历某点所有邻居</td><td><code>O(V)</code></td><td><code>O(deg(u))</code></td></tr>
      <tr><td>适用</td><td>稠密图</td><td>稀疏图</td></tr>
      <tr><td>无向图存储</td><td>对称矩阵，可压缩</td><td>每条边存两次</td></tr>
    </tbody>
  </table>
</div>
<p>无向图有 <code>Σdeg(v) = 2E</code>；有向图有 <code>Σ入度 = Σ出度 = E</code>。这两个公式在 408 选择题里经常用来反推边数。</p>
<h3>其它概念</h3>
<ul>
  <li><strong>连通图</strong>：任意两点都有路径。n 个顶点的连通图至少 n−1 条边（树），最多 <code>n(n−1)/2</code> 条边（完全图）。</li>
  <li><strong>强连通图</strong>：有向图中任意两点互相可达。</li>
  <li><strong>生成树</strong>：连通图的极小连通子图，含 n 个顶点、n−1 条边。</li>
  <li><strong>稠密图</strong>用 Prim（O(V²)），<strong>稀疏图</strong>用 Kruskal（O(E log E)）。</li>
</ul>
<div class="callout"><b>选型直觉：</b>V 是几万、E 也是几万，邻接矩阵就爆内存了，必须用邻接表；V 只有几百且边很多，矩阵更简单、判断边更快。</div>
`,
    },
    {
      type: 'section',
      id: 's2',
      title: 'BFS 与 DFS：两种扩展顺序',
      html: `
<p>两种遍历都要记录「访问过」的集合，避免重复访问与死循环。区别在于用队列还是栈：</p>
<ul>
  <li><strong>BFS</strong>：用队列。先访问起点，把它所有邻居入队，再依次处理。效果是<em>一层一层</em>向外扩散。</li>
  <li><strong>DFS</strong>：用栈（或递归）。沿一条路走到黑，走不动再回退。效果是<em>一条路深入到底</em>。</li>
</ul>
<h3>复杂度</h3>
<p>邻接表：每个顶点访问一次、每条边检查两次，<code>O(V + E)</code>。邻接矩阵：每个顶点都要扫描一整行，<code>O(V²)</code>。</p>
<h3>什么时候用哪个</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>问题</th><th>选择</th><th>原因</th></tr></thead>
    <tbody>
      <tr><td>无权图最短路径</td><td>BFS</td><td>按层扩展，第一次到达即最短</td></tr>
      <tr><td>连通分量 / 岛屿数量</td><td>DFS 或 BFS</td><td>把能到达的点标记完</td></tr>
      <tr><td>拓扑排序</td><td>DFS / Kahn</td><td>后序逆序或入度为零</td></tr>
      <tr><td>判断二分图</td><td>BFS 染色</td><td>层数奇偶即颜色</td></tr>
      <tr><td>路径存在性</td><td>DFS</td><td>不关心最短</td></tr>
    </tbody>
  </table>
</div>
<div class="callout warn"><b>易错：</b>BFS 的「访问标记」要在<strong>入队时</strong>就打，不能等出队才打，否则同一个点可能被重复入队，复杂度退化。DFS 递归版要注意递归深度。</div>
<h3>连通分量</h3>
<p>对每个未访问的顶点启动一次 BFS / DFS，能标记到的所有点构成一个连通分量。外层循环的次数就是连通分量个数。这是「岛屿数量」「省份数量」的核心。</p>
`,
    },
    {
      type: 'lab',
      id: 'traverse',
    },
    {
      type: 'section',
      id: 's3',
      title: 'Dijkstra：贪心地确定最短路',
      html: `
<p>Dijkstra 解决<strong>非负权</strong>单源最短路。维护一个 <code>dist</code> 数组，初始时起点为 0、其余为 ∞，每轮：</p>
<ol>
  <li>从未确定的顶点中，选出 <code>dist</code> 最小的 u，标记为已确定。</li>
  <li>用 u 去「松弛」它的邻居 v：若 <code>dist[u] + w(u,v) &lt; dist[v]</code>，就更新 <code>dist[v]</code> 与 <code>prev[v]</code>。</li>
</ol>
<p>正确性依赖一个事实：所有边权非负，所以当前 dist 最小的点不可能再被其它路径变得更短。若存在负权边，这个前提被破坏，必须用 Bellman-Ford 或 SPFA。</p>
<h3>复杂度</h3>
<ul>
  <li>朴素实现（每次线性找最小）：<code>O(V²)</code>，适合稠密图。</li>
  <li>优先队列优化：<code>O((V+E) log V)</code>，适合稀疏图。</li>
  <li>空间：<code>O(V + E)</code>（dist、prev、邻接表）。</li>
</ul>
<h3>408 手算模板</h3>
<p>画一张表：每列是一个顶点，每行是一轮。写清楚「已确定集合 S」「每轮选出的 u」「松弛后各点 dist」。最后按 prev 反向追溯路径。不要跳步，过程分比结果更值钱。</p>
<div class="callout exam"><b>常考对比：</b>Dijkstra 不能处理负权；Floyd 可以处理负权但不能有负环，时间 O(V³)，求所有点对；Bellman-Ford 可判负环，O(VE)。</div>
<h3>为什么不能有负权</h3>
<p>反例：A→B 权 2，A→C 权 5，C→B 权 −4。第一轮会确定 B（dist=2），但实际 A→C→B = 1 更短。说明「当前最小」不再安全。</p>
`,
    },
    {
      type: 'lab',
      id: 'dijkstra',
    },
    {
      type: 'section',
      id: 's4',
      title: '拓扑排序与最小生成树',
      html: `
<h3>拓扑排序（AOV 网）</h3>
<p>有向无环图（DAG）的拓扑序列满足：每条边 u→v 中，u 都排在 v 前面。两种做法：</p>
<ul>
  <li><strong>Kahn 算法</strong>：统计入度，把入度为 0 的点入队；出队一个点就把它加入结果，并让所有邻居入度减一；新的 0 入度点继续入队。若最后结果不足 V 个，说明有环。</li>
  <li><strong>DFS</strong>：后序遍历，把节点加入结果头部（或最后反转）。若 DFS 遇到正在访问的节点，说明有环。</li>
</ul>
<p>复杂度都是 <code>O(V + E)</code>。408 常考：给一个有向图，写出所有可能的拓扑序列，或判断某个序列是否合法。</p>
<h3>最小生成树（MST）</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>算法</th><th>思路</th><th>复杂度</th><th>适用</th></tr></thead>
    <tbody>
      <tr><td>Prim</td><td>从一个点开始，每次加入连接「已选集合」与「未选集合」的最小边</td><td>O(V²)</td><td>稠密图</td></tr>
      <tr><td>Kruskal</td><td>所有边排序，依次加入不构成环的边（并查集判环）</td><td>O(E log E)</td><td>稀疏图</td></tr>
    </tbody>
  </table>
</div>
<p>两者都是贪心，结果的总权值相同（可能有多棵不同的 MST）。「不能构成环」是关键约束。</p>
<div class="callout exam"><b>408 高频：</b>给图让手算 Prim / Kruskal 的选边顺序；判断拓扑序列是否合法；判断关键路径（AOE 网）的最早 / 最晚开始时间。这些都在选择题里反复出现。</div>
<h3>关键路径（AOE）</h3>
<p>顶点的最早开始时间 <code>ve</code> 按拓扑序正推，最晚开始时间 <code>vl</code> 按逆拓扑序反推。边的最早开始 <code>e = ve(u)</code>，最晚开始 <code>l = vl(v) − w</code>，<code>e == l</code> 的活动就是关键活动，连起来就是关键路径。缩短关键活动才能缩短总工期。</p>
`,
    },
    {
      type: 'section',
      id: 's5',
      title: '408 考点与面试问法',
      html: `
<h3>408 必背</h3>
<ul>
  <li>无向图 <code>Σdeg = 2E</code>；有向图入度和 = 出度和 = E。</li>
  <li>n 个顶点的连通图至少 n−1 条边；完全无向图 <code>n(n−1)/2</code> 条边。</li>
  <li>邻接矩阵空间 O(V²)，邻接表 O(V+E)。</li>
  <li>BFS / DFS 邻接表 O(V+E)，矩阵 O(V²)。</li>
  <li>Dijkstra 不能负权；Floyd O(V³) 可负权不可负环。</li>
  <li>拓扑排序 O(V+E)，结果不唯一。</li>
  <li>Prim O(V²) 稠密；Kruskal O(E log E) 稀疏。</li>
</ul>
<h3>易错</h3>
<ul>
  <li>BFS 出队才标记访问，导致重复入队。</li>
  <li>把 Dijkstra 用在有负权的图上。</li>
  <li>拓扑排序结果不足 V 个却认为正常（实际有环）。</li>
  <li>把「连通」与「强连通」混淆。</li>
  <li>Kruskal 选边时忘记用并查集判环。</li>
</ul>
<h3>面试问法</h3>
<ul>
  <li>「岛屿数量」→ DFS / BFS 连通分量。</li>
  <li>「课程表」→ 拓扑排序判环。</li>
  <li>「网络延迟时间」→ Dijkstra。</li>
  <li>「单词接龙」→ BFS 最短转换序列。</li>
  <li>「最小基因变化」→ BFS + 状态去重。</li>
</ul>
<div class="callout"><b>表达建议：</b>面试写图算法时，先说「图怎么存」（邻接表），再说「访问标记放在哪」，最后说复杂度。这三点说清楚，代码基本不会出大错。</div>
`,
    },
  ],
  labs: {
    traverse: {
      id: 'traverse',
      title: 'BFS / DFS：扩展顺序对照',
      desc: '切换算法与起点，观察队列 / 栈的内容变化，以及节点被访问的先后顺序。',
      inputs: [
        { key: 'alg', label: '算法', type: 'select', value: 'bfs', options: [{ value: 'bfs', label: 'BFS 队列' }, { value: 'dfs', label: 'DFS 栈' }] },
        { key: 'start', label: '起点', type: 'select', value: 'A', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] },
      ],
      build: ({ alg, start }) => {
        const startId = NODES.some((n) => n.id === start) ? start : 'A';
        const adj = new Map(NODES.map((n) => [n.id, []]));
        EDGES.forEach(([a, b]) => {
          adj.get(a).push(b);
          adj.get(b).push(a);
        });
        adj.forEach((list) => list.sort());

        const frames = [];
        const visited = new Set();
        const order = [];
        const container = [];
        const labels = {};

        const render = (caption, current, extra = {}) => {
          const graph = drawGraph({
            weights: false,
            stateOf: (id) => (id === current ? 'compare' : visited.has(id) ? 'done' : container.includes(id) ? 'active' : 'idle'),
            labels,
          });
          const els = [
            ...stageTitle(alg === 'bfs' ? 'BFS 广度优先' : 'DFS 深度优先', alg === 'bfs' ? '队列：一层一层向外扩散' : '栈：一条路走到黑'),
            ...graph.els,
            tag(40, 400, alg === 'bfs' ? '队列（左出右进）' : '栈（右进右出）', { color: 'violet', size: 11 }),
            T(40, 430, container.length ? container.join('  ') : '（空）', { size: 13, color: 'text', mono: true }),
            tag(40, 466, `访问顺序：${order.length ? order.join(' → ') : '—'}`, { color: 'green', size: 11 }),
          ];
          return frame(caption, els, {
            stats: { 容器: container.length, 已访问: visited.size },
            codeLine: extra.codeLine,
          });
        };

        if (alg === 'bfs') {
          visited.add(startId);
          container.push(startId);
          frames.push(render(`BFS 从 ${startId} 开始：先访问起点，并立即标记为已访问，然后入队。`, startId, { codeLine: [2, 3, 4] }));

          while (container.length) {
            const u = container.shift();
            order.push(u);
            labels[u] = `第 ${order.length} 个`;
            frames.push(render(`出队 ${u}，访问它。接下来把 ${u} 所有未访问的邻居入队。`, u, { codeLine: [5, 6] }));

            adj.get(u).forEach((v) => {
              if (!visited.has(v)) {
                visited.add(v);
                container.push(v);
                frames.push(render(`邻居 ${v} 未访问：标记并入队。入队时就标记，避免重复入队。`, v, { codeLine: [7, 8] }));
              }
            });
          }
          frames.push(render(`队列为空，BFS 结束。访问顺序：${order.join(' → ')}。每个点只入队一次，复杂度 O(V+E)。`, '', { codeLine: [9] }));
        } else {
          container.push(startId);
          frames.push(render(`DFS 从 ${startId} 开始：把起点压栈。`, startId, { codeLine: [2, 3] }));

          while (container.length) {
            const u = container.pop();
            if (visited.has(u)) {
              frames.push(render(`弹出 ${u}，它已被访问过，跳过。`, u, { codeLine: [5, 6] }));
              continue;
            }
            visited.add(u);
            order.push(u);
            labels[u] = `第 ${order.length} 个`;
            frames.push(render(`弹出 ${u}，访问它。然后把未访问的邻居压栈（为了按字母顺序访问，逆序压栈）。`, u, { codeLine: [7, 8] }));

            const neighbors = adj.get(u).filter((v) => !visited.has(v));
            [...neighbors].reverse().forEach((v) => {
              container.push(v);
              frames.push(render(`把邻居 ${v} 压栈。下一次会先弹出栈顶元素。`, v, { codeLine: [9] }));
            });
          }
          frames.push(render(`栈为空，DFS 结束。访问顺序：${order.join(' → ')}。复杂度 O(V+E)。`, '', { codeLine: [10] }));
        }
        return frames;
      },
      code: `def bfs(graph, start):
    visited = {start}
    q = deque([start])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in visited:
                visited.add(v)     # 入队时就标记
                q.append(v)
    return order


def dfs(graph, start):
    visited = set()
    stack = [start]
    order = []
    while stack:
        u = stack.pop()
        if u in visited:
            continue
        visited.add(u)
        order.append(u)
        for v in reversed(graph[u]):
            if v not in visited:
                stack.append(v)
    return order`,
      note: 'BFS 的访问标记必须在入队时完成；DFS 用迭代时，出栈后要再判一次是否访问过。',
    },
    dijkstra: {
      id: 'dijkstra',
      title: 'Dijkstra：逐轮松弛',
      desc: '每轮选出 dist 最小的未确定节点，松弛它的邻居。观察 dist 与 prev 如何更新。',
      inputs: [
        { key: 'start', label: '起点', type: 'select', value: 'A', options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'] },
      ],
      build: ({ start }) => {
        const startId = NODES.some((n) => n.id === start) ? start : 'A';
        const adj = new Map(NODES.map((n) => [n.id, []]));
        EDGES.forEach(([a, b, w]) => {
          adj.get(a).push([b, w]);
          adj.get(b).push([a, w]);
        });
        adj.forEach((list) => list.sort((a, b) => a[0].localeCompare(b[0])));

        const dist = Object.fromEntries(NODES.map((n) => [n.id, Infinity]));
        const prev = Object.fromEntries(NODES.map((n) => [n.id, null]));
        const done = new Set();
        dist[startId] = 0;
        const frames = [];
        let relaxCount = 0;

        const render = (caption, current, extra = {}) => {
          const graph = drawGraph({
            stateOf: (id) => (id === current ? 'compare' : done.has(id) ? 'done' : dist[id] < Infinity ? 'active' : 'idle'),
            highlightEdges: extra.edges || [],
            labels: Object.fromEntries(NODES.map((n) => [n.id, dist[n.id] === Infinity ? '∞' : String(dist[n.id])])),
          });

          const tx = 730;
          const ty = 92;
          const els = [
            ...stageTitle('Dijkstra 最短路', `起点 ${startId}，每轮确定一个 dist 最小的点`),
            ...graph.els,
            tag(tx, ty - 12, 'dist / prev', { color: 'cyan', size: 10.5 }),
          ];
          NODES.forEach((n, i) => {
            const y = ty + 14 + i * 30;
            const locked = done.has(n.id);
            els.push(
              rect(tx, y, 250, 26, {
                color: locked ? 'green' : n.id === current ? 'cyan' : 'line',
                fill: locked ? 'rgba(52,211,153,0.1)' : n.id === current ? 'rgba(34,211,238,0.1)' : undefined,
                radius: 5,
              }),
              T(tx + 12, y + 13, n.id, { size: 12, color: 'text', mono: true, bold: true }),
              T(tx + 50, y + 13, dist[n.id] === Infinity ? '∞' : dist[n.id], {
                size: 12,
                color: dist[n.id] === Infinity ? 'muted' : 'cyan',
                mono: true,
              }),
              T(tx + 110, y + 13, prev[n.id] ? `prev=${prev[n.id]}` : '—', { size: 10.5, color: 'muted', mono: true }),
              T(tx + 196, y + 13, locked ? '已确定' : '候选', { size: 9.5, color: locked ? 'green' : 'muted', mono: true })
            );
          });
          els.push(
            tag(40, 486, `已确定 ${done.size}/${NODES.length}`, { color: 'green', size: 11 }),
            tag(200, 486, `松弛 ${relaxCount} 次`, { color: 'amber', size: 11 }),
            T(360, 486, extra.note || '红色边：本轮正在尝试松弛', { size: 11, color: 'muted' })
          );
          return frame(caption, els, { stats: { 已确定: done.size, 松弛: relaxCount } });
        };

        frames.push(render(`初始化：dist[${startId}] = 0，其余为 ∞。已确定集合为空。`, null, { note: 'dist 表示从起点到该点的当前最短估计' }));

        for (let iter = 0; iter < NODES.length; iter += 1) {
          let u = null;
          let best = Infinity;
          NODES.forEach((n) => {
            if (!done.has(n.id) && dist[n.id] < best) {
              best = dist[n.id];
              u = n.id;
            }
          });
          if (u === null) {
            frames.push(render('剩下的点 dist 都是 ∞，说明从起点不可达，结束。', null));
            break;
          }
          frames.push(render(`选出未确定点中 dist 最小的 ${u}（dist = ${dist[u]}），它的最短路就此确定。`, u, { note: '非负权保证：之后不可能有更短的路径到达它' }));
          done.add(u);

          for (const [v, w] of adj.get(u)) {
            if (done.has(v)) continue;
            const candidate = dist[u] + w;
            frames.push(
              render(`尝试松弛 ${u} → ${v}：dist[${u}] + ${w} = ${candidate}，当前 dist[${v}] = ${dist[v] === Infinity ? '∞' : dist[v]}。`, u, {
                edges: [[u, v]],
                note: candidate < dist[v] ? '更短，更新 dist 与 prev' : '不更短，保持不变',
              })
            );
            if (candidate < dist[v]) {
              dist[v] = candidate;
              prev[v] = u;
              relaxCount += 1;
              frames.push(render(`更新 dist[${v}] = ${candidate}，prev[${v}] = ${u}。`, u, { edges: [[u, v]] }));
            }
          }
        }

        const paths = NODES.map((n) => {
          if (dist[n.id] === Infinity) return `${n.id}: 不可达`;
          const path = [];
          let cur = n.id;
          while (cur) {
            path.unshift(cur);
            cur = prev[cur];
          }
          return `${n.id}: ${dist[n.id]}（${path.join('→')}）`;
        });
        frames.push(
          render(`全部确定完成。最短路结果：${paths.join('；')}。时间复杂度 O(V²)（朴素实现）。`, null, {
            note: '若图有负权边，Dijkstra 不再正确',
          })
        );
        return frames;
      },
      code: `import heapq


def dijkstra(graph, start):
    dist = {u: float('inf') for u in graph}
    prev = {u: None for u in graph}
    dist[start] = 0
    pq = [(0, start)]              # (距离, 节点)

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue               # 过期条目，跳过
        for v, w in graph[u]:
            nd = d + w
            if nd < dist[v]:       # 松弛
                dist[v] = nd
                prev[v] = u
                heapq.heappush(pq, (nd, v))
    return dist, prev

# 朴素实现 O(V²)：每轮线性找最小
# 优先队列 O((V+E) log V)
# 不能处理负权边 → 用 Bellman-Ford / SPFA`,
      note: '关键动作叫「松弛」：若经过 u 到 v 更短，就更新 v 的距离与前驱。所有边权非负时，Dijkstra 才正确。',
    },
  },
  codes: [
    {
      name: 'Python',
      lang: 'py',
      code: `from collections import deque
import heapq


def build_adj(edges, n, directed=False):
    """邻接表：O(V+E)"""
    g = [[] for _ in range(n)]
    for u, v, w in edges:
        g[u].append((v, w))
        if not directed:
            g[v].append((u, w))
    return g


def bfs_shortest(g, s, t):
    """无权图最短路：BFS，第一次到达即最短"""
    dist = [-1] * len(g)
    dist[s] = 0
    q = deque([s])
    while q:
        u = q.popleft()
        if u == t:
            return dist[u]
        for v, _ in g[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return -1


def topo_sort(n, edges):
    """Kahn 拓扑排序，返回序列；有环则长度不足 n"""
    g = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        g[u].append(v)
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []


def kruskal(n, edges):
    """最小生成树：边排序 + 并查集判环"""
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = 0
    used = 0
    for w, u, v in sorted((w, u, v) for u, v, w in edges):
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += w
            used += 1
            if used == n - 1:
                break
    return total if used == n - 1 else -1`,
    },
    {
      name: 'C 伪代码',
      lang: 'c',
      code: `/* 408 风格：邻接矩阵 + BFS */
#define MaxV 100
typedef struct {
    int edge[MaxV][MaxV];
    int vexnum, arcnum;
} MGraph;

void BFS(MGraph G, int v, bool visited[]) {
    int Q[MaxV], front = 0, rear = 0;
    visit(v);
    visited[v] = true;
    Q[rear++] = v;                  /* 入队时标记 */
    while (front != rear) {
        int u = Q[front++];
        for (int w = 0; w < G.vexnum; w++) {
            if (G.edge[u][w] && !visited[w]) {
                visit(w);
                visited[w] = true;
                Q[rear++] = w;
            }
        }
    }
}

/* Dijkstra 朴素实现 O(V^2) */
void Dijkstra(MGraph G, int s, int dist[], int path[]) {
    bool done[MaxV] = {false};
    for (int i = 0; i < G.vexnum; i++) {
        dist[i] = G.edge[s][i];
        path[i] = (dist[i] < INF) ? s : -1;
    }
    dist[s] = 0;
    done[s] = true;
    for (int k = 1; k < G.vexnum; k++) {
        int u = -1, best = INF;
        for (int i = 0; i < G.vexnum; i++)
            if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
        if (u == -1) break;
        done[u] = true;
        for (int v = 0; v < G.vexnum; v++)
            if (!done[v] && dist[u] + G.edge[u][v] < dist[v]) {
                dist[v] = dist[u] + G.edge[u][v];
                path[v] = u;
            }
    }
}`,
    },
  ],
  complexity: {
    title: '图算法复杂度',
    rows: [
      ['BFS / DFS（邻接表）', 'O(V+E)', 'O(V+E)', 'O(V)', '需 visited 数组'],
      ['BFS / DFS（邻接矩阵）', 'O(V²)', 'O(V²)', 'O(V)', '每点扫一行'],
      ['Dijkstra（朴素）', 'O(V²)', 'O(V²)', 'O(V)', '适合稠密图'],
      ['Dijkstra（优先队列）', 'O((V+E) log V)', 'O((V+E) log V)', 'O(V+E)', '适合稀疏图'],
      ['Floyd', 'O(V³)', 'O(V³)', 'O(V²)', '可负权，不可负环'],
      ['拓扑排序', 'O(V+E)', 'O(V+E)', 'O(V)', '结果可能不唯一'],
      ['Kruskal', 'O(E log E)', 'O(E log E)', 'O(V)', '并查集判环'],
    ],
  },
  exam: {
    points: [
      '邻接矩阵与邻接表的空间、适用场景、度计算。',
      'BFS / DFS 的访问序列与复杂度。',
      'Dijkstra 每轮的 dist / prev / 已确定集合。',
      '拓扑排序序列是否合法、是否有环。',
      'Prim / Kruskal 选边顺序与最小生成树权值。',
      '关键路径的 ve / vl 计算。',
    ],
    pitfalls: [
      'BFS 标记时机错误导致重复入队。',
      'Dijkstra 用在有负权的图上。',
      '把拓扑排序结果不唯一当成错误。',
      '混淆连通图与强连通图。',
    ],
  },
  interview: {
    points: [
      '图题先问清楚是有向 / 无向、是否带权、是否可能有环。',
      '网格题本质是图：上下左右是边，用 BFS / DFS + visited。',
      '拓扑排序是「依赖关系」类问题的标准解法。',
      'Dijkstra 用优先队列，Bellman-Ford 可判负环。',
    ],
    problems: [
      { name: '岛屿数量', diff: '中等', url: 'https://leetcode.cn/problems/number-of-islands/' },
      { name: '课程表', diff: '中等', url: 'https://leetcode.cn/problems/course-schedule/' },
      { name: '课程表 II', diff: '中等', url: 'https://leetcode.cn/problems/course-schedule-ii/' },
      { name: '网络延迟时间', diff: '中等', url: 'https://leetcode.cn/problems/network-delay-time/' },
      { name: '单词接龙', diff: '困难', url: 'https://leetcode.cn/problems/word-ladder/' },
    ],
  },
  quiz: [
    {
      type: 'concept',
      q: 'n 个顶点的无向连通图至少有多少条边？',
      options: ['n', 'n−1', 'n(n−1)/2', '2n'],
      answer: 1,
      explain: '连通图的极小连通子图是生成树，有 n−1 条边。少于 n−1 条一定不连通。',
    },
    {
      type: 'concept',
      q: '稀疏图更适合用哪种存储方式？',
      options: ['邻接矩阵', '邻接表', '完全二叉树', '哈希表'],
      answer: 1,
      explain: '邻接表空间 O(V+E)，稀疏图 E 远小于 V²，能省大量空间；邻接矩阵固定 O(V²)。',
    },
    {
      type: 'concept',
      q: 'BFS 使用什么数据结构？',
      options: ['栈', '队列', '堆', '并查集'],
      answer: 1,
      explain: 'BFS 按层扩展，需要先进先出，用队列。DFS 用栈或递归。',
    },
    {
      type: 'concept',
      q: 'Dijkstra 算法不能处理哪种图？',
      options: ['有向图', '无向图', '带负权边的图', '稠密图'],
      answer: 2,
      explain: 'Dijkstra 依赖「当前 dist 最小的点已确定」这一性质，负权边会破坏它。负权图要用 Bellman-Ford / SPFA。',
    },
    {
      type: 'concept',
      q: '拓扑排序的结果？',
      options: ['唯一', '可能不唯一', '一定按字典序', '与入度无关'],
      answer: 1,
      explain: '同一层有多个入度为 0 的节点时，选择顺序不同会得到不同的合法拓扑序列。',
    },
    {
      type: 'concept',
      q: '判断有向图是否有环，可以用？',
      options: ['BFS 染色', '拓扑排序后检查节点数', 'Prim 算法', 'Floyd 算法'],
      answer: 1,
      explain: 'Kahn 拓扑排序若最终结果少于 V 个节点，说明剩下的节点互相依赖，存在环。',
    },
    {
      type: 'concept',
      q: 'Kruskal 算法适合什么图？',
      options: ['稠密图', '稀疏图', '有负权的图', '有环的图'],
      answer: 1,
      explain: 'Kruskal 复杂度 O(E log E)，边少时更快。稠密图用 Prim 的 O(V²) 更合适。',
    },
    {
      type: 'trace',
      q: '无向图有 10 条边，所有顶点度数之和是？',
      options: ['10', '15', '20', '25'],
      answer: 2,
      explain: '无向图中每条边贡献 2 个度，Σdeg = 2E = 20。',
    },
    {
      type: 'concept',
      q: 'BFS 能求无权图最短路，是因为？',
      options: ['它用栈', '按层扩展，第一次到达即最短', '它会排序', '它用并查集'],
      answer: 1,
      explain: 'BFS 按距离起点的层数扩展，第一次访问某个点时走的就是最少边数路径。',
    },
    {
      type: 'concept',
      q: 'Dijkstra 朴素实现的时间复杂度是？',
      options: ['O(V)', 'O(V+E)', 'O(V²)', 'O(V³)'],
      answer: 2,
      explain: '每轮线性扫描找最小 dist，共 V 轮，每轮 O(V)，总计 O(V²)。用优先队列可优化到 O((V+E) log V)。',
    },
    {
      type: 'code',
      q: '有向图边为 A→B、A→C、B→D、C→E。从 A 出发做 BFS，可能的访问顺序是？',
      options: ['A B C D E', 'A B D C E', 'A D B C E', 'A E C B D'],
      answer: 0,
      explain: 'BFS 按层扩展：第 1 层 A，第 2 层 B、C，第 3 层 D、E。A B C D E 是合法顺序；同层顺序取决于邻居入队顺序。',
    },
  ],
  resources: pick('hello', 'visualgo', 'oi', 'mit6006', 'zju'),
};

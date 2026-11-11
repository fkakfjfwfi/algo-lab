/** 已核验可访问的权威资料来源（2026-11 实测） */
export const RES = {
  hello: {
    name: 'Hello 算法',
    url: 'https://www.hello-algo.com/',
    note: '开源免费教材，动画图解 + 多语言代码，零基础首选通读材料',
  },
  oi: {
    name: 'OI Wiki',
    url: 'https://oi-wiki.org/',
    note: '算法百科，查冷门算法、复杂度推导与实现细节',
  },
  visualgo: {
    name: 'VisuAlgo（中文）',
    url: 'https://visualgo.net/zh',
    note: '24 个可交互动画模块，排序 / 树 / 图都能亲手操作',
  },
  usfca: {
    name: 'USF 数据结构可视化',
    url: 'https://www.cs.usfca.edu/~galles/visualization/Algorithms.html',
    note: 'David Galles 的单步动画集合，BST / AVL / 哈希对照学习',
  },
  leetcode150: {
    name: 'LeetCode 面试经典 150',
    url: 'https://leetcode.cn/studyplan/top-interview-150/',
    note: '面试考点覆盖最全的官方题单，按专题推进',
  },
  leetcode75: {
    name: 'LeetCode 75',
    url: 'https://leetcode.cn/studyplan/leetcode-75/',
    note: '精简版题单，时间紧时先刷这一套',
  },
  mit6006: {
    name: 'MIT 6.006 算法导论（OCW）',
    url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
    note: '英文公开课，视频 + 讲义 + 习题，适合想打严实基础的人',
  },
  zju: {
    name: '浙江大学《数据结构》MOOC',
    url: 'https://www.icourse163.org/course/ZJU-93001',
    note: '陈越、何钦铭主讲，中文体系最完整的入门课，408 友好',
  },
  thu: {
    name: '清华邓俊辉《数据结构》',
    url: 'https://next.xuetangx.com/course/THU08091000384/4231547',
    note: '学堂在线，树 / 图 / 复杂度讲解严谨，配套 C++ 教材',
  },
  pta: {
    name: 'PTA 拼题 A',
    url: 'https://pintia.cn/',
    note: '浙大数据结构课程的配套免费题目集，适合课后巩固',
  },
  algoPy: {
    name: 'TheAlgorithms / Python',
    url: 'https://github.com/TheAlgorithms/Python',
    note: '按主题分类的 Python 算法实现合集，查实现写法',
  },
  algoViz: {
    name: 'Algorithm Visualizer',
    url: 'https://github.com/algorithm-visualizer/algorithm-visualizer',
    note: '开源算法可视化平台，可参考它的动画组织方式',
  },
};

export function pick(...keys) {
  return keys.map((k) => RES[k]).filter(Boolean);
}

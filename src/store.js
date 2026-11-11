/**
 * 轻量状态存储：进度 / 自测 / 错题本 / 连续打卡 / 主题
 * 全部落在 localStorage，无后端；GitHub Pages 静态托管可用。
 */

const KEY = 'algolab.state.v1';
const DAY = 24 * 60 * 60 * 1000;

const defaults = () => ({
  version: 1,
  settings: { theme: 'dark', route: 'sde', speed: 1 },
  chapters: {}, // { [id]: { visitedAt, answers: { [qi]: { chosen, correct } }, done, lastAt } }
  wrong: [], // [{ id, chapterId, chapterTitle, qi, stem, optionText, chosenText, answerText, explain, at, resolved }]
  days: [], // ['2026-11-11']
  xp: 0,
});

let state = null;

function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function safeParse(raw) {
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return null;
    return parsed;
  } catch {
    return null;
  }
}

export function load() {
  if (state) return state;
  const base = defaults();
  let raw = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    raw = null;
  }
  const saved = raw ? safeParse(raw) : null;
  if (saved) {
    state = {
      ...base,
      ...saved,
      settings: { ...base.settings, ...(saved.settings || {}) },
      chapters: saved.chapters && typeof saved.chapters === 'object' ? saved.chapters : {},
      wrong: Array.isArray(saved.wrong) ? saved.wrong : [],
      days: Array.isArray(saved.days) ? saved.days : [],
    };
  } else {
    state = base;
  }
  return state;
}

export function save() {
  if (!state) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* 隐私模式下静默失败 */
  }
}

export function getState() {
  return load();
}

export function setTheme(theme) {
  const s = load();
  s.settings.theme = theme === 'light' ? 'light' : 'dark';
  save();
}

export function setRoute(route) {
  const s = load();
  s.settings.route = route === 'exam' ? 'exam' : 'sde';
  save();
}

export function setSpeed(speed) {
  const s = load();
  s.settings.speed = Number(speed) || 1;
  save();
}

function todayKey(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** 记录当天访问，返回连续天数 */
export function touchDay() {
  const s = load();
  const key = todayKey();
  if (!s.days.includes(key)) {
    s.days.push(key);
    s.days = s.days.slice(-400);
    save();
  }
  return streak();
}

export function streak() {
  const s = load();
  if (!s.days.length) return 0;
  const set = new Set(s.days);
  let count = 0;
  const cursor = new Date();
  if (!set.has(todayKey(cursor))) {
    cursor.setTime(cursor.getTime() - DAY);
    if (!set.has(todayKey(cursor))) return 0;
  }
  while (set.has(todayKey(cursor))) {
    count += 1;
    cursor.setTime(cursor.getTime() - DAY);
  }
  return count;
}

export function chapterState(chapterId) {
  const s = load();
  if (!s.chapters[chapterId]) {
    s.chapters[chapterId] = { visitedAt: null, answers: {}, done: false, lastAt: null };
  }
  return s.chapters[chapterId];
}

export function touchChapter(chapterId) {
  const s = load();
  const cs = chapterState(chapterId);
  if (!cs.visitedAt) cs.visitedAt = Date.now();
  cs.lastAt = Date.now();
  save();
  return cs;
}

export function markDone(chapterId, done = true) {
  const cs = chapterState(chapterId);
  cs.done = done;
  save();
  return cs;
}

/** 清空本章答题记录（不影响错题本） */
export function resetQuiz(chapterId) {
  const cs = chapterState(chapterId);
  cs.answers = {};
  cs.done = false;
  save();
  return cs;
}

/** 保存一次答题结果，返回 { correct, already } */
export function recordAnswer(chapterId, chapterTitle, question, qi, chosenIndex) {
  const s = load();
  const cs = chapterState(chapterId);
  const already = cs.answers[qi];
  const correct = chosenIndex === question.answer;
  cs.answers[qi] = { chosen: chosenIndex, correct };
  cs.lastAt = Date.now();

  const wrongId = `${chapterId}:${qi}`;
  if (!correct) {
    const existing = s.wrong.find((w) => w.id === wrongId);
    const entry = {
      id: wrongId,
      chapterId,
      chapterTitle,
      qi,
      stem: question.q,
      chosenText: question.options[chosenIndex],
      answerText: question.options[question.answer],
      explain: question.explain,
      at: Date.now(),
      resolved: false,
    };
    if (existing) {
      Object.assign(existing, entry, { attempts: (existing.attempts || 1) + 1 });
    } else {
      s.wrong.unshift({ ...entry, attempts: 1 });
    }
    s.wrong = s.wrong.slice(0, 200);
  } else {
    const existing = s.wrong.find((w) => w.id === wrongId);
    if (existing) existing.resolved = true;
  }
  save();
  return { correct, already: Boolean(already) };
}

export function quizStats(chapterId) {
  const cs = chapterState(chapterId);
  const answers = Object.values(cs.answers || {});
  const answered = answers.length;
  const right = answers.filter((a) => a.correct).length;
  return { answered, right, wrong: answered - right };
}

export function chapterProgress(chapter, quizLen) {
  const cs = chapterState(chapter.id);
  const answered = Object.keys(cs.answers || {}).length;
  const ratio = quizLen ? Math.min(1, answered / quizLen) : 0;
  if (cs.done) return 1;
  return Math.round(ratio * 100) / 100;
}

export function overallStats(chapters) {
  const s = load();
  let answered = 0;
  let right = 0;
  let done = 0;
  let quizTotal = 0;
  chapters.forEach((ch) => {
    const cs = s.chapters[ch.id] || { answers: {}, done: false };
    const ans = Object.values(cs.answers || {});
    answered += ans.length;
    right += ans.filter((a) => a.correct).length;
    if (cs.done) done += 1;
    quizTotal += (ch.quiz || []).length;
  });
  const total = chapters.length || 1;
  const progress = Math.round(
    chapters.reduce((acc, ch) => acc + chapterProgress(ch, (ch.quiz || []).length), 0) / total * 100
  );
  return {
    progress,
    done,
    total,
    answered,
    right,
    accuracy: answered ? Math.round((right / answered) * 100) : 0,
    quizTotal,
    streak: streak(),
    wrongOpen: s.wrong.filter((w) => !w.resolved).length,
    xp: s.xp || 0,
  };
}

export function getWrong({ includeResolved = false } = {}) {
  const s = load();
  return s.wrong.filter((w) => includeResolved || !w.resolved);
}

export function resolveWrong(id) {
  const s = load();
  const item = s.wrong.find((w) => w.id === id);
  if (item) item.resolved = true;
  save();
}

export function removeWrong(id) {
  const s = load();
  s.wrong = s.wrong.filter((w) => w.id !== id);
  save();
}

export function clearResolved() {
  const s = load();
  s.wrong = s.wrong.filter((w) => !w.resolved);
  save();
}

export function resetAll() {
  const s = load();
  const theme = s.settings.theme;
  state = defaults();
  state.settings.theme = theme;
  save();
}

export function exportState() {
  return clone(load());
}

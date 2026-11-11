/** 章节实验室共用的输入解析 */
export const SEP = /[\s,，、]+/;

export function parseList(text, max = 9) {
  const nums = String(text)
    .split(SEP)
    .filter(Boolean)
    .map(Number)
    .filter((n) => Number.isFinite(n));
  if (!nums.length) throw new Error('至少输入一个数字');
  return nums.slice(0, max).map((n) => Math.round(n));
}

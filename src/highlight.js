/** 极简语法高亮：仅覆盖教材示例里出现的 Python / C 语法，避免引入重依赖。 */

const PY = new Set([
  'def', 'return', 'if', 'elif', 'else', 'for', 'while', 'in', 'not', 'and', 'or', 'None', 'True',
  'False', 'class', 'import', 'from', 'as', 'break', 'continue', 'pass', 'lambda', 'yield', 'with',
  'try', 'except', 'raise', 'is', 'global', 'nonlocal', 'del', 'assert', 'async', 'await',
]);

const PY_BUILTIN = new Set([
  'len', 'range', 'print', 'min', 'max', 'sum', 'sorted', 'list', 'dict', 'set', 'int', 'str',
  'float', 'bool', 'enumerate', 'zip', 'abs', 'any', 'all', 'hash', 'ord', 'chr', 'append', 'pop',
  'self', 'heapq', 'defaultdict', 'deque', 'inf',
]);

const C = new Set([
  'int', 'void', 'char', 'float', 'double', 'long', 'short', 'unsigned', 'signed', 'struct',
  'typedef', 'return', 'if', 'else', 'for', 'while', 'do', 'switch', 'case', 'default', 'break',
  'continue', 'const', 'static', 'sizeof', 'NULL', 'true', 'false', 'bool', 'include', 'define',
]);

const C_BUILTIN = new Set(['malloc', 'free', 'printf', 'scanf', 'memset', 'memcpy', 'strlen', 'swap']);

const JAVA = new Set([
  'public', 'private', 'protected', 'class', 'interface', 'static', 'final', 'abstract', 'extends',
  'implements', 'this', 'super', 'new', 'null', 'true', 'false', 'synchronized', 'instanceof',
  'import', 'package', 'throws', 'throw', 'try', 'catch', 'finally', 'byte', 'short', 'Integer',
  'String', 'StringBuilder', 'Character', 'Boolean', 'Long', 'Double', 'List', 'ArrayList', 'Map',
  'HashMap', 'Set', 'HashSet', 'Deque', 'ArrayDeque', 'Queue', 'LinkedList', 'PriorityQueue',
  'Stack', 'Arrays', 'Collections', 'Objects', 'Math', 'TreeNode', 'ListNode', 'Node', 'Iterator',
]);

const CPP = new Set([
  ...C,
  'class', 'public', 'private', 'protected', 'template', 'typename', 'namespace', 'using', 'new',
  'delete', 'nullptr', 'auto', 'vector', 'string', 'unordered_map', 'unordered_set', 'map', 'set',
  'queue', 'stack', 'priority_queue', 'pair', 'sort', 'size_t', 'cout', 'endl', 'min', 'max',
  'INT_MAX', 'INT_MIN', 'swap', 'begin', 'end', 'push_back', 'pop_back', 'emplace_back',
]);

const TOKEN_RE =
  /(\/\/[^\n]*|#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

export function highlightLine(line, lang = 'py') {
  const isPy = lang === 'py';
  const kws = isPy ? PY : lang === 'java' ? JAVA : lang === 'cpp' ? CPP : C;
  const builtins = isPy ? PY_BUILTIN : lang === 'java' ? JAVA : lang === 'cpp' ? CPP : C_BUILTIN;
  let out = '';
  let last = 0;
  for (const m of line.matchAll(TOKEN_RE)) {
    const [raw] = m;
    const start = m.index;
    if (start > last) out += escapeHtml(line.slice(last, start));
    const after = line.slice(start + raw.length);
    if (m[1]) {
      out += `<span class="cm">${escapeHtml(raw)}</span>`;
    } else if (m[2]) {
      out += `<span class="st">${escapeHtml(raw)}</span>`;
    } else if (m[3]) {
      out += `<span class="num">${raw}</span>`;
    } else if (m[4]) {
      if (kws.has(raw)) out += `<span class="kw">${raw}</span>`;
      else if (builtins.has(raw)) out += `<span class="fn">${raw}</span>`;
      else if (/^\s*\(/.test(after)) out += `<span class="fn">${raw}</span>`;
      else out += escapeHtml(raw);
    }
    last = start + raw.length;
  }
  if (last < line.length) out += escapeHtml(line.slice(last));
  return out || '&nbsp;';
}

export function highlightCode(code, lang = 'py') {
  return code.split('\n').map((line) => highlightLine(line, lang)).join('\n');
}

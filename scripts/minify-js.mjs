// Minificateur JS léger sans dépendance externe (commentaires + espaces redondants)
// Préserve 100 % des chaînes, templates, expressions régulières et fins de ligne (ASI sûr).

const ID_RE = /[A-Za-z0-9_$]/;
const REGEX_AFTER_CHAR = new Set([
  '', '(', '[', '{', ',', ';', ':', '=', '!', '&', '|', '?', '+', '-', '*', '/', '%', '^', '~', '<', '>', '\n'
]);
const REGEX_AFTER_WORD = new Set([
  'return', 'case', 'throw', 'in', 'of', 'typeof', 'void', 'delete', 'new', 'yield', 'await', 'else', 'do'
]);

function skipQuoted(code, i, quote) {
  const n = code.length;
  let j = i + 1;
  while (j < n) {
    if (code[j] === '\\') { j += 2; continue; }
    if (code[j] === quote) return j + 1;
    j++;
  }
  return n;
}

function skipTemplate(code, i) {
  const n = code.length;
  let j = i + 1;
  while (j < n) {
    const c = code[j];
    if (c === '\\') { j += 2; continue; }
    if (c === '`') return j + 1;
    if (c === '$' && code[j + 1] === '{') {
      j += 2;
      let depth = 1;
      while (j < n && depth > 0) {
        const ch = code[j];
        if (ch === '\'' || ch === '"') { j = skipQuoted(code, j, ch); continue; }
        if (ch === '`') { j = skipTemplate(code, j); continue; }
        if (ch === '/' && code[j + 1] === '/') {
          j += 2; while (j < n && code[j] !== '\n') j++;
          continue;
        }
        if (ch === '/' && code[j + 1] === '*') {
          j += 2; while (j < n && !(code[j] === '*' && code[j + 1] === '/')) j++;
          j += 2; continue;
        }
        if (ch === '{') depth++;
        else if (ch === '}') depth--;
        j++;
      }
      continue;
    }
    j++;
  }
  return n;
}

export function minifyJs(code) {
  const out = [];
  const n = code.length;
  let i = 0;
  let lastChar = '';
  let lastWord = '';

  const push = s => {
    if (!s) return;
    out.push(s);
    lastChar = s[s.length - 1];
  };

  while (i < n) {
    const c = code[i];
    const c2 = code[i + 1];

    if (c === '\'' || c === '"') {
      const end = skipQuoted(code, i, c);
      push(code.slice(i, end));
      lastWord = '';
      i = end;
      continue;
    }
    if (c === '`') {
      const end = skipTemplate(code, i);
      push(code.slice(i, end));
      lastWord = '';
      i = end;
      continue;
    }
    if (c === '/' && c2 === '/') {
      i += 2;
      while (i < n && code[i] !== '\n') i++;
      continue;
    }
    if (c === '/' && c2 === '*') {
      i += 2;
      while (i < n && !(code[i] === '*' && code[i + 1] === '/')) i++;
      i += 2;
      continue;
    }
    if (c === '/' && (REGEX_AFTER_CHAR.has(lastChar) || REGEX_AFTER_WORD.has(lastWord))) {
      let j = i + 1;
      let inClass = false;
      while (j < n) {
        const ch = code[j];
        if (ch === '\\') { j += 2; continue; }
        if (ch === '[') inClass = true;
        else if (ch === ']') inClass = false;
        j++;
        if (ch === '/' && !inClass) break;
      }
      while (j < n && /[a-z]/i.test(code[j])) j++;
      push(code.slice(i, j));
      lastWord = '';
      i = j;
      continue;
    }
    if (c === '\n' || c === '\r') {
      while (i < n && (code[i] === '\n' || code[i] === '\r' || code[i] === ' ' || code[i] === '\t')) i++;
      if (out.length && lastChar !== '\n') push('\n');
      lastWord = '';
      continue;
    }
    if (c === ' ' || c === '\t') {
      while (i < n && (code[i] === ' ' || code[i] === '\t')) i++;
      const next = code[i] || '';
      if (!out.length || lastChar === '\n' || !next || next === '\n' || next === '\r') continue;
      if (next === '/' && (code[i + 1] === '/' || code[i + 1] === '*')) continue;
      const needSpace =
        (ID_RE.test(lastChar) && ID_RE.test(next)) ||
        (lastChar === '+' && next === '+') ||
        (lastChar === '-' && next === '-') ||
        (lastChar === '/' && next === '/');
      if (needSpace) out.push(' ');
      continue;
    }
    if (ID_RE.test(c)) {
      let j = i + 1;
      while (j < n && ID_RE.test(code[j])) j++;
      const word = code.slice(i, j);
      push(word);
      lastWord = word;
      i = j;
      continue;
    }
    push(c);
    lastWord = '';
    i++;
  }
  return out.join('').trim();
}

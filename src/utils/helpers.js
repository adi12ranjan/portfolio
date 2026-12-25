/**
 * Returns true only when a value is a non-empty string and not an unfilled "[your ...]" placeholder.
 */
export function isFilled(value) {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (/^\[.*\]$/.test(trimmed)) return false;
  return true;
}

/**
 * Escapes HTML special characters for safe template interpolation.
 */
export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

/**
 * Highlights a single line of C++ code using only non-purple design tokens:
 * - keywords/preprocessor: signal orange (.tok-kw)
 * - types/namespaces/functions: muted teal (.tok-fn)
 * - strings: warm sand (.tok-str)
 * - numbers: warm sand (.tok-num)
 * - comments: muted gray (.tok-com)
 */
export function highlightCppLine(rawLine) {
  if (!rawLine) return ' ';

  const trimmed = rawLine.trimStart();
  const indent = escapeHtml(rawLine.slice(0, rawLine.length - trimmed.length));

  if (trimmed.startsWith('//')) {
    return `${indent}<span class="tok-com">${escapeHtml(trimmed)}</span>`;
  }

  if (trimmed.startsWith('#include')) {
    const rest = trimmed.slice('#include'.length);
    const match = rest.match(/^(\s*)(<[^>]+>|"[^"]+")(.*)$/);
    if (match) {
      return `${indent}<span class="tok-kw">#include</span>${escapeHtml(match[1])}<span class="tok-str">${escapeHtml(match[2])}</span>${escapeHtml(match[3])}`;
    }
    return `${indent}<span class="tok-kw">#include</span>${escapeHtml(rest)}`;
  }

  const tokenRegex =
    /("(?:\\.|[^"\\])*"|\/\/.*$|\b(?:int|return|const|char|void|auto|if|else|for|while|using|namespace|class|struct|bool|true|false)\b|\b(?:std|cout|cin|endl|string|vector|main)\b|\b\d+\b)/g;

  let out = '';
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(rawLine)) !== null) {
    out += escapeHtml(rawLine.slice(lastIndex, match.index));
    const token = match[0];

    if (token.startsWith('"')) {
      out += `<span class="tok-str">${escapeHtml(token)}</span>`;
    } else if (token.startsWith('//')) {
      out += `<span class="tok-com">${escapeHtml(token)}</span>`;
    } else if (/^\d+$/.test(token)) {
      out += `<span class="tok-num">${escapeHtml(token)}</span>`;
    } else if (/^(std|cout|cin|endl|string|vector|main)$/.test(token)) {
      out += `<span class="tok-fn">${escapeHtml(token)}</span>`;
    } else {
      out += `<span class="tok-kw">${escapeHtml(token)}</span>`;
    }

    lastIndex = tokenRegex.lastIndex;
  }

  out += escapeHtml(rawLine.slice(lastIndex));
  return out;
}

/**
 * Highlights a single line of Python code using only non-purple design tokens.
 */
export function highlightPythonLine(rawLine) {
  if (!rawLine) return ' ';

  const tokenRegex =
    /(#.*$|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:class|def|return|import|from|if|else|elif|for|in|True|False|None|and|or|not)\b|\b(?:Aditya|print)\b|\b\d+\b)/g;

  let out = '';
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(rawLine)) !== null) {
    out += escapeHtml(rawLine.slice(lastIndex, match.index));
    const token = match[0];

    if (token.startsWith('#')) {
      out += `<span class="tok-com">${escapeHtml(token)}</span>`;
    } else if (token.startsWith('"') || token.startsWith("'")) {
      out += `<span class="tok-str">${escapeHtml(token)}</span>`;
    } else if (/^\d+$/.test(token)) {
      out += `<span class="tok-num">${escapeHtml(token)}</span>`;
    } else if (/^(Aditya|print)$/.test(token)) {
      out += `<span class="tok-fn">${escapeHtml(token)}</span>`;
    } else {
      out += `<span class="tok-kw">${escapeHtml(token)}</span>`;
    }

    lastIndex = tokenRegex.lastIndex;
  }

  out += escapeHtml(rawLine.slice(lastIndex));
  return out;
}

/**
 * Returns true if the user has requested reduced motion.
 */
export function prefersReducedMotion() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

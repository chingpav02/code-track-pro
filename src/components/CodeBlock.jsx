import React, { useState } from 'react';
import { Copy, Check, Terminal } from 'lucide-react';

const KEYWORDS = new Set([
  'const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'of', 'in',
  'class', 'extends', 'implements', 'interface', 'abstract', 'public', 'private', 'protected',
  'static', 'final', 'void', 'new', 'this', 'super', 'async', 'await', 'try', 'catch',
  'throw', 'throws', 'import', 'export', 'default', 'from', 'true', 'false', 'null', 'undefined',
  'int', 'double', 'boolean', 'long', 'String', 'SELECT', 'FROM', 'WHERE', 'JOIN', 'INNER',
  'LEFT', 'ON', 'GROUP', 'BY', 'HAVING', 'CREATE', 'INDEX', 'UPDATE', 'DELETE', 'LIMIT',
  'AND', 'OR', 'AS', 'COUNT', 'SUM', 'COALESCE'
]);

/**
 * Tokenize a single line of JS / Java / SQL code safely into React elements
 * without any dangerouslySetInnerHTML so strings & HTML characters never break.
 */
export function renderHighlightedLine(line) {
  if (!line) return ' ';

  // Check for trailing // or -- comment outside strings simply via scanner
  const tokens = [];
  let i = 0;
  const len = line.length;

  while (i < len) {
    const ch = line[i];

    // Comments: //, --, <!-- ... -->, or # (when preceded by space or start for shell/git)
    if (
      (ch === '/' && line[i + 1] === '/') ||
      (ch === '-' && line[i + 1] === '-') ||
      (ch === '#' && (i === 0 || line[i - 1] === ' '))
    ) {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    if (ch === '<' && line.slice(i, i + 4) === '<!--') {
      const endIdx = line.indexOf('-->', i + 4);
      if (endIdx !== -1) {
        tokens.push({ type: 'comment', text: line.slice(i, endIdx + 3) });
        i = endIdx + 3;
        continue;
      }
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    // Strings: ", ', `
    if (ch === '"' || ch === "'" || ch === '`') {
      const quote = ch;
      let j = i + 1;
      while (j < len) {
        if (line[j] === '\\') {
          j += 2;
          continue;
        }
        if (line[j] === quote) {
          j += 1;
          break;
        }
        j += 1;
      }
      tokens.push({ type: 'string', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch) && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]))) {
      let j = i;
      while (j < len && /[0-9.]/.test(line[j])) j += 1;
      tokens.push({ type: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifiers / Keywords / Types
    if (/[A-Za-z_$@#]/.test(ch)) {
      let j = i + 1;
      while (j < len && /[A-Za-z0-9_$]/.test(line[j])) j += 1;
      const word = line.slice(i, j);
      if (word.startsWith('@')) {
        tokens.push({ type: 'decorator', text: word });
      } else if (word.startsWith('#')) {
        tokens.push({ type: 'private', text: word });
      } else if (KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (/^[A-Z][A-Za-z0-9_]*$/.test(word)) {
        tokens.push({ type: 'type', text: word });
      } else if (line[j] === '(') {
        tokens.push({ type: 'fn', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = j;
      continue;
    }

    // Punctuation / Whitespace
    let j = i + 1;
    while (j < len && !/[A-Za-z0-9_$@#"'`/\-<]/.test(line[j])) j += 1;
    tokens.push({ type: 'plain', text: line.slice(i, j) });
    i = j;
  }

  return tokens.map((tok, idx) => {
    let cls = 'text-slate-100';
    if (tok.type === 'keyword') cls = 'text-violet-300 font-semibold';
    else if (tok.type === 'string') cls = 'text-emerald-300';
    else if (tok.type === 'number') cls = 'text-amber-300';
    else if (tok.type === 'comment') cls = 'text-slate-400 italic';
    else if (tok.type === 'type') cls = 'text-sky-300';
    else if (tok.type === 'fn') cls = 'text-cyan-300';
    else if (tok.type === 'decorator') cls = 'text-pink-300';
    else if (tok.type === 'private') cls = 'text-amber-200';
    return (
      <span key={idx} className={cls}>
        {tok.text}
      </span>
    );
  });
}

export default function CodeBlock({
  code = '',
  title = '',
  output = '',
  showLineNumbers = false,
  compact = false
}) {
  const [copied, setCopied] = useState(false);
  const lines = String(code).split('\n');

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-800 bg-[#0F172A] shadow-xs">
      {(title || !compact) && (
        <div className="flex items-center justify-between px-3.5 py-2 bg-slate-900/90 border-b border-slate-800 text-[11px]">
          <span className="font-mono-code font-bold text-slate-300 truncate">{title || 'Code'}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 text-slate-300 hover:text-emerald-300 font-semibold cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'បានចម្លង' : 'Copy'}
          </button>
        </div>
      )}

      <pre className="p-3.5 text-xs sm:text-[13px] font-mono-code leading-relaxed overflow-x-auto text-slate-100">
        {lines.map((line, idx) => (
          <div key={idx} className="flex gap-3">
            {showLineNumbers && (
              <span className="select-none text-slate-500 font-mono-num w-5 text-right shrink-0">
                {idx + 1}
              </span>
            )}
            <span className="whitespace-pre">{renderHighlightedLine(line)}</span>
          </div>
        ))}
      </pre>

      {output && (
        <div className="border-t border-slate-800 bg-slate-950/90 px-3.5 py-2.5 text-xs font-mono-code">
          <div className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 inline-flex items-center gap-1.5 mb-1">
            <Terminal className="w-3 h-3" /> ▶ លទ្ធផលពេល Run (Output)
          </div>
          <pre className="text-emerald-200 whitespace-pre-wrap leading-relaxed">{output}</pre>
        </div>
      )}
    </div>
  );
}

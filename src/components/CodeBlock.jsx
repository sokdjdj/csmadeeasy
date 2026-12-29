import React from 'react';
import './CodeBlock.css';

const KEYWORDS = new Set([
  'abstract', 'assert', 'boolean', 'break', 'byte', 'case', 'catch', 'char',
  'class', 'const', 'continue', 'default', 'do', 'double', 'else', 'enum',
  'extends', 'final', 'finally', 'float', 'for', 'goto', 'if', 'implements',
  'import', 'instanceof', 'int', 'interface', 'long', 'native', 'new',
  'package', 'private', 'protected', 'public', 'return', 'short', 'static',
  'strictfp', 'super', 'switch', 'synchronized', 'this', 'throw', 'throws',
  'transient', 'try', 'void', 'volatile', 'while', 'var', 'true', 'false', 'null',
]);

const TYPES = new Set([
  'String', 'Scanner', 'Random', 'System', 'Math', 'Integer', 'Double',
  'Object', 'Exception', 'ArrayList', 'Character', 'Boolean',
]);

const TOKEN_RULES = [
  { re: /^(\/\/[^\n]*)/, cls: 'tok-comment' },
  { re: /^(\/\*[\s\S]*?\*\/)/, cls: 'tok-comment' },
  { re: /^("(?:[^"\\\n]|\\.)*")/, cls: 'tok-string' },
  { re: /^('(?:[^'\\\n]|\\.)')/, cls: 'tok-string' },
  { re: /^(\d+\.\d+[fFdD]?)|^(\d+[lL]?)|^(\d+\.\d+[eE][-+]?\d+)/, cls: 'tok-number' },
  { re: /^([A-Za-z_$][A-Za-z0-9_$]*)/, cls: null, word: true },
  { re: /^(\s+)/, cls: null },
  { re: /^(.)/, cls: null },
];

/** Lightweight Java tokenizer — enough for teaching snippets, zero deps. */
function tokenizeJava(code) {
  const tokens = [];
  let rest = code;
  while (rest.length > 0) {
    let matched = false;
    for (const rule of TOKEN_RULES) {
      const m = rule.re.exec(rest);
      if (m && m[0].length > 0) {
        let cls = rule.cls;
        if (rule.word) {
          if (KEYWORDS.has(m[0])) cls = 'tok-keyword';
          else if (TYPES.has(m[0])) cls = 'tok-type';
          else if (/^[A-Z]/.test(m[0])) cls = 'tok-type';
          // method-ish call: next non-space char is '('
          else if (/^\s*\(/.test(rest.slice(m[0].length))) cls = 'tok-method';
        }
        tokens.push({ text: m[0], cls });
        rest = rest.slice(m[0].length);
        matched = true;
        break;
      }
    }
    if (!matched) { // safety net
      tokens.push({ text: rest[0], cls: null });
      rest = rest.slice(1);
    }
  }
  return tokens;
}

/**
 * Java code block with line numbers and syntax highlighting.
 * `highlight` — array of 1-based line numbers to mark (e.g. the buggy line).
 * `caption`  — small mono label above the block, like an editor filename.
 */
export default function CodeBlock({ code, caption, highlight = [], compact = false }) {
  const lines = code.replace(/\n$/, '').split('\n');
  const hlSet = new Set(highlight);
  return (
    <figure className={`code-block${compact ? ' compact' : ''}`}>
      {caption && <figcaption className="code-caption">{caption}</figcaption>}
      <pre>
        <code>
          {lines.map((line, i) => {
            const lineNo = i + 1;
            const tokens = tokenizeJava(line);
            return (
              <span key={i} className={hlSet.has(lineNo) ? 'code-line hl' : 'code-line'}>
                <span className="code-lineno">{lineNo}</span>
                <span className="code-text">
                  {tokens.map((t, j) =>
                    t.cls ? <span key={j} className={t.cls}>{t.text}</span> : t.text
                  )}
                </span>
              </span>
            );
          })}
        </code>
      </pre>
    </figure>
  );
}

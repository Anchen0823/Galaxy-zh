'use strict';

// Evidence inspection only. This module never edits a dictionary or game state.
// Residual-language checks are deliberately conservative: names require a
// scoped, reasoned allowlist; a Chinese character alone does not imply success.
const HAN = /\p{Script=Han}/u;
const DECIMAL = String.raw`(?:\d+(?:,\d{3})*(?:\.\d+)?|\.\d+)`;
const EXPONENT = String.raw`(?:[eE][+\-]?${DECIMAL})?`;
const ORDINARY = String.raw`${DECIMAL}${EXPONENT}`;
const NOTATION = String.raw`(?:Ud|NoQa|QdQn|TQn|DVg|Qn|Qd|Dd|Td|QiVg|QaVg|QaDc|QiDc|UDc|DDc|NoVg|SxVg|SpVg|OcVg|Vg|Dc|Qa|Qi|Sx|Sp|Oc|No|K|k|M|B|T|ar)`;
// Treat scientific / engineering / tetration notation as a whole token. Never
// parse these as JS Numbers: their exponents can exceed IEEE-754's range.
const NUMBER = String.raw`[+\-]?(?:[eE]{1,6}${ORDINARY}(?:#${DECIMAL})?|[fF]${ORDINARY}|${ORDINARY}(?:[fF]${DECIMAL})?)(?:[ \t]*${NOTATION}(?![A-Za-z]))?(?:[%‰])?`;
const numberPattern = () => new RegExp(NUMBER, 'gu');
const SUPER = { '⁰':'0', '¹':'1', '²':'2', '³':'3', '⁴':'4', '⁵':'5', '⁶':'6', '⁷':'7', '⁸':'8', '⁹':'9', '⁺':'+', '⁻':'-' };
const SUB = { '₀':'0', '₁':'1', '₂':'2', '₃':'3', '₄':'4', '₅':'5', '₆':'6', '₇':'7', '₈':'8', '₉':'9' };
const FUNCTIONS = String.raw`(?:sqrt|log|log10|log2|ln|exp|sin|cos|tan|abs|min|max|floor|ceil)`;
const VARIABLE = String.raw`[A-Za-z](?:(?:_\{?[A-Za-z0-9]+\}?)|[₀₁₂₃₄₅₆₇₈₉]+)?`;
const SYMBOLS = /^(?:Infinity|NaN|[+\-]?∞)$/;

function normalizeNumbers(text) {
  return String(text).replace(/\u2212/g, '-').replace(/\uff05/g, '%')
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, s => '_' + [...s].map(c => SUB[c]).join(''))
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+/g, s => '^' + [...s].map(c => SUPER[c]).join(''));
}

function numericTokens(text) {
  const normalized = normalizeNumbers(text).replace(/(\d)[ \t]+(?=[%‰])/g, '$1');
  return [...normalized.matchAll(numberPattern())].map(m => {
    let value = m[0].replace(/[ \t]/g, '');
    // Stage-19 is a numbered label, not negative nineteen. In x-2 the minus
    // belongs to the expression; the formula signature checks that operator.
    if (/^[+\-]/.test(value) && /[A-Za-z0-9_)\]]/.test(normalized[m.index - 1] || '')) value = value.slice(1);
    return value;
  });
}

function templateKey(text) {
  return normalizeNumbers(text).replace(numberPattern(), '{#}').replace(/\s+/g, ' ').trim();
}

function sameMultiset(a, b) {
  if (a.length !== b.length) return false;
  const counts = new Map();
  for (const value of a) counts.set(value, (counts.get(value) || 0) + 1);
  for (const value of b) {
    if (!counts.get(value)) return false;
    counts.set(value, counts.get(value) - 1);
  }
  return true;
}

function escaped(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

function inScope(rule, record) {
  for (const key of ['gameId', 'pageId', 'stateId', 'type', 'evidenceKind']) {
    if (rule[key] === undefined) continue;
    const values = Array.isArray(rule[key]) ? rule[key] : [rule[key]];
    if (!values.some(value => String(value) === String(record[key]))) return false;
  }
  if (rule.selector !== undefined) {
    // Selectors here are evidence identifiers, not a fabricated DOM. Collectors
    // can supply contextSelectors from real Element.matches() calls.
    const selectors = [record.selector, ...(record.contextSelectors || [])].filter(s => typeof s === 'string');
    if (rule.selector instanceof RegExp) {
      if (!selectors.some(s => new RegExp(rule.selector.source, rule.selector.flags.replace(/[gy]/g, '')).test(s))) return false;
    } else if (!selectors.includes(rule.selector)) return false;
  }
  return true;
}

function policyPattern(rule) {
  // Ignoring an undocumented exclusion is safer than silently counting it as
  // translated. A name such as Discord may be retained, but needs a reason.
  if (!rule || typeof rule.reason !== 'string' || !rule.reason.trim()) return null;
  try {
    if (typeof rule.text === 'string' && rule.text) {
      return new RegExp('(?<![A-Za-z0-9_])' + escaped(rule.text) + '(?![A-Za-z0-9_])', 'gu');
    }
    if (rule.pattern instanceof RegExp) {
      return new RegExp(rule.pattern.source, [...new Set((rule.pattern.flags + 'g').replace(/y/g, ''))].join(''));
    }
    if (typeof rule.pattern === 'string' && rule.pattern) {
      return new RegExp(rule.pattern, [...new Set(((rule.flags || 'u') + 'g').replace(/y/g, ''))].join(''));
    }
  } catch { /* An invalid policy regex never crashes evidence collection. */ }
  return null;
}

function removeAllowed(text, record, policy) {
  let rest = text;
  // Match a complete allowed library/model name before a shorter prefix.
  // Otherwise allowing both Vue and Vue.js would leave a spurious "js" token.
  const rules = [...(policy.allowlist || [])].sort((a,b) => (b?.text?.length || 0) - (a?.text?.length || 0));
  for (const rule of rules) {
    if (!rule || !inScope(rule, record)) continue;
    const pattern = policyPattern(rule);
    if (pattern) rest = rest.replace(pattern, ' ');
  }
  return rest;
}

function mathTypography(text) {
  const map = {'（':'(', '）':')', '［':'[', '］':']', '｛':'{', '｝':'}', '＋':'+', '－':'-', '＝':'=', '＜':'<', '＞':'>'};
  return text.replace(/[（）［］｛｝＋－＝＜＞]/g, c => map[c])
    // Keep lengths unchanged so spans still address the original text. This
    // also handles a rate next to a bracketed percentage, not only bare 10/s.
    .replace(/(\/\s*)秒/g, '$1s').replace(/\/sec\b/g, '/s  ');
}

function mathSignature(text) {
  let signature = normalizeNumbers(mathTypography(text))
    .replace(/\\(?:text|textrm|mbox)\{[^{}]*\}/g, '\\text{}')
    .replace(/\s+/g, '').replace(/[×·]/g, '*').replace(/[÷⁄]/g, '/')
    .replace(/√/g, 'sqrt').replace(/≤/g, '<=').replace(/≥/g, '>=').replace(/≠/g, '!=')
    .replace(/\bpi\b/g, 'π').replace(/\btau\b/g, 'τ');
  // Prose can put a fraction inside "(3/5 wins)" and move the noun before it
  // in Chinese. Ignore only surrounding parentheses, never internal grouping.
  let changed = true;
  while (changed && signature) {
    changed = false;
    let depth = 0, firstClose = -1;
    for (let i=0;i<signature.length;i++) {
      if (signature[i] === '(') depth++;
      else if (signature[i] === ')') depth--;
      if (signature.startsWith('(') && depth === 0 && firstClose < 0) firstClose = i;
    }
    if (signature.startsWith('(') && firstClose === signature.length - 1) {
      signature = signature.slice(1,-1); changed = true;
    } else if (signature.startsWith('(') && firstClose < 0) {
      signature = signature.slice(1); changed = true;
    } else if (signature.endsWith(')') && depth < 0) {
      signature = signature.slice(0,-1); changed = true;
    }
  }
  return signature;
}

function pureMath(text) {
  const s = text.trim();
  if (!s || SYMBOLS.test(s)) return true;
  // Remove complete mathematical tokens before inspecting prose, including
  // numeric notation and indexed variables. A standalone Max button is prose.
  let rest = normalizeNumbers(s);
  rest = rest.replace(/\\(?:frac|sqrt|sum|prod|binom|log|ln|exp|sin|cos|tan|left|right|cdot|times|div|leq|geq|neq|infty|mathrm|operatorname|begin|end)\b/g, '')
    .replace(new RegExp('\\b' + FUNCTIONS + '(?=\\s*\\()', 'g'), '')
    .replace(/(?<![A-Za-z0-9_])[A-Za-z](?:_\{?[A-Za-z0-9]+\}?)?(?![A-Za-z0-9_])/g, '')
    .replace(/[α-ωΑ-Ω]/g, '').replace(numberPattern(), '');
  if (/[+\-*/×÷⁄^=<>√≤≥≠]/.test(s)) rest = rest.replace(/\b(?:pi|tau)\b/g, '');
  return !rest.replace(/[\s\d.,:;()[\]{}+\-*/×÷⁄^%=<>!|√≤≥≠∞∑∏±∈∉∩∪\\$]/g, '');
}

function formulaSpans(text) {
  text = mathTypography(text)
    // Exclude a prose article before a fraction or a hyphenated feature,
    // without discarding the fraction or changing the span offsets.
    .replace(/\ba(?=\s+(?:\d+\/\d+ chance\b|[A-Z]-[A-Za-z]{2,}\b))/g, ' ')
    .replace(/\bN\/A(?=\s*$)/g, (s, i) => /:\s*$/.test(text.slice(0, i)) ? '   ' : s)
    .replace(/\bg(?= hydrogen\b)/g, ' ')
    // Cavern Crawler separates the floor label and the progress fraction with a dash.
    .replace(/^(Lv\d+ )-(?= \S+ knowledge$)/, '$1·')
    .replace(/^(Buy )a(?= [A-D]-\d+ \($)/, '$1 ')
    .replace(/\bR-O-Y(?= sigil\b)/g, '     ')
    .replace(/^(Midnight Idle v[\d.]+ )-(?= by\s*$)/, '$1·')
    .replace(/^(Floor \d+ )-(?= \d+\/\d+$)/, '$1·');
  const spans = [];
  const numericRate = new RegExp('^\\s*\\(?\\s*' + NUMBER + '\\s*\\/(?:s|sec)\\s*\\)?[.!]?\\s*$', 'u');
  if (numericRate.test(text)) return spans;
  const functionCall = new RegExp('\\b' + FUNCTIONS + '\\s*\\(');
  // Explicit TeX delimiters provide stronger evidence than prose heuristics.
  const tex = /\$\$[\s\S]*?\$\$|(?<!\\)\$[^$\n]+\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/g;
  for (const m of text.matchAll(tex)) {
    if (/\\|[=^+*/<>]|\d/.test(m[0])) spans.push({ start:m.index, end:m.index + m[0].length, text:m[0], explicit:true });
  }
  const outsideNumbers = normalizeNumbers(text).replace(numberPattern(), 'n');
  if (pureMath(text) && /[A-Za-zα-ωΑ-Ω\d]/.test(text) && (/[+\-*/×÷⁄^=<>√≤≥≠⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(outsideNumbers) || functionCall.test(text))) {
    return [{start:0, end:text.length, text, explicit:true}];
  }
  // Look only for contiguous mathematical tokens. Matching isolated letters
  // inside English words would turn ordinary prose into a false formula.
  const tokens = new RegExp(
    NUMBER + '|(?<![A-Za-z0-9_])' + FUNCTIONS + '(?![A-Za-z0-9_])' +
    '|(?<![A-Za-z0-9_])' + VARIABLE + '(?![A-Za-z0-9_])|\\b(?:pi|tau)\\b' +
    '|[α-ωΑ-Ω]|[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻]+|(?:<=|>=|!=|[()[\\]{}+\\-*/×÷⁄^=<>√≤≥≠])', 'gu');
  const groups = [];
  for (const m of text.matchAll(tokens)) {
    const previous = groups.at(-1);
    if (previous && /^\s*$/.test(text.slice(previous.end, m.index))) {
      previous.end = m.index + m[0].length;
      previous.count++;
    } else groups.push({ start:m.index, end:m.index + m[0].length, count:1 });
  }
  for (const group of groups) {
    const value = text.slice(group.start, group.end).trim();
    if (group.count < 2 || (!/[+\-*/×÷⁄^=<>√≤≥≠⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(value) && !functionCall.test(value)) || !/[A-Za-zα-ωΑ-Ω\d]/.test(value)) continue;
    // A trailing /s is a localized rate unit, and +2 alone is a signed amount,
    // not an equation. Requiring two operands avoids those false positives.
    const operands = value.match(new RegExp(NUMBER + '|(?<![A-Za-z0-9_])' + VARIABLE + '(?![A-Za-z0-9_])|\\b(?:pi|tau)\\b|[α-ωΑ-Ω]|[⁰¹²³⁴⁵⁶⁷⁸⁹]+', 'gu')) || [];
    if (numericRate.test(value) || operands.length < 2 && !functionCall.test(value)) continue;
    if (!spans.some(s => group.start < s.end && group.end > s.start)) spans.push({...group, text:value, explicit:false});
  }
  return spans.sort((a,b) => a.start - b.start);
}

function englishResidue(text, record = {}, policy = {}) {
  if (typeof text !== 'string') return [];
  // Protected formula rows carry the original TeX and tree signature. Their
  // natural-language mtext / KaTeX .text labels are separate description rows.
  if (record.type === 'formula') return [];
  let rest = removeAllowed(text, record, policy);
  if (pureMath(rest)) return [];
  // A URL is a destination, not untranslated prose. User-entered fields must be
  // excluded by the collector before they reach this function.
  rest = rest.replace(/\bhttps?:\/\/[^\s<>]+|\bwww\.[^\s<>]+|\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g, ' ')
    .replace(/\{\{[\s\S]*?\}\}/g, ' ');
  const spans = formulaSpans(rest);
  for (let i=spans.length-1; i>=0; i--) {
    const span = spans[i];
    // In a displayed formula, explicit \text labels are still natural language.
    const labels = [...span.text.matchAll(/\\(?:text|textrm|mbox)\{([^{}]*)\}/g)].map(m => m[1]).join(' ');
    rest = rest.slice(0, span.start) + ' ' + labels + ' ' + rest.slice(span.end);
  }
  rest = normalizeNumbers(rest)
    .replace(/\b(?:Infinity|NaN)\b/g, ' ')
    .replace(/(?:\d+(?:\.\d+)?)(?:ms|[ydhms])\b/g, ' ')
    .replace(numberPattern(), ' ')
    .replace(/\/(?:sec|s)\b/g, ' ');
  return rest.match(/[A-Za-z]{2,}(?:['’][A-Za-z]+)?/g) || [];
}

function evidence(record) {
  const kind = record.evidenceKind || 'unspecified';
  return { evidenceKind:kind, includeInActualCoverage:kind === 'runtime' || kind === 'actual' };
}

function exactNumericExemption(record, policy) {
  return (policy.numericExemptions || []).some(rule => rule && typeof rule.reason === 'string' && rule.reason.trim() &&
    inScope(rule, record) && rule.source === record.source && rule.translated === record.translated);
}

function inspectPair(record, policy = {}) {
  const findings = [];
  const add = (code, severity, message, details) => findings.push({code, severity, message, details:{...evidence(record || {}), ...details}});
  if (!record || typeof record.source !== 'string' || typeof record.translated !== 'string') {
    add('invalid-record', 'error', 'Both source and translated must be strings.', {});
    return findings;
  }
  const sourceResidue = englishResidue(record.source, record, policy);
  const residue = englishResidue(record.translated, record, policy);
  if (sourceResidue.length && (!record.translated.trim() || residue.length)) {
    const partial = HAN.test(record.translated);
    add(partial ? 'residual-english' : 'untranslated', 'warning',
      partial ? 'English remains inside a partially translated text.' : 'The sampled natural-language text has no complete Chinese translation.',
      {tokens:residue, sourceTokens:sourceResidue, needsReview:true});
  } else if (!sourceResidue.length && residue.length && record.translated !== record.source) {
    add('residual-english', 'warning', 'Translation introduced English into a retained or non-English source.', {tokens:residue, needsReview:true});
  }

  for (const rule of policy.terms || []) {
    // Untranslated English has not selected a competing Chinese term. Report
    // it as untranslated once; mixed Chinese/English still receives both checks.
    if (!HAN.test(record.translated)) continue;
    if (!rule || !inScope(rule, record) || typeof rule.source !== 'string' || !rule.source || !Array.isArray(rule.targets) || !rule.targets.length) continue;
    const pattern = new RegExp('(?<![A-Za-z0-9_])' + escaped(rule.source) + '(?![A-Za-z0-9_])', rule.caseSensitive ? 'u' : 'iu');
    if (pattern.test(record.source) && !rule.targets.some(target => typeof target === 'string' && target && record.translated.includes(target))) {
      add('term-inconsistent', 'warning', 'The sampled translation does not contain an accepted term for this scope.',
        {term:rule.source, acceptedTargets:rule.targets, observed:record.translated, reason:rule.reason || null, needsReview:true});
    }
  }

  const before = numericTokens(record.source), after = numericTokens(record.translated);
  if (!sameMultiset(before, after) && !exactNumericExemption(record, policy)) {
    add('number-damaged', 'warning', 'Number tokens changed or disappeared; review this possible display corruption.',
      {before, after, comparison:'multiset, preserving multiplicity and complete notation', needsReview:true});
  }

  if (record.formulaBefore !== undefined || record.formulaAfter !== undefined) {
    if (record.formulaBefore !== record.formulaAfter) {
      add('formula-damaged', 'error', 'The protected formula structure or source changed.',
        {before:record.formulaBefore ?? null, after:record.formulaAfter ?? null, comparison:'exact protected DOM signature', needsReview:false});
    }
  } else {
    const sourceMath = formulaSpans(record.source).map(span => mathSignature(span.text));
    const targetMath = formulaSpans(record.translated).map(span => mathSignature(span.text));
    if (sourceMath.length && !sameMultiset(sourceMath, targetMath)) {
      add('formula-damaged', 'warning', 'A mathematical expression may have changed; compare the sampled source and translation.',
        {before:sourceMath, after:targetMath, comparison:'heuristic inline-expression signatures', needsReview:true});
    }
  }
  return findings;
}

function analyzeTemplates(records, policy = {}) {
  const groups = new Map();
  records.forEach((record, index) => {
    if (!record || typeof record.source !== 'string' || !numericTokens(record.source).length || !englishResidue(record.source, record, policy).length) return;
    const key = templateKey(record.source);
    const groupKey = JSON.stringify([record.gameId, record.pageId, record.type, key]);
    if (!groups.has(groupKey)) groups.set(groupKey, {key, rows:[]});
    const misses = inspectPair(record, policy).some(f => f.code === 'untranslated' || f.code === 'residual-english');
    groups.get(groupKey).rows.push({record, index, misses});
  });
  const findings = [];
  for (const {key, rows} of groups.values()) {
    const unique = new Set(rows.map(row => row.record.source));
    if (unique.size < 2 || rows.every(row => row.misses) || rows.every(row => !row.misses)) continue;
    const counts = {};
    for (const row of rows) {
      const kind = row.record.evidenceKind || 'unspecified';
      counts[kind] ||= {samples:0, misses:0};
      counts[kind].samples++;
      counts[kind].misses += Number(row.misses);
    }
    for (const {record, index, misses} of rows) {
      if (!misses) continue;
      findings.push({
        recordId:record.recordId ?? record.id ?? String(index),
        code:'dynamic-template-gap', severity:'warning',
        message:'Some sampled values of the same text template translate, while this value does not.',
        details:{...evidence(record), template:key, samples:rows.length, uniqueVariants:unique.size,
          byEvidenceKind:counts, needsReview:true,
          limitation:'Parameter variants and simulated observations do not establish unobserved game-state coverage.'}
      });
    }
  }
  return findings;
}

module.exports = {inspectPair, englishResidue, numericTokens, templateKey, analyzeTemplates};

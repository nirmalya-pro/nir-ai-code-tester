/**
 * NIR AI : CODE TESTER - Code Formatter Utility
 * Provides lightweight syntax normalization and formatting helpers for test snippets.
 */

export function normalizeCodeSnippet(code) {
  if (typeof code !== 'string') return '';
  return code
    .trim()
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n');
}

export function detectCodeBlockType(code) {
  const normalized = normalizeCodeSnippet(code);
  if (normalized.includes('async ') || normalized.includes('await ')) {
    return 'async-javascript';
  }
  if (normalized.includes('class ')) {
    return 'oop-javascript';
  }
  return 'standard-javascript';
}

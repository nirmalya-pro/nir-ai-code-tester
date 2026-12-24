export function calculateCodeMetrics(code) {
  if (!code) return { lines: 0, chars: 0, complexityScore: 0 };
  const lines = code.split('\n').length;
  const chars = code.length;
  const conditionals = (code.match(/if|else|switch|case|for|while|\?/g) || []).length;
  
  return {
    lines,
    chars,
    complexityScore: conditionals + 1
  };
}

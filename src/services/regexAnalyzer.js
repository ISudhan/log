const defaultPatterns = [
  {
    name: 'EMAIL_ADDRESS',
    regex: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi,
  },
  {
    name: 'PHONE_NUMBER',
    regex: /(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?){2}\d{4}/g,
  },
  {
    name: 'CREDIT_CARD',
    regex: /\b(?:\d[ -]*?){13,16}\b/g,
  },
  {
    name: 'IP_ADDRESS',
    regex:
      /\b((25[0-5]|2[0-4]\d|[01]?\d\d?)\.){3}(25[0-5]|2[0-4]\d|[01]?\d\d?)\b/g,
  },
  {
    name: 'SSN',
    regex: /\b\d{3}-\d{2}-\d{4}\b/g,
  },
];

const runRegexAnalysis = (text, patterns = defaultPatterns) => {
  if (!text) {
    return [];
  }

  const findings = [];

  patterns.forEach((pattern) => {
    const matches = text.matchAll(pattern.regex);

    for (const match of matches) {
      const matchedText = match[0];
      const start = match.index ?? text.indexOf(matchedText);

      findings.push({
        detector: 'regex',
        entityType: pattern.name,
        text: matchedText,
        start,
        end: start + matchedText.length,
        score: 0.9, // heuristic
      });
    }
  });

  return findings;
};

module.exports = { runRegexAnalysis, defaultPatterns };



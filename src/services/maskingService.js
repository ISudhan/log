const mergeFindings = (...findingGroups) => {
  const map = new Map();

  findingGroups.flat().forEach((finding) => {
    if (!finding) return;

    const key = `${finding.start}-${finding.end}-${finding.entityType}`;
    if (!map.has(key)) {
      map.set(key, finding);
    }
  });

  return Array.from(map.values()).sort((a, b) => a.start - b.start);
};

const maskText = (text, findings) => {
  if (!text || findings.length === 0) {
    return { maskedText: text, summary: { totalFindings: 0, uniqueEntities: [] } };
  }

  const chars = Array.from(text);
  const uniqueEntities = new Set();

  // Replace from end to start to avoid messing up indices
  [...findings]
    .sort((a, b) => b.start - a.start)
    .forEach((finding) => {
      const label = `[REDACTED_${finding.entityType}]`;
      uniqueEntities.add(finding.entityType);

      if (finding.start >= 0 && finding.end <= chars.length) {
        chars.splice(finding.start, finding.end - finding.start, label);
      }
    });

  return {
    maskedText: chars.join(''),
    summary: {
      totalFindings: findings.length,
      uniqueEntities: Array.from(uniqueEntities),
    },
  };
};

module.exports = { mergeFindings, maskText };



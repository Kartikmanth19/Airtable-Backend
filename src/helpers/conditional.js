function evaluateCondition(condition, answersSoFar) {
  const { questionKey, operator, value } = condition;
  const answer = answersSoFar?.[questionKey];
  switch (operator) {
    case 'equals':
      return answer === value;
    case 'notEquals':
      return answer !== value;
    case 'contains':
      if (answer == null) return false;
      if (Array.isArray(answer)) return answer.includes(value);
      if (typeof answer === 'string') return String(answer).includes(String(value));
      return false;
    default:
      return false;
  }
}

function shouldShowQuestion(rules, answersSoFar) {
  if (!rules) return true;
  const results = (rules.conditions || []).map(c => {
    try { return evaluateCondition(c, answersSoFar); } catch (e) { return false; }
  });
  if (!results.length) return true;
  if (rules.logic === 'OR') return results.some(Boolean);
  return results.every(Boolean);
}

module.exports = { shouldShowQuestion, evaluateCondition };

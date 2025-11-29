const { shouldShowQuestion } = require('../src/helpers/conditional');

test('no rules => show', () => {
  expect(shouldShowQuestion(null, {})).toBe(true);
});

test('single equals true', () => {
  const rules = { logic: 'AND', conditions: [{ questionKey: 'role', operator: 'equals', value: 'Engineer' }] };
  expect(shouldShowQuestion(rules, { role: 'Engineer' })).toBe(true);
  expect(shouldShowQuestion(rules, { role: 'Designer' })).toBe(false);
});

test('OR logic', () => {
  const rules = { logic: 'OR', conditions: [
    { questionKey: 'a', operator: 'equals', value: 1 },
    { questionKey: 'b', operator: 'equals', value: 2 } ]};
  expect(shouldShowQuestion(rules, { a: 0, b: 2 })).toBe(true);
});

test('contains for multi-select', () => {
  const rules = { logic: 'AND', conditions: [{ questionKey: 'tech', operator: 'contains', value: 'React' }] };
  expect(shouldShowQuestion(rules, { tech: ['React','Node'] })).toBe(true);
});

export function evaluateGuess(guess, answer) {
  const result = Array(5).fill('absent');
  const remaining = answer.split('');
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] === answer[i]) { result[i] = 'correct'; remaining[i] = null; }
  }
  for (let i = 0; i < 5; i += 1) {
    if (result[i] === 'correct') continue;
    const match = remaining.indexOf(guess[i]);
    if (match !== -1) { result[i] = 'present'; remaining[match] = null; }
  }
  return result;
}
export function getKeyboardStatuses(guesses) {
  const rank = { absent: 1, present: 2, correct: 3 };
  const statuses = {};
  guesses.forEach(({ word, result }) => word.split('').forEach((letter, i) => {
    const status = result[i];
    if (!statuses[letter] || rank[status] > rank[statuses[letter]]) statuses[letter] = status;
  }));
  return statuses;
}
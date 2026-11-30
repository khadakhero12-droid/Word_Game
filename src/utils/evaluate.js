// Returns an array of 5 statuses: 'correct' | 'present' | 'absent'
// Two-pass algorithm so duplicate letters are handled correctly.
export function evaluateGuess(guess, solution) {
  const result = Array(guess.length).fill('absent');
  const remaining = {};

  // Pass 1: greens, and count the solution letters that are not matched green
  for (let i = 0; i < guess.length; i++) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
    } else {
      remaining[solution[i]] = (remaining[solution[i]] || 0) + 1;
    }
  }

  // Pass 2: yellows, limited by the remaining letter counts
  for (let i = 0; i < guess.length; i++) {
    if (result[i] === 'correct') continue;
    if (remaining[guess[i]] > 0) {
      result[i] = 'present';
      remaining[guess[i]]--;
    }
  }
  return result;
}

const PRIORITY = { absent: 1, present: 2, correct: 3 };

// Builds { A: 'correct', B: 'absent', ... } for the on-screen keyboard
export function getKeyStatuses(pastGuesses, solution) {
  const statuses = {};
  pastGuesses.forEach((guess) => {
    evaluateGuess(guess, solution).forEach((status, i) => {
      const letter = guess[i];
      if (!statuses[letter] || PRIORITY[status] > PRIORITY[statuses[letter]]) {
        statuses[letter] = status;
      }
    });
  });
  return statuses;
}
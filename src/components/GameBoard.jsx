import Row from './Row';
import { evaluateGuess } from '../utils/evaluate';

export default function GameBoard({ pastGuesses, currentGuess, solutionWord, maxGuesses = 6 }) {
  return (
    <div className="board">
      {Array.from({ length: maxGuesses }).map((_, i) => {
        if (i < pastGuesses.length) {
          const guess = pastGuesses[i];
          return <Row key={i} guess={guess} statuses={evaluateGuess(guess, solutionWord)} />;
        }
        if (i === pastGuesses.length) {
          return <Row key={i} guess={currentGuess} />;
        }
        return <Row key={i} />;
      })}
    </div>
  );
}
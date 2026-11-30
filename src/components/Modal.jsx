export default function Modal({ status, solutionWord, guessesUsed, onRestart }) {
  const won = status === 'WON';
  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{won ? '🎉 You Won!' : 'Game Over'}</h2>
        {won ? (
          <p>You guessed the word in {guessesUsed} {guessesUsed === 1 ? 'try' : 'tries'}.</p>
        ) : (
          <p>The word was <strong className="solution">{solutionWord}</strong></p>
        )}
        <button className="play-again" onClick={onRestart}>Play Again</button>
      </div>
    </div>
  );
}
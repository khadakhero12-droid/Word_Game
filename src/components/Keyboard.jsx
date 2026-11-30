const ROWS = [
  ['Q','W','E','R','T','Y','U','I','O','P'],
  ['A','S','D','F','G','H','J','K','L'],
  ['ENTER','Z','X','C','V','B','N','M','BACKSPACE'],
];

export default function Keyboard({ keyStatuses, onKey }) {
  return (
    <div className="keyboard">
      {ROWS.map((row, r) => (
        <div className="keyboard-row" key={r}>
          {row.map((key) => (
            <button
              key={key}
              className={`key ${keyStatuses[key] || ''} ${key.length > 1 ? 'wide' : ''}`}
              onClick={(e) => {
                e.currentTarget.blur(); // prevents Enter/Space re-triggering the focused button
                onKey(key);
              }}
            >
              {key === 'BACKSPACE' ? '⌫' : key}
            </button>
          ))}
        </div>
      ))}
    </div>
  );
}
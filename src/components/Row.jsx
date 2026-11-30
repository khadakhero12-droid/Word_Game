import Tile from './Tile';

export default function Row({ guess = '', statuses = null, length = 5 }) {
  return (
    <div className="row">
      {Array.from({ length }).map((_, i) => (
        <Tile
          key={i}
          index={i}
          letter={guess[i] || ''}
          status={statuses ? statuses[i] : null}
        />
      ))}
    </div>
  );
}
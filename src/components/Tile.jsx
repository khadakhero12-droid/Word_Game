export default function Tile({ letter, status, index }) {
  const classes = ['tile'];
  if (letter) classes.push('filled');
  if (status) classes.push(status, 'reveal');

  return (
    <div className={classes.join(' ')} style={{ animationDelay: `${index * 0.25}s` }}>
      {letter}
    </div>
  );
}
export default function Tile({ letter = '', status = 'empty', index }) {
  return <div className={`tile tile--${status}`} aria-label={`Position ${index + 1}: ${letter || 'empty'} ${status}`}>{letter}</div>;
}
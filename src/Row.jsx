import Tile from './Tile.jsx';
export default function Row({ guess = '', result = [], active = false }) {
  return <div className={`board-row ${active ? 'board-row--active' : ''}`}>
    {Array.from({ length: 5 }, (_, i) => {
      const letter = guess[i] || '';
      const status = result[i] || (active && letter ? 'filled' : 'empty');
      return <Tile key={i} letter={letter} status={status} index={i} />;
    })}
  </div>;
}
import Row from './Row.jsx';
export default function GameBoard({ pastGuesses, currentGuess }) {
  return <section className="game-board" aria-label="Word puzzle board">
    {Array.from({ length: 6 }, (_, i) => {
      const saved = pastGuesses[i];
      const active = i === pastGuesses.length;
      return <Row key={i} guess={saved?.word || (active ? currentGuess : '')} result={saved?.result || []} active={active} />;
    })}
  </section>;
}
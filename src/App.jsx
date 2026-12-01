import { useCallback, useEffect, useState } from 'react';
import GameBoard from './GameBoard.jsx';
import Keyboard from './Keyboard.jsx';
import { evaluateGuess, getKeyboardStatuses } from './gameLogic.js';
import './App.css';

const WORDS = ['REACT','PLANT','BRAIN','CHAIR','GRAPE','SMILE','CLOUD','TRAIN','LIGHT','MUSIC','STONE','WATER','NORTH','GREEN','HOUSE'];
const chooseWord = (previous = '') => {
  const choices = WORDS.filter(word => word !== previous);
  return choices[Math.floor(Math.random() * choices.length)];
};

export default function App() {
  const [solutionWord, setSolutionWord] = useState(() => chooseWord());
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [notice, setNotice] = useState('');

  const submitGuess = useCallback(() => {
    if (gameStatus !== 'IN_PROGRESS') return;
    if (currentGuess.length !== 5) { setNotice('Your guess needs exactly five letters.'); return; }
    const result = evaluateGuess(currentGuess, solutionWord);
    const updated = [...pastGuesses, { word: currentGuess, result }];
    setPastGuesses(updated); setCurrentGuess(''); setNotice('');
    if (currentGuess === solutionWord) setGameStatus('WON');
    else if (updated.length === 6) setGameStatus('LOST');
  }, [currentGuess, gameStatus, pastGuesses, solutionWord]);

  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== 'IN_PROGRESS') return;
    if (key === 'ENTER') { submitGuess(); return; }
    if (key === 'BACKSPACE') { setCurrentGuess(v => v.slice(0, -1)); setNotice(''); return; }
    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) { setCurrentGuess(v => v + key); setNotice(''); }
  }, [currentGuess.length, gameStatus, submitGuess]);

  useEffect(() => {
    const listener = event => {
      const key = event.key.toUpperCase();
      if (key === 'ENTER' || key === 'BACKSPACE' || /^[A-Z]$/.test(key)) {
        event.preventDefault(); handleKeyPress(key);
      }
    };
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, [handleKeyPress]);

  const restart = () => {
    setSolutionWord(old => chooseWord(old)); setCurrentGuess(''); setPastGuesses([]);
    setGameStatus('IN_PROGRESS'); setNotice('');
  };
  const statuses = getKeyboardStatuses(pastGuesses);

  return <main className="page-shell">
    <div className="game-card">
      <header className="topbar">
        <div className="brand-mark">W</div>
        <div className="brand-copy"><span className="brand-kicker">DAILY BRAIN BREAK</span><h1>Word Puzzle</h1></div>
        <div className="attempt-pill"><b>{6 - pastGuesses.length}</b><span>tries left</span></div>
      </header>
      <div className="intro"><p className="intro__lead">Find the hidden word.</p></div>
      <div className="board-wrap"><GameBoard pastGuesses={pastGuesses} currentGuess={currentGuess} /></div>
      {notice && <div className="status-line" role="status" aria-live="polite">{notice}</div>}
      <Keyboard onKeyPress={handleKeyPress} statuses={statuses} />
      <div className="legend">
        <span><i className="legend__swatch legend__swatch--correct"/>Correct spot</span>
        <span><i className="legend__swatch legend__swatch--present"/>Wrong spot</span>
        <span><i className="legend__swatch legend__swatch--absent"/>Not included</span>
      </div>
      <footer className="game-footer"><span>WORD PUZZLE</span><span>BUILT WITH REACT</span></footer>
      {gameStatus !== 'IN_PROGRESS' && <div className="modal-backdrop">
        <section className="result-modal" role="dialog" aria-modal="true" aria-labelledby="result-title">
          <div className={`result-icon ${gameStatus === 'WON' ? 'result-icon--win' : 'result-icon--loss'}`}>{gameStatus === 'WON' ? '✓' : '↻'}</div>
          <p className="modal-eyebrow">{gameStatus === 'WON' ? 'NICE WORK' : 'ROUND COMPLETE'}</p>
          <h2 id="result-title">{gameStatus === 'WON' ? 'You found the word!' : 'Good try!'}</h2>
          <p className="result-copy">{gameStatus === 'WON' ? `Solved in ${pastGuesses.length} ${pastGuesses.length === 1 ? 'attempt' : 'attempts'}.` : 'The hidden word was:'}</p>
          <div className="answer-word">{solutionWord}</div>
          <button className="play-again-button" onClick={restart}>Play another round <span>→</span></button>
        </section>
      </div>}
    </div>
    <p className="page-note">A small word game project for learning React state and events.</p>
  </main>;
}
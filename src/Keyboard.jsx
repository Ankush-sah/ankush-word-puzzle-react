const ROWS = [['Q','W','E','R','T','Y','U','I','O','P'],['A','S','D','F','G','H','J','K','L'],['ENTER','Z','X','C','V','B','N','M','BACKSPACE']];
export default function Keyboard({ onKeyPress, statuses }) {
  return <div className="keyboard" aria-label="On-screen keyboard">
    {ROWS.map((row, i) => <div className="keyboard__row" key={i}>
      {row.map(key => <button type="button" key={key}
        className={`key ${key.length > 1 ? 'key--wide' : ''} ${statuses[key] ? `key--${statuses[key]}` : ''}`}
        onClick={() => onKeyPress(key)} aria-label={key === 'BACKSPACE' ? 'Delete last letter' : key}>
        {key === 'BACKSPACE' ? '⌫' : key}
      </button>)}
    </div>)}
  </div>;
}
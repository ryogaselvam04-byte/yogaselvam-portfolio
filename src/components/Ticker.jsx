import { tickerWords } from '../data/portfolio'

// Large outlined words, no background, looping left to right.
export default function Ticker() {
  const row = tickerWords.map((w) => <span key={w} className="ticker-word">{w}</span>)
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        <div className="ticker-row">{row}</div>
        <div className="ticker-row">{row}</div>
      </div>
    </div>
  )
}

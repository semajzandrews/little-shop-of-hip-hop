import { TICKER } from "./data";

export default function Ticker() {
  const row = [...TICKER, ...TICKER];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {row.map((t, i) => (
          <span className="ticker-item mono" key={i}>
            {t}
            <span className="ticker-star">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}

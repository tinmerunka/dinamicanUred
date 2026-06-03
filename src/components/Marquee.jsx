import './Marquee.css'

const ITEMS = [
  'KNJIGOVODSTVO',
  'VOĐENJE DRUŠTVENIH MREŽA',
  'OTVARANJE FIRME',
  'SAVJETOVANJE',
  'POUZDANOST',
  'POSLOVNI RAST',
]

export default function Marquee() {
  const repeated = [...ITEMS, ...ITEMS, ...ITEMS]

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {repeated.map((item, i) => (
          <span key={i} className="marquee__item">
            {item}
            <span className="marquee__sep">·</span>
          </span>
        ))}
      </div>
    </div>
  )
}

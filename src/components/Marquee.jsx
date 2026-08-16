const WORDS = [
  'Safari Suites', 'Bonfire Nights', 'Private Pool', 'Candlelight Dinners',
  'Open-Air Cinema', 'Signature Bar', '45 Mins From Hyderabad', 'Rain Dance',
]

export default function Marquee() {
  const track = [...WORDS, ...WORDS]
  return (
    <div className="relative bg-mara-gold py-5 sm:py-6 overflow-hidden border-y-2 border-mara-charcoal/10">
      <div className="flex whitespace-nowrap animate-marquee w-max">
        {track.map((w, i) => (
          <span key={i} className="flex items-center gap-6 sm:gap-10 mx-4 sm:mx-6">
            <span className="font-display italic text-xl sm:text-3xl text-mara-night">{w}</span>
            <span className="w-2 h-2 rounded-full bg-mara-night/40" />
          </span>
        ))}
      </div>
    </div>
  )
}

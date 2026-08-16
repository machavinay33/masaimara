import Reveal from './Reveal'
import { Leaf, Tent, Flame, Sparkles } from 'lucide-react'

const STATS = [
  { value: '1.5', suffix: ' acres', label: 'Sprawling property' },
  { value: '6', suffix: '', label: 'Themed suites' },
  { value: '12,000', suffix: ' sq.ft', label: 'Lawn for celebrations' },
  { value: '45', suffix: ' min', label: 'From Hyderabad' },
]

export default function About() {
  return (
    <section id="about" className="relative bg-mara-cream py-24 sm:py-32 overflow-hidden">
      {/* decorative background text */}
      <div className="absolute -top-6 left-0 right-0 text-center pointer-events-none select-none">
        <span className="text-outline font-display text-[18vw] leading-none opacity-[0.5]">safari</span>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Image column */}
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-mara-charcoal/20">
              <img
                src="/images/gallery-4.jpg"
                alt="Masai Mara Hyderabad property at dusk"
                className="w-full h-[420px] sm:h-[520px] object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
            </div>
            <div className="hidden sm:block absolute -bottom-8 -right-6 lg:-right-10 bg-mara-charcoal text-mara-cream rounded-2xl px-7 py-6 shadow-xl max-w-[220px]">
              <p className="font-display italic text-lg leading-snug">
                "Hyderabad's first safari-themed experiential staycation."
              </p>
              <p className="text-xs text-mara-cream/60 mt-3 tracking-wide">— Telangana Today</p>
            </div>
          </Reveal>

          {/* Text column */}
          <div className="order-1 lg:order-2">
            <Reveal>
              <span className="text-mara-gold uppercase tracking-[0.3em] text-xs sm:text-sm font-medium">
                Our Story
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="section-heading text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.05] mt-4 mb-6 text-mara-charcoal">
                The spirit of the <span className="italic text-mara-green">Masai Mara</span>,
                right here in <span className="italic text-mara-red">Mokila</span>.
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="text-mara-charcoal/80 leading-relaxed text-[1.05rem] mb-4">
                Want the feeling of staying in the middle of an African safari without flying
                thousands of kilometres to Kenya? Located in Mokila, Masai Mara is Hyderabad's
                first-ever safari-themed experiential staycation — inspired by Kenya's iconic
                Masai Mara. While there are no actual safaris or wild animals here, every corner
                recreates the ambience of an African wilderness retreat through its architecture,
                interiors and overall theme.
              </p>
              <p className="text-mara-charcoal/80 leading-relaxed text-[1.05rem] mb-8">
                Unlike regular villa stays, our suites are designed to resemble safari trucks —
                built from extended iron structures merged with civil walls, dressed in rustic
                interiors, natural furniture and earthy textures. It's a concept unlike container
                stays, mud houses or luxury villas you may have seen before.
              </p>
            </Reveal>

            <Reveal delay={260}>
              <div className="grid grid-cols-2 gap-5 mb-8">
                {[
                  { icon: Tent, text: 'Truck-shaped themed suites' },
                  { icon: Flame, text: 'Bonfire & rain dance setup' },
                  { icon: Leaf, text: 'Indoor & outdoor theatres' },
                  { icon: Sparkles, text: 'Water fountain & bar counters' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-start gap-3">
                    <div className="shrink-0 w-9 h-9 rounded-full bg-mara-green/10 flex items-center justify-center text-mara-green">
                      <Icon size={17} />
                    </div>
                    <span className="text-sm text-mara-charcoal/85 pt-1.5 leading-snug">{text}</span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={340}>
              <p className="text-sm text-mara-charcoal/60 italic leading-relaxed border-l-2 border-mara-gold pl-4">
                "Our property is inspired by the Masai Mara in Kenya, where we designed bedrooms
                into truck-shaped spaces with natural furniture and rustic interiors."
                <span className="block mt-1 not-italic text-mara-charcoal/45">— Roshan Reddy, Founder</span>
              </p>
            </Reveal>
          </div>
        </div>

        {/* Stats row */}
        <Reveal delay={100}>
          <div className="mt-20 sm:mt-28 grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-6 text-center border-t border-mara-charcoal/10 pt-12">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="font-display text-4xl sm:text-5xl text-mara-charcoal">
                  {s.value}<span className="text-mara-gold text-2xl">{s.suffix}</span>
                </div>
                <div className="text-xs sm:text-sm uppercase tracking-[0.15em] text-mara-charcoal/55 mt-2">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import { Play, Pause } from 'lucide-react'
import Reveal from './Reveal'

const FEATURES = [
  'Truck-inspired architecture with hand-painted gold detailing',
  'Private double-decker suites with rooftop deck',
  'Rustic interiors, natural furniture, earthy textures',
  'Ensuite bathrooms with premium fittings',
]

export default function Suites() {
  const videoRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const toggle = () => {
    const v = videoRef.current
    if (!v) return
    if (v.paused) {
      v.play()
      setPlaying(true)
    } else {
      v.pause()
      setPlaying(false)
    }
  }

  return (
    <section id="suites" className="relative bg-mara-charcoal py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(224,166,56,0.08),transparent_60%)]" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          {/* Video */}
          <Reveal>
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl group">
              <video
                ref={videoRef}
                className="w-full h-[420px] sm:h-[560px] object-cover"
                src="/videos/gallery-aerial.mp4"
                poster="/images/gallery-1.jpg"
                loop
                muted
                playsInline
                preload="metadata"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />
              <button
                onClick={toggle}
                aria-label={playing ? 'Pause video' : 'Play video'}
                className="absolute inset-0 flex items-center justify-center"
              >
                <span
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-mara-cream/90 flex items-center justify-center text-mara-charcoal shadow-xl transition-all duration-500 ${
                    playing ? 'opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100' : 'opacity-100 scale-100'
                  }`}
                >
                  {playing ? <Pause size={26} fill="currentColor" /> : <Play size={26} fill="currentColor" className="ml-1" />}
                </span>
              </button>
              <div className="absolute bottom-5 left-5 text-mara-cream text-xs tracking-[0.25em] uppercase bg-black/40 backdrop-blur-sm px-3 py-1.5 rounded-full">
                Suite Walkthrough
              </div>
            </div>
          </Reveal>

          {/* Text */}
          <div>
            <Reveal>
              <span className="text-mara-gold uppercase tracking-[0.3em] text-xs sm:text-sm font-medium">
                Safari Truck Suites
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h2 className="section-heading text-4xl sm:text-5xl lg:text-[3.2rem] leading-[1.05] mt-4 mb-6 text-mara-cream">
                Sleep inside a <span className="italic text-mara-gold">safari truck</span>,
                wake up to the wild.
              </h2>
            </Reveal>
            <Reveal delay={180}>
              <p className="text-mara-cream/70 leading-relaxed text-[1.05rem] mb-8">
                Each of our six double-decker suites is hand-crafted to resemble a safari
                expedition truck — golden mandala artwork, panoramic windows, and a private
                rooftop deck for stargazing. Step outside and you're greeted by lantern-lit
                pathways, a private pool, and the sound of a crackling bonfire.
              </p>
            </Reveal>
            <ul className="space-y-4">
              {FEATURES.map((f, i) => (
                <Reveal key={f} delay={220 + i * 80}>
                  <li className="flex items-start gap-3 text-mara-cream/85">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-mara-gold shrink-0" />
                    <span className="text-sm sm:text-base leading-relaxed">{f}</span>
                  </li>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

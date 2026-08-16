import { useEffect, useRef, useState } from 'react'
import { ChevronDown, MapPin } from 'lucide-react'

export default function Hero() {
  const videoRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const play = () => v.play().catch(() => {})
    play()
    document.addEventListener('touchstart', play, { once: true })
    document.addEventListener('click', play, { once: true })
    return () => {
      document.removeEventListener('touchstart', play)
      document.removeEventListener('click', play)
    }
  }, [])

  return (
    <section id="home" className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-mara-night">
      {/* Background video */}
      <video
        ref={videoRef}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-[1400ms] ${loaded ? 'opacity-100' : 'opacity-0'}`}
        src="/videos/hero-bg.mp4"
        poster="/images/hero-poster.jpg"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onCanPlay={() => setLoaded(true)}
      />
      <img
        src="/images/hero-poster.jpg"
        alt="Masai Mara Hyderabad aerial view"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* Gradient overlays for depth + text legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-t from-mara-night via-transparent to-transparent" />
      <div className="absolute inset-0 noise" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-5">
        <div className="animate-fade-in" style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}>
          <span className="inline-flex items-center gap-2 text-mara-gold/95 text-xs sm:text-sm tracking-[0.4em] uppercase font-body mb-5 sm:mb-6">
            <MapPin size={14} className="text-mara-gold" /> Mokila &middot; Hyderabad
          </span>
        </div>

        <h1
          className="font-display text-white leading-[0.98] tracking-tight animate-fade-in"
          style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}
        >
          <span className="block text-[13vw] sm:text-[8vw] md:text-[6.2vw] lg:text-[5.6rem] font-light italic">
            A Safari Inspired
          </span>
          <span className="block text-[15vw] sm:text-[9.5vw] md:text-[7.2vw] lg:text-[6.6rem] font-semibold -mt-1 sm:-mt-2">
            Staycation
          </span>
        </h1>

        <p
          className="text-mara-cream/90 max-w-xl mt-6 sm:mt-7 text-sm sm:text-base md:text-lg font-body px-4 animate-fade-in"
          style={{ animationDelay: '0.6s', opacity: 0, animationFillMode: 'forwards' }}
        >
          Where wilderness meets luxury — just 45 minutes from the city.
          Built for peace. Crafted for memories.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 mt-9 sm:mt-10 animate-fade-in"
          style={{ animationDelay: '0.8s', opacity: 0, animationFillMode: 'forwards' }}
        >
          <a
            href="#packages"
            onClick={(e) => { e.preventDefault(); document.querySelector('#packages')?.scrollIntoView({ behavior: 'smooth' }) }}
            className="magnetic-btn bg-mara-gold hover:bg-mara-golddark text-mara-night px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base tracking-wide transition-colors duration-300 shadow-lg shadow-black/20"
          >
            Explore Packages
          </a>
          <a
            href="https://wa.me/918179383742"
            target="_blank"
            rel="noreferrer"
            className="magnetic-btn border border-mara-cream/50 hover:border-mara-cream text-mara-cream px-8 py-3.5 rounded-full font-semibold text-sm sm:text-base tracking-wide transition-colors duration-300 backdrop-blur-sm hover:bg-white/10"
          >
            Book on WhatsApp
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-mara-cream/70 animate-float">
        <span className="text-[0.65rem] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown size={20} />
      </div>
    </section>
  )
}

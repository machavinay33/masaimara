import { useEffect, useState } from 'react'
import { X, ChevronLeft, ChevronRight, PlayCircle } from 'lucide-react'
import Reveal from './Reveal'
import { supabase } from '../lib/supabaseClient'

const DEFAULT_ITEMS = [
  { id: 'd1', type: 'image', url: '/images/gallery-2.jpg', title: 'Aerial view, daytime' },
  { id: 'd2', type: 'video', url: '/videos/gallery-night.mp4', title: 'Bonfire & bar walkthrough', poster: '/images/gallery-7.jpg' },
  { id: 'd3', type: 'image', url: '/images/gallery-1.jpg', title: 'Truck-themed suite' },
  { id: 'd4', type: 'image', url: '/images/gallery-3.jpg', title: 'Property lit up at night' },
  { id: 'd5', type: 'image', url: '/images/gallery-5.jpg', title: 'Masai Mara signage' },
  { id: 'd6', type: 'video', url: '/videos/gallery-aerial.mp4', title: 'Suite close-up walkthrough', poster: '/images/gallery-1.jpg' },
  { id: 'd7', type: 'image', url: '/images/gallery-8.jpg', title: 'Thatched-roof lounge' },
  { id: 'd8', type: 'image', url: '/images/gallery-6.jpg', title: 'Bonfire evenings' },
]

export default function Gallery() {
  const [items, setItems] = useState(DEFAULT_ITEMS)
  const [active, setActive] = useState(null)

  useEffect(() => {
    let mounted = true
    supabase
      .from('gallery_items')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data && data.length > 0 && mounted) {
          setItems(
            data.map((d) => ({
              id: d.id,
              type: d.type,
              url: d.url,
              title: d.title,
              poster: d.poster_url,
            }))
          )
        }
      })
      .catch(() => {})
    return () => { mounted = false }
  }, [])

  const openAt = (idx) => setActive(idx)
  const close = () => setActive(null)
  const next = () => setActive((a) => (a + 1) % items.length)
  const prev = () => setActive((a) => (a - 1 + items.length) % items.length)

  return (
    <section id="gallery" className="relative bg-mara-cream py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <Reveal>
            <span className="text-mara-gold uppercase tracking-[0.3em] text-xs sm:text-sm font-medium">
              Gallery
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="section-heading text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-4 text-mara-charcoal">
              Moments from <span className="italic text-mara-green">the wild</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[160px] sm:auto-rows-[220px]">
          {items.map((item, i) => {
            const spanClasses = [0, 3].includes(i % 8) ? 'row-span-2' : ''
            return (
              <Reveal key={item.id} delay={(i % 8) * 60} className={`${spanClasses} h-full`}>
                <button
                  onClick={() => openAt(i)}
                  className="group relative w-full h-full rounded-2xl overflow-hidden block"
                >
                  {item.type === 'video' ? (
                    <>
                      <img
                        src={item.poster || '/images/hero-poster.jpg'}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                        <PlayCircle size={40} className="text-white/90 drop-shadow-lg transition-transform duration-500 group-hover:scale-110" />
                      </div>
                    </>
                  ) : (
                    <img
                      src={item.url}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="absolute bottom-3 left-3 text-white text-xs sm:text-sm font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">
                    {item.title}
                  </span>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* Lightbox */}
      {active !== null && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center px-4" onClick={close}>
          <button className="absolute top-5 right-5 text-white/80 hover:text-white p-2" onClick={close} aria-label="Close">
            <X size={28} />
          </button>
          <button
            className="absolute left-2 sm:left-6 text-white/70 hover:text-white p-2"
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="Previous"
          >
            <ChevronLeft size={32} />
          </button>
          <button
            className="absolute right-2 sm:right-6 text-white/70 hover:text-white p-2"
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="Next"
          >
            <ChevronRight size={32} />
          </button>

          <div className="max-w-4xl w-full max-h-[85vh] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {items[active].type === 'video' ? (
              <video
                src={items[active].url}
                poster={items[active].poster}
                className="max-h-[85vh] w-auto rounded-xl shadow-2xl"
                controls
                autoPlay
                loop
                playsInline
              />
            ) : (
              <img
                src={items[active].url}
                alt={items[active].title}
                className="max-h-[85vh] w-auto rounded-xl shadow-2xl object-contain"
              />
            )}
          </div>
        </div>
      )}
    </section>
  )
}

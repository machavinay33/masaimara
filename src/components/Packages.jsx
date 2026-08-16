import { useEffect, useState } from 'react'
import { Check, Wine, Sparkle, Users } from 'lucide-react'
import Reveal from './Reveal'
import { supabase } from '../lib/supabaseClient'

const DEFAULT_PACKAGES = [
  {
    id: 'cozy',
    name: 'Cozy Container',
    price: '7,000',
    unit: 'per stay',
    tag: 'Best for couples',
    highlight: false,
    features: [
      'Container-themed private stay',
      'Complimentary breakfast',
      'Bonfire experience',
      'Access to the pool',
    ],
  },
  {
    id: 'standard',
    name: 'Standard Container',
    price: '9,000',
    unit: 'per stay',
    tag: 'Most popular',
    highlight: true,
    features: [
      'Container-themed private stay',
      'Candlelight dinner under the stars',
      'Complimentary breakfast',
      'Signature bar experience',
      'Open-air movie screening',
      'Bonfire experience',
    ],
  },
  {
    id: 'group',
    name: 'Safari Truck Suite',
    price: '25,000',
    unit: 'onwards / up to 10 guests',
    tag: 'Groups & celebrations',
    highlight: false,
    features: [
      'Full truck-themed double-decker suite',
      'Access to 12,000 sq.ft lawn',
      'Bonfire & rain dance setup',
      'Indoor & outdoor theatre access',
      'Packages available for larger groups',
    ],
  },
]

export default function Packages() {
  const [packages, setPackages] = useState(DEFAULT_PACKAGES)

  useEffect(() => {
    let active = true
    supabase
      .from('packages')
      .select('*')
      .order('sort_order', { ascending: true })
      .then(({ data, error }) => {
        if (!error && data && data.length > 0 && active) {
          setPackages(
            data.map((p) => ({
              id: p.id,
              name: p.name,
              price: p.price,
              unit: p.unit,
              tag: p.tag,
              highlight: p.highlight,
              features: p.features || [],
            }))
          )
        }
      })
      .catch(() => {})
    return () => { active = false }
  }, [])

  return (
    <section id="packages" className="relative bg-mara-cream py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
          <Reveal>
            <span className="text-mara-gold uppercase tracking-[0.3em] text-xs sm:text-sm font-medium inline-flex items-center gap-2">
              <Sparkle size={14} /> An Exclusive Retreat
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="section-heading text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-4 mb-5 text-mara-charcoal">
              Reconnect. Relax. <span className="italic text-mara-red">Reignite.</span>
            </h2>
          </Reveal>
          <Reveal delay={180}>
            <p className="text-mara-charcoal/70 text-[1.05rem] leading-relaxed">
              Candlelight dinners under the stars, a signature bar experience and open-air movie
              nights — choose the stay that fits your escape.
            </p>
          </Reveal>
        </div>

        <div className="grid md:grid-cols-3 gap-7 lg:gap-8">
          {packages.map((pkg, i) => (
            <Reveal key={pkg.id} delay={i * 120}>
              <div
                className={`relative h-full rounded-[1.75rem] p-8 sm:p-9 flex flex-col transition-transform duration-500 hover:-translate-y-2 ${
                  pkg.highlight
                    ? 'bg-mara-charcoal text-mara-cream shadow-2xl shadow-mara-charcoal/30 lg:scale-105'
                    : 'bg-white text-mara-charcoal shadow-lg shadow-mara-charcoal/5 border border-mara-charcoal/5'
                }`}
              >
                {pkg.tag && (
                  <span
                    className={`self-start mb-6 text-[0.65rem] uppercase tracking-[0.2em] px-3 py-1.5 rounded-full font-medium ${
                      pkg.highlight ? 'bg-mara-gold text-mara-night' : 'bg-mara-green/10 text-mara-green'
                    }`}
                  >
                    {pkg.tag}
                  </span>
                )}
                <h3 className="font-display text-2xl sm:text-[1.7rem] mb-2">{pkg.name}</h3>
                <div className="flex items-baseline gap-1.5 mb-1">
                  <span className="text-sm opacity-70">₹</span>
                  <span className="text-4xl sm:text-[2.6rem] font-display font-semibold leading-none">{pkg.price}</span>
                </div>
                <p className={`text-xs mb-7 ${pkg.highlight ? 'text-mara-cream/50' : 'text-mara-charcoal/50'}`}>{pkg.unit}</p>

                <ul className="space-y-3.5 mb-8 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-3 text-sm leading-relaxed">
                      <Check size={16} className={`shrink-0 mt-0.5 ${pkg.highlight ? 'text-mara-gold' : 'text-mara-green'}`} />
                      <span className={pkg.highlight ? 'text-mara-cream/85' : 'text-mara-charcoal/80'}>{f}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                  className={`magnetic-btn text-center rounded-full py-3.5 font-medium text-sm tracking-wide transition-colors duration-300 ${
                    pkg.highlight
                      ? 'bg-mara-gold text-mara-night hover:bg-mara-cream'
                      : 'bg-mara-charcoal text-mara-cream hover:bg-mara-green'
                  }`}
                >
                  Reserve This Stay
                </a>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-14 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 text-mara-charcoal/60 text-sm">
            <span className="flex items-center gap-2"><Wine size={16} className="text-mara-gold" /> Signature bar experience</span>
            <span className="hidden sm:block w-1 h-1 rounded-full bg-mara-charcoal/30" />
            <span className="flex items-center gap-2"><Users size={16} className="text-mara-gold" /> Larger group packages on request</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

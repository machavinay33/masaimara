import { useState } from 'react'
import { MapPin, Phone, Instagram, Send, Loader2, CheckCircle2 } from 'lucide-react'
import Reveal from './Reveal'
import { supabase } from '../lib/supabaseClient'

const MAPS_URL =
  'https://www.google.com/maps/place/C5X8%2B93G+Masai+Mara+staycation,+Bhulkapur,+Telangana+501203/@17.4484421,78.1651916,16z'

const emptyForm = {
  name: '',
  phone: '',
  email: '',
  checkin: '',
  checkout: '',
  guests: 2,
  package: 'Standard Container',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState('')

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')
    try {
      const { error } = await supabase.from('bookings').insert([
        {
          name: form.name,
          phone: form.phone,
          email: form.email,
          checkin: form.checkin || null,
          checkout: form.checkout || null,
          guests: Number(form.guests) || null,
          package: form.package,
          message: form.message,
          status: 'pending',
        },
      ])
      if (error) throw error
      setStatus('success')
      setForm(emptyForm)
    } catch (err) {
      console.error(err)
      setStatus('error')
      setErrorMsg('Something went wrong. Please try WhatsApp instead, or try again in a moment.')
    }
  }

  return (
    <section id="contact" className="relative bg-mara-charcoal py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(47,125,79,0.12),transparent_55%)]" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <Reveal>
            <span className="text-mara-gold uppercase tracking-[0.3em] text-xs sm:text-sm font-medium">
              Reserve Your Escape
            </span>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="section-heading text-4xl sm:text-5xl lg:text-6xl leading-[1.05] mt-4 text-mara-cream">
              Plan your <span className="italic text-mara-gold">wild</span> getaway
            </h2>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-5 gap-10 lg:gap-14">
          {/* Info column */}
          <Reveal className="lg:col-span-2 flex flex-col gap-6">
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-7 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-full bg-mara-gold/15 flex items-center justify-center text-mara-gold shrink-0">
                  <MapPin size={19} />
                </div>
                <div>
                  <h4 className="text-mara-cream font-medium mb-1">Location</h4>
                  <p className="text-mara-cream/60 text-sm leading-relaxed">
                    Bhulkapur, Mokila, Telangana 501203 — 45 minutes from Hyderabad
                  </p>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-block mt-2 text-mara-gold text-sm gold-underline"
                  >
                    Get Directions →
                  </a>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/918179383742"
              target="_blank"
              rel="noreferrer"
              className="bg-white/5 border border-white/10 hover:border-mara-green/60 rounded-2xl p-6 sm:p-7 backdrop-blur-sm transition-colors duration-300 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-full bg-mara-green/15 flex items-center justify-center text-mara-green shrink-0">
                <Phone size={19} />
              </div>
              <div>
                <h4 className="text-mara-cream font-medium mb-1">Call or WhatsApp</h4>
                <p className="text-mara-cream/60 text-sm">+91 81793 83742</p>
              </div>
            </a>

            <a
              href="https://www.instagram.com/masaimara.hyd"
              target="_blank"
              rel="noreferrer"
              className="bg-white/5 border border-white/10 hover:border-mara-red/60 rounded-2xl p-6 sm:p-7 backdrop-blur-sm transition-colors duration-300 flex items-start gap-4"
            >
              <div className="w-11 h-11 rounded-full bg-mara-red/15 flex items-center justify-center text-mara-red shrink-0">
                <Instagram size={19} />
              </div>
              <div>
                <h4 className="text-mara-cream font-medium mb-1">Instagram</h4>
                <p className="text-mara-cream/60 text-sm">@masaimara.hyd</p>
              </div>
            </a>

            <div className="rounded-2xl overflow-hidden border border-white/10 h-56 sm:h-64">
              <iframe
                title="Masai Mara Hyderabad map"
                className="w-full h-full grayscale-[15%] contrast-[1.05]"
                loading="lazy"
                src="https://maps.google.com/maps?q=17.4484421,78.1651916&z=15&output=embed"
              />
            </div>
          </Reveal>

          {/* Form column */}
          <Reveal delay={120} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="bg-mara-cream rounded-[1.75rem] p-6 sm:p-9 shadow-2xl"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <Field label="Full Name" required>
                  <input
                    required
                    value={form.name}
                    onChange={update('name')}
                    type="text"
                    placeholder="Your name"
                    className="input-field"
                  />
                </Field>
                <Field label="Phone Number" required>
                  <input
                    required
                    value={form.phone}
                    onChange={update('phone')}
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    className="input-field"
                  />
                </Field>
                <Field label="Email">
                  <input
                    value={form.email}
                    onChange={update('email')}
                    type="email"
                    placeholder="you@example.com"
                    className="input-field"
                  />
                </Field>
                <Field label="Guests">
                  <input
                    value={form.guests}
                    onChange={update('guests')}
                    type="number"
                    min={1}
                    max={40}
                    className="input-field"
                  />
                </Field>
                <Field label="Check-in">
                  <input value={form.checkin} onChange={update('checkin')} type="date" className="input-field" />
                </Field>
                <Field label="Check-out">
                  <input value={form.checkout} onChange={update('checkout')} type="date" className="input-field" />
                </Field>
              </div>

              <Field label="Package" className="mt-5">
                <select value={form.package} onChange={update('package')} className="input-field">
                  <option>Cozy Container</option>
                  <option>Standard Container</option>
                  <option>Safari Truck Suite</option>
                  <option>Not sure yet</option>
                </select>
              </Field>

              <Field label="Message" className="mt-5">
                <textarea
                  value={form.message}
                  onChange={update('message')}
                  rows={3}
                  placeholder="Tell us about your stay, celebration or special request..."
                  className="input-field resize-none"
                />
              </Field>

              <button
                type="submit"
                disabled={status === 'loading'}
                className="magnetic-btn w-full mt-7 bg-mara-charcoal hover:bg-mara-green text-mara-cream rounded-full py-4 font-medium tracking-wide flex items-center justify-center gap-2 transition-colors duration-300 disabled:opacity-60"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 size={18} className="animate-spin" /> Sending...
                  </>
                ) : status === 'success' ? (
                  <>
                    <CheckCircle2 size={18} /> Request Sent!
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send Booking Request
                  </>
                )}
              </button>

              {status === 'success' && (
                <p className="text-mara-green text-sm text-center mt-3">
                  Thank you! We've received your request and will reach out shortly. You can also
                  message us directly on WhatsApp for a faster response.
                </p>
              )}
              {status === 'error' && (
                <p className="text-mara-red text-sm text-center mt-3">{errorMsg}</p>
              )}
            </form>
          </Reveal>
        </div>
      </div>

      <style>{`
        .input-field {
          width: 100%;
          background: white;
          border: 1px solid rgba(26,23,19,0.1);
          border-radius: 0.85rem;
          padding: 0.75rem 1rem;
          font-size: 0.92rem;
          color: #1a1713;
          transition: border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .input-field:focus {
          outline: none;
          border-color: #e0a638;
          box-shadow: 0 0 0 3px rgba(224,166,56,0.15);
        }
      `}</style>
    </section>
  )
}

function Field({ label, required, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-xs uppercase tracking-wider text-mara-charcoal/50 font-medium mb-1.5 block">
        {label} {required && <span className="text-mara-red">*</span>}
      </span>
      {children}
    </label>
  )
}

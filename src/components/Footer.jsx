import { Instagram, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="bg-mara-night text-mara-cream/70 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img src="/images/logo.png" alt="Masai Mara logo" className="h-11 w-auto" />
              <div className="brand-word leading-[0.85]">
                <div className="font-display text-2xl">
                  <span className="c1">m</span><span className="c2">a</span><span className="c3">s</span><span className="c4">a</span><span className="c5">i</span>
                  <span>&nbsp;</span>
                  <span className="c6">m</span><span className="c7">a</span><span className="c8">r</span><span className="c9">a</span><span className="dot">.</span>
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed max-w-sm text-mara-cream/50">
              A safari-inspired staycation in Mokila, Hyderabad. Where wilderness meets luxury.
              Built for peace, crafted for memories.
            </p>
          </div>

          <div>
            <h5 className="text-mara-cream text-sm uppercase tracking-[0.2em] mb-4">Explore</h5>
            <ul className="space-y-2.5 text-sm">
              {[
                ['#about', 'About'],
                ['#suites', 'Suites'],
                ['#packages', 'Packages'],
                ['#gallery', 'Gallery'],
                ['#contact', 'Contact'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={(e) => { e.preventDefault(); document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }) }}
                    className="hover:text-mara-gold transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h5 className="text-mara-cream text-sm uppercase tracking-[0.2em] mb-4">Contact</h5>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 text-mara-gold shrink-0" />
                <span>Bhulkapur, Mokila, Telangana 501203</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone size={15} className="text-mara-gold shrink-0" />
                <a href="tel:+918179383742" className="hover:text-mara-gold transition-colors">+91 81793 83742</a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram size={15} className="text-mara-gold shrink-0" />
                <a href="https://www.instagram.com/masaimara.hyd" target="_blank" rel="noreferrer" className="hover:text-mara-gold transition-colors">
                  @masaimara.hyd
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-mara-cream/40">
          <p>© {year} Masai Mara Hyderabad. All rights reserved.</p>
          <a href="/admin/login" className="hover:text-mara-cream/70 transition-colors">Admin</a>
        </div>
      </div>
    </footer>
  )
}

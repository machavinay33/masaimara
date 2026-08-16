import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Marquee from '../components/Marquee'
import Suites from '../components/Suites'
import Packages from '../components/Packages'
import Gallery from '../components/Gallery'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import WhatsAppFloat from '../components/WhatsAppFloat'

export default function Home() {
  return (
    <div className="relative">
      <Navbar />
      <Hero />
      <About />
      <Marquee />
      <Suites />
      <Packages />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}

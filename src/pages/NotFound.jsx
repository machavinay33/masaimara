import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-mara-cream flex flex-col items-center justify-center text-center px-6">
      <span className="font-display italic text-mara-gold text-lg mb-3">Lost in the wild?</span>
      <h1 className="font-display text-6xl sm:text-8xl text-mara-charcoal mb-6">404</h1>
      <p className="text-mara-charcoal/60 mb-8 max-w-sm">
        This trail doesn't lead anywhere. Let's get you back to camp.
      </p>
      <Link
        to="/"
        className="bg-mara-charcoal text-mara-cream px-8 py-3.5 rounded-full font-medium hover:bg-mara-green transition-colors duration-300"
      >
        Back to Home
      </Link>
    </div>
  )
}

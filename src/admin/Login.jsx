import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Lock, Mail, Loader2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { session, signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (session) return <Navigate to="/admin" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
      navigate('/admin')
    } catch (err) {
      setError(err.message || 'Invalid email or password.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-mara-charcoal flex items-center justify-center px-5">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <img src="/images/logo.png" alt="Masai Mara" className="h-16 w-auto mx-auto mb-4" />
          <h1 className="font-display text-3xl text-mara-cream">Admin Login</h1>
          <p className="text-mara-cream/50 text-sm mt-2">Masai Mara Hyderabad — Management Console</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/5 border border-white/10 rounded-2xl p-7 backdrop-blur-sm">
          <label className="block mb-4">
            <span className="text-xs uppercase tracking-wider text-mara-cream/50 font-medium mb-1.5 block">Email</span>
            <div className="relative">
              <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mara-cream/40" />
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@masaimara.com"
                className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-mara-cream placeholder:text-mara-cream/30 focus:outline-none focus:border-mara-gold transition-colors"
              />
            </div>
          </label>

          <label className="block mb-6">
            <span className="text-xs uppercase tracking-wider text-mara-cream/50 font-medium mb-1.5 block">Password</span>
            <div className="relative">
              <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mara-cream/40" />
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/5 border border-white/15 rounded-xl pl-10 pr-4 py-3 text-mara-cream placeholder:text-mara-cream/30 focus:outline-none focus:border-mara-gold transition-colors"
              />
            </div>
          </label>

          {error && <p className="text-mara-red text-sm mb-4 -mt-2">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-mara-gold hover:bg-mara-golddark text-mara-night rounded-xl py-3.5 font-semibold flex items-center justify-center gap-2 transition-colors disabled:opacity-60"
          >
            {loading ? <><Loader2 size={17} className="animate-spin" /> Signing in...</> : 'Sign In'}
          </button>
        </form>

        <p className="text-center text-mara-cream/30 text-xs mt-6">
          Admin accounts are created in your Supabase project → Authentication.
        </p>
      </div>
    </div>
  )
}

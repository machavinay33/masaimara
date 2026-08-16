import { useEffect, useState } from 'react'
import { Trash2, Phone, Mail, Search, Loader2 } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { StatusBadge } from './Dashboard'

const FILTERS = ['all', 'pending', 'confirmed', 'cancelled']

export default function Bookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const load = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false })
    if (!error) setBookings(data || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const updateStatus = async (id, status) => {
    setUpdatingId(id)
    const { error } = await supabase.from('bookings').update({ status }).eq('id', id)
    if (!error) {
      setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)))
    }
    setUpdatingId(null)
  }

  const remove = async (id) => {
    if (!confirm('Delete this booking request permanently?')) return
    const { error } = await supabase.from('bookings').delete().eq('id', id)
    if (!error) setBookings((prev) => prev.filter((b) => b.id !== id))
  }

  const filtered = bookings.filter((b) => {
    const matchesFilter = filter === 'all' || b.status === filter
    const q = search.toLowerCase()
    const matchesSearch =
      !q || b.name?.toLowerCase().includes(q) || b.phone?.toLowerCase().includes(q) || b.email?.toLowerCase().includes(q)
    return matchesFilter && matchesSearch
  })

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl text-mara-charcoal mb-1">Bookings</h1>
      <p className="text-mara-charcoal/50 mb-7">Manage reservation requests submitted from the website.</p>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-mara-charcoal/30" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, phone or email..."
            className="w-full bg-white border border-mara-charcoal/10 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-mara-gold"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium capitalize whitespace-nowrap transition-colors ${
                filter === f ? 'bg-mara-charcoal text-mara-cream' : 'bg-white text-mara-charcoal/60 border border-mara-charcoal/10'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-mara-gold" size={28} />
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center text-mara-charcoal/40 border border-mara-charcoal/5">
          No bookings match your filters.
        </div>
      ) : (
        <div className="grid gap-4">
          {filtered.map((b) => (
            <div key={b.id} className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-mara-charcoal/5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-display text-lg text-mara-charcoal">{b.name}</h3>
                    <StatusBadge status={b.status} />
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-mara-charcoal/60 mt-2">
                    <span className="flex items-center gap-1.5"><Phone size={13} /> {b.phone}</span>
                    {b.email && <span className="flex items-center gap-1.5"><Mail size={13} /> {b.email}</span>}
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-mara-charcoal/60 mt-1.5">
                    {b.checkin && <span>Check-in: <strong className="text-mara-charcoal/80">{b.checkin}</strong></span>}
                    {b.checkout && <span>Check-out: <strong className="text-mara-charcoal/80">{b.checkout}</strong></span>}
                    {b.guests && <span>Guests: <strong className="text-mara-charcoal/80">{b.guests}</strong></span>}
                    {b.package && <span>Package: <strong className="text-mara-charcoal/80">{b.package}</strong></span>}
                  </div>
                  {b.message && (
                    <p className="text-sm text-mara-charcoal/70 mt-3 bg-mara-cream rounded-lg p-3 max-w-xl">{b.message}</p>
                  )}
                  <p className="text-xs text-mara-charcoal/35 mt-3">
                    Requested {new Date(b.created_at).toLocaleString('en-IN')}
                  </p>
                </div>

                <div className="flex flex-col gap-2 items-end shrink-0">
                  <select
                    value={b.status}
                    disabled={updatingId === b.id}
                    onChange={(e) => updateStatus(b.id, e.target.value)}
                    className="text-sm border border-mara-charcoal/15 rounded-lg px-3 py-2 bg-white focus:outline-none focus:border-mara-gold"
                  >
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                  <div className="flex gap-2">
                    <a
                      href={`https://wa.me/91${b.phone?.replace(/\D/g, '').slice(-10)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs px-3 py-2 rounded-lg bg-mara-green/10 text-mara-green font-medium hover:bg-mara-green/20 transition-colors"
                    >
                      WhatsApp
                    </a>
                    <button
                      onClick={() => remove(b.id)}
                      className="text-xs px-3 py-2 rounded-lg bg-mara-red/10 text-mara-red font-medium hover:bg-mara-red/20 transition-colors flex items-center gap-1"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

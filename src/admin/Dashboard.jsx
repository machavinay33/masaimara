import { useEffect, useState } from 'react'
import { CalendarCheck, Clock, Images, TrendingUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'

export default function Dashboard() {
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, gallery: 0 })
  const [recent, setRecent] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const [{ data: bookings }, { count: galleryCount }] = await Promise.all([
        supabase.from('bookings').select('*').order('created_at', { ascending: false }),
        supabase.from('gallery_items').select('*', { count: 'exact', head: true }),
      ])

      const total = bookings?.length || 0
      const pending = bookings?.filter((b) => b.status === 'pending').length || 0
      const confirmed = bookings?.filter((b) => b.status === 'confirmed').length || 0

      setStats({ total, pending, confirmed, gallery: galleryCount || 0 })
      setRecent(bookings?.slice(0, 6) || [])
      setLoading(false)
    }
    load()
  }, [])

  const cards = [
    { label: 'Total Bookings', value: stats.total, icon: CalendarCheck, color: 'bg-mara-blue/10 text-mara-blue' },
    { label: 'Pending Requests', value: stats.pending, icon: Clock, color: 'bg-mara-gold/10 text-mara-golddark' },
    { label: 'Confirmed Stays', value: stats.confirmed, icon: TrendingUp, color: 'bg-mara-green/10 text-mara-green' },
    { label: 'Gallery Items', value: stats.gallery, icon: Images, color: 'bg-mara-red/10 text-mara-red' },
  ]

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl text-mara-charcoal mb-1">Overview</h1>
      <p className="text-mara-charcoal/50 mb-8">Welcome back — here's what's happening at Masai Mara.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
        {cards.map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-2xl p-6 shadow-sm border border-mara-charcoal/5">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 ${color}`}>
              <Icon size={18} />
            </div>
            <div className="font-display text-3xl text-mara-charcoal">{loading ? '—' : value}</div>
            <div className="text-sm text-mara-charcoal/50 mt-1">{label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm border border-mara-charcoal/5">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl text-mara-charcoal">Recent Booking Requests</h2>
          <Link to="/admin/bookings" className="text-sm text-mara-green font-medium hover:underline">
            View all →
          </Link>
        </div>

        {loading ? (
          <p className="text-mara-charcoal/40 text-sm py-8 text-center">Loading...</p>
        ) : recent.length === 0 ? (
          <p className="text-mara-charcoal/40 text-sm py-8 text-center">No booking requests yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-mara-charcoal/40 uppercase text-xs tracking-wider border-b border-mara-charcoal/10">
                  <th className="pb-3 pr-4">Name</th>
                  <th className="pb-3 pr-4">Phone</th>
                  <th className="pb-3 pr-4">Package</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Requested</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((b) => (
                  <tr key={b.id} className="border-b border-mara-charcoal/5 last:border-0">
                    <td className="py-3 pr-4 font-medium text-mara-charcoal">{b.name}</td>
                    <td className="py-3 pr-4 text-mara-charcoal/70">{b.phone}</td>
                    <td className="py-3 pr-4 text-mara-charcoal/70">{b.package}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={b.status} />
                    </td>
                    <td className="py-3 text-mara-charcoal/50">
                      {new Date(b.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export function StatusBadge({ status }) {
  const styles = {
    pending: 'bg-mara-gold/15 text-mara-golddark',
    confirmed: 'bg-mara-green/15 text-mara-green',
    cancelled: 'bg-mara-red/15 text-mara-red',
  }
  return (
    <span className={`text-xs px-2.5 py-1 rounded-full font-medium capitalize ${styles[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  )
}

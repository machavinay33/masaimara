import { useEffect, useRef, useState } from 'react'
import { Trash2, Upload, Loader2, Image as ImageIcon, Video, PlayCircle } from 'lucide-react'
import { supabase } from '../lib/supabaseClient'

const BUCKET = 'gallery'

export default function GalleryManager() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [uploading, setUploading] = useState(false)
  const [progressText, setProgressText] = useState('')
  const fileInput = useRef(null)
  const [title, setTitle] = useState('')

  const load = async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('gallery_items')
      .select('*')
      .order('sort_order', { ascending: true })
    if (!error) setItems(data || [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    setProgressText('Uploading file...')

    try {
      const isVideo = file.type.startsWith('video')
      const ext = file.name.split('.').pop()
      const path = `${isVideo ? 'videos' : 'images'}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`

      const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file, {
        cacheControl: '3600',
        upsert: false,
      })
      if (uploadError) throw uploadError

      const { data: publicUrlData } = supabase.storage.from(BUCKET).getPublicUrl(path)
      const url = publicUrlData.publicUrl

      setProgressText('Saving to gallery...')
      const { error: insertError } = await supabase.from('gallery_items').insert([
        {
          type: isVideo ? 'video' : 'image',
          url,
          title: title || file.name,
          storage_path: path,
          sort_order: items.length,
        },
      ])
      if (insertError) throw insertError

      setTitle('')
      await load()
    } catch (err) {
      console.error(err)
      alert('Upload failed: ' + (err.message || 'Unknown error'))
    } finally {
      setUploading(false)
      setProgressText('')
      if (fileInput.current) fileInput.current.value = ''
    }
  }

  const remove = async (item) => {
    if (!confirm(`Remove "${item.title || 'this item'}" from the gallery?`)) return
    try {
      if (item.storage_path) {
        await supabase.storage.from(BUCKET).remove([item.storage_path])
      }
      const { error } = await supabase.from('gallery_items').delete().eq('id', item.id)
      if (error) throw error
      setItems((prev) => prev.filter((i) => i.id !== item.id))
    } catch (err) {
      alert('Could not delete: ' + (err.message || 'Unknown error'))
    }
  }

  return (
    <div>
      <h1 className="font-display text-3xl sm:text-4xl text-mara-charcoal mb-1">Gallery &amp; Videos</h1>
      <p className="text-mara-charcoal/50 mb-7">Upload new photos and videos, or remove existing ones from the live site.</p>

      <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-sm border border-mara-charcoal/5 mb-8">
        <h2 className="font-display text-xl text-mara-charcoal mb-4">Upload New Media</h2>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Title (optional) — e.g. 'Sunset by the pool'"
            className="flex-1 border border-mara-charcoal/15 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-mara-gold"
          />
          <label className="cursor-pointer">
            <input
              ref={fileInput}
              type="file"
              accept="image/*,video/*"
              onChange={handleUpload}
              className="hidden"
              disabled={uploading}
            />
            <span className="flex items-center justify-center gap-2 bg-mara-charcoal hover:bg-mara-green text-mara-cream px-6 py-3 rounded-xl text-sm font-medium transition-colors whitespace-nowrap">
              {uploading ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
              {uploading ? progressText : 'Choose File'}
            </span>
          </label>
        </div>
        <p className="text-xs text-mara-charcoal/40 mt-3">
          Accepts images (JPG, PNG, WEBP) and videos (MP4). Large videos may take a moment to upload.
        </p>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="animate-spin text-mara-gold" size={28} />
        </div>
      ) : items.length === 0 ? (
        <div className="bg-white rounded-2xl p-16 text-center text-mara-charcoal/40 border border-mara-charcoal/5">
          No gallery items yet — upload your first photo or video above. Until then, the site shows
          its built-in default gallery.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {items.map((item) => (
            <div key={item.id} className="relative group rounded-2xl overflow-hidden bg-white shadow-sm border border-mara-charcoal/5">
              <div className="aspect-square bg-mara-charcoal/5 relative">
                {item.type === 'video' ? (
                  <>
                    <video src={item.url} className="w-full h-full object-cover" muted />
                    <PlayCircle className="absolute inset-0 m-auto text-white/90" size={32} />
                  </>
                ) : (
                  <img src={item.url} alt={item.title} className="w-full h-full object-cover" />
                )}
                <span className="absolute top-2 left-2 bg-black/50 text-white text-[0.65rem] px-2 py-1 rounded-full flex items-center gap-1">
                  {item.type === 'video' ? <Video size={10} /> : <ImageIcon size={10} />}
                  {item.type}
                </span>
                <button
                  onClick={() => remove(item)}
                  className="absolute top-2 right-2 bg-mara-red/90 hover:bg-mara-red text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  aria-label="Delete"
                >
                  <Trash2 size={13} />
                </button>
              </div>
              <p className="text-xs text-mara-charcoal/70 px-3 py-2 truncate">{item.title}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

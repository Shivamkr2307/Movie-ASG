import { motion } from 'framer-motion'
import { Calendar, Clock, Globe2, Star, Tags, X } from 'lucide-react'
import { useEffect } from 'react'

function DetailPill({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-xl">
      <div className="mb-2 flex items-center gap-2 text-xs font-black uppercase tracking-[0.18em] text-indigo-200">
        <Icon className="size-4" aria-hidden="true" />
        {label}
      </div>
      <p className="text-sm font-bold text-white">{value || 'N/A'}</p>
    </div>
  )
}

function MovieDetailsModal({ movie, loading, onClose }) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-xl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={movie ? `${movie.title} details` : 'Loading movie details'}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <motion.article
        className="relative max-h-[92vh] w-full max-w-5xl overflow-hidden rounded-[24px] border border-white/10 bg-slate-900 shadow-2xl shadow-black/60"
        initial={{ y: 32, scale: 0.96, opacity: 0 }}
        animate={{ y: 0, scale: 1, opacity: 1 }}
        exit={{ y: 24, scale: 0.97, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 grid size-11 place-items-center rounded-2xl border border-white/10 bg-slate-950/70 text-white backdrop-blur-xl transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          aria-label="Close movie details"
          title="Close"
        >
          <X className="size-5" aria-hidden="true" />
        </button>

        {loading || !movie ? (
          <div className="grid gap-6 p-6 sm:grid-cols-[280px_1fr]">
            <div className="aspect-[2/3] animate-pulse rounded-[20px] bg-slate-800" />
            <div className="space-y-4 pt-8">
              <div className="h-10 w-3/4 animate-pulse rounded-full bg-slate-800" />
              <div className="h-5 w-full animate-pulse rounded-full bg-slate-800" />
              <div className="h-5 w-5/6 animate-pulse rounded-full bg-slate-800" />
              <div className="h-28 w-full animate-pulse rounded-[20px] bg-slate-800" />
            </div>
          </div>
        ) : (
          <div className="max-h-[92vh] overflow-y-auto">
            <div className="relative min-h-[320px]">
              {movie.backdrop && (
                <img
                  src={movie.backdrop}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-slate-900/20" />
              <div className="relative grid gap-6 p-6 pt-20 sm:grid-cols-[220px_1fr] sm:p-8 sm:pt-28">
                <img
                  src={movie.poster}
                  alt={`${movie.title} poster`}
                  className="hidden aspect-[2/3] w-full rounded-[20px] object-cover shadow-2xl shadow-black/40 sm:block"
                />
                <div className="self-end">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-amber-300/15 px-4 py-2 text-sm font-black text-amber-100 backdrop-blur-xl">
                    <Star
                      className="size-4 fill-amber-300 text-amber-300"
                      aria-hidden="true"
                    />
                    {movie.rating} rating
                  </div>
                  <h2 className="max-w-3xl text-4xl font-black leading-tight tracking-normal text-white sm:text-5xl">
                    {movie.title}
                  </h2>
                  <p className="mt-4 max-w-3xl text-base leading-7 text-slate-200">
                    {movie.overview}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-4">
              <DetailPill icon={Tags} label="Genre" value={movie.genres} />
              <DetailPill icon={Clock} label="Runtime" value={movie.runtime} />
              <DetailPill
                icon={Calendar}
                label="Release"
                value={movie.releaseDate}
              />
              <DetailPill
                icon={Globe2}
                label="Language"
                value={movie.language}
              />
            </div>
          </div>
        )}
      </motion.article>
    </motion.div>
  )
}

export default MovieDetailsModal

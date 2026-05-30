import { motion } from 'framer-motion'
import { Calendar, Star } from 'lucide-react'

function MovieCard({ movie, onSelectMovie }) {
  return (
    <motion.button
      type="button"
      onClick={() => onSelectMovie(movie)}
      className="group overflow-hidden rounded-[20px] border border-white/10 bg-slate-800/70 text-left shadow-2xl shadow-slate-950/25 backdrop-blur-xl transition focus:outline-none focus:ring-2 focus:ring-indigo-300"
      variants={{
        hidden: { y: 22, opacity: 0 },
        visible: { y: 0, opacity: 1 },
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      aria-label={`Open details for ${movie.title}`}
    >
      <div className="relative aspect-[2/3] overflow-hidden bg-slate-900">
        {movie.poster ? (
          <img
            src={movie.poster}
            alt={`${movie.title} poster`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="grid h-full place-items-center bg-gradient-to-br from-slate-800 to-slate-950 px-4 text-center text-sm font-bold text-slate-500">
            Poster unavailable
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/5 to-transparent opacity-90" />
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-slate-950/75 px-2.5 py-1 text-xs font-black text-amber-200 backdrop-blur-xl">
          <Star className="size-3.5 fill-amber-300 text-amber-300" aria-hidden="true" />
          {movie.rating}
        </span>
      </div>
      <div className="space-y-3 p-4">
        <h3 className="line-clamp-2 min-h-[3rem] text-base font-black leading-6 text-white">
          {movie.title}
        </h3>
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400">
          <Calendar className="size-4 text-indigo-300" aria-hidden="true" />
          {movie.releaseYear || 'TBA'}
        </p>
      </div>
    </motion.button>
  )
}

export default MovieCard

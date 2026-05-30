import { motion } from 'framer-motion'
import MovieCard from './MovieCard'

function MovieGrid({ movies, onSelectMovie }) {
  return (
    <motion.div
      className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.055 },
        },
      }}
    >
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} onSelectMovie={onSelectMovie} />
      ))}
    </motion.div>
  )
}

export default MovieGrid

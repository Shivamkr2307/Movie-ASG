import { motion } from 'framer-motion'
import { History, Search, X } from 'lucide-react'

const popularSuggestions = ['Dune', 'Batman', 'Spider-Man', 'Parasite']

function SearchBar({ value, onChange, recentSearches, onSuggestionSelect }) {
  const suggestions = [...new Set([...recentSearches, ...popularSuggestions])].slice(
    0,
    8,
  )

  function handleSubmit(event) {
    event.preventDefault()
    if (value.trim()) onSuggestionSelect(value.trim())
  }

  return (
    <motion.div
      className="w-full max-w-4xl"
      initial={{ y: 24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.24 }}
    >
      <form
        onSubmit={handleSubmit}
        className="group flex items-center gap-3 rounded-[24px] border border-white/15 bg-slate-900/65 p-2 shadow-2xl shadow-slate-950/40 backdrop-blur-2xl transition focus-within:border-indigo-300/70 focus-within:bg-slate-900/85"
      >
        <Search className="ml-3 size-5 shrink-0 text-indigo-200" aria-hidden="true" />
        <label className="sr-only" htmlFor="movie-search">
          Search movies
        </label>
        <input
          id="movie-search"
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search movies, classics, franchises..."
          className="min-w-0 flex-1 bg-transparent py-4 text-base font-semibold text-white outline-none placeholder:text-slate-500"
          autoComplete="off"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="grid size-10 shrink-0 place-items-center rounded-2xl text-slate-300 transition hover:bg-white/10 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-300"
            aria-label="Clear search"
            title="Clear"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        )}
        <button
          type="submit"
          className="rounded-[18px] bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-3 text-sm font-black text-white shadow-xl shadow-indigo-950/40 transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-indigo-300 sm:px-7"
        >
          Search
        </button>
      </form>

      <div className="mt-4 flex flex-wrap gap-2">
        {suggestions.map((suggestion, index) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => onSuggestionSelect(suggestion)}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-slate-200 backdrop-blur-xl transition hover:border-indigo-300/40 hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            {index < recentSearches.length ? (
              <History className="size-4 text-violet-200" aria-hidden="true" />
            ) : (
              <Search className="size-4 text-indigo-200" aria-hidden="true" />
            )}
            {suggestion}
          </button>
        ))}
      </div>
    </motion.div>
  )
}

export default SearchBar

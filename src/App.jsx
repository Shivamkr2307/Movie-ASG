import { useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Footer from './components/Footer'
import LoadingSkeleton from './components/LoadingSkeleton'
import MovieDetailsModal from './components/MovieDetailsModal'
import MovieGrid from './components/MovieGrid'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import { getMovieDetails, getTrendingMovies, searchMovies } from './services/tmdb'

const RECENT_SEARCHES_KEY = 'cinevault_recent_searches'
const DEFAULT_QUERY = ''

function App() {
  const [searchInput, setSearchInput] = useState(DEFAULT_QUERY)
  const [debouncedSearch, setDebouncedSearch] = useState(DEFAULT_QUERY)
  const [movies, setMovies] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [loading, setLoading] = useState(true)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [error, setError] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [recentSearches, setRecentSearches] = useState([])

  const saveRecentSearch = useCallback((query) => {
    setRecentSearches((currentSearches) => {
      const nextSearches = [
        query,
        ...currentSearches.filter(
          (item) => item.toLowerCase() !== query.toLowerCase(),
        ),
      ].slice(0, 6)

      localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(nextSearches))
      return nextSearches
    })
  }, [])

  useEffect(() => {
    window.queueMicrotask(() => {
      const storedSearches = JSON.parse(
        localStorage.getItem(RECENT_SEARCHES_KEY) || '[]',
      )
      setRecentSearches(Array.isArray(storedSearches) ? storedSearches : [])
    })
  }, [])

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      setDebouncedSearch(searchInput.trim())
      setPage(1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }, 500)

    return () => window.clearTimeout(timeoutId)
  }, [searchInput])

  useEffect(() => {
    let ignoreRequest = false

    async function loadMovies() {
      setLoading(true)
      setError('')

      try {
        const response = debouncedSearch
          ? await searchMovies(debouncedSearch, page)
          : await getTrendingMovies(page)

        if (ignoreRequest) return

        setMovies(response.results)
        setTotalPages(response.totalPages)

        if (debouncedSearch && response.results.length > 0) {
          saveRecentSearch(debouncedSearch)
        }
      } catch (requestError) {
        if (ignoreRequest) return
        setError(requestError.message)
        setMovies([])
        setTotalPages(1)
      } finally {
        if (!ignoreRequest) setLoading(false)
      }
    }

    loadMovies()

    return () => {
      ignoreRequest = true
    }
  }, [debouncedSearch, page, saveRecentSearch])

  async function handleSelectMovie(movie) {
    setDetailsLoading(true)
    setError('')

    try {
      const details = await getMovieDetails(movie.id)
      setSelectedMovie({ ...movie, ...details })
    } catch (requestError) {
      setError(requestError.message)
    } finally {
      setDetailsLoading(false)
    }
  }

  function handleSuggestionSelect(value) {
    setSearchInput(value)
    setDebouncedSearch(value)
    setPage(1)
  }

  const resultTitle = useMemo(() => {
    if (debouncedSearch) return `Search results for "${debouncedSearch}"`
    return 'Trending now'
  }, [debouncedSearch])

  return (
    <div id="top" className="min-h-screen overflow-x-hidden bg-slate-950 text-slate-50">
      <Navbar />

      <main>
        <motion.section
          className="relative isolate min-h-[560px] overflow-hidden px-4 pb-16 pt-24 sm:px-6 lg:px-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_18%_16%,rgba(99,102,241,0.26),transparent_34%),radial-gradient(circle_at_82%_10%,rgba(139,92,246,0.22),transparent_32%),linear-gradient(180deg,#0F172A_0%,#111827_52%,#0F172A_100%)]" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(248,250,252,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(248,250,252,0.035)_1px,transparent_1px)] bg-[size:72px_72px]" />

          <div className="mx-auto flex max-w-7xl flex-col gap-10">
            <div className="max-w-3xl">
              <motion.p
                className="mb-4 inline-flex rounded-full border border-indigo-300/20 bg-white/10 px-4 py-2 text-sm font-semibold text-indigo-100 shadow-2xl shadow-indigo-950/30 backdrop-blur-xl"
                initial={{ y: 18, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                Premium movie discovery
              </motion.p>
              <motion.h1
                className="max-w-4xl text-balance text-5xl font-black leading-[1.02] tracking-normal text-white sm:text-6xl lg:text-7xl"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.08 }}
              >
                Find your next unforgettable watch.
              </motion.h1>
              <motion.p
                className="mt-6 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.16 }}
              >
                Search films, compare ratings, and open rich details in a fast
                streaming-platform interface built for every screen.
              </motion.p>
            </div>

            <SearchBar
              value={searchInput}
              onChange={setSearchInput}
              recentSearches={recentSearches}
              onSuggestionSelect={handleSuggestionSelect}
            />
          </div>
        </motion.section>

        <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-indigo-300">
                Browse
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-normal text-white">
                {resultTitle}
              </h2>
            </div>
            {!loading && !error && movies.length > 0 && (
              <p className="text-sm text-slate-400">
                Page {page} of {totalPages}
              </p>
            )}
          </div>

          {error && (
            <div className="rounded-[20px] border border-rose-400/30 bg-rose-500/10 p-6 text-rose-100 shadow-2xl shadow-rose-950/20 backdrop-blur-xl">
              {error}
            </div>
          )}

          {loading && <LoadingSkeleton />}

          {!loading && !error && movies.length === 0 && (
            <div className="rounded-[24px] border border-white/10 bg-slate-800/70 p-10 text-center shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
              <h3 className="text-2xl font-black text-white">No movies found</h3>
              <p className="mx-auto mt-3 max-w-xl text-slate-400">
                Try a different title, shorter search term, or a classic you
                already love.
              </p>
            </div>
          )}

          {!loading && !error && movies.length > 0 && (
            <>
              <MovieGrid movies={movies} onSelectMovie={handleSelectMovie} />
              <div className="mt-10 flex justify-center gap-3">
                <button
                  type="button"
                  className="rounded-2xl border border-white/10 bg-white/10 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-slate-950/20 transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={page === 1}
                  onClick={() => setPage((currentPage) => currentPage - 1)}
                >
                  Previous
                </button>
                <button
                  type="button"
                  className="rounded-2xl bg-gradient-to-r from-indigo-500 to-violet-500 px-5 py-3 text-sm font-bold text-white shadow-xl shadow-indigo-950/30 transition hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-indigo-300 disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={page >= totalPages}
                  onClick={() => setPage((currentPage) => currentPage + 1)}
                >
                  Next Page
                </button>
              </div>
            </>
          )}
        </section>
      </main>

      <Footer />

      <AnimatePresence>
        {(selectedMovie || detailsLoading) && (
          <MovieDetailsModal
            movie={selectedMovie}
            loading={detailsLoading}
            onClose={() => setSelectedMovie(null)}
          />
        )}
      </AnimatePresence>
    </div>
  )
}

export default App

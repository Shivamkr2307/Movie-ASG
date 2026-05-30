import { Clapperboard, ExternalLink, Sparkles } from 'lucide-react'

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-300"
          aria-label="CineVault home"
        >
          <span className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 shadow-lg shadow-indigo-950/40">
            <Clapperboard className="size-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-base font-black leading-none text-white">
              CineVault
            </span>
            <span className="block text-xs font-semibold text-slate-400">
              Movie Search
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2">
          <span className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-slate-200 sm:flex">
            <Sparkles className="size-4 text-indigo-300" aria-hidden="true" />
            TMDB powered
          </span>
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noreferrer"
            className="grid size-10 place-items-center rounded-2xl border border-white/10 bg-white/10 text-slate-200 transition hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-indigo-300"
            aria-label="Open TMDB website"
            title="Open TMDB"
          >
            <ExternalLink className="size-5" aria-hidden="true" />
          </a>
        </div>
      </nav>
    </header>
  )
}

export default Navbar

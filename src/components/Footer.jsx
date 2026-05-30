import { Clapperboard } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-2xl bg-slate-800 text-indigo-200">
            <Clapperboard className="size-4" aria-hidden="true" />
          </span>
          <span className="font-semibold">CineVault Movie Search</span>
        </div>
        <p>Built with React, Tailwind CSS, Axios, Framer Motion, and TMDB.</p>
      </div>
    </footer>
  )
}

export default Footer

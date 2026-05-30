function LoadingSkeleton() {
  return (
    <div
      className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-5"
      aria-label="Loading movies"
    >
      {Array.from({ length: 10 }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-[20px] border border-white/10 bg-slate-800/50 shadow-2xl shadow-slate-950/20"
        >
          <div className="relative aspect-[2/3] overflow-hidden bg-slate-800">
            <div className="skeleton-shimmer absolute inset-0" />
          </div>
          <div className="space-y-3 p-4">
            <div className="skeleton-shimmer h-5 rounded-full bg-slate-700" />
            <div className="skeleton-shimmer h-4 w-2/3 rounded-full bg-slate-700" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default LoadingSkeleton

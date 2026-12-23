export default function HistorySkeleton() {
  return (
    <div className="space-y-6 animate-pulse" aria-label="Loading analysis history">
      {/* 1. Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
        <div className="space-y-2">
          <div className="h-7 w-48 bg-ink/10 rounded-lg" />
          <div className="h-4 w-96 bg-ink/6 rounded-md" />
        </div>
        <div className="flex gap-3">
          <div className="h-10 w-24 bg-ink/10 rounded-xl" />
          <div className="h-10 w-36 bg-ink/10 rounded-xl" />
        </div>
      </div>

      {/* 2. Stat Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="glass p-5 space-y-3">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <div className="h-3 w-20 bg-ink/6 rounded" />
                <div className="h-8 w-16 bg-ink/10 rounded-lg" />
              </div>
              <div className="w-10 h-10 bg-ink/6 rounded-xl" />
            </div>
            <div className="h-3 w-32 bg-ink/6 rounded pt-2" />
          </div>
        ))}
      </div>

      {/* 3. Distribution Bar Skeleton */}
      <div className="glass p-5 space-y-3">
        <div className="h-4 w-40 bg-ink/10 rounded" />
        <div className="h-3 w-full bg-ink/6 rounded-full" />
        <div className="grid grid-cols-3 gap-3 pt-1">
          <div className="h-10 bg-white/45 rounded-xl border border-line" />
          <div className="h-10 bg-white/45 rounded-xl border border-line" />
          <div className="h-10 bg-white/45 rounded-xl border border-line" />
        </div>
      </div>

      {/* 4. Filters Skeleton */}
      <div className="glass p-5 space-y-4">
        <div className="h-10 w-full bg-ink/6 rounded-xl" />
        <div className="flex gap-3">
          <div className="h-8 w-28 bg-ink/6 rounded-lg" />
          <div className="h-8 w-28 bg-ink/6 rounded-lg" />
          <div className="h-8 w-28 bg-ink/6 rounded-lg" />
        </div>
      </div>

      {/* 5. Table Skeleton */}
      <div className="glass overflow-hidden p-6 space-y-4">
        <div className="h-6 w-full bg-ink/6 rounded" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="h-12 w-full bg-white/45 rounded-xl border border-line" />
        ))}
      </div>
    </div>
  );
}

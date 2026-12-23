export default function ResultSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="glass h-28 p-6 flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-6 w-72 bg-ink/10 rounded-lg" />
          <div className="h-4 w-96 bg-ink/6 rounded-lg" />
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-28 bg-ink/6 rounded-xl" />
          <div className="h-9 w-28 bg-ink/10 rounded-xl" />
        </div>
      </div>

      {/* Hero 2-Column Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass h-80 p-6 space-y-4">
          <div className="h-5 w-40 bg-ink/10 rounded" />
          <div className="h-24 bg-ink/6 rounded-xl" />
          <div className="h-16 bg-white/45 rounded-xl" />
        </div>
        <div className="glass h-80 p-6 space-y-4">
          <div className="h-5 w-40 bg-ink/10 rounded" />
          <div className="h-12 bg-ink/6 rounded-xl" />
          <div className="h-12 bg-ink/6 rounded-xl" />
          <div className="h-12 bg-ink/6 rounded-xl" />
        </div>
      </div>

      {/* Imaging Analysis Skeleton */}
      <div className="glass h-80 p-6 space-y-4">
        <div className="h-5 w-56 bg-ink/10 rounded" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="h-56 bg-ink/6 rounded-xl" />
          <div className="h-56 bg-ink/6 rounded-xl" />
        </div>
      </div>

      {/* GradCAM Dark Skeleton */}
      <div className="h-96 film p-6 space-y-4">
        <div className="h-6 w-64 bg-slate-800 rounded" />
        <div className="h-64 bg-black/40 rounded-xl border border-slate-800" />
      </div>
    </div>
  );
}


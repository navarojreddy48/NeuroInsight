export default function ResultSkeleton() {
  return (
    <div className="space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="h-28 bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-6 w-72 bg-slate-200 rounded-lg" />
          <div className="h-4 w-96 bg-slate-100 rounded-lg" />
        </div>
        <div className="flex gap-2">
          <div className="h-9 w-28 bg-slate-100 rounded-xl" />
          <div className="h-9 w-28 bg-slate-200 rounded-xl" />
        </div>
      </div>

      {/* Hero 2-Column Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-80 bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs space-y-4">
          <div className="h-5 w-40 bg-slate-200 rounded" />
          <div className="h-24 bg-slate-100 rounded-xl" />
          <div className="h-16 bg-slate-50 rounded-xl" />
        </div>
        <div className="h-80 bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs space-y-4">
          <div className="h-5 w-40 bg-slate-200 rounded" />
          <div className="h-12 bg-slate-100 rounded-xl" />
          <div className="h-12 bg-slate-100 rounded-xl" />
          <div className="h-12 bg-slate-100 rounded-xl" />
        </div>
      </div>

      {/* Imaging Analysis Skeleton */}
      <div className="h-80 bg-white rounded-2xl border border-[#DFE9F5] p-6 shadow-xs space-y-4">
        <div className="h-5 w-56 bg-slate-200 rounded" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="h-56 bg-slate-100 rounded-xl" />
          <div className="h-56 bg-slate-100 rounded-xl" />
        </div>
      </div>

      {/* GradCAM Dark Skeleton */}
      <div className="h-96 bg-[#06152F] rounded-2xl border border-[#0B2B55] p-6 shadow-xs space-y-4">
        <div className="h-6 w-64 bg-slate-800 rounded" />
        <div className="h-64 bg-black/40 rounded-xl border border-slate-800" />
      </div>
    </div>
  );
}


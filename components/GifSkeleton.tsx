export default function GifSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl bg-zinc-900">
      <div className="h-48 w-full animate-pulse bg-zinc-800" />
      <div className="p-3">
        <div className="mb-2 h-3 w-3/4 animate-pulse rounded bg-zinc-800" />
        <div className="h-3 w-1/2 animate-pulse rounded bg-zinc-800" />
      </div>
    </div>
  );
}

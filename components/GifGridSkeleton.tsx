
import GifSkeleton from "./GifSkeleton";

export default function GifGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: 8 }).map((_, index) => (
        <GifSkeleton key={index} />
      ))}
    </div>
  );
}

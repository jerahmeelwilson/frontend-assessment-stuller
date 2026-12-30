
"use client";

interface SearchBarProps {
  query: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ query, onChange }: SearchBarProps) {
  return (
    <div className="w-full max-w-2xl">
      <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-zinc-900 px-5 py-4 shadow-lg transition focus-within:border-purple-500 focus-within:ring-2 focus-within:ring-purple-500/20">
        <svg
          className="h-5 w-5 shrink-0 text-zinc-400"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="search"
          value={query}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Search for GIFs..."
          aria-label="Search for GIFs"
          maxLength={50}
          autoComplete="off"
          className="w-full bg-transparent text-white outline-none placeholder:text-zinc-500 [appearance:textfield] [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
        />

        {query && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            title="Clear search"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-zinc-400 transition hover:bg-zinc-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

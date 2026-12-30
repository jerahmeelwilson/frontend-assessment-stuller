"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import SearchBar from "@/components/SearchBar";
import GifGrid from "@/components/GifGrid";
import GifGridSkeleton from "@/components/GifGridSkeleton";
import { fetchGifs } from "@/lib/giphy";
import { useDebounce } from "@/hooks/useDebounce";
import type { Gif } from "@/types/gif";
import Image from "next/image";

const PAGE_SIZE = 12;

function pickRandomGifs(gifs: Gif[], count: number): Gif[] {
  return [...gifs].sort(() => Math.random() - 0.5).slice(0, count);
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [initialized, setInitialized] = useState(false);
  const debouncedQuery = useDebounce(query.trim(), 800);

  const [gifs, setGifs] = useState<Gif[]>([]);
  const [offset, setOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hasLoaded, setHasLoaded] = useState(false);

  const [error, setError] = useState("");
  const [notification, setNotification] = useState("");

  const notificationTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const loadingMoreRef = useRef(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q") ?? "");
      setInitialized(true);
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  // Fetch GIFs whenever the debounced search query changes.
  useEffect(() => {
    if (!initialized) return;
    const controller = new AbortController();

    async function loadGifs() {
      setLoading(true);
      setError("");

      // Keep the search query shareable in the URL.
      const url = new URL(window.location.href);

      if (debouncedQuery) {
        url.searchParams.set("q", debouncedQuery);
      } else {
        url.searchParams.delete("q");
      }

      window.history.replaceState({}, "", url);

      try {
        const result = await fetchGifs({
          query: debouncedQuery || undefined,
          limit: debouncedQuery ? PAGE_SIZE : 12,
          offset: 0,
          signal: controller.signal,
        });

        const results = debouncedQuery
          ? result.data
          : pickRandomGifs(result.data, 3);

        setGifs(results);
        setOffset(result.pagination.offset + result.data.length);
        setTotalCount(result.pagination.total_count);
        setHasLoaded(true);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        const message =
          err instanceof Error
            ? err.message
            : "Something went wrong while loading GIFs.";

        if (message.startsWith("API_LIMIT:")) {
          setError(
            "You've reached the GIPHY request limit. Please wait before searching again. Your previous results are still available.",
          );
        } else {
          setError(message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadGifs();

    return () => controller.abort();
  }, [debouncedQuery, initialized]);

  // Load another page of GIFs.
  const loadMore = useCallback(async () => {
    if (loadingMoreRef.current || loading || gifs.length >= totalCount) {
      return;
    }

    loadingMoreRef.current = true;
    setLoadingMore(true);
    setError("");

    try {
      const result = await fetchGifs({
        query: debouncedQuery || undefined,
        offset,
        limit: PAGE_SIZE,
      });

      setGifs((current) => [...current, ...result.data]);
      setOffset(result.pagination.offset + result.data.length);
      setTotalCount(result.pagination.total_count);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load more GIFs.",
      );
    } finally {
      loadingMoreRef.current = false;
      setLoadingMore(false);
    }
  }, [debouncedQuery, gifs.length, loading, offset, totalCount]);

  // Copy a GIF's MP4 URL.
  const copyGifUrl = useCallback(async (url: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setNotification("GIF URL copied to clipboard!");

      if (notificationTimer.current) {
        clearTimeout(notificationTimer.current);
      }

      notificationTimer.current = setTimeout(() => {
        setNotification("");
      }, 2500);
    } catch {
      setNotification("Unable to copy URL. Please try again.");
    }
  }, []);

  // Clean up the notification timer.
  useEffect(() => {
    return () => {
      if (notificationTimer.current) {
        clearTimeout(notificationTimer.current);
      }
    };
  }, []);

  const canLoadMore = gifs.length < totalCount;

  return (
    <main className="min-h-screen bg-zinc-950 px-5 py-12 text-white">
      <div className="mx-auto max-w-7xl">
        <header className="mb-12 flex flex-col items-center text-center">
          <h1 className="mb-3 text-5xl font-bold tracking-tight">
            GIF<span className="text-purple-500">Finder</span>
          </h1>

          <p className="mb-8 text-zinc-400">
            Find the perfect GIF for every moment.
          </p>

          <SearchBar query={query} onChange={setQuery} />
        </header>

        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-semibold">
              {debouncedQuery
                ? `Results for "${debouncedQuery}"`
                : "Trending GIFs"}
            </h2>

            {loading && (
              <span className="text-sm text-zinc-400">Loading...</span>
            )}
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-sm text-red-300"
            >
              {error}
            </div>
          )}

          {gifs.length > 0 && <GifGrid gifs={gifs} onCopy={copyGifUrl} />}

          {hasLoaded && !loading && gifs.length === 0 && !error && (
            <p className="py-16 text-center text-zinc-400">
              No GIFs found. Try another search!
            </p>
          )}

          {loading && gifs.length === 0 && <GifGridSkeleton />}

          {canLoadMore && gifs.length > 0 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={loadMore}
                disabled={loadingMore}
                className="rounded-xl bg-purple-600 px-8 py-3 font-semibold text-white transition hover:bg-purple-500 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loadingMore ? "Loading..." : "Load More"}
              </button>
            </div>
          )}
        </section>

        <footer className="mt-16 flex flex-col items-center gap-3 border-t border-white/10 pt-8">
          <p className="text-sm text-zinc-400">Powered by</p>

          <Image
            src="/giphy-logo.png"
            alt="GIPHY"
            width={100}
            height={40}
            className="h-auto w-24 object-contain"
          />
        </footer>
      </div>

      {notification && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 rounded-xl bg-zinc-800 px-6 py-3 text-sm text-white shadow-xl"
        >
          {notification}
        </div>
      )}
    </main>
  );
}

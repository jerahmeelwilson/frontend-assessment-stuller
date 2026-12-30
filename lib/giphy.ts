
import type { GiphyResponse } from "@/types/gif";

const API_KEY = process.env.NEXT_PUBLIC_GIPHY_API_KEY;

const BASE_URL = "https://api.giphy.com/v1/gifs";

interface FetchGifOptions {
  query?: string;
  offset?: number;
  limit?: number;
  signal?: AbortSignal;
}

export async function fetchGifs({
  query,
  offset = 0,
  limit = 12,
  signal,
}: FetchGifOptions = {}): Promise<GiphyResponse> {
  if (!API_KEY) {
    throw new Error("GIPHY API key is missing.");
  }

  // Use search when a query exists, otherwise use trending.
  const endpoint = query
    ? `${BASE_URL}/search`
    : `${BASE_URL}/trending`;

  // Build the API query parameters.
  const params = new URLSearchParams({
    api_key: API_KEY,
    limit: String(limit),
    offset: String(offset),
    rating: "g",
  });

  if (query) {
    params.set("q", query);
  }

  // Send the request to GIPHY.
  const response = await fetch(
    `${endpoint}?${params.toString()}`,
    { signal }
  );

  // Handle API rate limits.
  if (response.status === 429) {
    throw new Error(
      "API_LIMIT: You've reached the GIPHY request limit."
    );
  }

  // Handle other unsuccessful responses.
  if (!response.ok) {
    throw new Error(
      `GIPHY request failed: ${response.status}`
    );
  }

  const result: GiphyResponse = await response.json();

  if (result.meta.status !== 200 || !result.data) {
    throw new Error("GIPHY returned an invalid response.");
  }

  return result;
}

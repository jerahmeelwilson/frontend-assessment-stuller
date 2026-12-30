export interface GifRendition {
  url: string;
  mp4: string;
  width: string;
  height: string;
  size?: string;
}

export interface GifImages {
  original: GifRendition;
  fixed_height: GifRendition;
  fixed_width: GifRendition;
}

export interface Gif {
  id: string;
  title: string;
  url: string;
  images: GifImages;
}

export interface GiphyResponse {
  data: Gif[];
  pagination: {
    total_count: number;
    count: number;
    offset: number;
  };
  meta: {
    status: number;
    msg: string;
  };
}


export interface MediaItem {
  url: string;
  quality: string;
  extension: string;
  type: string;
  data_size?: number;
  duration?: number;
}

export interface ApiResponse {
  url: string;
  source: string;
  id: string;
  title: string;
  thumbnail: string;
  duration?: number;
  medias: MediaItem[];
  error: boolean;
  message?: string;
}

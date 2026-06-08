export interface Track {
  id: string;
  title: string;
  artist: string;
  artwork: string;
  duration: string;
  durationSeconds: number;
  url: string;
  category?: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  artwork: string;
  tracks: Track[];
  category?: string;
}

export interface Category {
  id: string;
  icon: string;
  title: string;
  sub: string;
  body: string;
}

export interface HalalPrinciple {
  icon: string;
  title: string;
  body: string;
}

export type PlayerState = 'idle' | 'playing' | 'paused' | 'loading';

export interface QueueItem {
  track: Track;
  playlistId?: string;
}

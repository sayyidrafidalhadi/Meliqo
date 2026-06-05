import { parseBlob } from 'music-metadata';

export interface ExtractedMetadata {
  title: string;
  artist: string;
  duration: number;
  coverBlob: Blob | null;
  coverFormat: string | null;
}

export async function extractAudioMetadata(file: File): Promise<ExtractedMetadata> {
  const metadata = await parseBlob(file);

  const title = metadata.common.title || file.name.replace(/\.[^.]+$/, '').replace(/[-_]/g, ' ').trim();
  const artist = metadata.common.artist || 'Unknown Artist';
  const duration = metadata.format.duration ? Math.round(metadata.format.duration) : 0;

  let coverBlob: Blob | null = null;
  let coverFormat: string | null = null;

  const picture = metadata.common.picture?.[0];
  if (picture) {
    coverBlob = new Blob([picture.data as BlobPart], { type: picture.format });
    coverFormat = picture.format;
  }

  return { title, artist, duration, coverBlob, coverFormat };
}

import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Upload, Music, ArrowLeft, Layers, FileAudio, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import { FileUpload, Button } from '@/components/ui';
import { useCreateTrack } from '@/hooks';
import { db, uploadService } from '@/services';
import { extractAudioMetadata, type ExtractedMetadata } from '@/lib/audio-metadata';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';

type Mode = 'single' | 'batch';

interface BatchFile {
  id: string;
  file: File;
  title: string;
  artist: string;
  duration: number;
  coverBlob: Blob | null;
  coverFormat: string | null;
  coverPreview: string | null;
  status: 'pending' | 'uploading' | 'done' | 'error';
  error?: string;
}

let batchIdCounter = 0;

export function UploadPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>('single');
  const { mutateAsync: createTrack } = useCreateTrack();

  // Single mode
  const [title, setTitle] = useState('');
  const [artistName, setArtistName] = useState('');
  const [audioUrl, setAudioUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [uploading, setUploading] = useState(false);

  // Batch mode
  const [batchFiles, setBatchFiles] = useState<BatchFile[]>([]);
  const [batchUploading, setBatchUploading] = useState(false);
  const batchInputRef = useRef<HTMLInputElement>(null);

  const handleSingleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !artistName || !audioUrl) {
      toast.error('Title, artist, and audio file are required');
      return;
    }

    setUploading(true);
    try {
      const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      const duration = 0;

      const artists = await db.getArtists();
      let artistId = artists.find((a) => a.name.toLowerCase() === artistName.toLowerCase())?.id;
      if (!artistId) {
        const created = await db.createArtist({
          name: artistName,
          slug: artistName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
          bio: null,
          image_url: null,
          cover_url: null,
          user_id: null,
          is_verified: false,
          monthly_listeners: 0,
        });
        artistId = created.id;
      }

      await createTrack({
        title,
        slug,
        artist_id: artistId,
        audio_url: audioUrl,
        cover_url: coverUrl || null,
        duration,
        tags: [],
        category_id: null,
        album_id: null,
        lyrics: null,
        is_halal: true,
        is_published: true,
        release_date: null,
      });
      toast.success('Track uploaded successfully');
      setTitle('');
      setArtistName('');
      setAudioUrl('');
      setCoverUrl('');
    } catch (err: any) {
      toast.error(err?.message || 'Failed to create track');
    } finally {
      setUploading(false);
    }
  }, [title, artistName, audioUrl, coverUrl, createTrack]);

  const handleAudioFileChange = useCallback(async (file: File) => {
    try {
      const meta = await extractAudioMetadata(file);
      if (meta.title) setTitle(meta.title);
      if (meta.artist && meta.artist !== 'Unknown Artist') setArtistName(meta.artist);

      if (meta.coverBlob) {
        toast.success('Album art extracted from audio file');
      }
    } catch {
      // metadata extraction is best-effort
    }

    try {
      const url = await uploadService.uploadAudio(file);
      setAudioUrl(url);
    } catch (err: any) {
      toast.error(err?.message || 'Failed to upload audio');
    }
  }, []);

  const handleCoverFileChange = useCallback((url: string) => {
    setCoverUrl(url);
  }, []);

  // Batch mode
  const handleSelectBatchFiles = useCallback(async (files: FileList | File[]) => {
    const audioFiles = Array.from(files).filter((f) => f.type.startsWith('audio/'));
    if (audioFiles.length === 0) {
      toast.error('No audio files found');
      return;
    }

    const entries: BatchFile[] = [];

    for (const file of audioFiles) {
      const id = `batch-${++batchIdCounter}`;
      let meta: ExtractedMetadata;
      try {
        meta = await extractAudioMetadata(file);
      } catch {
        meta = { title: file.name.replace(/\.[^.]+$/, ''), artist: 'Unknown Artist', duration: 0, coverBlob: null, coverFormat: null };
      }

      let coverPreview: string | null = null;
      if (meta.coverBlob) {
        coverPreview = URL.createObjectURL(meta.coverBlob);
      }

      entries.push({
        id,
        file,
        title: meta.title,
        artist: meta.artist,
        duration: meta.duration,
        coverBlob: meta.coverBlob,
        coverFormat: meta.coverFormat,
        coverPreview,
        status: 'pending',
      });
    }

    setBatchFiles((prev) => [...prev, ...entries]);
    toast.success(`Added ${entries.length} file(s)`);
  }, []);

  const removeBatchFile = useCallback((id: string) => {
    setBatchFiles((prev) => {
      const item = prev.find((f) => f.id === id);
      if (item?.coverPreview) URL.revokeObjectURL(item.coverPreview);
      return prev.filter((f) => f.id !== id);
    });
  }, []);

  const updateBatchField = useCallback((id: string, field: 'title' | 'artist', value: string) => {
    setBatchFiles((prev) => prev.map((f) => (f.id === id ? { ...f, [field]: value } : f)));
  }, []);

  const uploadBatch = useCallback(async () => {
    const pending = batchFiles.filter((f) => f.status === 'pending');
    if (pending.length === 0) {
      toast.error('No pending files to upload');
      return;
    }

    setBatchUploading(true);

    for (const entry of pending) {
      setBatchFiles((prev) => prev.map((f) => (f.id === entry.id ? { ...f, status: 'uploading' } : f)));

      try {
        // Upload audio
        const audioUrl = await uploadService.uploadAudio(entry.file);

        // Upload extracted cover art if present
        let coverUrl: string | null = null;
        if (entry.coverBlob) {
          const coverFile = new File([entry.coverBlob], 'cover.' + (entry.coverFormat?.split('/')[1] || 'jpg'), { type: entry.coverFormat || 'image/jpeg' });
          coverUrl = await uploadService.uploadImage(coverFile, 'covers');
        }

        // Find or create artist
        const artists = await db.getArtists();
        let artistId = artists.find((a) => a.name.toLowerCase() === entry.artist.toLowerCase())?.id;
        if (!artistId) {
          const created = await db.createArtist({
            name: entry.artist,
            slug: entry.artist.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
            bio: null,
            image_url: null,
            cover_url: null,
            user_id: null,
            is_verified: false,
            monthly_listeners: 0,
          });
          artistId = created.id;
        }

        const slug = entry.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        await createTrack({
          title: entry.title,
          slug,
          artist_id: artistId,
          audio_url: audioUrl,
          cover_url: coverUrl,
          duration: entry.duration,
          tags: [],
          category_id: null,
          album_id: null,
          lyrics: null,
          is_halal: true,
          is_published: true,
          release_date: null,
        });

        setBatchFiles((prev) => prev.map((f) => (f.id === entry.id ? { ...f, status: 'done' } : f)));
      } catch (err: any) {
        setBatchFiles((prev) =>
          prev.map((f) => (f.id === entry.id ? { ...f, status: 'error', error: err?.message || 'Upload failed' } : f))
        );
      }
    }

    setBatchUploading(false);
    const succeeded = batchFiles.filter((f) => f.status === 'done').length;
    toast.success(`Uploaded ${succeeded} track(s) successfully`);
  }, [batchFiles, createTrack]);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/admin/tracks')} className="p-2 rounded-lg hover:bg-surface-hover text-text-secondary hover:text-white transition-colors">
          <ArrowLeft size={20} />
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white">Upload Tracks</h1>
          <p className="text-text-secondary text-sm mt-0.5">Add new nasheeds or tracks</p>
        </div>

        {/* Mode toggle */}
        <div className="flex bg-surface rounded-xl p-0.5 border border-border">
          <button
            onClick={() => setMode('single')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
              mode === 'single' ? 'bg-emerald text-white' : 'text-text-secondary hover:text-white'
            )}
          >
            <Upload size={14} /> Single
          </button>
          <button
            onClick={() => setMode('batch')}
            className={cn(
              'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors',
              mode === 'batch' ? 'bg-emerald text-white' : 'text-text-secondary hover:text-white'
            )}
          >
            <Layers size={14} /> Batch
          </button>
        </div>
      </div>

      {mode === 'single' ? (
        /* ───── Single Upload ───── */
        <motion.form
          key="single"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSingleSubmit}
          className="glass rounded-2xl p-6 space-y-5"
        >
          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Track Title *</label>
            <input
              type="text" required value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Auto-detected from file metadata"
              className="w-full px-4 py-2.5 bg-surface border border-border rounded-xl text-white placeholder-text-muted focus:outline-none focus:border-emerald/50 transition-colors"
            />
          </div>

          {/* Artist */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Artist Name *</label>
            <input
              type="text" required value={artistName}
              onChange={(e) => setArtistName(e.target.value)}
              placeholder="Auto-detected from file metadata"
              className="w-full px-4 py-2.5 bg-surface border border-border rounded-xl text-white placeholder-text-muted focus:outline-none focus:border-emerald/50 transition-colors"
            />
          </div>

          {/* Audio File */}
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Audio File *</label>
            <input
              type="file"
              accept="audio/*"
              onChange={async (e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                await handleAudioFileChange(file);
                e.target.value = '';
              }}
              className="w-full text-sm text-text-secondary file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-medium file:bg-emerald file:text-white hover:file:bg-emerald-dark transition-colors cursor-pointer"
            />
            {audioUrl && (
              <div className="flex items-center gap-2 mt-2 text-xs text-emerald">
                <CheckCircle2 size={14} />
                Audio uploaded
              </div>
            )}
          </div>

          {/* Cover Image */}
          <FileUpload
            accept="image/*"
            label="Cover Image (optional)"
            type="image"
            value={coverUrl}
            onChange={handleCoverFileChange}
          />

          <div className="flex justify-end gap-3 pt-2 border-t border-border">
            <Button variant="secondary" type="button" onClick={() => navigate('/admin/tracks')}>
              Cancel
            </Button>
            <Button type="submit" isLoading={uploading} disabled={!title || !artistName || !audioUrl}>
              <Upload size={16} /> Upload
            </Button>
          </div>
        </motion.form>
      ) : (
        /* ───── Batch Upload ───── */
        <motion.div
          key="batch"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-2xl p-6 space-y-4"
        >
          {/* File selector */}
          <div
            onClick={() => batchInputRef.current?.click()}
            className="flex flex-col items-center gap-2 p-8 rounded-xl border-2 border-dashed border-border hover:border-emerald/30 hover:bg-surface-hover cursor-pointer transition-colors"
          >
            <Music size={32} className="text-text-secondary" />
            <p className="text-text-secondary font-medium">Drop audio files here</p>
            <p className="text-xs text-text-muted">or click to browse (MP3, WAV, OGG, AAC, FLAC)</p>
          </div>
          <input
            ref={batchInputRef}
            type="file"
            accept="audio/*"
            multiple
            className="hidden"
            onChange={(e) => {
              if (e.target.files) handleSelectBatchFiles(e.target.files);
              e.target.value = '';
            }}
          />

          {/* File list */}
          {batchFiles.length > 0 && (
            <div className="space-y-1 max-h-[400px] overflow-y-auto">
              {batchFiles.map((entry) => {
                const minutes = Math.floor(entry.duration / 60);
                const seconds = entry.duration % 60;
                return (
                  <div
                    key={entry.id}
                    className={cn(
                      'flex items-center gap-3 p-3 rounded-xl transition-colors',
                      entry.status === 'done' ? 'bg-emerald/5 border border-emerald/20' :
                      entry.status === 'error' ? 'bg-red-500/5 border border-red-500/20' :
                      'bg-surface border border-border'
                    )}
                  >
                    {/* Cover preview */}
                    <div className="w-10 h-10 rounded-lg overflow-hidden bg-white/5 flex items-center justify-center shrink-0">
                      {entry.coverPreview ? (
                        <img src={entry.coverPreview} alt="" className="w-full h-full object-cover" />
                      ) : (
                        <Music size={16} className="text-text-muted" />
                      )}
                    </div>

                    {/* Title / Artist */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <input
                        value={entry.title}
                        onChange={(e) => updateBatchField(entry.id, 'title', e.target.value)}
                        disabled={entry.status !== 'pending'}
                        className={cn(
                          'w-full text-sm font-medium bg-transparent border-none outline-none truncate',
                          entry.status === 'done' ? 'text-emerald' :
                          entry.status === 'error' ? 'text-red-400' :
                          'text-white'
                        )}
                      />
                      <input
                        value={entry.artist}
                        onChange={(e) => updateBatchField(entry.id, 'artist', e.target.value)}
                        disabled={entry.status !== 'pending'}
                        className="w-full text-xs text-text-secondary bg-transparent border-none outline-none truncate"
                      />
                    </div>

                    {/* Duration */}
                    <span className="text-xs text-text-muted shrink-0 tabular-nums">
                      {minutes}:{seconds.toString().padStart(2, '0')}
                    </span>

                    {/* Status / Remove */}
                    {entry.status === 'done' ? (
                      <CheckCircle2 size={18} className="text-emerald shrink-0" />
                    ) : entry.status === 'error' ? (
                      <div className="relative group shrink-0">
                        <AlertCircle size={18} className="text-red-400" />
                        {entry.error && (
                          <div className="absolute bottom-full right-0 mb-1 px-2 py-1 rounded-lg bg-red-500 text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            {entry.error}
                          </div>
                        )}
                      </div>
                    ) : entry.status === 'uploading' ? (
                      <div className="w-4 h-4 border-2 border-emerald border-t-transparent rounded-full animate-spin shrink-0" />
                    ) : (
                      <button
                        onClick={() => removeBatchFile(entry.id)}
                        className="p-1 rounded-lg hover:bg-surface-hover text-text-secondary hover:text-red-400 transition-colors shrink-0"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Upload all button */}
          {batchFiles.filter((f) => f.status === 'pending').length > 0 && (
            <div className="flex justify-end gap-3 pt-2 border-t border-border">
              <Button
                variant="secondary"
                onClick={() => {
                  batchFiles.forEach((f) => { if (f.coverPreview) URL.revokeObjectURL(f.coverPreview); });
                  setBatchFiles([]);
                }}
                disabled={batchUploading}
              >
                Clear All
              </Button>
              <Button onClick={uploadBatch} isLoading={batchUploading}>
                <Upload size={16} /> Upload {batchFiles.filter((f) => f.status === 'pending').length} Track(s)
              </Button>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}

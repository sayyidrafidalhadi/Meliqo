import { useState } from 'react';
import { Music, Plus, Pencil, Trash2 } from 'lucide-react';
import { DataTable, Button, Modal, ConfirmDialog, StatusBadge, EmptyState, PageHeader } from '@/components/ui';
import { useTracks, useCreateTrack, useUpdateTrack, useDeleteTrack, useArtists, useCategories } from '@/hooks';
import { formatDuration, formatDate } from '@/lib/utils';
import type { Track } from '@/types';

export function TracksPage() {
  const { data: tracks, isLoading } = useTracks();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTrack, setEditingTrack] = useState<Track | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const { mutateAsync: createTrack } = useCreateTrack();
  const { mutateAsync: updateTrack } = useUpdateTrack();
  const { mutateAsync: deleteTrack } = useDeleteTrack();

  const columns = [
    {
      key: 'title',
      header: 'Track',
      sortable: true,
      render: (track: Track) => (
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-md bg-white/[0.04] flex items-center justify-center overflow-hidden shrink-0">
            {track.cover_url ? (
              <img src={track.cover_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <Music size={13} className="text-text-muted" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-white font-medium truncate">{track.title}</p>
            <p className="text-xs text-text-secondary truncate">{track.artist?.name}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'duration',
      header: 'Duration',
      sortable: true,
      render: (track: Track) => (
        <span className="text-text-secondary tabular-nums">{formatDuration(track.duration ?? 0)}</span>
      ),
    },
    {
      key: 'is_halal',
      header: 'Halal',
      render: (track: Track) => (
        <StatusBadge status={track.is_halal ? 'active' : 'inactive'} />
      ),
    },
    {
      key: 'is_published',
      header: 'Status',
      render: (track: Track) => (
        <StatusBadge status={track.is_published ? 'published' : 'draft'} />
      ),
    },
    {
      key: 'plays_count',
      header: 'Plays',
      sortable: true,
      render: (track: Track) => (
        <span className="text-text-secondary tabular-nums">{(track.plays_count ?? 0).toLocaleString()}</span>
      ),
    },
    {
      key: 'created_at',
      header: 'Created',
      sortable: true,
      render: (track: Track) => (
        <span className="text-text-muted text-xs">{formatDate(track.created_at)}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-20',
      render: (track: Track) => (
        <div className="flex items-center gap-1 justify-end">
          <button
            onClick={(e) => { e.stopPropagation(); setEditingTrack(track); setModalOpen(true); }}
            className="p-1.5 rounded-md hover:bg-white/5 text-text-secondary hover:text-white transition-colors"
          >
            <Pencil size={13} />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setDeleteConfirm(track.id); }}
            className="p-1.5 rounded-md hover:bg-red-500/10 text-text-secondary hover:text-red-400 transition-colors"
          >
            <Trash2 size={13} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Tracks"
        description="Manage all tracks in the platform"
        icon={Music}
        action={
          <Button onClick={() => { setEditingTrack(null); setModalOpen(true); }}>
            <Plus size={14} /> Add Track
          </Button>
        }
      />

      {tracks?.length === 0 && !isLoading ? (
        <EmptyState
          icon={Music}
          title="No tracks yet"
          description="Start by adding your first track to the platform"
        />
      ) : (
        <DataTable
          columns={columns}
          data={tracks || []}
          keyExtractor={(t) => t.id}
          isLoading={isLoading}
          searchKeys={['title']}
        />
      )}

      <TrackFormModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTrack(null); }}
        track={editingTrack}
        onSave={async (data) => {
          if (editingTrack) {
            await updateTrack({ id: editingTrack.id, updates: data });
          } else {
            await createTrack(data);
          }
          setModalOpen(false);
          setEditingTrack(null);
        }}
      />

      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={async () => {
          if (deleteConfirm) {
            await deleteTrack(deleteConfirm);
            setDeleteConfirm(null);
          }
        }}
        title="Delete Track"
        message="Are you sure you want to delete this track? This action cannot be undone."
      />
    </div>
  );
}

function TrackFormModal({
  isOpen, onClose, track, onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  track: Track | null;
  onSave: (data: Partial<Track>) => Promise<void>;
}) {
  const { data: artists } = useArtists();
  const { data: categories } = useCategories();
  const [form, setForm] = useState<Partial<Track>>(
    track || {
      title: '', artist_id: '', album_id: '', category_id: '',
      duration: 0, is_halal: true, is_published: false, tags: [], lyrics: '',
    }
  );
  const [saving, setSaving] = useState(false);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={track ? 'Edit Track' : 'Add Track'} description="Track details and metadata" size="lg">
      <form onSubmit={async (e) => {
        e.preventDefault();
        setSaving(true);
        await onSave(form);
        setSaving(false);
      }} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Title</label>
            <input
              type="text" required
              value={form.title || ''}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40 focus:bg-black/40 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Artist</label>
            <select
              value={form.artist_id || ''}
              onChange={(e) => setForm({ ...form, artist_id: e.target.value })}
              className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40"
            >
              <option value="">Select artist</option>
              {artists?.map((a) => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Category</label>
            <select
              value={form.category_id || ''}
              onChange={(e) => setForm({ ...form, category_id: e.target.value })}
              className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40"
            >
              <option value="">Select category</option>
              {categories?.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Duration (s)</label>
            <input
              type="number" required min={1}
              value={form.duration || 0}
              onChange={(e) => setForm({ ...form, duration: parseInt(e.target.value) })}
              className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Audio URL</label>
            <input
              type="text"
              value={form.audio_url || ''}
              onChange={(e) => setForm({ ...form, audio_url: e.target.value })}
              className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40"
              placeholder="https://…"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Cover URL</label>
            <input
              type="text"
              value={form.cover_url || ''}
              onChange={(e) => setForm({ ...form, cover_url: e.target.value })}
              className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40"
              placeholder="https://…"
            />
          </div>
        </div>

        <div className="flex items-center gap-6 py-2">
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={form.is_halal ?? true}
              onChange={(e) => setForm({ ...form, is_halal: e.target.checked })}
              className="w-4 h-4 rounded border-border bg-black/30 text-emerald focus:ring-emerald/40"
            />
            <span className="text-sm text-text-secondary group-hover:text-white transition-colors">Halal certified</span>
          </label>
          <label className="flex items-center gap-2.5 cursor-pointer group">
            <input
              type="checkbox"
              checked={form.is_published ?? false}
              onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
              className="w-4 h-4 rounded border-border bg-black/30 text-emerald focus:ring-emerald/40"
            />
            <span className="text-sm text-text-secondary group-hover:text-white transition-colors">Published</span>
          </label>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Lyrics</label>
          <textarea
            rows={4}
            value={form.lyrics || ''}
            onChange={(e) => setForm({ ...form, lyrics: e.target.value })}
            className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40 resize-none"
          />
        </div>

        <div className="flex justify-end gap-2 pt-3 border-t border-border">
          <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit" isLoading={saving}>
            {track ? 'Save Changes' : 'Create Track'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

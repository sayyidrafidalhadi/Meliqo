import { useState } from 'react';
import { Disc3, Plus, Pencil, Trash2 } from 'lucide-react';
import { DataTable, Button, Modal, ConfirmDialog, StatusBadge, EmptyState, PageHeader } from '@/components/ui';
import { useAlbums, useCreateAlbum, useUpdateAlbum, useDeleteAlbum, useArtists } from '@/hooks';
import { formatDate } from '@/lib/utils';
import type { Album } from '@/types';

export function AlbumsPage() {
  const { data: albums, isLoading } = useAlbums();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAlbum, setEditingAlbum] = useState<Album | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const { mutateAsync: createAlbum } = useCreateAlbum();
  const { mutateAsync: updateAlbum } = useUpdateAlbum();
  const { mutateAsync: deleteAlbum } = useDeleteAlbum();

  const columns = [
    {
      key: 'title',
      header: 'Album',
      sortable: true,
      render: (album: Album) => (
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-md bg-white/[0.04] flex items-center justify-center overflow-hidden shrink-0">
            {album.cover_url ? (
              <img src={album.cover_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <Disc3 size={13} className="text-text-muted" />
            )}
          </div>
          <p className="text-white font-medium truncate">{album.title}</p>
        </div>
      ),
    },
    {
      key: 'artist',
      header: 'Artist',
      render: (album: Album) => (
        <span className="text-text-secondary">{album.artist?.name || '—'}</span>
      ),
    },
    {
      key: 'track_count',
      header: 'Tracks',
      render: (album: Album) => (
        <span className="text-text-secondary tabular-nums">{album.track_count}</span>
      ),
    },
    {
      key: 'is_halal_certified',
      header: 'Halal',
      render: (album: Album) => (
        <StatusBadge status={album.is_halal_certified ? 'active' : 'inactive'} />
      ),
    },
    {
      key: 'release_date',
      header: 'Released',
      render: (album: Album) => (
        <span className="text-text-muted text-xs">{album.release_date ? formatDate(album.release_date) : '—'}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-20',
      render: (album: Album) => (
        <div className="flex items-center gap-1 justify-end">
          <button onClick={(e) => { e.stopPropagation(); setEditingAlbum(album); setModalOpen(true); }}
            className="p-1.5 rounded-md hover:bg-white/5 text-text-secondary hover:text-white transition-colors">
            <Pencil size={13} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm(album.id); }}
            className="p-1.5 rounded-md hover:bg-red-500/10 text-text-secondary hover:text-red-400 transition-colors">
            <Trash2 size={13} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Albums"
        description="Manage music albums"
        icon={Disc3}
        action={
          <Button onClick={() => { setEditingAlbum(null); setModalOpen(true); }}>
            <Plus size={14} /> Add Album
          </Button>
        }
      />

      {albums?.length === 0 && !isLoading ? (
        <EmptyState icon={Disc3} title="No albums yet" description="Start by adding your first album" />
      ) : (
        <DataTable
          columns={columns}
          data={albums || []}
          keyExtractor={(a) => a.id}
          isLoading={isLoading}
          searchKeys={['title']}
        />
      )}

      <AlbumFormModal
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingAlbum(null); }}
        album={editingAlbum}
        onSave={async (data) => {
          if (editingAlbum) {
            await updateAlbum({ id: editingAlbum.id, updates: data });
          } else {
            await createAlbum(data);
          }
          setModalOpen(false);
          setEditingAlbum(null);
        }}
      />

      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={async () => {
          if (deleteConfirm) {
            await deleteAlbum(deleteConfirm);
            setDeleteConfirm(null);
          }
        }}
        title="Delete Album"
        message="Are you sure you want to delete this album? This action cannot be undone."
      />
    </div>
  );
}

function AlbumFormModal({ isOpen, onClose, album, onSave }: {
  isOpen: boolean; onClose: () => void; album: Album | null;
  onSave: (data: Partial<Album>) => Promise<void>;
}) {
  const { data: artists } = useArtists();
  const [form, setForm] = useState<Partial<Album>>(
    album || { title: '', artist_id: '', cover_url: '', is_halal_certified: false }
  );
  const [saving, setSaving] = useState(false);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={album ? 'Edit Album' : 'Add Album'} size="md">
      <form onSubmit={async (e) => {
        e.preventDefault(); setSaving(true);
        await onSave(form); setSaving(false);
      }} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Title</label>
          <input type="text" required value={form.title || ''}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40" />
        </div>
        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Artist</label>
          <select value={form.artist_id || ''}
            onChange={(e) => setForm({ ...form, artist_id: e.target.value })}
            className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40">
            <option value="">Select artist</option>
            {artists?.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Cover URL</label>
          <input type="text" value={form.cover_url || ''}
            onChange={(e) => setForm({ ...form, cover_url: e.target.value })}
            className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40" />
        </div>
        <label className="flex items-center gap-2.5 cursor-pointer group py-1">
          <input type="checkbox" checked={form.is_halal_certified ?? false}
            onChange={(e) => setForm({ ...form, is_halal_certified: e.target.checked })}
            className="w-4 h-4 rounded border-border bg-black/30 text-emerald focus:ring-emerald/40" />
          <span className="text-sm text-text-secondary group-hover:text-white transition-colors">Halal certified</span>
        </label>
        <div className="flex justify-end gap-2 pt-3 border-t border-border">
          <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit" isLoading={saving}>{album ? 'Save Changes' : 'Create Album'}</Button>
        </div>
      </form>
    </Modal>
  );
}

import { useState } from 'react';
import { ListMusic, Star, Trash2 } from 'lucide-react';
import { DataTable, Button, ConfirmDialog, StatusBadge, EmptyState, PageHeader } from '@/components/ui';
import { usePlaylists } from '@/hooks';
import { formatDate } from '@/lib/utils';
import type { Playlist } from '@/types';

export function PlaylistsPage() {
  const { data: playlists, isLoading } = usePlaylists();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const columns = [
    {
      key: 'title',
      header: 'Playlist',
      sortable: true,
      render: (p: Playlist) => (
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-md bg-white/[0.04] flex items-center justify-center overflow-hidden shrink-0">
            {p.cover_url ? (
              <img src={p.cover_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <ListMusic size={13} className="text-text-muted" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-white font-medium truncate flex items-center gap-1.5">
              {p.title}
              {p.is_featured && <Star size={11} className="text-amber-400 fill-amber-400" />}
            </p>
            <p className="text-xs text-text-secondary truncate">{p.user?.display_name || p.user?.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'is_public',
      header: 'Visibility',
      render: (p: Playlist) => <StatusBadge status={p.is_public ? 'published' : 'draft'} />,
    },
    {
      key: 'is_approved',
      header: 'Approved',
      render: (p: Playlist) => <StatusBadge status={p.is_approved ? 'published' : 'pending'} />,
    },
    {
      key: 'track_count',
      header: 'Tracks',
      render: (p: Playlist) => (
        <span className="text-text-secondary tabular-nums">{p.track_count}</span>
      ),
    },
    {
      key: 'created_at',
      header: 'Created',
      render: (p: Playlist) => (
        <span className="text-text-muted text-xs">{formatDate(p.created_at)}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-16',
      render: (p: Playlist) => (
        <div className="flex items-center justify-end">
          <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm(p.id); }}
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
        title="Playlists"
        description="Manage featured and moderated playlists"
        icon={ListMusic}
      />

      {playlists?.length === 0 && !isLoading ? (
        <EmptyState icon={ListMusic} title="No playlists yet" description="User-created playlists will appear here" />
      ) : (
        <DataTable
          columns={columns}
          data={playlists || []}
          keyExtractor={(p) => p.id}
          isLoading={isLoading}
          searchKeys={['title']}
        />
      )}

      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={async () => {
          if (deleteConfirm) {
            const { db } = await import('@/services');
            await db.deletePlaylist(deleteConfirm);
            setDeleteConfirm(null);
          }
        }}
        title="Delete Playlist"
        message="Are you sure you want to delete this playlist?"
      />
    </div>
  );
}

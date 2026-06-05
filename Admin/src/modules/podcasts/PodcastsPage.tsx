import { useState } from 'react';
import { Podcast, Plus, Pencil, Trash2 } from 'lucide-react';
import { DataTable, Button, Modal, ConfirmDialog, StatusBadge, EmptyState, PageHeader } from '@/components/ui';
import { usePodcasts, useCreatePodcast } from '@/hooks';
import { formatDate } from '@/lib/utils';
import type { Podcast as PodcastType } from '@/types';

export function PodcastsPage() {
  const { data: podcasts, isLoading } = usePodcasts();
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const { mutateAsync: createPodcast } = useCreatePodcast();
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: '', description: '', cover_url: '' });

  const columns = [
    {
      key: 'title',
      header: 'Podcast',
      sortable: true,
      render: (p: PodcastType) => (
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-md bg-white/[0.04] flex items-center justify-center overflow-hidden shrink-0">
            {p.cover_url ? (
              <img src={p.cover_url} alt="" className="w-full h-full object-cover" />
            ) : (
              <Podcast size={13} className="text-text-muted" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-white font-medium truncate">{p.title}</p>
            <p className="text-xs text-text-secondary truncate">{p.author?.display_name || p.author?.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (p: PodcastType) => (
        <span className="text-text-secondary">{p.category?.name || '—'}</span>
      ),
    },
    {
      key: 'episode_count',
      header: 'Episodes',
      render: (p: PodcastType) => (
        <span className="text-text-secondary tabular-nums">{p.episode_count}</span>
      ),
    },
    {
      key: 'is_published',
      header: 'Status',
      render: (p: PodcastType) => (
        <StatusBadge status={p.is_published ? 'published' : 'draft'} />
      ),
    },
    {
      key: 'created_at',
      header: 'Created',
      render: (p: PodcastType) => (
        <span className="text-text-muted text-xs">{formatDate(p.created_at)}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-20',
      render: (p: PodcastType) => (
        <div className="flex items-center gap-1 justify-end">
          <button onClick={(e) => e.stopPropagation()}
            className="p-1.5 rounded-md hover:bg-white/5 text-text-secondary hover:text-white transition-colors">
            <Pencil size={13} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm(p.id); }}
            className="p-1.5 rounded-md hover:bg-red-500/10 text-text-secondary hover:text-red-400 transition-colors">
            <Trash2 size={13} />
          </button>
        </div>
      ),
    },
  ];

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createPodcast({ ...form, is_published: false });
      setModalOpen(false);
      setForm({ title: '', description: '', cover_url: '' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Podcasts"
        description="Manage podcasts and episodes"
        icon={Podcast}
        action={
          <Button onClick={() => setModalOpen(true)}>
            <Plus size={14} /> Add Podcast
          </Button>
        }
      />

      {podcasts?.length === 0 && !isLoading ? (
        <EmptyState icon={Podcast} title="No podcasts yet" description="Start by adding your first podcast" />
      ) : (
        <DataTable
          columns={columns}
          data={podcasts || []}
          keyExtractor={(p) => p.id}
          isLoading={isLoading}
          searchKeys={['title']}
        />
      )}

      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Add Podcast" size="md">
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Title</label>
            <input type="text" required value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40" />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Description</label>
            <textarea rows={3} value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40 resize-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Cover URL</label>
            <input type="text" value={form.cover_url}
              onChange={(e) => setForm({ ...form, cover_url: e.target.value })}
              className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40" />
          </div>
          <div className="flex justify-end gap-2 pt-3 border-t border-border">
            <Button variant="secondary" type="button" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button type="submit" isLoading={saving}>Create Podcast</Button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={async () => {
          if (deleteConfirm) {
            const { db } = await import('@/services');
            await db.deletePodcast(deleteConfirm);
            setDeleteConfirm(null);
          }
        }}
        title="Delete Podcast"
        message="Are you sure you want to delete this podcast?"
      />
    </div>
  );
}

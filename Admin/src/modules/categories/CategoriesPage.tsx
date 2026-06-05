import { useState } from 'react';
import { Tags, Plus, Pencil, Trash2 } from 'lucide-react';
import { DataTable, Button, Modal, ConfirmDialog, EmptyState, PageHeader } from '@/components/ui';
import { useCategories } from '@/hooks';
import { formatDate } from '@/lib/utils';
import type { Category } from '@/types';

export function CategoriesPage() {
  const { data: categories, isLoading } = useCategories();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleSave = async (data: Partial<Category>) => {
    const { db } = await import('@/services');
    if (editingCategory) {
      await db.updateCategory(editingCategory.id, data);
    } else {
      await db.createCategory(data);
    }
    setModalOpen(false);
    setEditingCategory(null);
  };

  const handleDelete = async (id: string) => {
    const { db } = await import('@/services');
    await db.deleteCategory(id);
    setDeleteConfirm(null);
  };

  const columns = [
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      render: (c: Category) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-md bg-white/[0.04] flex items-center justify-center shrink-0">
            <Tags size={13} className="text-text-muted" />
          </div>
          <p className="text-white font-medium">{c.name}</p>
        </div>
      ),
    },
    {
      key: 'slug',
      header: 'Slug',
      render: (c: Category) => (
        <code className="text-xs text-text-secondary font-mono bg-black/30 px-2 py-0.5 rounded">{c.slug}</code>
      ),
    },
    {
      key: 'description',
      header: 'Description',
      render: (c: Category) => (
        <span className="text-text-secondary text-sm line-clamp-1">{c.description || '—'}</span>
      ),
    },
    {
      key: 'created_at',
      header: 'Created',
      render: (c: Category) => (
        <span className="text-text-muted text-xs">{formatDate(c.created_at)}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-20',
      render: (c: Category) => (
        <div className="flex items-center gap-1 justify-end">
          <button onClick={(e) => { e.stopPropagation(); setEditingCategory(c); setModalOpen(true); }}
            className="p-1.5 rounded-md hover:bg-white/5 text-text-secondary hover:text-white transition-colors">
            <Pencil size={13} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setDeleteConfirm(c.id); }}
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
        title="Categories"
        description="Manage content categories"
        icon={Tags}
        action={
          <Button onClick={() => { setEditingCategory(null); setModalOpen(true); }}>
            <Plus size={14} /> Add Category
          </Button>
        }
      />

      {categories?.length === 0 && !isLoading ? (
        <EmptyState icon={Tags} title="No categories yet" description="Create categories to organize content" />
      ) : (
        <DataTable
          columns={columns}
          data={categories || []}
          keyExtractor={(c) => c.id}
          isLoading={isLoading}
          searchKeys={['name']}
        />
      )}

      <Modal isOpen={modalOpen} onClose={() => { setModalOpen(false); setEditingCategory(null); }}
        title={editingCategory ? 'Edit Category' : 'Add Category'} size="sm">
        <CategoryForm category={editingCategory} onSave={handleSave} onClose={() => { setModalOpen(false); setEditingCategory(null); }} />
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => deleteConfirm && handleDelete(deleteConfirm)}
        title="Delete Category"
        message="Are you sure you want to delete this category?"
      />
    </div>
  );
}

function CategoryForm({ category, onSave, onClose }: {
  category: Category | null;
  onSave: (data: Partial<Category>) => Promise<void>;
  onClose: () => void;
}) {
  const [form, setForm] = useState<Partial<Category>>(
    category || { name: '', slug: '', description: '' }
  );
  const [saving, setSaving] = useState(false);

  return (
    <form onSubmit={async (e) => {
      e.preventDefault();
      setSaving(true);
      await onSave({ ...form, slug: form.slug || form.name?.toLowerCase().replace(/\s+/g, '-') });
      setSaving(false);
    }} className="space-y-4">
      <div>
        <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Name</label>
        <input type="text" required value={form.name || ''}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40" />
      </div>
      <div>
        <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Slug</label>
        <input type="text" required value={form.slug || ''}
          onChange={(e) => setForm({ ...form, slug: e.target.value })}
          className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40 font-mono"
          placeholder="auto-generated" />
      </div>
      <div>
        <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Description</label>
        <textarea rows={2} value={form.description || ''}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40 resize-none" />
      </div>
      <div className="flex justify-end gap-2 pt-3 border-t border-border">
        <Button variant="secondary" type="button" onClick={onClose}>Cancel</Button>
        <Button type="submit" isLoading={saving}>{category ? 'Save Changes' : 'Create'}</Button>
      </div>
    </form>
  );
}

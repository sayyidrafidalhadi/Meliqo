import { useState } from 'react';
import { Users, Shield, Ban, CheckCircle2 } from 'lucide-react';
import { DataTable, Button, Modal, StatusBadge, EmptyState, ConfirmDialog, PageHeader } from '@/components/ui';
import { useUsers } from '@/hooks';
import { formatDate } from '@/lib/utils';
import type { Profile, UserRole } from '@/types';

const roleOptions: UserRole[] = ['superadmin', 'admin', 'moderator', 'creator', 'user'];

export function UsersPage() {
  const { data: users, isLoading } = useUsers();
  const [selectedUser, setSelectedUser] = useState<Profile | null>(null);
  const [banConfirm, setBanConfirm] = useState<string | null>(null);

  const handleRoleUpdate = async (userId: string, role: UserRole) => {
    const { db } = await import('@/services');
    await db.updateUser(userId, { role });
    setSelectedUser(null);
  };

  const handleBanToggle = async (userId: string, isBanned: boolean) => {
    const { db } = await import('@/services');
    await db.updateUser(userId, { is_banned: isBanned, ban_reason: isBanned ? 'Banned by admin' : null });
    setBanConfirm(null);
  };

  const columns = [
    {
      key: 'display_name',
      header: 'User',
      sortable: true,
      render: (u: Profile) => (
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald/30 to-emerald/10 border border-emerald/20 flex items-center justify-center text-emerald text-xs font-semibold shrink-0">
            {u.display_name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-white font-medium truncate">{u.display_name || 'Unnamed'}</p>
            <p className="text-xs text-text-secondary truncate">{u.email}</p>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: 'Role',
      render: (u: Profile) => <StatusBadge status={u.role} />,
    },
    {
      key: 'is_verified_creator',
      header: 'Creator',
      render: (u: Profile) => (
        u.is_verified_creator ? <CheckCircle2 size={14} className="text-emerald" /> : <span className="text-text-muted">—</span>
      ),
    },
    {
      key: 'is_banned',
      header: 'Status',
      render: (u: Profile) => (
        u.is_banned ? <StatusBadge status="banned" /> : <StatusBadge status="active" />
      ),
    },
    {
      key: 'created_at',
      header: 'Joined',
      sortable: true,
      render: (u: Profile) => (
        <span className="text-text-muted text-xs">{formatDate(u.created_at)}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-16',
      render: (u: Profile) => (
        <div className="flex items-center justify-end">
          <button onClick={(e) => { e.stopPropagation(); setSelectedUser(u); }}
            className="p-1.5 rounded-md hover:bg-white/5 text-text-secondary hover:text-white transition-colors">
            <Shield size={13} />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Users" description="Manage users, roles, and permissions" icon={Users} />

      {users?.length === 0 && !isLoading ? (
        <EmptyState icon={Users} title="No users found" />
      ) : (
        <DataTable
          columns={columns}
          data={users || []}
          keyExtractor={(u) => u.id}
          isLoading={isLoading}
          searchKeys={['display_name', 'email']}
        />
      )}

      <Modal isOpen={!!selectedUser} onClose={() => setSelectedUser(null)} title="Manage User" size="md">
        {selectedUser && (
          <div className="space-y-6">
            <div className="flex items-center gap-3 pb-4 border-b border-border">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald/30 to-emerald/10 border border-emerald/20 flex items-center justify-center text-emerald text-lg font-semibold">
                {selectedUser.display_name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div className="min-w-0">
                <p className="text-base font-medium text-white truncate">{selectedUser.display_name || 'Unnamed'}</p>
                <p className="text-sm text-text-secondary truncate">{selectedUser.email}</p>
              </div>
            </div>

            <div>
              <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-2.5">Assign Role</p>
              <div className="flex flex-wrap gap-1.5">
                {roleOptions.map((role) => (
                  <button
                    key={role}
                    onClick={() => handleRoleUpdate(selectedUser.id, role)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all border capitalize ${
                      selectedUser.role === role
                        ? 'bg-emerald/10 text-emerald-light border-emerald/30'
                        : 'bg-white/[0.02] text-text-secondary border-border hover:border-border-light hover:text-white'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-3 border-t border-border">
              <Button
                variant={selectedUser.is_banned ? 'secondary' : 'danger'}
                onClick={() => { setBanConfirm(selectedUser.id); setSelectedUser(null); }}
                className="flex-1"
              >
                {selectedUser.is_banned ? <CheckCircle2 size={13} /> : <Ban size={13} />}
                {selectedUser.is_banned ? 'Unban User' : 'Ban User'}
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!banConfirm}
        onClose={() => setBanConfirm(null)}
        onConfirm={async () => {
          if (banConfirm) {
            const user = users?.find((u) => u.id === banConfirm);
            await handleBanToggle(banConfirm, !user?.is_banned);
          }
        }}
        title="Confirm Ban Action"
        message="Are you sure you want to change this user's ban status?"
        confirmLabel="Confirm"
      />
    </div>
  );
}

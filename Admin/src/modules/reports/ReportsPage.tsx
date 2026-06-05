import { useState } from 'react';
import { Flag, CheckCircle, XCircle, Eye } from 'lucide-react';
import { DataTable, Button, Modal, StatusBadge, EmptyState, PageHeader } from '@/components/ui';
import { useReports } from '@/hooks';
import { formatRelativeTime } from '@/lib/utils';
import type { Report } from '@/types';

export function ReportsPage() {
  const { data: reports, isLoading } = useReports();
  const [selectedReport, setSelectedReport] = useState<Report | null>(null);

  const handleStatusUpdate = async (reportId: string, status: string) => {
    const { db } = await import('@/services');
    await db.updateReport(reportId, { status: status as Report['status'] });
  };

  const columns = [
    {
      key: 'reason',
      header: 'Reason',
      sortable: true,
      render: (r: Report) => (
        <div className="min-w-0">
          <p className="text-white font-medium capitalize truncate">{r.reason}</p>
          <p className="text-xs text-text-secondary truncate">{r.description}</p>
        </div>
      ),
    },
    {
      key: 'reporter',
      header: 'Reporter',
      render: (r: Report) => (
        <span className="text-text-secondary">{r.reporter?.display_name || r.reporter?.email || '—'}</span>
      ),
    },
    {
      key: 'track',
      header: 'Track',
      render: (r: Report) => (
        <span className="text-text-secondary">{r.track?.title || '—'}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (r: Report) => <StatusBadge status={r.status} />,
    },
    {
      key: 'created_at',
      header: 'Submitted',
      sortable: true,
      render: (r: Report) => (
        <span className="text-text-muted text-xs">{formatRelativeTime(r.created_at)}</span>
      ),
    },
    {
      key: 'actions',
      header: '',
      className: 'w-28',
      render: (r: Report) => (
        <div className="flex items-center gap-1 justify-end">
          <button onClick={(e) => { e.stopPropagation(); setSelectedReport(r); }}
            className="p-1.5 rounded-md hover:bg-white/5 text-text-secondary hover:text-white transition-colors">
            <Eye size={13} />
          </button>
          {r.status === 'pending' && (
            <>
              <button onClick={(e) => { e.stopPropagation(); handleStatusUpdate(r.id, 'resolved'); }}
                className="p-1.5 rounded-md hover:bg-emerald/10 text-text-secondary hover:text-emerald transition-colors">
                <CheckCircle size={13} />
              </button>
              <button onClick={(e) => { e.stopPropagation(); handleStatusUpdate(r.id, 'dismissed'); }}
                className="p-1.5 rounded-md hover:bg-red-500/10 text-text-secondary hover:text-red-400 transition-colors">
                <XCircle size={13} />
              </button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Reports" description="Moderation queue and content reports" icon={Flag} />

      {reports?.length === 0 && !isLoading ? (
        <EmptyState icon={Flag} title="No reports" description="All clear! No pending reports." />
      ) : (
        <DataTable
          columns={columns}
          data={reports || []}
          keyExtractor={(r) => r.id}
          isLoading={isLoading}
          searchKeys={['reason', 'description']}
        />
      )}

      <Modal isOpen={!!selectedReport} onClose={() => setSelectedReport(null)} title="Report Details" size="md">
        {selectedReport && (
          <div className="space-y-5">
            <div>
              <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-1.5">Reason</p>
              <p className="text-white font-medium capitalize">{selectedReport.reason}</p>
            </div>
            {selectedReport.description && (
              <div>
                <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-1.5">Description</p>
                <p className="text-text-secondary text-sm leading-relaxed">{selectedReport.description}</p>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4 pt-2 border-t border-border">
              <div>
                <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-1.5">Reporter</p>
                <p className="text-sm text-white">{selectedReport.reporter?.display_name || '—'}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold text-text-muted uppercase tracking-wider mb-1.5">Status</p>
                <StatusBadge status={selectedReport.status} />
              </div>
            </div>
            {selectedReport.status === 'pending' && (
              <div className="flex justify-end gap-2 pt-3 border-t border-border">
                <Button variant="danger" onClick={() => { handleStatusUpdate(selectedReport.id, 'dismissed'); setSelectedReport(null); }}>
                  Dismiss
                </Button>
                <Button onClick={() => { handleStatusUpdate(selectedReport.id, 'resolved'); setSelectedReport(null); }}>
                  Resolve
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}

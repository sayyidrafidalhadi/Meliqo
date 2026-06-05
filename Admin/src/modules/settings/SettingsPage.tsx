import { useState } from 'react';
import { Save, User, Sliders } from 'lucide-react';
import { Button, PageHeader } from '@/components/ui';
import { useAuthStore } from '@/store';

export function SettingsPage() {
  const { user } = useAuthStore();
  const [saving, setSaving] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setTimeout(() => setSaving(false), 800);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <PageHeader title="Settings" description="Manage your account and platform" icon={Sliders} />

      <div className="glass rounded-xl p-6 space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-border">
          <User size={14} className="text-text-muted" />
          <h2 className="text-sm font-semibold text-white">Profile</h2>
        </div>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Display Name</label>
              <input type="text" defaultValue={user?.display_name || ''}
                className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-white focus:outline-none focus:border-emerald/40" />
            </div>
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1.5 uppercase tracking-wider">Email</label>
              <input type="email" defaultValue={user?.email || ''} disabled
                className="w-full px-3.5 py-2 bg-black/30 border border-border rounded-lg text-sm text-text-muted cursor-not-allowed" />
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <Button type="submit" isLoading={saving}>
              <Save size={13} /> Save Changes
            </Button>
          </div>
        </form>
      </div>

      <div className="glass rounded-xl p-6 space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b border-border">
          <Sliders size={14} className="text-text-muted" />
          <h2 className="text-sm font-semibold text-white">Platform</h2>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Maintenance Mode', desc: 'Disable public access to the platform' },
            { label: 'Allow Registration', desc: 'Enable new user sign-ups', defaultChecked: true },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-white">{item.label}</p>
                <p className="text-xs text-text-secondary mt-0.5">{item.desc}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked={item.defaultChecked} className="sr-only peer" />
                <div className="w-9 h-5 bg-white/10 rounded-full peer peer-checked:bg-emerald after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-full" />
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

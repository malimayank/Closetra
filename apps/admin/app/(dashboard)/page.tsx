import { Badge, Card } from '@veloura/ui';
import type { AdminDashboardSnapshot } from '@/lib/dashboard-adapter';

const snapshot: AdminDashboardSnapshot = {
  totalUsers: 0,
  activeUsers24h: 0,
  pendingModeration: 0,
  abuseReports: 0,
  moderationMetrics: [
    { label: 'Flagged Items', value: 0, changePercent: 0 },
    { label: 'Auto Resolved', value: 0, changePercent: 0 }
  ]
};

export default function AdminDashboardPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Veloura Operations</h1>
        <Badge>Secure Shell</Badge>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <p className="text-sm text-[var(--veloura-muted)]">Total users</p>
          <p className="mt-2 text-2xl font-semibold">{snapshot.totalUsers}</p>
        </Card>
        <Card>
          <p className="text-sm text-[var(--veloura-muted)]">Pending moderation</p>
          <p className="mt-2 text-2xl font-semibold">{snapshot.pendingModeration}</p>
        </Card>
      </div>
      <Card>
        <h2 className="font-medium">Moderation Metrics</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {snapshot.moderationMetrics.map((metric) => (
            <li key={metric.label} className="flex justify-between">
              <span>{metric.label}</span>
              <span>{metric.value}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

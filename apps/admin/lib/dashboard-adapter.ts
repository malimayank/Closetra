export interface ModerationMetric {
  label: string;
  value: number;
  changePercent: number;
}

export interface AdminDashboardSnapshot {
  totalUsers: number;
  activeUsers24h: number;
  pendingModeration: number;
  abuseReports: number;
  moderationMetrics: ModerationMetric[];
}

export interface AdminDashboardService {
  getSnapshot: () => Promise<AdminDashboardSnapshot>;
}

export const createDashboardServiceAdapter = (service: AdminDashboardService) => service;

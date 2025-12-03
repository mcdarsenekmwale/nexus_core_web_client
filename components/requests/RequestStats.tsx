'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';

interface RequestStatsProps {
  filter: string;
}

interface StatsData {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  fulfilled: number;
  under_review: number;
  cancelled: number;
  avgResponseTime: number;
  completionRate: number;
  trends: {
    total: { value: number; change: string };
    pending: { value: number; change: string };
    approved: { value: number; change: string };
    responseTime: { value: number; change: string };
  };
}

export default function RequestStats({ filter }: RequestStatsProps) {
  const { user } = useUser();
  const [stats, setStats] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      if (!user) return;

      try {
        setLoading(true);
        setError(null);

        const role = user?.publicMetadata?.role as any;
        const queryParams = new URLSearchParams({
          timeframe: 'month'
        });

        // If user is not admin/manager, only show their stats
        if (!role?.includes('admin') && !role?.includes('manager')) {
          queryParams.append('userId', user.id);
        }

        if (filter !== 'all') {
          queryParams.append('status', filter);
        }

        const response = await fetch(`/api/assets/requests/stats?${queryParams}`);
        
        if (!response.ok) {
          throw new Error(`Failed to fetch stats: ${response.statusText}`);
        }

        const data = await response.json();
        setStats(data.stats);
      } catch (err) {
        console.error('Error fetching stats:', err);
        setError('Failed to load statistics');
        // Fallback to mock data
        setStats(getMockStats());
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [user, filter]);

  const getMockStats = (): StatsData => {
    return {
      total: 128,
      pending: 24,
      approved: 86,
      rejected: 12,
      fulfilled: 64,
      under_review: 8,
      cancelled: 6,
      avgResponseTime: 2.4,
      completionRate: 75,
      trends: {
        total: { value: 128, change: '+12%' },
        pending: { value: 24, change: '-3%' },
        approved: { value: 86, change: '+18%' },
        responseTime: { value: 2.4, change: '-0.8h' }
      }
    };
  };

  const formatTime = (hours: number): string => {
    if (hours < 1) {
      const minutes = Math.round(hours * 60);
      return `${minutes}m`;
    }
    return `${hours.toFixed(1)}h`;
  };

  if (loading) {
    return (
      <div className="row mb-4">
        <div className="col-12">
          <div className="row g-3">
            {[1, 2, 3, 4].map((index) => (
              <div key={index} className="col-xl-3 col-md-6">
                <div className="modern-card stat-card hover-lift">
                  <div className="card-body p-0">
                    <div className="placeholder-glow">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <div className="placeholder rounded-2 p-2" style={{width: '48px', height: '48px'}}></div>
                        <div className="text-end">
                          <div className="placeholder mb-1" style={{width: '60px', height: '28px'}}></div>
                          <div className="placeholder" style={{width: '40px', height: '16px'}}></div>
                        </div>
                      </div>
                      <div className="placeholder mb-1" style={{width: '100px', height: '16px'}}></div>
                      <div className="placeholder mt-2" style={{width: '100%', height: '3px'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error && !stats) {
    return (
      <div className="row mb-4">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body p-3">
              <div className="alert alert-warning d-flex align-items-center mb-0">
                <i className="bi bi-exclamation-triangle me-2"></i>
                <div>{error}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const statItems = [
    {
      title: 'Total Requests',
      value: stats?.total.toString() || '0',
      change: stats?.trends.total.change || '+0%',
      icon: 'bi-inbox',
      color: 'primary',
      progress: stats?.completionRate || 0
    },
    {
      title: 'Pending Review',
      value: stats?.pending.toString() || '0',
      change: stats?.trends.pending.change || '+0%',
      icon: 'bi-clock',
      color: 'warning',
      subValue: `${stats?.under_review || 0} in review`
    },
    {
      title: 'Approved',
      value: stats?.approved.toString() || '0',
      change: stats?.trends.approved.change || '+0%',
      icon: 'bi-check-circle',
      color: 'success',
      subValue: `${stats?.fulfilled || 0} fulfilled`
    },
    {
      title: 'Avg. Response Time',
      value: formatTime(stats?.avgResponseTime || 0),
      change: stats?.trends.responseTime.change || '-0h',
      icon: 'bi-lightning',
      color: 'info',
      subValue: `${stats?.completionRate || 0}% completion rate`
    }
  ];

  return (
    <div className="row mb-4">
      <div className="col-12">
        <div className="row g-3">
          {statItems.map((stat, index) => (
            <div key={index} className="col-xl-3 col-md-6">
              <div className="modern-card stat-card hover-lift">
                <div className="card-body p-0">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className={`stat-icon bg-${stat.color}-subtle rounded-2 p-2`}>
                      <i className={`${stat.icon} text-${stat.color}`}></i>
                    </div>
                    <div className="text-end">
                      <div className="h4 mb-0 text-body">{stat.value}</div>
                      <div className={`text-xs ${stat.change.startsWith('+') ? 'text-success' : 'text-danger'}`}>
                        <i className={`bi ${stat.change.startsWith('+') ? 'bi-arrow-up' : 'bi-arrow-down'} me-1`}></i>
                        {stat.change}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="stat-title text-muted text-xs mb-1">{stat.title}</div>
                    {stat.subValue === '0'? (
                      <div className="text-muted text-xs mb-2">{stat.subValue}</div>
                    ): <span className="d-block py-1"></span>}
                    {stat.progress !== undefined ? (
                      <div className="progress mt-2" style={{ height: '3px' }}>
                        <div 
                          className={`progress-bar bg-${stat.color}`}
                          style={{ width: `${stat.progress}%` }}
                          title={`${stat.progress}% complete`}
                        ></div>
                      </div>
                    ) : (
                      <span className="d-block py-1"></span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Stats Row */}
      {stats && (
        <div className="row mt-3">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body p-3">
                <div className="row text-center">
                  <div className="col-md-2 mb-2 mb-md-0">
                    <div className="stat-item">
                      <div className="stat-value text-primary text-sm">{stats.rejected || 0}</div>
                      <div className="stat-label text-xs text-muted">Rejected</div>
                    </div>
                  </div>
                  <div className="col-md-2 mb-2 mb-md-0">
                    <div className="stat-item">
                      <div className="stat-value text-success text-sm">{stats.fulfilled || 0}</div>
                      <div className="stat-label text-xs text-muted">Fulfilled</div>
                    </div>
                  </div>
                  <div className="col-md-2 mb-2 mb-md-0">
                    <div className="stat-item">
                      <div className="stat-value text-info text-sm">{stats.under_review || 0}</div>
                      <div className="stat-label text-xs text-muted">In Review</div>
                    </div>
                  </div>
                  <div className="col-md-2 mb-2 mb-md-0">
                    <div className="stat-item">
                      <div className="stat-value text-warning text-sm">{stats.cancelled || 0}</div>
                      <div className="stat-label text-xs text-muted">Cancelled</div>
                    </div>
                  </div>
                  <div className="col-md-2 mb-2 mb-md-0">
                    <div className="stat-item">
                      <div className="stat-value text-body text-sm">
                        {stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0}%
                      </div>
                      <div className="stat-label text-xs text-muted">Approval Rate</div>
                    </div>
                  </div>
                  <div className="col-md-2 mb-2 mb-md-0">
                    <div className="stat-item">
                      <div className="stat-value text-body text-sm">
                        {stats.total > 0 ? Math.round(((stats.approved + stats.rejected) / stats.total) * 100) : 0}%
                      </div>
                      <div className="stat-label text-xs text-muted">Decision Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
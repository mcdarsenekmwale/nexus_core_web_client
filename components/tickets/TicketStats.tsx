import { useState, useEffect } from 'react';
import { apiClient } from '../../lib/api-client';

export default function TicketStats({totalTickets : number}) {
  const [stats, setStats] = useState({
    openTickets: 0,
    inProgress: 0,
    resolvedToday: 0,
    highPriority: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await apiClient.getTicketStats('today');
      
      setStats({
        openTickets: response.data.overview?.openTickets || response.data.overview?.data?.byStatus?.open || 0,
        inProgress: response.data.overview?.byStatus?.in_progress || 0,
        resolvedToday: response.data.overview?.byStatus?.resolved || 0,
        highPriority: response.data.overview?.byPriority?.high || 0
      });
    } catch (error) {
      // Fallback data
      setStats({
        openTickets: 0,
        inProgress: 0,
        resolvedToday: 0,
        highPriority: 0
      });
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    {
      title: 'Open Tickets',
      value: stats.openTickets,
      icon: 'bi-folder2-open',
      color: 'primary',
      description: 'Waiting for response'
    },
    {
      title: 'In Progress',
      value: stats.inProgress,
      icon: 'bi-arrow-clockwise',
      color: 'warning',
      description: 'Being worked on'
    },
    {
      title: 'Resolved Today',
      value: stats.resolvedToday,
      icon: 'bi-check-circle',
      color: 'success',
      description: 'Completed today'
    },
    {
      title: 'High Priority',
      value: stats.highPriority,
      icon: 'bi-exclamation-triangle',
      color: 'danger',
      description: 'Requires attention'
    }
  ];

  if (loading) {
    return (
      <div className="row">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="col-6 col-md-3 mb-4">
            <div className="stat-card skeleton">
              <div className="skeleton-line" style={{ width: '60%' }}></div>
              <div className="skeleton-line" style={{ width: '30%' }}></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="row">
      {statCards.map((stat, index) => (
        <div key={index} className="col-6 col-md-3 mb-4">
          <div className={`stat-card text-color  stat-${stat.color}`}>
            <div className="stat-icon ">
              <i className={`bi ${stat.icon} text-${stat.color}`}></i>
            </div>
            <div className="stat-content">
              <div className="stat-value text-color">{stat.value}</div>
              <div className="stat-label">{stat.title}</div>
              <div className="stat-description">{stat.description}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
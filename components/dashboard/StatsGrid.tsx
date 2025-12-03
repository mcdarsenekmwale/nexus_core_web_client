import Link from 'next/link';

interface StatsGridProps {
  stats: {
    pendingTickets: number;
    teamMembers: number;
    activeProjects: number;
    upcomingLeaves: number;
  };
}

export default function StatsGrid({ stats }: StatsGridProps) {
 // In StatsGrid.tsx - Update the statItems array:
const statItems = [
    {
      title: 'Pending Tickets',
      value: stats.pendingTickets,
      description: 'Awaiting response',
      icon: 'bi-ticket-perforated',
      trend: '+12%',
      trendValue: 12,
      trendUp: true,
      color: 'primary' as const,
      href: '/dashboard/tickets?status=pending'
    },
    {
      title: 'Team Members',
      value: stats.teamMembers,
      description: 'Active employees',
      icon: 'bi-people',
      trend: '+5%',
      trendValue: 5,
      trendUp: true,
      color: 'success' as const,
      href: '/dashboard/team'
    },
    {
      title: 'Active Projects',
      value: stats.activeProjects,
      description: 'In progress',
      icon: 'bi-folder',
      trend: '-2%',
      trendValue: 2,
      trendUp: false,
      color: 'warning' as const,
      href: '/dashboard/projects'
    },
    {
      title: 'Upcoming Leaves',
      value: stats.upcomingLeaves,
      description: 'Next 30 days',
      icon: 'bi-airplane',
      trend: '+8%',
      trendValue: 8,
      trendUp: true,
      color: 'info' as const,
      href: '/dashboard/leave'
    }
  ];
  
  // Update the stat icon rendering:
  

  const getTrendIcon = (trendUp: boolean) => {
    return trendUp ? (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-success">
        <path d="M13 19V7.828l4.586 4.586L19 11l-7-7-7 7 1.414 1.414L11 7.828V19h2z"/>
      </svg>
    ) : (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-danger">
        <path d="M13 5V16.172l4.586-4.586L19 13l-7 7-7-7 1.414-1.414L11 16.172V5h2z"/>
      </svg>
    );
  };

  return (
    <div className="stats-grid mb-4">
      {statItems.map((stat, index) => (
        <Link 
          key={index} 
          href={stat.href}
          className="text-decoration-none"
        >
          <div 
            className={`stat-card stat-${stat.color} position-relative hover-lift`}
            style={{ cursor: 'pointer' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 12px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -5px rgba(0, 0, 0, 0.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
            }}
          >
            {/* Background pattern */}
            <div 
              className="position-absolute top-0 end-0 opacity-10"
              style={{
                width: '80px',
                height: '80px',
                background: `radial-gradient(circle, var(--bs-${stat.color}) 0%, transparent 70%)`,
                borderRadius: '50%',
                transform: 'translate(20px, -20px)'
              }}
            />
            
            <div className="position-relative z-1">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <div className={`stat-icon icon-${stat.color}`}>
                    <i className={stat.icon} style={{ fontSize: '1.25rem' }}></i>
                </div>
                
                <div className="text-end">
                  <div className={`stat-trend d-flex align-items-center justify-content-end ${stat.trendUp ? 'trend-up' : 'trend-down'}`}>
                    {getTrendIcon(stat.trendUp)}
                    <span className="ms-1 fw-semibold">{stat.trend}</span>
                  </div>
                  <div className="text-xs text-muted mt-1">from last week</div>
                </div>
              </div>
              
              <div className="stat-value text-stat-color">{stat.value}</div>
              <div className="stat-label">{stat.title}</div>
              <div className="text-sm text-muted mt-1">{stat.description}</div>
              
              {/* Progress bar */}
              <div className="progress mt-3" style={{ height: '4px', backgroundColor: 'var(--bs-light)' }}>
                <div 
                  className={`progress-bar bg-${stat.color}`}
                  style={{ 
                    width: `${Math.min(stat.trendValue * 5, 100)}%`,
                    transition: 'width 0.8s ease'
                  }}
                />
              </div>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}
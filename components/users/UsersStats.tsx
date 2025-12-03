'use client';

import { User } from '../../types/User';

interface UsersStatsProps {
  users: User[];
}

export default function UsersStats({ users }: UsersStatsProps) {
  const stats = {
    total: users.length,
    active: users.filter(u => u.status === 'active').length,
    inactive: users.filter(u => u.status === 'inactive').length,
    onLeave: users.filter(u => u.status === 'on-leave').length,
    admins: users.filter(u => u.role === 'admin').length,
    managers: users.filter(u => u.role === 'manager').length,
    employees: users.filter(u => u.role === 'employee').length,
    contractors: users.filter(u => u.role === 'contractor').length,
    avgPerformance: users.length > 0 
      ? Math.round(users.reduce((sum, user) => sum + (user.performanceScore || 0), 0) / users.length)
      : 0,
    avgAttendance: users.length > 0
      ? Math.round(users.reduce((sum, user) => sum + (user.attendanceRate || 0), 0) / users.length)
      : 0
  };

  const statCards = [
    {
      title: 'Total Users',
      value: stats.total,
      color: 'primary',
      icon: 'bi-people',
      trend: '+2 this month'
    },
    {
      title: 'Active',
      value: stats.active,
      color: 'success',
      icon: 'bi-check-circle',
      percentage: stats.total > 0 ? Math.round((stats.active / stats.total) * 100) : 0
    },
    {
      title: 'On Leave',
      value: stats.onLeave,
      color: 'warning',
      icon: 'bi-airplane',
      percentage: stats.total > 0 ? Math.round((stats.onLeave / stats.total) * 100) : 0
    },
    {
      title: 'Inactive',
      value: stats.inactive,
      color: 'secondary',
      icon: 'bi-pause-circle',
      percentage: stats.total > 0 ? Math.round((stats.inactive / stats.total) * 100) : 0
    },
    {
      title: 'Avg Performance',
      value: `${stats.avgPerformance}%`,
      color: 'info',
      icon: 'bi-graph-up',
      trend: '+5% from last month'
    },
    {
      title: 'Avg Attendance',
      value: `${stats.avgAttendance}%`,
      color: 'purple',
      icon: 'bi-calendar-check',
      trend: '+2% from last month'
    }
  ];

  // Department breakdown
  const departments = users.reduce((acc: Record<string, number>, user) => {
    const dept = user.departmentId || 'Unassigned';
    acc[dept] = (acc[dept] || 0) + 1;
    return acc;
  }, {});

  return (
    <div className="users-stats mb-3">
      <div className="row g-2">
        {statCards.map((card, index) => (
          <div key={index} className="col-xl-2 col-md-4 col-sm-6">
            <div className="card stat-card h-100 hover-lift">
              <div className="card-body p-3">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div className={`stat-icon bg-${card.color}-subtle p-2`} style={{borderRadius: '6px'}}>
                    <i className={`${card.icon} text-${card.color}`}></i>
                  </div>
                  {card.trend && (
                    <span className={`badge bg-${card.color}-subtle text-${card.color} text-xs`}>
                      {card.trend}
                    </span>
                  )}
                </div>
                
                <div className="stat-content">
                  <h4 className="stat-value text-body mb-1" style={{fontSize: '1.25rem'}}>{card.value}</h4>
                  <div className="stat-title text-muted text-xs mb-1">{card.title}</div>
                  {card.percentage !== undefined && (
                    <div className="stat-subtitle text-muted text-xs">
                      {card.percentage}% of total
                    </div>
                  )}
                </div>

                {card.percentage !== undefined && (
                  <div className="progress mt-2" style={{ height: '3px' }}>
                    <div 
                      className={`progress-bar bg-${card.color}`}
                      style={{ width: `${card.percentage}%` }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Department Breakdown */}
      {Object.keys(departments).length > 0 && (
        <div className="row mt-2">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body p-3">
                <h6 className="card-title mb-2 text-body">Department Distribution</h6>
                <div className="row">
                  {Object.entries(departments).map(([dept, count]) => {
                    const percentage = Math.round((count / stats.total) * 100);
                    return (
                      <div key={dept} className="col-md-2 col-sm-4 mb-2">
                        <div className="department-item">
                          <div className="d-flex justify-content-between align-items-center mb-1">
                            <div className="text-body text-sm">{dept}</div>
                            <div className="text-muted text-xs">{count}</div>
                          </div>
                          <div className="progress" style={{ height: '4px' }}>
                            <div 
                              className="progress-bar bg-primary"
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                          <div className="text-muted text-xs mt-1">{percentage}%</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
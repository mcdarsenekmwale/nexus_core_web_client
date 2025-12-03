interface DepartmentStatsProps {
    stats: {
      totalMembers: number;
      activeToday: number;
      onLeave: number;
      departments: number;
    };
  }
  
  export default function DepartmentStats({ stats }: DepartmentStatsProps) {
    const statItems = [
      {
        label: 'Total Members',
        value: stats.totalMembers,
        icon: 'bi-people',
        color: 'primary',
        description: 'All team members'
      },
      {
        label: 'Active Today',
        value: stats.activeToday,
        icon: 'bi-check-circle',
        color: 'success',
        description: 'Present today'
      },
      {
        label: 'On Leave',
        value: stats.onLeave,
        icon: 'bi-calendar',
        color: 'warning',
        description: 'Away today'
      },
      {
        label: 'Departments',
        value: stats.departments,
        icon: 'bi-building',
        color: 'info',
        description: 'Active teams'
      }
    ];
  
    return (
      <div className="row mb-4">
        {statItems.map((stat, index) => (
          <div key={index} className="col-xl-3 col-md-6 mb-3">
            <div className="modern-card card border-1 ">
              <div className="card-body">
                <div className="d-flex align-items-center">
                  <div className={`bg-${stat.color}-soft rounded p-3 me-3`}>
                    <i className={`bi ${stat.icon} text-${stat.color} fs-4`}></i>
                  </div>
                  <div>
                    <div className="h4 mb-1 fw-bold text-dark">{stat.value}</div>
                    <div className="text-muted small">{stat.label}</div>
                    <div className="text-xs text-muted">{stat.description}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }
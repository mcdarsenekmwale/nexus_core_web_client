import Link from 'next/link';
import { Activity, TeamActivityProps } from '../../types/Activity';

export default function TeamActivity({ activities = [] }: TeamActivityProps) {
  // Default activities if none provided
  const defaultActivities: Activity[] = [];

  const displayActivities = activities.length > 0 ? activities : defaultActivities;

  const getActivityIcon = (type: Activity['type']) => {
    const icons = {
      ticket_created: 'bi-ticket-perforated',
      leave_requested: 'bi-airplane',
      asset_assigned: 'bi-laptop',
      project_updated: 'bi-kanban',
      user_joined: 'bi-person-plus'
    };
    return icons[type] || 'bi-activity';
  };

  const getActivityColor = (type: Activity['type']) => {
    const colors = {
      ticket_created: 'primary',
      leave_requested: 'warning',
      asset_assigned: 'success',
      project_updated: 'info',
      user_joined: 'secondary'
    };
    return colors[type] || 'muted';
  };

  const getActivityIconBg = (type: Activity['type']) => {
    const colors = {
      ticket_created: 'primary',
      leave_requested: 'warning',
      asset_assigned: 'success',
      project_updated: 'info',
      user_joined: 'secondary'
    };
    return `bg-${colors[type]}-subtle text-${colors[type]}`;
  };

  const formatTimeAgo = (date: Date) => {
    const timestamp = new Date(date);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - timestamp.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getUserInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const getRoleColor = (role: string) => {
    const roleColors: { [key: string]: string } = {
      'Software Engineer': 'primary',
      'Product Manager': 'success',
      'System Admin': 'warning',
      'Team Lead': 'info',
      'UX Designer': 'secondary'
    };
    return roleColors[role] || 'muted';
  };

  return (
    <div className="modern-card h-100">
      <div className="card-header d-flex justify-content-between align-items-center">
        <div>
          <h3 className="card-title mb-1">Team Activity</h3>
          <p className="card-subtitle text-muted mb-0">Recent actions across your organization</p>
        </div>
        <Link 
          href="/dashboard/activity" 
          className="btn btn-outline-primary btn-sm d-flex align-items-center"
        >
          <i className="bi bi-arrow-right me-1"></i>
          View All
        </Link>
      </div>
      
      <div className="card-body p-0">
        <div className="activity-feed">
          {displayActivities.map((activity, index) => (
            <div 
              key={activity.id} 
              className={`activity-item position-relative px-4 py-3 ${
                index !== displayActivities.length - 1 ? 'border-bottom' : ''
              }`}
              style={{ 
                borderColor: 'var(--bs-border-color)',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'var(--bs-light)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              {/* Timeline line */}
              {index !== displayActivities.length - 1 && (
                <div 
                  className="position-absolute timeline-connector"
                  style={{
                    left: '44px',
                    top: '64px',
                    bottom: '0',
                    width: '2px',
                    backgroundColor: 'var(--bs-border-color)',
                    zIndex: 0
                  }}
                />
              )}
              
              <div className="d-flex align-items-start">
                {/* Activity Icon */}
                <div 
                  className={`flex-shrink-0 rounded-3 d-flex align-items-center justify-content-center me-3 ${getActivityIconBg(activity.type)}`}
                  style={{
                    width: '48px',
                    height: '48px',
                    fontSize: '18px',
                    zIndex: 1
                  }}
                >
                  <i className={`bi ${getActivityIcon(activity.type)}`}></i>
                </div>
                
                {/* Activity Content */}
                <div className="flex-grow-1 min-w-0">
                  <div className="d-flex align-items-start justify-content-between mb-2">
                    <div className="d-flex align-items-center flex-wrap gap-2">
                      {/* User Avatar */}
                      <div 
                        className="user-avatar d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                        style={{
                          width: '35px',
                          height: '35px',
                          backgroundColor: 'var(--bs-primary-bg-subtle)',
                          color: 'var(--bs-primary)',
                          fontSize: '12px',
                          fontWeight: '600'
                        }}
                      >
                        {getUserInitials(activity.user.name)}
                      </div>
                      
                      <div className="d-flex flex-column align-customize">
                        <span className="fw-lightbold fs-8">{activity.user.name}</span>
                        <span className={`badge bg-${getRoleColor(activity.user.role)}-subtle text-${getRoleColor(activity.user.role)} text-xs`}>
                          {activity.user.role}
                        </span>
                      </div>
                    </div>
                    
                    <span className="text-muted text-sm flex-shrink-0">
                      {formatTimeAgo(activity.timestamp)}
                    </span>
                  </div>
                  
                  {/* Activity Description */}
                  <p className=" text-xs mb-1 text-capitalize">
                    {activity.description}
                    {activity.metadata?.ticketId && (
                      <span className="fw-semibold text-primary"> #{activity.metadata.ticketId}</span>
                    )}
                    {activity.metadata?.assetId && (
                      <span className="fw-semibold text-success"> #{activity.metadata.assetId}</span>
                    )}
                    {activity.metadata?.projectId && (
                      <span className="fw-semibold text-info"> #{activity.metadata.projectId}</span>
                    )}
                  </p>
                  
                  {/* Additional Metadata */}
                  {activity.metadata?.title && (
                    <div className="bg-light text-xs rounded-2 px-3 py-2 mb-2">
                      <small className="text-muted">{activity.metadata.title}</small>
                    </div>
                  )}
                  
                  {activity.metadata?.assetType && (
                    <div className="d-flex align-items-center text-xs text-muted">
                      <i className="bi bi-tag me-1"></i>
                      <span>{activity.metadata.assetType}</span>
                    </div>
                  )}
                  
                  {activity.metadata?.startDate && activity.metadata?.endDate && (
                    <div className="d-flex align-items-center text-xs text-muted">
                      <i className="bi bi-calendar me-1"></i>
                      <span>
                        {new Date(activity.metadata.startDate).toLocaleDateString()} - {new Date(activity.metadata.endDate).toLocaleDateString()}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {displayActivities.length === 0 && (
          <div className="text-center py-5">
            <div className="mb-3">
              <i className="bi bi-activity display-4 text-muted"></i>
            </div>
            <div className="text-muted mb-2">No recent activity</div>
            <small className="text-muted">Team activity will appear here as it happens</small>
          </div>
        )}
        
        {/* Footer */}
        {displayActivities.length > 0 && (
          <div className="card-footer bg-transparent border-top-0 text-center">
            <Link 
              href="/dashboard/activity" 
              className="btn btn-link text-primary text-decoration-none p-0"
            >
              View all activity
              <i className="bi bi-arrow-right ms-1"></i>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
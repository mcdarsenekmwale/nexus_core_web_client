'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '../../lib/api-client';

interface Activity {
  id: string;
  type: 'status_changed' | 'assigned' | 'comment_added' | 'priority_changed' | 'created' | 'sla_updated';
  user: {
    id: string;
    name: string;
    avatar?: string;
    role: string;
  };
  description: string;
  timestamp: string;
  metadata?: {
    from?: string;
    to?: string;
    commentId?: string;
    priority?: string;
    slaStatus?: string;
  };
}

interface TicketActivityProps {
  ticketId: string;
}

export default function TicketActivity({ ticketId }: TicketActivityProps) {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'status' | 'assignment' | 'comments'>('all');

  useEffect(() => {
    fetchActivities();
  }, [ticketId]);

  const fetchActivities = async () => {
    try {
      setLoading(true);
      // In a real implementation, you'd fetch from the API
      // const data = await apiClient.get(`/tickets/${ticketId}/activity`);
      
      // Mock data for demonstration
      const mockActivities: Activity[] = [
        {
          id: '1',
          type: 'created',
          user: {
            id: 'user-123',
            name: 'Sarah Johnson',
            role: 'Employee'
          },
          description: 'created this ticket',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
          metadata: {}
        },
        {
          id: '2',
          type: 'assigned',
          user: {
            id: 'user-456',
            name: 'Mike Chen',
            role: 'IT Support'
          },
          description: 'assigned ticket to',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1.5).toISOString(),
          metadata: {
            to: 'Alex Taylor'
          }
        },
        {
          id: '3',
          type: 'status_changed',
          user: {
            id: 'user-456',
            name: 'Mike Chen',
            role: 'IT Support'
          },
          description: 'changed status from',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1).toISOString(),
          metadata: {
            from: 'Open',
            to: 'In Progress'
          }
        },
        {
          id: '4',
          type: 'comment_added',
          user: {
            id: 'user-789',
            name: 'Alex Taylor',
            role: 'Senior Support'
          },
          description: 'added a comment',
          timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
          metadata: {
            commentId: 'comment-123'
          }
        },
        {
          id: '5',
          type: 'priority_changed',
          user: {
            id: 'user-789',
            name: 'Alex Taylor',
            role: 'Senior Support'
          },
          description: 'changed priority from',
          timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
          metadata: {
            from: 'Medium',
            to: 'High'
          }
        },
        {
          id: '6',
          type: 'sla_updated',
          user: {
            id: 'system',
            name: 'System',
            role: 'Automated'
          },
          description: 'SLA status updated to',
          timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
          metadata: {
            slaStatus: 'At Risk'
          }
        }
      ];

      setActivities(mockActivities);
    } catch (error) {
      console.error('Failed to fetch activities:', error);
    } finally {
      setLoading(false);
    }
  };

  const getActivityIcon = (type: Activity['type']) => {
    const icons = {
      created: 'bi-plus-circle',
      status_changed: 'bi-arrow-repeat',
      assigned: 'bi-person-check',
      comment_added: 'bi-chat-dots',
      priority_changed: 'bi-flag',
      sla_updated: 'bi-clock'
    };
    return icons[type] || 'bi-activity';
  };

  const getActivityColor = (type: Activity['type']) => {
    const colors = {
      created: 'primary',
      status_changed: 'info',
      assigned: 'success',
      comment_added: 'warning',
      priority_changed: 'error',
      sla_updated: 'secondary'
    };
    return colors[type] || 'secondary';
  };

  const formatActivityDescription = (activity: Activity) => {
    const { description, metadata, user } = activity;
    
    switch (activity.type) {
      case 'status_changed':
        return (
          <>
            <strong>{user.name}</strong> changed status from{' '}
            <span className="badge badge-secondary">{metadata?.from}</span> to{' '}
            <span className="badge badge-primary">{metadata?.to}</span>
          </>
        );
      
      case 'assigned':
        return (
          <>
            <strong>{user.name}</strong> assigned ticket to{' '}
            <strong>{metadata?.to}</strong>
          </>
        );
      
      case 'priority_changed':
        return (
          <>
            <strong>{user.name}</strong> changed priority from{' '}
            <span className="badge badge-warning">{metadata?.from}</span> to{' '}
            <span className="badge badge-error">{metadata?.to}</span>
          </>
        );
      
      case 'sla_updated':
        return (
          <>
            <strong>System</strong> updated SLA status to{' '}
            <span className={`badge ${
              metadata?.slaStatus === 'Within SLA' ? 'badge-success' :
              metadata?.slaStatus === 'At Risk' ? 'badge-warning' : 'badge-error'
            }`}>
              {metadata?.slaStatus}
            </span>
          </>
        );
      
      case 'comment_added':
        return (
          <>
            <strong>{user.name}</strong> added a comment
          </>
        );
      
      default:
        return (
          <>
            <strong>{user.name}</strong> {description}
          </>
        );
    }
  };

  const filteredActivities = activities.filter(activity => {
    if (filter === 'all') return true;
    if (filter === 'status') return activity.type === 'status_changed';
    if (filter === 'assignment') return activity.type === 'assigned';
    if (filter === 'comments') return activity.type === 'comment_added';
    return true;
  });

  const activityStats = {
    total: activities.length,
    statusChanges: activities.filter(a => a.type === 'status_changed').length,
    assignments: activities.filter(a => a.type === 'assigned').length,
    comments: activities.filter(a => a.type === 'comment_added').length
  };

  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border text-primary mb-3" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <div className="text-muted">Loading activity...</div>
      </div>
    );
  }

  return (
    <div className="ticket-activity">
      {/* Activity Header with Stats */}
      <div className="modern-card mb-4">
        <div className="card-body">
          <div className="row text-center">
            <div className="col-3">
              <div className="stat-number text-primary">{activityStats.total}</div>
              <div className="stat-label">Total Activities</div>
            </div>
            <div className="col-3">
              <div className="stat-number text-info">{activityStats.statusChanges}</div>
              <div className="stat-label">Status Changes</div>
            </div>
            <div className="col-3">
              <div className="stat-number text-success">{activityStats.assignments}</div>
              <div className="stat-label">Assignments</div>
            </div>
            <div className="col-3">
              <div className="stat-number text-warning">{activityStats.comments}</div>
              <div className="stat-label">Comments</div>
            </div>
          </div>
        </div>
      </div>

      {/* Activity Filters */}
      <div className="modern-card mb-4">
        <div className="card-body">
          <h6 className="card-title mb-3">Filter Activities</h6>
          <div className="d-flex flex-wrap gap-2">
            <button
              className={`btn btn-sm ${filter === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setFilter('all')}
            >
              <i className="bi bi-grid me-1"></i>
              All Activities
            </button>
            <button
              className={`btn btn-sm ${filter === 'status' ? 'btn-info' : 'btn-outline-info'}`}
              onClick={() => setFilter('status')}
            >
              <i className="bi bi-arrow-repeat me-1"></i>
              Status Changes
            </button>
            <button
              className={`btn btn-sm ${filter === 'assignment' ? 'btn-success' : 'btn-outline-success'}`}
              onClick={() => setFilter('assignment')}
            >
              <i className="bi bi-person-check me-1"></i>
              Assignments
            </button>
            <button
              className={`btn btn-sm ${filter === 'comments' ? 'btn-warning' : 'btn-outline-warning'}`}
              onClick={() => setFilter('comments')}
            >
              <i className="bi bi-chat-dots me-1"></i>
              Comments
            </button>
          </div>
        </div>
      </div>

      {/* Activity Timeline */}
      <div className="modern-card">
        <div className="card-header">
          <h6 className="card-title mb-0">
            <i className="bi bi-clock-history me-2"></i>
            Activity Timeline
          </h6>
        </div>
        <div className="card-body">
          {filteredActivities.length === 0 ? (
            <div className="text-center py-4">
              <i className="bi bi-activity text-muted fs-1 mb-3"></i>
              <div className="text-muted">No activities found</div>
              <small className="text-muted">Try changing your filters</small>
            </div>
          ) : (
            <div className="activity-timeline">
              {filteredActivities.map((activity, index) => (
                <div key={activity.id} className="activity-item">
                  {/* Timeline connector */}
                  {index < filteredActivities.length - 1 && (
                    <div className="timeline-connector"></div>
                  )}

                  {/* Activity icon */}
                  <div className={`activity-icon bg-${getActivityColor(activity.type)}-soft`}>
                    <i className={`${getActivityIcon(activity.type)} text-${getActivityColor(activity.type)}`}></i>
                  </div>

                  {/* Activity content */}
                  <div className="activity-content">
                    <div className="activity-description">
                      {formatActivityDescription(activity)}
                    </div>
                    
                    <div className="activity-meta">
                      <div className="activity-time">
                        <i className="bi bi-clock me-1"></i>
                        {new Date(activity.timestamp).toLocaleString()}
                      </div>
                      
                      <div className="activity-user-role">
                        <span className="badge badge-secondary">
                          {activity.user.role}
                        </span>
                      </div>
                    </div>

                    {/* Additional context for specific activity types */}
                    {activity.type === 'comment_added' && (
                      <div className="activity-context">
                        <button className="btn btn-sm btn-outline-primary">
                          <i className="bi bi-eye me-1"></i>
                          View Comment
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Export Options */}
      <div className="modern-card mt-4">
        <div className="card-body text-center">
          <h6 className="card-title mb-3">Export Activity</h6>
          <div className="d-flex gap-2 justify-content-center">
            <button className="btn btn-outline-primary btn-sm">
              <i className="bi bi-file-earmark-pdf me-1"></i>
              Export as PDF
            </button>
            <button className="btn btn-outline-primary btn-sm">
              <i className="bi bi-file-earmark-spreadsheet me-1"></i>
              Export as CSV
            </button>
            <button className="btn btn-outline-primary btn-sm">
              <i className="bi bi-printer me-1"></i>
              Print Report
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
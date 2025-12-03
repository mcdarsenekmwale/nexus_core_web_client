'use client';

import { useState, useEffect } from 'react';
import { User, UserRole, UserStatus } from '../../../types/User';
import { useToast } from '../../../components/toasts/ToastContainer';

interface UserProfileOffCanvasProps {
  show: boolean;
  user: User | null;
  onClose: () => void;
  onEdit: () => void;
  onStatusChange?: (userId: string, newStatus: UserStatus) => void;
  onRoleChange?: (userId: string, newRole: UserRole) => void;
}

export default function UserProfileOffCanvas({ 
  show, 
  user, 
  onClose, 
  onEdit,
  onStatusChange,
  onRoleChange
}: UserProfileOffCanvasProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'activity' | 'tasks' | 'projects' | 'documents'>('overview');
  const [loading, setLoading] = useState(false);
  const [userMetrics, setUserMetrics] = useState<any>(null);
  const [recentActivity, setRecentActivity] = useState<any[]>([]);
  const [userTasks, setUserTasks] = useState<any[]>([]);
  const { showToast } = useToast();

  /**
   * Fetch user metrics and data
   */
  const fetchUserData = async () => {
    if (!user) return;

    try {
      setLoading(true);
      
      // Fetch user metrics
      const metricsResponse = await fetch(`/api/users/${user.id}/metrics`);
      if (metricsResponse.ok) {
        const metrics = await metricsResponse.json();
        setUserMetrics(metrics);
      }

      // Fetch recent activity
      const activityResponse = await fetch(`/api/users/${user.id}/activity?limit=5`);
      if (activityResponse.ok) {
        const activity = await activityResponse.json();
        setRecentActivity(activity);
      }

      // Fetch user tasks
      const tasksResponse = await fetch(`/api/users/${user.id}/tasks?limit=5`);
      if (tasksResponse.ok) {
        const tasks = await tasksResponse.json();
        setUserTasks(tasks);
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
      // Mock data for demo
      setUserMetrics({
        overallScore: user.performanceScore || 85,
        completionRate: Math.round(((user.completedTasks || 0) / (user.totalTasks || 1)) * 100),
        attendanceRate: user.attendanceRate || 95,
        avgTaskTime: 2.5,
        qualityScore: 88,
        peerRating: 4.2
      });
      
      setRecentActivity([
        { id: '1', type: 'task_create', description: 'Created new task: API Integration', createdAt: new Date('2024-01-28T14:30:00') },
        { id: '2', type: 'task_update', description: 'Updated task: Design Homepage Layout', createdAt: new Date('2024-01-28T10:15:00') },
        { id: '3', type: 'login', description: 'Logged in from Chrome on Windows', createdAt: new Date('2024-01-28T09:00:00') },
        { id: '4', type: 'comment', description: 'Commented on project: Mobile App', createdAt: new Date('2024-01-27T16:45:00') },
        { id: '5', type: 'file_upload', description: 'Uploaded document: API_Specification.pdf', createdAt: new Date('2024-01-27T11:20:00') }
      ]);
      
      setUserTasks([
        { id: '1', title: 'API Integration', status: 'in-progress', priority: 'high', dueDate: new Date('2024-02-20'), progress: 60 },
        { id: '2', title: 'Database Optimization', status: 'completed', priority: 'medium', dueDate: new Date('2024-02-10'), progress: 100 },
        { id: '3', title: 'User Testing', status: 'in-progress', priority: 'medium', dueDate: new Date('2024-02-25'), progress: 50 },
        { id: '4', title: 'Documentation Update', status: 'todo', priority: 'low', dueDate: new Date('2024-03-01'), progress: 0 },
        { id: '5', title: 'Bug Fixes', status: 'review', priority: 'high', dueDate: new Date('2024-02-05'), progress: 90 }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (show && user) {
      fetchUserData();
    }
  }, [show, user]);

  /**
   * Format date for display
   */
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  /**
   * Format time for display
   */
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  /**
   * Get status color
   */
  const getStatusColor = (status: UserStatus) => {
    switch (status) {
      case 'active': return 'success';
      case 'inactive': return 'secondary';
      case 'on-leave': return 'warning';
      case 'pending': return 'info';
      default: return 'secondary';
    }
  };

  /**
   * Get role color
   */
  const getRoleColor = (role: UserRole) => {
    switch (role) {
      case 'admin': return 'danger';
      case 'manager': return 'warning';
      case 'employee': return 'info';
      case 'contractor': return 'secondary';
      default: return 'secondary';
    }
  };

  /**
   * Get performance color
   */
  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'success';
    if (score >= 80) return 'info';
    if (score >= 70) return 'warning';
    return 'danger';
  };

  /**
   * Handle status change
   */
  const handleStatusChange = async (newStatus: UserStatus) => {
    if (!user || !onStatusChange) return;

    try {
      setLoading(true);
      await onStatusChange(user.id, newStatus);
      showToast({
        title: 'Status Updated',
        message: `User status changed to ${newStatus}`,
        type: 'success'
      });
    } catch (error) {
      console.error('Error updating status:', error);
      showToast({
        title: 'Error',
        message: 'Failed to update user status',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle role change
   */
  const handleRoleChange = async (newRole: UserRole) => {
    if (!user || !onRoleChange) return;

    try {
      setLoading(true);
      await onRoleChange(user.id, newRole);
      showToast({
        title: 'Role Updated',
        message: `User role changed to ${newRole}`,
        type: 'success'
      });
    } catch (error) {
      console.error('Error updating role:', error);
      showToast({
        title: 'Error',
        message: 'Failed to update user role',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * Send welcome email
   */
  const handleSendWelcomeEmail = async () => {
    if (!user) return;

    try {
      setLoading(true);
      const response = await fetch(`/api/users/${user.id}/welcome-email`, {
        method: 'POST'
      });

      if (response.ok) {
        showToast({
          title: 'Email Sent',
          message: 'Welcome email sent successfully',
          type: 'success'
        });
      } else {
        throw new Error('Failed to send welcome email');
      }
    } catch (error) {
      console.error('Error sending welcome email:', error);
      showToast({
        title: 'Error',
        message: 'Failed to send welcome email',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  /**
   * Reset password
   */
  const handleResetPassword = async () => {
    if (!user) return;

    if (!confirm('Are you sure you want to reset this user\'s password?')) return;

    try {
      setLoading(true);
      const response = await fetch(`/api/users/${user.id}/reset-password`, {
        method: 'POST'
      });

      if (response.ok) {
        showToast({
          title: 'Password Reset',
          message: 'Password reset email sent to user',
          type: 'success'
        });
      } else {
        throw new Error('Failed to reset password');
      }
    } catch (error) {
      console.error('Error resetting password:', error);
      showToast({
        title: 'Error',
        message: 'Failed to reset password',
        type: 'error'
      });
    } finally {
      setLoading(false);
    }
  };

  if (!user) return null;

  return (
    <div 
      className={`offcanvas offcanvas-end ${show ? 'show' : ''}`} 
      style={{ visibility: show ? 'visible' : 'hidden' }}
      tabIndex={-1}
      id="userProfileOffcanvas"
    >
      <div className="offcanvas-header border-bottom">
        <div className="d-flex align-items-center gap-3">
          <div 
            className="user-avatar d-flex align-items-center justify-content-center"
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '6px',
              backgroundColor: 'var(--action-primary)',
              color: 'white',
              fontSize: '1rem',
              fontWeight: '600'
            }}
          >
            {user.avatar || `${user.firstName[0]}${user.lastName[0]}`}
          </div>
          <div>
            <h5 className="offcanvas-title text-body mb-0">
              {user.firstName} {user.lastName}
            </h5>
            <p className="text-muted mb-0 text-xs">{user.email}</p>
          </div>
        </div>
        <button
          type="button"
          className="btn-close"
          onClick={onClose}
          disabled={loading}
        ></button>
      </div>

      <div className="offcanvas-body p-0">
        {/* Loading State */}
        {loading ? (
          <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
            <div className="text-center">
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <div className="text-muted text-xs">Loading user data...</div>
            </div>
          </div>
        ) : (
          <>
            {/* User Info Card */}
            <div className="modern-card m-3">
              <div className="card-body p-3">
                <div className="row">
                  <div className="col-md-8">
                    <div className="mb-3">
                      <h6 className="text-body mb-2">User Information</h6>
                      <div className="row g-2">
                        <div className="col-6">
                          <div className="text-muted text-xs">Role</div>
                          <div className="d-flex align-items-center gap-2">
                            <span className={`badge bg-${getRoleColor(user.role)}-subtle text-${getRoleColor(user.role)} text-xs`}>
                              {user.role}
                            </span>
                            {onRoleChange && (
                              <div className="dropdown">
                                <button
                                  className="btn btn-link p-0 text-muted"
                                  type="button"
                                  data-bs-toggle="dropdown"
                                  disabled={loading}
                                >
                                  <i className="bi bi-pencil-square" style={{fontSize: '0.75rem'}}></i>
                                </button>
                                <ul className="dropdown-menu">
                                  <li>
                                    <button
                                      className="dropdown-item text-xs"
                                      onClick={() => handleRoleChange('employee')}
                                    >
                                      Set as Employee
                                    </button>
                                  </li>
                                  <li>
                                    <button
                                      className="dropdown-item text-xs"
                                      onClick={() => handleRoleChange('manager')}
                                    >
                                      Set as Manager
                                    </button>
                                  </li>
                                  <li>
                                    <button
                                      className="dropdown-item text-xs"
                                      onClick={() => handleRoleChange('admin')}
                                    >
                                      Set as Admin
                                    </button>
                                  </li>
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="text-muted text-xs">Status</div>
                          <div className="d-flex align-items-center gap-2">
                            <span className={`badge bg-${getStatusColor(user.status)}-subtle text-${getStatusColor(user.status)} text-xs`}>
                              {user.status.replace('-', ' ')}
                            </span>
                            {onStatusChange && (
                              <div className="dropdown">
                                <button
                                  className="btn btn-link p-0 text-muted"
                                  type="button"
                                  data-bs-toggle="dropdown"
                                  disabled={loading}
                                >
                                  <i className="bi bi-pencil-square" style={{fontSize: '0.75rem'}}></i>
                                </button>
                                <ul className="dropdown-menu">
                                  <li>
                                    <button
                                      className="dropdown-item text-xs"
                                      onClick={() => handleStatusChange('active')}
                                    >
                                      Set Active
                                    </button>
                                  </li>
                                  <li>
                                    <button
                                      className="dropdown-item text-xs"
                                      onClick={() => handleStatusChange('inactive')}
                                    >
                                      Set Inactive
                                    </button>
                                  </li>
                                  <li>
                                    <button
                                      className="dropdown-item text-xs"
                                      onClick={() => handleStatusChange('on-leave')}
                                    >
                                      Set On Leave
                                    </button>
                                  </li>
                                </ul>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="col-6">
                          <div className="text-muted text-xs">Department</div>
                          <div className="text-body text-xs">{user.departmentId || 'Not assigned'}</div>
                        </div>
                        <div className="col-6">
                          <div className="text-muted text-xs">Job Title</div>
                          <div className="text-body text-xs">{user.jobTitle || 'Not specified'}</div>
                        </div>
                        <div className="col-6">
                          <div className="text-muted text-xs">Join Date</div>
                          <div className="text-body text-xs">{formatDate(user.joinDate)}</div>
                        </div>
                        <div className="col-6">
                          <div className="text-muted text-xs">Last Active</div>
                          <div className="text-body text-xs">
                            {user.lastActive ? formatDate(user.lastActive) : 'Never'}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="col-md-4">
                    <div className="border-start ps-3">
                      <h6 className="text-body mb-2">Contact</h6>
                      <div className="mb-2">
                        <div className="text-muted text-xs">Email</div>
                        <div className="text-body text-xs">{user.email}</div>
                      </div>
                      {user.phone && (
                        <div className="mb-2">
                          <div className="text-muted text-xs">Phone</div>
                          <div className="text-body text-xs">{user.phone}</div>
                        </div>
                      )}
                      <div className="d-flex gap-2 mt-3">
                        <button
                          className="btn btn-outline-primary btn-sm"
                          onClick={onEdit}
                          disabled={loading}
                        >
                          <i className="bi bi-pencil me-1"></i>
                          Edit
                        </button>
                        <button
                          className="btn btn-outline-info btn-sm"
                          onClick={handleSendWelcomeEmail}
                          disabled={loading}
                        >
                          <i className="bi bi-envelope me-1"></i>
                          Welcome Email
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Skills */}
                {user.skills && user.skills.length > 0 && (
                  <div className="mt-3 pt-3 border-top">
                    <h6 className="text-body mb-2">Skills</h6>
                    <div className="d-flex flex-wrap gap-1">
                      {user.skills.map((skill, index) => (
                        <span key={index} className="badge bg-light text-body text-xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="px-3">
              <ul className="nav nav-pills nav-fill">
                <li className="nav-item">
                  <button
                    className={`nav-link text-xs ${activeTab === 'overview' ? 'active' : 'not-active'}`}
                    onClick={() => setActiveTab('overview')}
                  >
                    <i className="bi bi-speedometer2 me-1"></i>
                    Overview
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link text-xs ${activeTab === 'activity' ? 'active' : 'not-active'}`}
                    onClick={() => setActiveTab('activity')}
                  >
                    <i className="bi bi-clock-history me-1"></i>
                    Activity
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link text-xs ${activeTab === 'tasks' ? 'active' : 'not-active'}`}
                    onClick={() => setActiveTab('tasks')}
                  >
                    <i className="bi bi-list-task me-1"></i>
                    Tasks
                  </button>
                </li>
                <li className="nav-item">
                  <button
                    className={`nav-link text-xs ${activeTab === 'projects' ? 'active' : 'not-active'}`}
                    onClick={() => setActiveTab('projects')}
                  >
                    <i className="bi bi-briefcase me-1"></i>
                    Projects
                  </button>
                </li>
              </ul>
            </div>

            {/* Tab Content */}
            <div className="p-3">
              {/* Overview Tab */}
              {activeTab === 'overview' && userMetrics && (
                <div className="overview-tab">
                  <div className="row g-3">
                    {/* Performance Metrics */}
                    <div className="col-12">
                      <h6 className="text-body mb-2">Performance Metrics</h6>
                      <div className="row g-2">
                        <div className="col-md-4">
                          <div className="modern-card">
                            <div className="card-body p-3">
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <div className="text-muted text-xs">Overall Score</div>
                                <div className={`text-${getPerformanceColor(userMetrics.overallScore)} fw-semibold`}>
                                  {userMetrics.overallScore}%
                                </div>
                              </div>
                              <div className="progress" style={{ height: '6px' }}>
                                <div 
                                  className={`progress-bar bg-${getPerformanceColor(userMetrics.overallScore)}`}
                                  style={{ width: `${userMetrics.overallScore}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="modern-card">
                            <div className="card-body p-3">
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <div className="text-muted text-xs">Task Completion</div>
                                <div className="text-success fw-semibold">
                                  {userMetrics.completionRate}%
                                </div>
                              </div>
                              <div className="progress" style={{ height: '6px' }}>
                                <div 
                                  className="progress-bar bg-success"
                                  style={{ width: `${userMetrics.completionRate}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4">
                          <div className="modern-card">
                            <div className="card-body p-3">
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <div className="text-muted text-xs">Attendance Rate</div>
                                <div className="text-info fw-semibold">
                                  {userMetrics.attendanceRate}%
                                </div>
                              </div>
                              <div className="progress" style={{ height: '6px' }}>
                                <div 
                                  className="progress-bar bg-info"
                                  style={{ width: `${userMetrics.attendanceRate}%` }}
                                ></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Task Stats */}
                    <div className="col-12">
                      <div className="modern-card">
                        <div className="card-body p-3">
                          <h6 className="text-body mb-3">Task Statistics</h6>
                          <div className="row text-center">
                            <div className="col">
                              <div className="h4 text-body mb-1">{user.totalTasks || 0}</div>
                              <div className="text-muted text-xs">Total Tasks</div>
                            </div>
                            <div className="col">
                              <div className="h4 text-success mb-1">{user.completedTasks || 0}</div>
                              <div className="text-muted text-xs">Completed</div>
                            </div>
                            <div className="col">
                              <div className="h4 text-primary mb-1">{userTasks.filter(t => t.status === 'in-progress').length}</div>
                              <div className="text-muted text-xs">In Progress</div>
                            </div>
                            <div className="col">
                              <div className="h4 text-warning mb-1">{userTasks.filter(t => t.status === 'todo').length}</div>
                              <div className="text-muted text-xs">Pending</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Additional Metrics */}
                    <div className="col-12">
                      <div className="modern-card">
                        <div className="card-body p-3">
                          <h6 className="text-body mb-3">Additional Metrics</h6>
                          <div className="row g-2">
                            <div className="col-md-6">
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <div className="text-muted text-xs">Average Task Time</div>
                                <div className="text-body text-xs">{userMetrics.avgTaskTime || 0}h</div>
                              </div>
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <div className="text-muted text-xs">Quality Score</div>
                                <div className="text-body text-xs">{userMetrics.qualityScore || 0}%</div>
                              </div>
                            </div>
                            <div className="col-md-6">
                              <div className="d-flex justify-content-between align-items-center mb-2">
                                <div className="text-muted text-xs">Peer Rating</div>
                                <div className="text-body text-xs">{userMetrics.peerRating || 0}/5</div>
                              </div>
                              <div className="d-flex justify-content-between align-items-center">
                                <div className="text-muted text-xs">On Time Delivery</div>
                                <div className="text-body text-xs">92%</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Activity Tab */}
              {activeTab === 'activity' && (
                <div className="activity-tab">
                  <div className="modern-card">
                    <div className="card-body p-3">
                      <h6 className="text-body mb-3">Recent Activity</h6>
                      {recentActivity.length === 0 ? (
                        <div className="text-center py-3">
                          <i className="bi bi-clock-history text-muted mb-2" style={{fontSize: '2rem'}}></i>
                          <p className="text-muted text-xs mb-0">No recent activity</p>
                        </div>
                      ) : (
                        <div className="timeline">
                          {recentActivity.map((activity, index) => (
                            <div key={activity.id} className="timeline-item">
                              <div className="d-flex">
                                <div className="timeline-icon me-3">
                                  <i className={`bi bi-${
                                    activity.type === 'login' ? 'box-arrow-in-right' :
                                    activity.type === 'task_create' ? 'plus-circle' :
                                    activity.type === 'task_update' ? 'arrow-clockwise' :
                                    activity.type === 'comment' ? 'chat-left' : 'upload'
                                  } text-primary`}></i>
                                </div>
                                <div className="flex-grow-1">
                                  <div className="text-body text-sm mb-1">{activity.description}</div>
                                  <div className="text-muted text-xs">
                                    {formatDate(activity.createdAt)} at {formatTime(activity.createdAt)}
                                  </div>
                                </div>
                              </div>
                              {index < recentActivity.length - 1 && (
                                <div className="timeline-connector ms-2"></div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Tasks Tab */}
              {activeTab === 'tasks' && (
                <div className="tasks-tab">
                  <div className="modern-card">
                    <div className="card-body p-3">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <h6 className="text-body mb-0">Recent Tasks</h6>
                        <button className="btn btn-link text-primary text-xs p-0">
                          View All
                        </button>
                      </div>
                      {userTasks.length === 0 ? (
                        <div className="text-center py-3">
                          <i className="bi bi-list-task text-muted mb-2" style={{fontSize: '2rem'}}></i>
                          <p className="text-muted text-xs mb-0">No tasks assigned</p>
                        </div>
                      ) : (
                        <div className="tasks-list">
                          {userTasks.map((task) => (
                            <div key={task.id} className="task-item d-flex justify-content-between align-items-center py-2 border-bottom">
                              <div>
                                <div className="text-body text-sm mb-1">{task.title}</div>
                                <div className="d-flex align-items-center gap-2">
                                  <span className={`badge ${
                                    task.status === 'completed' ? 'bg-success-subtle text-success' :
                                    task.status === 'in-progress' ? 'bg-primary-subtle text-primary' :
                                    task.status === 'review' ? 'bg-warning-subtle text-warning' :
                                    'bg-secondary-subtle text-secondary'
                                  } text-xs`}>
                                    {task.status}
                                  </span>
                                  <span className={`badge ${
                                    task.priority === 'high' ? 'bg-danger-subtle text-danger' :
                                    task.priority === 'medium' ? 'bg-warning-subtle text-warning' :
                                    'bg-info-subtle text-info'
                                  } text-xs`}>
                                    {task.priority}
                                  </span>
                                </div>
                              </div>
                              <div className="text-end">
                                <div className="text-muted text-xs mb-1">
                                  Due: {formatDate(task.dueDate)}
                                </div>
                                <div className="progress" style={{width: '60px', height: '3px'}}>
                                  <div 
                                    className="progress-bar bg-primary"
                                    style={{ width: `${task.progress}%` }}
                                  ></div>
                                </div>
                                <div className="text-muted text-xs">{task.progress}%</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Projects Tab */}
              {activeTab === 'projects' && (
                <div className="projects-tab">
                  <div className="modern-card">
                    <div className="card-body p-3">
                      <h6 className="text-body mb-3">Assigned Projects</h6>
                      {(!user.projects || user.projects.length === 0) ? (
                        <div className="text-center py-3">
                          <i className="bi bi-briefcase text-muted mb-2" style={{fontSize: '2rem'}}></i>
                          <p className="text-muted text-xs mb-0">No projects assigned</p>
                        </div>
                      ) : (
                        <div className="projects-grid">
                          {user.projects.map((project, index) => (
                            <div key={index} className="project-item modern-card mb-2">
                              <div className="card-body p-3">
                                <div className="d-flex justify-content-between align-items-center">
                                  <div>
                                    <div className="text-body text-sm mb-1">{project}</div>
                                    <div className="text-muted text-xs">
                                      <i className="bi bi-calendar me-1"></i>
                                      Started: {formatDate(new Date())}
                                    </div>
                                  </div>
                                  <div className="text-end">
                                    <div className="text-muted text-xs mb-1">Progress</div>
                                    <div className="progress" style={{width: '60px', height: '3px'}}>
                                      <div 
                                        className="progress-bar bg-success"
                                        style={{ width: `${Math.floor(Math.random() * 100)}%` }}
                                      ></div>
                                    </div>
                                    <div className="text-muted text-xs">Active</div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* Footer Actions */}
      <div className="offcanvas-footer border-top p-3">
        <div className="d-flex justify-content-between">
          <button
            className="btn btn-outline-danger btn-sm"
            onClick={handleResetPassword}
            disabled={loading}
          >
            <i className="bi bi-key me-1"></i>
            Reset Password
          </button>
          <div className="d-flex gap-2">
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={onClose}
              disabled={loading}
            >
              Close
            </button>
            <button
              className="btn btn-primary btn-sm"
              onClick={onEdit}
              disabled={loading}
            >
              <i className="bi bi-pencil me-1"></i>
              Edit Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
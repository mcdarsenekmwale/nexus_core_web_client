'use client';

import { useState } from 'react';
import { Project, ProjectStatus } from '../../types/Project';

interface ProjectOverviewProps {
  project: Project;
  onStatusChange: (newStatus: ProjectStatus) => void;
  onProgressUpdate: (newProgress: number) => void;
  editing: boolean;
  onUpdate: () => void;
}

export default function ProjectOverview({ 
  project, 
  onStatusChange, 
  onProgressUpdate, 
  editing,
  onUpdate 
}: ProjectOverviewProps) {
  const [progress, setProgress] = useState(project.progress);

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case 'planning': return 'secondary';
      case 'in-progress': return 'primary';
      case 'on-hold': return 'warning';
      case 'completed': return 'success';
      case 'cancelled': return 'danger';
      default: return 'secondary';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'danger';
      case 'high': return 'warning';
      case 'medium': return 'info';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const budgetUtilization = project.budget ? (project.spent || 0) / project.budget * 100 : 0;
  const isOverdue = project.endDate && new Date(project.endDate) < new Date() && project.status !== 'completed';

  const handleProgressChange = (newProgress: number) => {
    setProgress(newProgress);
    onProgressUpdate(newProgress);
  };

  return (
    <div className="project-overview">
      <div className="row g-3">
        {/* Main Project Info */}
        <div className="col-lg-8">
          <div className="modern-card">
            <div className="card-header">
              <h5 className="card-title mb-0 text-body">Project Information</h5>
            </div>
            <div className="card-body">
              {editing ? (
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label text-body">Project Name</label>
                    <input
                      type="text"
                      className="form-control"
                      defaultValue={project.name}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label text-body">Description</label>
                    <textarea
                      className="form-control"
                      rows={4}
                      defaultValue={project.description}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-body">Status</label>
                    <select
                      className="form-select"
                      defaultValue={project.status}
                      onChange={(e) => onStatusChange(e.target.value as ProjectStatus)}
                    >
                      <option value="planning">Planning</option>
                      <option value="in-progress">In Progress</option>
                      <option value="on-hold">On Hold</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-body">Progress</label>
                    <div className="d-flex align-items-center gap-3">
                      <input
                        type="range"
                        className="form-range flex-grow-1"
                        min="0"
                        max="100"
                        value={progress}
                        onChange={(e) => handleProgressChange(parseInt(e.target.value))}
                      />
                      <span className="text-body fw-semibold">{progress}%</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="row g-3">
                  <div className="col-12">
                    <h4 className="text-body mb-2">{project.name}</h4>
                    <p className="text-muted mb-3">{project.description}</p>
                  </div>
                  <div className="col-md-6">
                    <div className="d-flex align-items-center gap-3 mb-3">
                      <span className={`badge bg-${getStatusColor(project.status)}-subtle text-${getStatusColor(project.status)}`}>
                        {project.status.replace('-', ' ')}
                      </span>
                      <span className={`badge bg-${getPriorityColor(project.priority)}-subtle text-${getPriorityColor(project.priority)}`}>
                        {project.priority} Priority
                      </span>
                    </div>
                  </div>
                  <div className="col-md-6 text-end">
                    <div className="progress mb-2" style={{ height: '8px' }}>
                      <div 
                        className={`progress-bar bg-${project.progress === 100 ? 'success' : 'primary'}`}
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                    <span className="text-body fw-semibold">{project.progress}% Complete</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Key Metrics */}
          <div className="row g-3 mt-3">
            <div className="col-md-4">
              <div className="modern-card text-center">
                <div className="card-body p-3">
                  <i className="bi bi-list-check text-primary mb-2" style={{fontSize: '1.5rem'}}></i>
                  <div className="h4 mb-1 text-body">{project.taskStats?.total || 0}</div>
                  <div className="text-muted text-xs">Total Tasks</div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="modern-card text-center">
                <div className="card-body p-3">
                  <i className="bi bi-people text-info mb-2" style={{fontSize: '1.5rem'}}></i>
                  <div className="h4 mb-1 text-body">{project.teamMembers.length}</div>
                  <div className="text-muted text-xs">Team Members</div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="modern-card text-center">
                <div className="card-body p-3">
                  <i className="bi bi-calendar text-warning mb-2" style={{fontSize: '1.5rem'}}></i>
                  <div className="h4 mb-1 text-body">
                    {project.startDate && project.endDate ? 
                      Math.ceil((new Date(project.endDate).getTime() - new Date(project.startDate).getTime()) / (1000 * 3600 * 24)) : 0
                    }
                  </div>
                  <div className="text-muted text-xs">Days Duration</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar - Quick Stats */}
        <div className="col-lg-4">
          <div className="modern-card">
            <div className="card-header">
              <h6 className="card-title mb-0 text-body">Quick Stats</h6>
            </div>
            <div className="card-body">
              {/* Budget */}
              {project.budget && (
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="text-muted text-xs">Budget</span>
                    <span className="text-body text-xs fw-semibold">
                      {formatCurrency(project.spent || 0)} / {formatCurrency(project.budget)}
                    </span>
                  </div>
                  <div className="progress" style={{ height: '6px' }}>
                    <div 
                      className={`progress-bar bg-${budgetUtilization > 90 ? 'danger' : budgetUtilization > 75 ? 'warning' : 'info'}`}
                      style={{ width: `${budgetUtilization}%` }}
                    ></div>
                  </div>
                  <div className="d-flex justify-content-between mt-1">
                    <small className="text-muted text-xs">{budgetUtilization.toFixed(1)}% utilized</small>
                    <small className="text-muted text-xs">
                      {formatCurrency(project.budget - (project.spent || 0))} remaining
                    </small>
                  </div>
                </div>
              )}

              {/* Timeline */}
              <div className="mb-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="text-muted text-xs">Timeline</span>
                  {isOverdue && (
                    <span className="badge bg-danger-subtle text-danger text-xs">Overdue</span>
                  )}
                </div>
                <div className="timeline-info">
                  <div className="d-flex justify-content-between mb-1">
                    <small className="text-muted text-xs">Start</small>
                    <small className="text-body text-xs">
                      {project.startDate ? new Date(project.startDate).toLocaleDateString() : 'Not set'}
                    </small>
                  </div>
                  <div className="d-flex justify-content-between">
                    <small className="text-muted text-xs">End</small>
                    <small className="text-body text-xs">
                      {project.endDate ? new Date(project.endDate).toLocaleDateString() : 'Not set'}
                    </small>
                  </div>
                </div>
              </div>

              {/* Task Distribution */}
              {project.taskStats && (
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="text-muted text-xs">Task Distribution</span>
                  </div>
                  <div className="task-distribution">
                    <div className="d-flex justify-content-between mb-1">
                      <small className="text-success text-xs">Completed</small>
                      <small className="text-body text-xs">{project.taskStats.completed}</small>
                    </div>
                    <div className="d-flex justify-content-between mb-1">
                      <small className="text-primary text-xs">In Progress</small>
                      <small className="text-body text-xs">{project.taskStats.inProgress}</small>
                    </div>
                    <div className="d-flex justify-content-between">
                      <small className="text-secondary text-xs">To Do</small>
                      <small className="text-body text-xs">{project.taskStats.todo}</small>
                    </div>
                  </div>
                </div>
              )}

              {/* Recent Activity */}
              <div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="text-muted text-xs">Recent Activity</span>
                </div>
                <div className="activity-list">
                  <div className="activity-item d-flex align-items-center mb-2">
                    <div className="activity-icon bg-primary-subtle text-primary rounded-circle me-2 d-flex align-items-center justify-content-center">
                      <i className="bi bi-pencil" style={{fontSize: '0.75rem'}}></i>
                    </div>
                    <div className="flex-grow-1">
                      <div className="text-body text-xs">Project updated</div>
                      <small className="text-muted text-xs">2 hours ago</small>
                    </div>
                  </div>
                  <div className="activity-item d-flex align-items-center mb-2">
                    <div className="activity-icon bg-success-subtle text-success rounded-circle me-2 d-flex align-items-center justify-content-center">
                      <i className="bi bi-check-circle" style={{fontSize: '0.75rem'}}></i>
                    </div>
                    <div className="flex-grow-1">
                      <div className="text-body text-xs">3 tasks completed</div>
                      <small className="text-muted text-xs">Yesterday</small>
                    </div>
                  </div>
                  <div className="activity-item d-flex align-items-center">
                    <div className="activity-icon bg-info-subtle text-info rounded-circle me-2 d-flex align-items-center justify-content-center">
                      <i className="bi bi-person-plus" style={{fontSize: '0.75rem'}}></i>
                    </div>
                    <div className="flex-grow-1">
                      <div className="text-body text-xs">Team member added</div>
                      <small className="text-muted text-xs">2 days ago</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
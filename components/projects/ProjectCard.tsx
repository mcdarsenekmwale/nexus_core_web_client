'use client';

import { Project, ProjectStatus } from '../../types/Project';
import { useRouter } from 'next/navigation';

interface ProjectCardProps {
  project: Project;
  onStatusChange: (projectId: string, newStatus: ProjectStatus) => void;
  onEdit: (project: Project) => void;
  onDelete: (projectId: string) => void;
}

export default function ProjectCard({ project, onStatusChange, onEdit, onDelete }: ProjectCardProps) {
  const router = useRouter();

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

  const getStatusIcon = (status: ProjectStatus) => {
    switch (status) {
      case 'planning': return 'bi-clipboard';
      case 'in-progress': return 'bi-arrow-clockwise';
      case 'on-hold': return 'bi-pause-circle';
      case 'completed': return 'bi-check-circle';
      case 'cancelled': return 'bi-x-circle';
      default: return 'bi-clipboard';
    }
  };

  const isOverdue = project.endDate && new Date(project.endDate) < new Date() && project.status !== 'completed';

  const handleViewDetails = () => {
    router.push(`/projects/${project.id}`);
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

  return (
    <div className={`project-card modern-card ${isOverdue ? 'border-danger' : ''}`}>
      <div className="card-body p-3">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div className="flex-grow-1">
            <h6 className="card-title text-body mb-1 text-sm">{project.name}</h6>
            <div className="d-flex align-items-center gap-2 mb-2">
              <span className={`badge bg-${getStatusColor(project.status)}-subtle text-${getStatusColor(project.status)} text-xs`}>
                <i className={`${getStatusIcon(project.status)} me-1`}></i>
                {project.status.replace('-', ' ')}
              </span>
              <span className={`badge bg-${getPriorityColor(project.priority)}-subtle text-${getPriorityColor(project.priority)} text-xs`}>
                {project.priority}
              </span>
            </div>
          </div>
          <div className="dropdown">
            <button 
              className="btn btn-sm btn-link text-muted p-0"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="bi bi-three-dots-vertical"></i>
            </button>
            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <button 
                  className="dropdown-item text-xs"
                  onClick={() => onEdit(project)}
                >
                  <i className="bi bi-pencil me-2"></i>
                  Edit
                </button>
              </li>
              <li>
                <button 
                  className="dropdown-item text-xs"
                  onClick={handleViewDetails}
                >
                  <i className="bi bi-eye me-2"></i>
                  View Details
                </button>
              </li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <button 
                  className="dropdown-item text-xs text-danger"
                  onClick={() => onDelete(project.id)}
                >
                  <i className="bi bi-trash me-2"></i>
                  Delete
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Description */}
        {project.description && (
          <p className="text-muted text-xs mb-3 line-clamp-2">{project.description}</p>
        )}

        {/* Tags */}
        {project.tags && project.tags.length > 0 && (
          <div className="mb-3">
            {project.tags.map((tag, index) => (
              <span key={index} className="badge bg-light text-body text-xs me-1 mb-1">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Progress */}
        <div className="mb-3">
          <div className="d-flex justify-content-between align-items-center mb-1">
            <span className="text-muted text-xs">Progress</span>
            <span className="text-body text-xs fw-semibold">{project.progress}%</span>
          </div>
          <div className="progress" style={{ height: '6px' }}>
            <div 
              className={`progress-bar bg-${project.progress === 100 ? 'success' : 'primary'}`}
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
        </div>

        {/* Task Stats */}
        {project.taskStats && (
          <div className="mb-3">
            <div className="d-flex justify-content-between text-xs">
              <span className="text-muted">Tasks:</span>
              <div className="d-flex gap-2">
                <span className="text-success">{project.taskStats.completed}C</span>
                <span className="text-primary">{project.taskStats.inProgress}I</span>
                <span className="text-secondary">{project.taskStats.todo}T</span>
                <span className="text-body fw-semibold">{project.taskStats.total} Total</span>
              </div>
            </div>
          </div>
        )}

        {/* Budget */}
        {project.budget && (
          <div className="mb-3">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="text-muted text-xs">Budget</span>
              <span className="text-body text-xs fw-semibold">
                {formatCurrency(project.spent || 0)} / {formatCurrency(project.budget)}
              </span>
            </div>
            <div className="progress" style={{ height: '4px' }}>
              <div 
                className={`progress-bar bg-${budgetUtilization > 90 ? 'danger' : budgetUtilization > 75 ? 'warning' : 'info'}`}
                style={{ width: `${budgetUtilization}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="d-flex justify-content-between align-items-center pt-2 border-top">
          <div className="d-flex align-items-center">
            {/* Team Members */}
            <div className="d-flex align-items-center">
              {project.teamMembers.slice(0, 3).map((member, index) => (
                <div 
                  key={member.id}
                  className="avatar-sm rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-1"
                  style={{ 
                    width: '24px', 
                    height: '24px', 
                    fontSize: '10px',
                    marginLeft: index > 0 ? '-8px' : '0',
                    border: '2px solid var(--card)',
                    zIndex: 3 - index
                  }}
                  title={member.name}
                >
                  {member.name.split(' ').map(n => n[0]).join('')}
                </div>
              ))}
              {project.teamMembers.length > 3 && (
                <div 
                  className="avatar-sm rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center me-1"
                  style={{ 
                    width: '24px', 
                    height: '24px', 
                    fontSize: '10px',
                    marginLeft: '-8px',
                    border: '2px solid var(--card)'
                  }}
                  title={`${project.teamMembers.length - 3} more members`}
                >
                  +{project.teamMembers.length - 3}
                </div>
              )}
            </div>
          </div>

          {/* Dates */}
          <div className="text-end">
            <div className="text-muted text-xs">
              {project.startDate && new Date(project.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              {project.endDate && ` - ${new Date(project.endDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
            </div>
            {isOverdue && (
              <div className="text-danger text-xs">
                <i className="bi bi-exclamation-triangle me-1"></i>
                Overdue
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="d-flex gap-2 mt-3 pt-2 border-top">
          <button
            className="btn btn-outline-primary btn-sm flex-fill text-xs"
            onClick={handleViewDetails}
          >
            <i className="bi bi-eye me-1"></i>
            View
          </button>
          <button
            className="btn btn-outline-secondary btn-sm flex-fill text-xs"
            onClick={() => onEdit(project)}
          >
            <i className="bi bi-pencil me-1"></i>
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
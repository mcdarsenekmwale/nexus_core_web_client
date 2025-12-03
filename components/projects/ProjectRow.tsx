'use client';

import { Project, ProjectStatus } from '../../types/Project';
import { useRouter } from 'next/navigation';

interface ProjectRowProps {
  project: Project;
  isSelected: boolean;
  onSelect: (projectId: string) => void;
  onStatusChange: (projectId: string, newStatus: ProjectStatus) => void;
  onEdit: (project: Project) => void;
  onDelete: (projectId: string) => void;
}

export default function ProjectRow({ 
  project, 
  isSelected, 
  onSelect, 
  onStatusChange, 
  onEdit, 
  onDelete 
}: ProjectRowProps) {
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

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const budgetUtilization = project.budget ? (project.spent || 0) / project.budget * 100 : 0;

  return (
    <tr className={`cursor-pointer ${isOverdue ? 'table-secondary' : ''} ${isSelected ? 'table-active' : ''}`}>
      {/* Checkbox */}
      <td className="ps-3">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            checked={isSelected}
            onChange={() => onSelect(project.id)}
          />
        </div>
      </td>

      {/* Project Details */}
      <td>
        <div className="d-flex flex-column">
          <div className="d-flex align-items-center gap-2 mb-1">
            <h6 className="text-body text-sm mb-0">{project.name}</h6>
            {project.tags && project.tags.slice(0, 2).map((tag, index) => (
              <span key={index} className="badge bg-light text-body text-xs">
                #{tag}
              </span>
            ))}
            {project.tags && project.tags.length > 2 && (
              <span className="badge bg-light text-body text-xs">
                +{project.tags.length - 2}
              </span>
            )}
          </div>
          {project.description && (
            <p className="text-muted text-xs mb-0 line-clamp-1">
              {project.description}
            </p>
          )}
          <div className="d-flex align-items-center gap-2 mt-1">
            <span className="text-muted text-xs">
              <i className="bi bi-person me-1"></i>
              {project.managerName}
            </span>
          </div>
        </div>
      </td>

      {/* Status */}
      <td className="text-center">
        <div className="dropdown">
          <button
            className={`btn btn-sm bg-${getStatusColor(project.status)}-subtle text-${getStatusColor(project.status)} border-0 text-xs`}
            type="button"
            data-bs-toggle="dropdown"
          >
            <i className={`${getStatusIcon(project.status)} me-1`}></i>
            {project.status.replace('-', ' ')}
          </button>
          <ul className="dropdown-menu custom-dropdown-menu  dropdown-menu-end">
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onStatusChange(project.id, 'planning')}
              >
                <i className="bi bi-clipboard me-2"></i>
                Planning
              </button>
            </li>
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onStatusChange(project.id, 'in-progress')}
              >
                <i className="bi bi-arrow-clockwise me-2"></i>
                In Progress
              </button>
            </li>
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onStatusChange(project.id, 'on-hold')}
              >
                <i className="bi bi-pause-circle me-2"></i>
                On Hold
              </button>
            </li>
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onStatusChange(project.id, 'completed')}
              >
                <i className="bi bi-check-circle me-2"></i>
                Completed
              </button>
            </li>
          </ul>
        </div>
      </td>

      {/* Priority */}
      <td className="text-center">
        <span className={`badge bg-${getPriorityColor(project.priority)}-subtle text-${getPriorityColor(project.priority)} text-xs`}>
          {project.priority}
        </span>
      </td>

      {/* Progress */}
      <td className="text-center">
        <div className="d-flex flex-column align-items-center">
          <div className="progress mb-1" style={{width: '80px', height: '6px'}}>
            <div 
              className={`progress-bar bg-${project.progress === 100 ? 'success' : 'primary'}`}
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
          <span className="text-muted text-xs">{project.progress}%</span>
          {project.taskStats && (
            <small className="text-muted text-xs">
              {project.taskStats.completed}/{project.taskStats.total} tasks
            </small>
          )}
        </div>
      </td>

      {/* Start Date */}
      <td>
        {project.startDate ? (
          <span className="text-body text-xs">
            {formatDate(project.startDate)}
          </span>
        ) : (
          <span className="text-muted text-xs">Not set</span>
        )}
      </td>

      {/* End Date */}
      <td>
        {project.endDate ? (
          <div className="d-flex flex-column">
            <span className={`text-xs ${isOverdue ? 'text-danger fw-semibold' : 'text-body'}`}>
              {formatDate(project.endDate)}
            </span>
            {isOverdue && (
              <span className="text-danger text-xs">
                <i className="bi bi-exclamation-triangle me-1"></i>
                Overdue
              </span>
            )}
          </div>
        ) : (
          <span className="text-muted text-xs">Not set</span>
        )}
      </td>

      {/* Budget */}
      <td className="text-end">
        {project.budget ? (
          <div className="d-flex flex-column align-items-end">
            <span className="text-body text-xs fw-semibold">
              {formatCurrency(project.budget)}
            </span>
            <div className="progress mt-1" style={{width: '60px', height: '3px'}}>
              <div 
                className={`progress-bar bg-${budgetUtilization > 90 ? 'danger' : budgetUtilization > 75 ? 'warning' : 'info'}`}
                style={{ width: `${budgetUtilization}%` }}
              ></div>
            </div>
            <small className="text-muted text-xs">
              {budgetUtilization.toFixed(0)}% used
            </small>
          </div>
        ) : (
          <span className="text-muted text-xs">No budget</span>
        )}
      </td>

      {/* Team Members */}
      <td className="text-center">
        <div className="d-flex justify-content-center">
          {project.teamMembers.slice(0, 3).map((member, index) => (
            <div 
              key={member.id}
              className="avatar-sm rounded-circle bg-primary text-white d-flex align-items-center justify-content-center"
              style={{ 
                width: '24px', 
                height: '24px', 
                fontSize: '10px',
                marginLeft: index > 0 ? '-8px' : '0',
                border: '2px solid var(--card)',
                zIndex: 3 - index
              }}
              title={`${member.name} (${member.role})`}
            >
              {member.name.split(' ').map(n => n[0]).join('')}
            </div>
          ))}
          {project.teamMembers.length > 3 && (
            <div 
              className="avatar-sm rounded-circle bg-secondary text-white d-flex align-items-center justify-content-center"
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
      </td>

      {/* Actions */}
      <td className="text-center">
        <div className="dropdown">
          <button
            className="btn btn-sm btn-link text-muted p-0"
            type="button"
            data-bs-toggle="dropdown"
          >
            <i className="bi bi-three-dots-vertical"></i>
          </button>
          <ul className="dropdown-menu custom-dropdown-menu  dropdown-menu-end">
            <li>
              <button 
                className="dropdown-item text-xs"
                onClick={handleViewDetails}
              >
                <i className="bi bi-eye me-2"></i>
                View Details
              </button>
            </li>
            <li>
              <button 
                className="dropdown-item text-xs"
                onClick={() => onEdit(project)}
              >
                <i className="bi bi-pencil me-2"></i>
                Edit
              </button>
            </li>
            <li><hr className="dropdown-divider" /></li>
            <li>
              <button className="dropdown-item text-xs">
                <i className="bi bi-clipboard me-2"></i>
                Duplicate
              </button>
            </li>
            <li>
              <button className="dropdown-item text-xs">
                <i className="bi bi-graph-up me-2"></i>
                Reports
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
      </td>
    </tr>
  );
}
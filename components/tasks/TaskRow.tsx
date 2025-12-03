'use client';

import { Task, TaskStatus } from '../../types/Task';

interface TaskRowProps {
  task: Task;
  isSelected: boolean;
  onSelect: (taskId: string) => void;
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

export default function TaskRow({ 
  task, 
  isSelected, 
  onSelect, 
  onStatusChange, 
  onEdit, 
  onDelete 
}: TaskRowProps) {
  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case 'todo': return 'secondary';
      case 'in-progress': return 'primary';
      case 'review': return 'warning';
      case 'completed': return 'success';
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

  const getStatusIcon = (status: TaskStatus) => {
    switch (status) {
      case 'todo': return 'bi-circle';
      case 'in-progress': return 'bi-arrow-clockwise';
      case 'review': return 'bi-eye';
      case 'completed': return 'bi-check-circle';
      default: return 'bi-circle';
    }
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  return (
    <tr className={`cursor-pointer ${isOverdue ? 'table-secondary' : ''} ${isSelected ? 'table-active' : ''}`}>
      {/* Checkbox */}
      <td className="ps-3">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            checked={isSelected}
            onChange={() => onSelect(task.id)}
          />
        </div>
      </td>

      {/* Task Details */}
      <td>
        <div className="d-flex flex-column">
          <div className="d-flex align-items-center gap-2 mb-1">
            <h6 className="text-body text-sm mb-0">{task.title}</h6>
            {task.tags && task.tags.map((tag, index) => (
              <span key={index} className="badge bg-light text-body text-xs">
                #{tag}
              </span>
            ))}
          </div>
          {task.description && (
            <p className="text-muted text-xs mb-0 line-clamp-2">
              {task.description}
            </p>
          )}
          <div className="d-flex align-items-center gap-2 mt-1">
            <span className="text-muted text-xs">
              <i className="bi bi-person me-1"></i>
              {task.assigneeName}
            </span>
            {task.estimatedHours && (
              <span className="text-muted text-xs">
                <i className="bi bi-clock me-1"></i>
                {task.estimatedHours}h
              </span>
            )}
          </div>
        </div>
      </td>

      {/* Status */}
      <td className="text-center">
        <div className="dropdown">
          <button
            className={`btn btn-sm bg-${getStatusColor(task.status)}-subtle text-${getStatusColor(task.status)} border-0 text-xs`}
            type="button"
            data-bs-toggle="dropdown"
          >
            <i className={`${getStatusIcon(task.status)} me-1`}></i>
            {task.status.replace('-', ' ')}
          </button>
          <ul className="dropdown-menu">
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onStatusChange(task.id, 'todo')}
              >
                <i className="bi bi-circle me-2"></i>
                To Do
              </button>
            </li>
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onStatusChange(task.id, 'in-progress')}
              >
                <i className="bi bi-arrow-clockwise me-2"></i>
                In Progress
              </button>
            </li>
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onStatusChange(task.id, 'review')}
              >
                <i className="bi bi-eye me-2"></i>
                Review
              </button>
            </li>
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onStatusChange(task.id, 'completed')}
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
        <span className={`badge bg-${getPriorityColor(task.priority)}-subtle text-${getPriorityColor(task.priority)} text-xs`}>
          <i className="bi bi-flag me-1"></i>
          {task.priority}
        </span>
      </td>

      {/* Progress */}
      <td className="text-center">
        <div className="d-flex flex-column align-items-center">
          <div className="progress mb-1" style={{width: '60px', height: '4px'}}>
            <div 
              className={`progress-bar bg-${task.progress === 100 ? 'success' : 'primary'}`}
              style={{ width: `${task.progress || 0}%` }}
            ></div>
          </div>
          <span className="text-muted text-xs">{task.progress || 0}%</span>
        </div>
      </td>

      {/* Due Date */}
      <td>
        {task.dueDate ? (
          <div className="d-flex flex-column">
            <span className={`text-xs ${isOverdue ? 'text-danger fw-semibold' : 'text-body'}`}>
              {new Date(task.dueDate).toLocaleDateString()}
            </span>
            {isOverdue && (
              <span className="text-danger text-xs">
                <i className="bi bi-exclamation-triangle me-1"></i>
                Overdue
              </span>
            )}
          </div>
        ) : (
          <span className="text-muted text-xs">No due date</span>
        )}
      </td>

      {/* Project */}
      <td>
        {task.projectName ? (
          <span className="badge bg-light text-body text-xs">
            {task.projectName}
          </span>
        ) : (
          <span className="text-muted text-xs">No project</span>
        )}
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
          <ul className="dropdown-menu dropdown-menu-end">
            <li>
              <button 
                className="dropdown-item text-xs"
                onClick={() => onEdit(task)}
              >
                <i className="bi bi-pencil me-2"></i>
                Edit
              </button>
            </li>
            <li>
              <button 
                className="dropdown-item text-xs text-danger"
                onClick={() => onDelete(task.id)}
              >
                <i className="bi bi-trash me-2"></i>
                Delete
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
                <i className="bi bi-arrow-right me-2"></i>
                Move to Project
              </button>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
}
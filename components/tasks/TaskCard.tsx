'use client';

import { Task } from '../../types/Task';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  draggable?: boolean;
}

export default function TaskCard({ task, onEdit, onDelete, draggable = false }: TaskCardProps) {
  const handleDragStart = (e: React.DragEvent) => {
    if (draggable) {
      e.dataTransfer.setData('taskId', task.id);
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

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'completed';

  return (
    <div 
      className={`task-card modern-card ${isOverdue ? 'border-danger' : ''}`}
      draggable={draggable}
      onDragStart={handleDragStart}
    >
      <div className="card-body p-3">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className="flex-grow-1">
            <h6 className="card-title text-body mb-1 text-sm">{task.title}</h6>
            {task.projectName && (
              <span className="badge bg-light text-body text-xs me-1">
                {task.projectName}
              </span>
            )}
          </div>
          <div className="dropdown">
            <button 
              className="btn btn-sm btn-link text-muted p-0"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="bi bi-three-dots-vertical"></i>
            </button>
            <ul className="dropdown-menu custom-dropdown-menu dropdown-menu-end ">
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
            </ul>
          </div>
        </div>

        {/* Description */}
        {task.description && (
          <p className="text-muted text-xs mb-2">{task.description}</p>
        )}

        {/* Tags */}
        {task.tags && task.tags.length > 0 && (
          <div className="mb-2">
            {task.tags.map((tag, index) => (
              <span key={index} className="badge bg-light text-body text-xs me-1">
                #{tag}
              </span>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center gap-2 text-xs">
            {/* Priority */}
            <span className={`badge bg-${getPriorityColor(task.priority)}-subtle text-${getPriorityColor(task.priority)} text-xs`}>
              <i className="bi bi-flag me-1"></i>
              {task.priority}
            </span>

            {/* Due Date */}
            {task.dueDate && (
              <span className={`text-xs ${isOverdue ? 'text-danger' : 'text-muted'}`}>
                <i className="bi bi-calendar me-1"></i>
                {new Date(task.dueDate).toLocaleDateString()}
              </span>
            )}
          </div>

          {/* Progress */}
          {task.progress !== undefined && (
            <div className="text-end">
              <div className="progress" style={{width: '60px', height: '4px'}}>
                <div 
                  className={`progress-bar bg-${task.progress === 100 ? 'success' : 'primary'}`}
                  style={{ width: `${task.progress}%` }}
                ></div>
              </div>
              <div className="text-muted text-xs">{task.progress}%</div>
            </div>
          )}
        </div>

        {/* Hours */}
        {(task.estimatedHours || task.actualHours) && (
          <div className="d-flex justify-content-between mt-2 pt-2 border-top">
            <small className="text-muted text-xs">
              Est: {task.estimatedHours}h
            </small>
            <small className="text-muted text-xs">
              Actual: {task.actualHours || 0}h
            </small>
          </div>
        )}
      </div>
    </div>
  );
}
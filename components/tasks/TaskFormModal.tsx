'use client';

import { useState, useEffect } from 'react';
import { Task, TaskStatus, TaskPriority } from '../../types/Task';

interface TaskFormModalProps {
  show: boolean;
  task?: Task | null;
  onSubmit: (data: any) => Promise<boolean>;
  onClose: () => void;
}

export default function TaskFormModal({ show, task, onSubmit, onClose }: TaskFormModalProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'todo' as TaskStatus,
    priority: 'medium' as TaskPriority,
    dueDate: '',
    projectId: '',
    projectName: '',
    assigneeId: '',
    assigneeName: '',
    estimatedHours: '',
    tags: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        status: task.status,
        priority: task.priority,
        dueDate: task.dueDate ? new Date(task.dueDate).toISOString().split('T')[0] : '',
        projectId: task.projectId || '',
        projectName: task.projectName || '',
        assigneeId: task.assigneeId || '',
        assigneeName: task.assigneeName || '',
        estimatedHours: task.estimatedHours?.toString() || '',
        tags: task.tags?.join(', ') || ''
      });
    } else {
      setFormData({
        title: '',
        description: '',
        status: 'todo',
        priority: 'medium',
        dueDate: '',
        projectId: '',
        projectName: '',
        assigneeId: '',
        assigneeName: '',
        estimatedHours: '',
        tags: ''
      });
    }
  }, [task]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const submitData = {
      ...formData,
      estimatedHours: formData.estimatedHours ? parseInt(formData.estimatedHours) : undefined,
      tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : []
    };

    const success = await onSubmit(submitData);
    setLoading(false);
    
    if (success) {
      onClose();
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title text-body">
              {task ? 'Edit Task' : 'Create New Task'}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              disabled={loading}
            ></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row g-3">
                {/* Basic Info */}
                <div className="col-12">
                  <label className="form-label text-body">Title *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.title}
                    onChange={(e) => handleChange('title', e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <div className="col-12">
                  <label className="form-label text-body">Description</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    disabled={loading}
                    placeholder="Describe the task details..."
                  />
                </div>

                {/* Status & Priority */}
                <div className="col-md-6">
                  <label className="form-label text-body">Status</label>
                  <select
                    className="form-select"
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    disabled={loading}
                  >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="review">Review</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Priority</label>
                  <select
                    className="form-select"
                    value={formData.priority}
                    onChange={(e) => handleChange('priority', e.target.value)}
                    disabled={loading}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                {/* Project & Assignee */}
                <div className="col-md-6">
                  <label className="form-label text-body">Project</label>
                  <select
                    className="form-select"
                    value={formData.projectId}
                    onChange={(e) => handleChange('projectId', e.target.value)}
                    disabled={loading}
                  >
                    <option value="">Select Project</option>
                    <option value="1">Website Redesign</option>
                    <option value="2">Mobile App</option>
                    <option value="3">Performance</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Assignee</label>
                  <select
                    className="form-select"
                    value={formData.assigneeId}
                    onChange={(e) => handleChange('assigneeId', e.target.value)}
                    disabled={loading}
                  >
                    <option value="">Select Assignee</option>
                    <option value="current">Assign to Me</option>
                    <option value="team">Team Member</option>
                  </select>
                </div>

                {/* Due Date & Hours */}
                <div className="col-md-6">
                  <label className="form-label text-body">Due Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.dueDate}
                    onChange={(e) => handleChange('dueDate', e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Estimated Hours</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.estimatedHours}
                    onChange={(e) => handleChange('estimatedHours', e.target.value)}
                    disabled={loading}
                    min="0"
                    step="0.5"
                  />
                </div>

                {/* Tags */}
                <div className="col-12">
                  <label className="form-label text-body">Tags</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.tags}
                    onChange={(e) => handleChange('tags', e.target.value)}
                    disabled={loading}
                    placeholder="Enter tags separated by commas"
                  />
                  <div className="form-text text-xs">
                    Separate tags with commas (e.g., design, frontend, urgent)
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    {task ? 'Updating...' : 'Creating...'}
                  </>
                ) : (
                  task ? 'Update Task' : 'Create Task'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
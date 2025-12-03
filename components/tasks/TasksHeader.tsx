'use client';

import { useState } from 'react';

interface TasksHeaderProps {
  taskCount: number;
  activeView: 'board' | 'list';
  onViewChange: (view: 'board' | 'list') => void;
  onFilterChange: (filters: any) => void;
  onCreateTask: () => void;
}

export default function TasksHeader({ 
  taskCount, 
  activeView, 
  onViewChange, 
  onFilterChange,
  onCreateTask 
}: TasksHeaderProps) {
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    assignee: '',
    project: ''
  });

  const handleFilterChange = (field: string, value: string) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const newFilters = { status: '', priority: '', assignee: '', project: '' };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="tasks-header mb-3">
      <div className="row">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body py-3">
              <div className="row align-items-center">
                {/* Title and Stats */}
                <div className="col-md-4 mb-3 mb-md-0">
                  <div>
                    <h1 className="h4 text-body mb-1">Task Management</h1>
                    <p className="text-muted mb-0 text-xs">
                      {taskCount} tasks • Manage your work and track progress
                    </p>
                  </div>
                </div>

                {/* View Toggle */}
                <div className="col-md-4 mb-3 mb-md-0">
                  <div className="text-center">
                    <div className="btn-group" role="group">
                      <button
                        type="button"
                        className={`btn btn-sm ${activeView === 'board' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => onViewChange('board')}
                      >
                        <i className="bi bi-columns-gap me-1"></i>
                        Board
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${activeView === 'list' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => onViewChange('list')}
                      >
                        <i className="bi bi-list-task me-1"></i>
                        List
                      </button>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="col-md-4">
                  <div className="d-flex justify-content-end gap-2">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={clearFilters}
                    >
                      <i className="bi bi-filter me-1"></i>
                      Clear
                    </button>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={onCreateTask}
                    >
                      <i className="bi bi-plus-circle me-1"></i>
                      New Task
                    </button>
                  </div>
                </div>
              </div>

              {/* Filters */}
              <div className="row mt-3 pt-3 border-top">
                <div className="col-12">
                  <div className="row g-2 align-items-end">
                    <div className="col-md-3">
                      <label className="form-label text-xs text-muted mb-1">Status</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                      >
                        <option value="">All Status</option>
                        <option value="todo">To Do</option>
                        <option value="in-progress">In Progress</option>
                        <option value="review">Review</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label text-xs text-muted mb-1">Priority</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.priority}
                        onChange={(e) => handleFilterChange('priority', e.target.value)}
                      >
                        <option value="">All Priority</option>
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                        <option value="urgent">Urgent</option>
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label text-xs text-muted mb-1">Project</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.project}
                        onChange={(e) => handleFilterChange('project', e.target.value)}
                      >
                        <option value="">All Projects</option>
                        <option value="1">Website Redesign</option>
                        <option value="2">Mobile App</option>
                        <option value="3">Performance</option>
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label text-xs text-muted mb-1">Assignee</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.assignee}
                        onChange={(e) => handleFilterChange('assignee', e.target.value)}
                      >
                        <option value="">All Assignees</option>
                        <option value="current">Assigned to Me</option>
                        <option value="unassigned">Unassigned</option>
                      </select>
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
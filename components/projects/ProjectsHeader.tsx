'use client';

import { useState } from 'react';

interface ProjectsHeaderProps {
  projectCount: number;
  activeView: 'grid' | 'list';
  onViewChange: (view: 'grid' | 'list') => void;
  onFilterChange: (filters: any) => void;
  onCreateProject: () => void;
}

export default function ProjectsHeader({ 
  projectCount, 
  activeView, 
  onViewChange, 
  onFilterChange,
  onCreateProject 
}: ProjectsHeaderProps) {
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    manager: ''
  });

  const handleFilterChange = (field: string, value: string) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const newFilters = { status: '', priority: '', manager: '' };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="projects-header mb-3">
      <div className="row">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body py-3">
              <div className="row align-items-center">
                {/* Title and Stats */}
                <div className="col-md-4 mb-3 mb-md-0">
                  <div>
                    <h1 className="h4 text-body mb-1">Project Management</h1>
                    <p className="text-muted mb-0 text-xs">
                      {projectCount} projects • Track progress and manage teams
                    </p>
                  </div>
                </div>

                {/* View Toggle */}
                <div className="col-md-4 mb-3 mb-md-0">
                  <div className="text-center">
                    <div className="btn-group" role="group">
                      <button
                        type="button"
                        className={`btn btn-sm ${activeView === 'grid' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => onViewChange('grid')}
                      >
                        <i className="bi bi-grid-3x3-gap me-1"></i>
                        Grid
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
                      onClick={onCreateProject}
                    >
                      <i className="bi bi-plus-circle me-1"></i>
                      New Project
                    </button>
                  </div>
                </div>
              </div>

              {/* Filters */}
              <div className="row mt-3 pt-3 border-top">
                <div className="col-12">
                  <div className="row g-2 align-items-end">
                    <div className="col-md-4">
                      <label className="form-label text-xs text-muted mb-1">Status</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                      >
                        <option value="">All Status</option>
                        <option value="planning">Planning</option>
                        <option value="in-progress">In Progress</option>
                        <option value="on-hold">On Hold</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </div>
                    <div className="col-md-4">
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
                    <div className="col-md-4">
                      <label className="form-label text-xs text-muted mb-1">Manager</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.manager}
                        onChange={(e) => handleFilterChange('manager', e.target.value)}
                      >
                        <option value="">All Managers</option>
                        <option value="current">Managed by Me</option>
                        <option value="team">Team Members</option>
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
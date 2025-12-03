'use client';

import { useState } from 'react';
import { Project, ProjectStatus } from '../../types/Project';
import ProjectRow from './ProjectRow';

interface ProjectsListProps {
  projects: Project[];
  onStatusChange: (projectId: string, newStatus: ProjectStatus) => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (projectId: string) => void;
}

type SortField = 'name' | 'status' | 'priority' | 'progress' | 'startDate' | 'endDate' | 'budget';
type SortDirection = 'asc' | 'desc';

export default function ProjectsList({ 
  projects, 
  onStatusChange, 
  onEditProject, 
  onDeleteProject 
}: ProjectsListProps) {
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [selectedProjects, setSelectedProjects] = useState<string[]>([]);

  /**
   * Handle sorting
   */
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  /**
   * Sort projects based on current sort settings
   */
  const getSortedProjects = () => {
    return [...projects].sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortField) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'status':
          const statusOrder = { 'planning': 1, 'in-progress': 2, 'on-hold': 3, 'completed': 4, 'cancelled': 5 };
          aValue = statusOrder[a.status] || 0;
          bValue = statusOrder[b.status] || 0;
          break;
        case 'priority':
          const priorityOrder = { 'urgent': 4, 'high': 3, 'medium': 2, 'low': 1 };
          aValue = priorityOrder[a.priority] || 0;
          bValue = priorityOrder[b.priority] || 0;
          break;
        case 'progress':
          aValue = a.progress || 0;
          bValue = b.progress || 0;
          break;
        case 'startDate':
          aValue = a.startDate ? new Date(a.startDate).getTime() : Number.MAX_SAFE_INTEGER;
          bValue = b.startDate ? new Date(b.startDate).getTime() : Number.MAX_SAFE_INTEGER;
          break;
        case 'endDate':
          aValue = a.endDate ? new Date(a.endDate).getTime() : Number.MAX_SAFE_INTEGER;
          bValue = b.endDate ? new Date(b.endDate).getTime() : Number.MAX_SAFE_INTEGER;
          break;
        case 'budget':
          aValue = a.budget || 0;
          bValue = b.budget || 0;
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  };

  /**
   * Handle project selection
   */
  const handleProjectSelect = (projectId: string) => {
    setSelectedProjects(prev =>
      prev.includes(projectId)
        ? prev.filter(id => id !== projectId)
        : [...prev, projectId]
    );
  };

  /**
   * Handle select all
   */
  const handleSelectAll = () => {
    setSelectedProjects(selectedProjects.length === projects.length ? [] : projects.map(p => p.id));
  };

  /**
   * Handle bulk status change
   */
  const handleBulkStatusChange = (newStatus: ProjectStatus) => {
    selectedProjects.forEach(projectId => {
      onStatusChange(projectId, newStatus);
    });
    setSelectedProjects([]);
  };

  /**
   * Handle bulk delete
   */
  const handleBulkDelete = () => {
    if (confirm(`Are you sure you want to delete ${selectedProjects.length} projects?`)) {
      selectedProjects.forEach(projectId => {
        onDeleteProject(projectId);
      });
      setSelectedProjects([]);
    }
  };

  const sortedProjects = getSortedProjects();
  const allSelected = projects.length > 0 && selectedProjects.length === projects.length;
  const someSelected = selectedProjects.length > 0 && selectedProjects.length < projects.length;

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return 'bi-arrow-down-up';
    return sortDirection === 'asc' ? 'bi-arrow-up' : 'bi-arrow-down';
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="projects-list">
      {/* Bulk Actions */}
      {selectedProjects.length > 0 && (
        <div className="modern-card mb-3">
          <div className="card-body py-2">
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-2">
                <span className="text-body text-sm">
                  {selectedProjects.length} project{selectedProjects.length !== 1 ? 's' : ''} selected
                </span>
              </div>
              <div className="d-flex gap-2">
                <div className="dropdown">
                  <button
                    className="btn btn-outline-primary btn-sm dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Change Status
                  </button>
                  <ul className="dropdown-menu">
                    <li>
                      <button
                        className="dropdown-item text-xs"
                        onClick={() => handleBulkStatusChange('planning')}
                      >
                        <i className="bi bi-clipboard me-2"></i>
                        Planning
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-xs"
                        onClick={() => handleBulkStatusChange('in-progress')}
                      >
                        <i className="bi bi-arrow-clockwise me-2"></i>
                        In Progress
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-xs"
                        onClick={() => handleBulkStatusChange('on-hold')}
                      >
                        <i className="bi bi-pause-circle me-2"></i>
                        On Hold
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-xs"
                        onClick={() => handleBulkStatusChange('completed')}
                      >
                        <i className="bi bi-check-circle me-2"></i>
                        Completed
                      </button>
                    </li>
                  </ul>
                </div>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleBulkDelete}
                >
                  <i className="bi bi-trash me-1"></i>
                  Delete
                </button>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setSelectedProjects([])}
                >
                  <i className="bi bi-x me-1"></i>
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Projects Table */}
      <div className="modern-card">
        <div className="card-body p-0">
          {sortedProjects.length === 0 ? (
            <div className="text-center py-4">
              <i className="bi bi-folder-x text-muted mb-2" style={{fontSize: '2rem'}}></i>
              <h6 className="text-body">No Projects Found</h6>
              <p className="text-muted text-xs mb-0">Create your first project to get started</p>
            </div>
          ) : (
            <div className="table-responsive modern-table">
              <table className=" table table-hover mb-0">
                <thead className="bg-table-header">
                  <tr>
                    <th className="py-2 ps-3" style={{width: '40px'}}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={allSelected}
                          ref={input => {
                            if (input) {
                              input.indeterminate = someSelected;
                            }
                          }}
                          onChange={handleSelectAll}
                        />
                      </div>
                    </th>
                    <th className="py-2" style={{width: '25%'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted2 text-uppercase text-decoration-none fw-semibold"
                        onClick={() => handleSort('name')}
                      >
                        Project Name
                        <i className={`bi ${getSortIcon('name')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '100px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted2 text-uppercase text-decoration-none fw-semibold"
                        onClick={() => handleSort('status')}
                      >
                        Status
                        <i className={`bi ${getSortIcon('status')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '80px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted2 text-uppercase text-decoration-none fw-semibold"
                        onClick={() => handleSort('priority')}
                      >
                        Priority
                        <i className={`bi ${getSortIcon('priority')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '120px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted2 text-uppercase text-decoration-none fw-semibold"
                        onClick={() => handleSort('progress')}
                      >
                        Progress
                        <i className={`bi ${getSortIcon('progress')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2" style={{width: '120px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted2 text-uppercase text-decoration-none fw-semibold"
                        onClick={() => handleSort('startDate')}
                      >
                        Start 
                        <i className={`bi ${getSortIcon('startDate')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2" style={{width: '120px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted2 text-uppercase text-decoration-none fw-semibold"
                        onClick={() => handleSort('endDate')}
                      >
                        End 
                        <i className={`bi ${getSortIcon('endDate')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-end" style={{width: '120px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted2 text-uppercase text-decoration-none fw-semibold"
                        onClick={() => handleSort('budget')}
                      >
                        Budget
                        <i className={`bi ${getSortIcon('budget')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '80px'}}>
                      Team
                    </th>
                    <th className="py-2 text-center" style={{width: '80px'}}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedProjects.map((project) => (
                    <ProjectRow
                      key={project.id}
                      project={project}
                      isSelected={selectedProjects.includes(project.id)}
                      onSelect={handleProjectSelect}
                      onStatusChange={onStatusChange}
                      onEdit={onEditProject}
                      onDelete={onDeleteProject}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Summary Footer */}
      {sortedProjects.length > 0 && (
        <div className="row mt-2">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body py-2">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="text-muted text-xs">
                    Showing {sortedProjects.length} of {projects.length} projects
                  </div>
                  <div className="d-flex gap-3 text-xs">
                    <div>
                      <span className="text-muted">Total Budget:</span>
                      <span className="text-body fw-semibold ms-1">
                        {formatCurrency(projects.reduce((sum, p) => sum + (p.budget || 0), 0))}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">In Progress:</span>
                      <span className="text-primary fw-semibold ms-1">
                        {projects.filter(p => p.status === 'in-progress').length}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">Completed:</span>
                      <span className="text-success fw-semibold ms-1">
                        {projects.filter(p => p.status === 'completed').length}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">Overdue:</span>
                      <span className="text-danger fw-semibold ms-1">
                        {projects.filter(p => 
                          p.endDate && new Date(p.endDate) < new Date() && p.status !== 'completed'
                        ).length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
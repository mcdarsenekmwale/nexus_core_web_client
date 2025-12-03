'use client';

import { useState } from 'react';
import { Task, TaskStatus } from '../../types/Task';
import TaskRow from './TaskRow';

interface TasksListProps {
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

type SortField = 'title' | 'dueDate' | 'priority' | 'status' | 'progress' | 'createdAt';
type SortDirection = 'asc' | 'desc';

export default function TasksList({ 
  tasks, 
  onStatusChange, 
  onEditTask, 
  onDeleteTask 
}: TasksListProps) {
  const [sortField, setSortField] = useState<SortField>('dueDate');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);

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
   * Sort tasks based on current sort settings
   */
  const getSortedTasks = () => {
    return [...tasks].sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortField) {
        case 'title':
          aValue = a.title.toLowerCase();
          bValue = b.title.toLowerCase();
          break;
        case 'dueDate':
          aValue = a.dueDate ? new Date(a.dueDate).getTime() : Number.MAX_SAFE_INTEGER;
          bValue = b.dueDate ? new Date(b.dueDate).getTime() : Number.MAX_SAFE_INTEGER;
          break;
        case 'priority':
          const priorityOrder = { 'urgent': 4, 'high': 3, 'medium': 2, 'low': 1 };
          aValue = priorityOrder[a.priority] || 0;
          bValue = priorityOrder[b.priority] || 0;
          break;
        case 'status':
          const statusOrder = { 'todo': 1, 'in-progress': 2, 'review': 3, 'completed': 4 };
          aValue = statusOrder[a.status] || 0;
          bValue = statusOrder[b.status] || 0;
          break;
        case 'progress':
          aValue = a.progress || 0;
          bValue = b.progress || 0;
          break;
        case 'createdAt':
          aValue = new Date(a.createdAt).getTime();
          bValue = new Date(b.createdAt).getTime();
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
   * Handle task selection
   */
  const handleTaskSelect = (taskId: string) => {
    setSelectedTasks(prev =>
      prev.includes(taskId)
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  /**
   * Handle select all
   */
  const handleSelectAll = () => {
    setSelectedTasks(selectedTasks.length === tasks.length ? [] : tasks.map(t => t.id));
  };

  /**
   * Handle bulk status change
   */
  const handleBulkStatusChange = (newStatus: TaskStatus) => {
    selectedTasks.forEach(taskId => {
      onStatusChange(taskId, newStatus);
    });
    setSelectedTasks([]);
  };

  /**
   * Handle bulk delete
   */
  const handleBulkDelete = () => {
    if (confirm(`Are you sure you want to delete ${selectedTasks.length} tasks?`)) {
      selectedTasks.forEach(taskId => {
        onDeleteTask(taskId);
      });
      setSelectedTasks([]);
    }
  };

  const sortedTasks = getSortedTasks();
  const allSelected = tasks.length > 0 && selectedTasks.length === tasks.length;
  const someSelected = selectedTasks.length > 0 && selectedTasks.length < tasks.length;

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return 'bi-arrow-down-up';
    return sortDirection === 'asc' ? 'bi-arrow-up' : 'bi-arrow-down';
  };

  return (
    <div className="tasks-list">
      {/* Bulk Actions */}
      {selectedTasks.length > 0 && (
        <div className="modern-card mb-3">
          <div className="card-body py-2">
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-2">
                <span className="text-body text-sm">
                  {selectedTasks.length} task{selectedTasks.length !== 1 ? 's' : ''} selected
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
                        onClick={() => handleBulkStatusChange('todo')}
                      >
                        <i className="bi bi-circle me-2"></i>
                        To Do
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
                        onClick={() => handleBulkStatusChange('review')}
                      >
                        <i className="bi bi-eye me-2"></i>
                        Review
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
                  onClick={() => setSelectedTasks([])}
                >
                  <i className="bi bi-x me-1"></i>
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tasks Table */}
      <div className="modern-card">
        <div className="card-body p-0">
          {sortedTasks.length === 0 ? (
            <div className="text-center py-4">
              <i className="bi bi-inbox text-muted mb-2" style={{fontSize: '2rem'}}></i>
              <h6 className="text-body">No Tasks Found</h6>
              <p className="text-muted text-xs mb-0">Create your first task to get started</p>
            </div>
          ) : (
            <div className="modern-table table-responsive">
              <table className="table table-hover mb-0">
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
                    <th className="py-2" style={{width: '30%'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-uppercase text-decoration-none fw-semibold"
                        onClick={() => handleSort('title')}
                      >
                        Task
                        <i className={`bi ${getSortIcon('title')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '80px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-uppercase  text-decoration-none fw-semibold"
                        onClick={() => handleSort('status')}
                      >
                        Status
                        <i className={`bi ${getSortIcon('status')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '80px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-uppercase  text-decoration-none fw-semibold"
                        onClick={() => handleSort('priority')}
                      >
                        Priority
                        <i className={`bi ${getSortIcon('priority')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '100px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-uppercase  text-decoration-none fw-semibold"
                        onClick={() => handleSort('progress')}
                      >
                        Progress
                        <i className={`bi ${getSortIcon('progress')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2" style={{width: '120px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted  text-uppercase text-decoration-none fw-semibold"
                        onClick={() => handleSort('dueDate')}
                      >
                        Due Date
                        <i className={`bi ${getSortIcon('dueDate')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2  text-uppercase " style={{width: '120px'}}>
                      Project
                    </th>
                    <th className="py-2  text-uppercase text-center" style={{width: '80px'}}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedTasks.map((task) => (
                    <TaskRow
                      key={task.id}
                      task={task}
                      isSelected={selectedTasks.includes(task.id)}
                      onSelect={handleTaskSelect}
                      onStatusChange={onStatusChange}
                      onEdit={onEditTask}
                      onDelete={onDeleteTask}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Summary Footer */}
      {sortedTasks.length > 0 && (
        <div className="row mt-2">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body py-2">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="text-muted text-xs">
                    Showing {sortedTasks.length} of {tasks.length} tasks
                  </div>
                  <div className="d-flex gap-3 text-xs">
                    <div>
                      <span className="text-muted">Completed:</span>
                      <span className="text-success fw-semibold ms-1">
                        {tasks.filter(t => t.status === 'completed').length}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">In Progress:</span>
                      <span className="text-primary fw-semibold ms-1">
                        {tasks.filter(t => t.status === 'in-progress').length}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">Overdue:</span>
                      <span className="text-danger fw-semibold ms-1">
                        {tasks.filter(t => 
                          t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'completed'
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
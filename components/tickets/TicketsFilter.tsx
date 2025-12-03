import { useState } from 'react';

interface Filters {
  status: string;
  category: string;
  priority: string;
  assignedTo: string;
  date: string;
  department: string;
  search: string;
}

interface TicketsFilterProps {
  filters: Filters;
  onFilterChange: (filters: Partial<Filters>) => void;
  onClearFilters: () => void;
}

export default function TicketsFilter({ 
  filters, 
  onFilterChange, 
  onClearFilters 
}: TicketsFilterProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'open', label: 'Open' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'resolved', label: 'Resolved' },
    { value: 'closed', label: 'Closed' }
  ];

  const categoryOptions = [
    { value: '', label: 'All Categories' },
    { value: 'technical', label: 'Technical' },
    { value: 'hr', label: 'HR' },
    { value: 'facilities', label: 'Facilities' },
    { value: 'finance', label: 'Finance' }
  ];

  const priorityOptions = [
    { value: '', label: 'All Priorities' },
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' },
    { value: 'critical', label: 'Critical' }
  ];

  const dateOptions = [
    {label: "Last 7 days" , value:'7d'},
    {label: "Last 30 days" , value:'30d'},
    {label: "Last 90 days" , value:'90d'},
    {label: "custom-range" , value:'Custom range'}
  ];

  const hasActiveFilters = filters.status || filters.category || filters.priority || filters.search;

  return (
    <div className="modern-card">
      <div className="card-body">
        <div className="row g-3">
          {/* Search Bar */}
          <div className="col-12 col-md-6 col-lg-4">
            <div className="search-box">
              <i className="bi bi-search search-icon"></i>
              <input
                type="text"
                className="form-control search-input form-contol-sm"
                placeholder="Search tickets..."
                value={filters.search}
                onChange={(e) => onFilterChange({ search: e.target.value })}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="col-6 col-md-3 col-lg-2">
            <select
              className="form-select form-select-sm"
              value={filters.status}
              onChange={(e) => onFilterChange({ status: e.target.value })}
            >
              {statusOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Category Filter */}
          <div className="col-6 col-md-3 col-lg-2">
            <select
              className="form-select form-select-sm"
              value={filters.category}
              onChange={(e) => onFilterChange({ category: e.target.value })}
            >
              {categoryOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Priority Filter */}
          <div className="col-6 col-md-3 col-lg-2">
            <select
              className="form-select form-select-sm"
              value={filters.priority}
              onChange={(e) => onFilterChange({ priority: e.target.value })}
            >
              {priorityOptions.map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {/* Filter Actions */}
          <div className="col-6 col-md-3 col-lg-2">
            <div className="d-flex gap-2">
              {hasActiveFilters && (
                <button
                  onClick={onClearFilters}
                  className="btn btn-outline-secondary btn-sm"
                  title="Clear all filters"
                >
                  <i className="bi bi-x-circle"></i>
                </button>
              )}
              
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="btn btn-outline-primary btn-sm"
              >
                <i className={`bi bi-${isExpanded ? 'chevron-up' : 'chevron-down'} me-1`}></i>
                More
              </button>
            </div>
          </div>

          {/* Expanded Filters */}
          {isExpanded && (
            <div className="col-12">
              <div className="border-top pt-3 mt-3">
                <div className="row g-3">
                  <div className="col-md-4">
                    <label className="form-label text-xs text-muted">Date Range</label>
                    <select className="form-select form-select-sm"
                      value={filters.date}
                      onChange={(e) => onFilterChange({ date: e.target.value })}
                    >
                     {dateOptions.map(option => (
                       <option key={option.value} value={option.value}>
                         {option.label}
                       </option>
                     ))}
                     
                    </select>
                  </div>
                  
                  <div className="col-md-4">
                    <label className="form-label text-xs text-muted">Assigned To</label>
                    <select className="form-select form-select-sm"
                      value={filters.assignedTo}
                      onChange={(e) => onFilterChange({ assignedTo: e.target.value })}
                    >
                      <option value={''}>Everyone</option>
                      <option value={'any'}>Any assignee</option>
                      <option value={'unassigned'}>Unassigned</option>
                      <option value={'my-tickets'}>Assigned to Me</option>
                    </select>
                  </div>
                  
                  <div className="col-md-4">
                    <label className="form-label text-xs text-muted">Department</label>
                    <select className="form-select form-select-sm"
                      value={filters.department}
                      onChange={(e) => onFilterChange({ department: e.target.value })}
                    >
                      <option value={''}>All departments</option>
                      <option value={'dept-it'}>IT</option>
                      <option value={'dept-hr'}>HR</option>
                      <option value={'dept-facilities'}>Facilities</option>
                      <option value={'dept-finance'}>Finance</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
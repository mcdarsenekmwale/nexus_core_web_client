'use client';

import { useState } from 'react';

interface UsersHeaderProps {
  userCount: number;
  onFilterChange: (filters: any) => void;
  onCreateUser: () => void;
}

export default function UsersHeader({ 
  userCount, 
  onFilterChange, 
  onCreateUser 
}: UsersHeaderProps) {
  const [filters, setFilters] = useState({
    role: '',
    status: '',
    department: '',
    search: ''
  });

  const handleFilterChange = (field: string, value: string) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const newFilters = { role: '', status: '', department: '', search: '' };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFilterChange('search', e.target.value);
  };

  return (
    <div className="users-header mb-3">
      <div className="row">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body py-3">
              <div className="row align-items-center">
                {/* Title and Stats */}
                <div className="col-md-4 mb-3 mb-md-0">
                  <div>
                    <h1 className="h4 text-body mb-1">Users Management</h1>
                    <p className="text-muted mb-0 text-xs">
                      {userCount} users • Manage team members and permissions
                    </p>
                  </div>
                </div>

                {/* Search */}
                <div className="col-md-4 mb-3 mb-md-0">
                  <div className="position-relative">
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      placeholder="Search users..."
                      value={filters.search}
                      onChange={handleSearch}
                    />
                    <i className="bi bi-search position-absolute top-50 end-0 translate-middle-y me-2 text-muted"></i>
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
                      Clear Filters
                    </button>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={onCreateUser}
                    >
                      <i className="bi bi-person-plus me-1"></i>
                      Add User
                    </button>
                  </div>
                </div>
              </div>

              {/* Filters */}
              <div className="row mt-3 pt-3 border-top">
                <div className="col-12">
                  <div className="row g-2 align-items-end">
                    <div className="col-md-3">
                      <label className="form-label text-xs text-muted mb-1">Role</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.role}
                        onChange={(e) => handleFilterChange('role', e.target.value)}
                      >
                        <option value="">All Roles</option>
                        <option value="admin">Admin</option>
                        <option value="manager">Manager</option>
                        <option value="employee">Employee</option>
                        <option value="contractor">Contractor</option>
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label text-xs text-muted mb-1">Status</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                      >
                        <option value="">All Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="on-leave">On Leave</option>
                        <option value="pending">Pending</option>
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label text-xs text-muted mb-1">Department</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.department}
                        onChange={(e) => handleFilterChange('department', e.target.value)}
                      >
                        <option value="">All Departments</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Design">Design</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Sales">Sales</option>
                        <option value="HR">Human Resources</option>
                        <option value="Operations">Operations</option>
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label text-xs text-muted mb-1">Sort By</label>
                      <select
                        className="form-select form-select-sm"
                        onChange={(e) => handleFilterChange('sort', e.target.value)}
                      >
                        <option value="name">Name (A-Z)</option>
                        <option value="name_desc">Name (Z-A)</option>
                        <option value="join_date">Join Date</option>
                        <option value="last_active">Last Active</option>
                        <option value="performance">Performance</option>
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
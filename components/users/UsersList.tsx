'use client';

import { useState } from 'react';
import { User, UserStatus } from '../../types/User';
import UserRow from './UserRow';

interface UsersListProps {
  users: User[];
  currentUserId?: string;
  onStatusChange: (userId: string, newStatus: UserStatus) => void;
  onViewProfile: (user: User) => void;
  onEditUser: (user: User) => void;
  onDeleteUser: (userId: string) => void;
}

type SortField = 'name' | 'role' | 'department' | 'status' | 'performance' | 'joinDate' | 'lastActive';
type SortDirection = 'asc' | 'desc';

export default function UsersList({ 
  users, 
  currentUserId,
  onStatusChange, 
  onViewProfile, 
  onEditUser, 
  onDeleteUser 
}: UsersListProps) {
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);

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
   * Sort users based on current sort settings
   */
  const getSortedUsers = () => {
    return [...users].sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortField) {
        case 'name':
          aValue = `${a.firstName} ${a.lastName}`.toLowerCase();
          bValue = `${b.firstName} ${b.lastName}`.toLowerCase();
          break;
        case 'role':
          const roleOrder = { 'admin': 4, 'manager': 3, 'employee': 2, 'contractor': 1 };
          aValue = roleOrder[a.role] || 0;
          bValue = roleOrder[b.role] || 0;
          break;
        case 'department':
          aValue = a.departmentId || '';
          bValue = b.departmentId || '';
          break;
        case 'status':
          const statusOrder = { 'active': 4, 'pending': 3, 'on-leave': 2, 'inactive': 1 };
          aValue = statusOrder[a.status] || 0;
          bValue = statusOrder[b.status] || 0;
          break;
        case 'performance':
          aValue = a.performanceScore || 0;
          bValue = b.performanceScore || 0;
          break;
        case 'joinDate':
          aValue = new Date(a.joinDate).getTime();
          bValue = new Date(b.joinDate).getTime();
          break;
        case 'lastActive':
          aValue = a.lastActive ? new Date(a.lastActive).getTime() : 0;
          bValue = b.lastActive ? new Date(b.lastActive).getTime() : 0;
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
   * Handle user selection
   */
  const handleUserSelect = (userId: string) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  /**
   * Handle select all
   */
  const handleSelectAll = () => {
    setSelectedUsers(selectedUsers.length === users.length ? [] : users.map(u => u.id));
  };

  /**
   * Handle bulk status change
   */
  const handleBulkStatusChange = (newStatus: UserStatus) => {
    selectedUsers.forEach(userId => {
      onStatusChange(userId, newStatus);
    });
    setSelectedUsers([]);
  };

  /**
   * Handle bulk delete
   */
  const handleBulkDelete = () => {
    if (confirm(`Are you sure you want to delete ${selectedUsers.length} users?`)) {
      selectedUsers.forEach(userId => {
        onDeleteUser(userId);
      });
      setSelectedUsers([]);
    }
  };

  /**
   * Export selected users
   */
  const handleExportUsers = () => {
    const selectedData = users.filter(user => selectedUsers.includes(user.id));
    const dataStr = JSON.stringify(selectedData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);

    const exportFileDefaultName = `users_export_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const sortedUsers = getSortedUsers();
  const allSelected = users.length > 0 && selectedUsers.length === users.length;
  const someSelected = selectedUsers.length > 0 && selectedUsers.length < users.length;

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return 'bi-arrow-down-up';
    return sortDirection === 'asc' ? 'bi-arrow-up' : 'bi-arrow-down';
  };

  return (
    <div className="users-list">
      {/* Bulk Actions */}
      {selectedUsers.length > 0 && (
        <div className="modern-card mb-3">
          <div className="card-body py-2">
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-2">
                <span className="text-body text-sm">
                  {selectedUsers.length} user{selectedUsers.length !== 1 ? 's' : ''} selected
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
                        onClick={() => handleBulkStatusChange('active')}
                      >
                        <i className="bi bi-check-circle me-2"></i>
                        Set Active
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-xs"
                        onClick={() => handleBulkStatusChange('inactive')}
                      >
                        <i className="bi bi-pause-circle me-2"></i>
                        Set Inactive
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-xs"
                        onClick={() => handleBulkStatusChange('on-leave')}
                      >
                        <i className="bi bi-airplane me-2"></i>
                        Set On Leave
                      </button>
                    </li>
                  </ul>
                </div>
                <button
                  className="btn btn-outline-info btn-sm"
                  onClick={handleExportUsers}
                >
                  <i className="bi bi-download me-1"></i>
                  Export
                </button>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleBulkDelete}
                >
                  <i className="bi bi-trash me-1"></i>
                  Delete
                </button>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setSelectedUsers([])}
                >
                  <i className="bi bi-x me-1"></i>
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Users Table */}
      <div className="modern-card">
        <div className="card-body p-0">
          {sortedUsers.length === 0 ? (
            <div className="text-center py-4">
              <i className="bi bi-people text-muted mb-2" style={{fontSize: '2rem'}}></i>
              <h6 className="text-body">No Users Found</h6>
              <p className="text-muted text-xs mb-0">No users match your current filters</p>
            </div>
          ) : (
            <div className="table-responsive">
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
                    <th className="py-2" style={{width: '25%'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('name')}
                      >
                        User
                        <i className={`bi ${getSortIcon('name')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2">
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('role')}
                      >
                        Role
                        <i className={`bi ${getSortIcon('role')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2">
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('department')}
                      >
                        Department
                        <i className={`bi ${getSortIcon('department')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '80px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('status')}
                      >
                        Status
                        <i className={`bi ${getSortIcon('status')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '100px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('performance')}
                      >
                        Performance
                        <i className={`bi ${getSortIcon('performance')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2" style={{width: '120px'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('lastActive')}
                      >
                        Last Active
                        <i className={`bi ${getSortIcon('lastActive')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '80px'}}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedUsers.map((user) => (
                    <UserRow
                      key={user.id}
                      user={user}
                      isCurrentUser={user.id === currentUserId}
                      isSelected={selectedUsers.includes(user.id)}
                      onSelect={handleUserSelect}
                      onStatusChange={onStatusChange}
                      onViewProfile={onViewProfile}
                      onEdit={onEditUser}
                      onDelete={onDeleteUser}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Summary Footer */}
      {sortedUsers.length > 0 && (
        <div className="row mt-2">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body py-2">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="text-muted text-xs">
                    Showing {sortedUsers.length} of {users.length} users
                  </div>
                  <div className="d-flex gap-3 text-xs">
                    <div>
                      <span className="text-muted">Active:</span>
                      <span className="text-success fw-semibold ms-1">
                        {users.filter(u => u.status === 'active').length}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">On Leave:</span>
                      <span className="text-warning fw-semibold ms-1">
                        {users.filter(u => u.status === 'on-leave').length}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">Admins:</span>
                      <span className="text-primary fw-semibold ms-1">
                        {users.filter(u => u.role === 'admin').length}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">Avg Performance:</span>
                      <span className="text-info fw-semibold ms-1">
                        {Math.round(users.reduce((sum, u) => sum + (u.performanceScore || 0), 0) / users.length)}%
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
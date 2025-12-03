'use client';

import { User, UserStatus } from '../../types/User';

interface UserRowProps {
  user: User;
  isCurrentUser: boolean;
  isSelected: boolean;
  onSelect: (userId: string) => void;
  onStatusChange: (userId: string, newStatus: UserStatus) => void;
  onViewProfile: (user: User) => void;
  onEdit: (user: User) => void;
  onDelete: (userId: string) => void;
}

export default function UserRow({ 
  user, 
  isCurrentUser,
  isSelected, 
  onSelect, 
  onStatusChange, 
  onViewProfile,
  onEdit, 
  onDelete 
}: UserRowProps) {
  const getStatusColor = (status: UserStatus) => {
    switch (status) {
      case 'active': return 'success';
      case 'inactive': return 'secondary';
      case 'on-leave': return 'warning';
      case 'pending': return 'info';
      default: return 'secondary';
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin': return 'danger';
      case 'manager': return 'warning';
      case 'employee': return 'info';
      case 'contractor': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusIcon = (status: UserStatus) => {
    switch (status) {
      case 'active': return 'bi-check-circle';
      case 'inactive': return 'bi-pause-circle';
      case 'on-leave': return 'bi-airplane';
      case 'pending': return 'bi-clock';
      default: return 'bi-circle';
    }
  };

  const getPerformanceColor = (score: number) => {
    if (score >= 90) return 'success';
    if (score >= 80) return 'info';
    if (score >= 70) return 'warning';
    return 'danger';
  };

  const getLastActiveText = (date: Date) => {
    const now = new Date();
    const lastActive = new Date(date);
    const diffMs = now.getTime() - lastActive.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  const isRecentlyActive = () => {
    const lastActive = new Date(user.lastActive || user.joinDate);
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    return lastActive > sevenDaysAgo;
  };

  return (
    <tr className={`${isCurrentUser ? 'table-primary' : ''} ${isSelected ? 'table-active' : ''}`}>
      {/* Checkbox */}
      <td className="ps-3">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            checked={isSelected}
            onChange={() => onSelect(user.id)}
            disabled={isCurrentUser}
          />
        </div>
      </td>

      {/* User Details */}
      <td>
        <div className="d-flex align-items-center">
          <div 
            className="user-avatar d-flex align-items-center justify-content-center me-2"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '4px',
              backgroundColor: isCurrentUser ? 'var(--action-primary)' : 'var(--muted)',
              color: 'white',
              fontSize: '0.75rem',
              fontWeight: '600'
            }}
          >
            {user.avatar || `${user.firstName[0]}${user.lastName[0]}`}
          </div>
          <div>
            <div className="d-flex align-items-center gap-2 mb-1">
              <h6 className="text-body text-sm mb-0">
                {user.firstName} {user.lastName}
                {isCurrentUser && (
                  <span className="badge bg-primary-subtle text-primary text-xs ms-2">
                    You
                  </span>
                )}
              </h6>
            </div>
            <p className="text-muted text-xs mb-0">
              {user.email}
            </p>
            {user.phone && (
              <p className="text-muted text-xs mb-0">
                <i className="bi bi-telephone me-1"></i>
                {user.phone}
              </p>
            )}
          </div>
        </div>
      </td>

      {/* Role */}
      <td>
        <span className={`badge bg-${getRoleColor(user.role)}-subtle text-${getRoleColor(user.role)} text-xs`}>
          {user.role}
        </span>
        {user.jobTitle && (
          <div className="text-muted text-xs mt-1">{user.jobTitle}</div>
        )}
      </td>

      {/* Department */}
      <td>
        {user.departmentId ? (
          <span className="badge bg-light text-body text-xs">
            {user.departmentId}
          </span>
        ) : (
          <span className="text-muted text-xs">Not assigned</span>
        )}
      </td>

      {/* Status */}
      <td className="text-center">
        <div className="dropdown">
          <button
            className={`btn btn-sm bg-${getStatusColor(user.status)}-subtle text-${getStatusColor(user.status)} border-0 text-xs`}
            type="button"
            data-bs-toggle="dropdown"
            disabled={isCurrentUser}
          >
            <i className={`${getStatusIcon(user.status)} me-1`}></i>
            {user.status.replace('-', ' ')}
          </button>
          {!isCurrentUser && (
            <ul className="dropdown-menu">
              <li>
                <button
                  className="dropdown-item text-xs"
                  onClick={() => onStatusChange(user.id, 'active')}
                >
                  <i className="bi bi-check-circle me-2 text-success"></i>
                  Set Active
                </button>
              </li>
              <li>
                <button
                  className="dropdown-item text-xs"
                  onClick={() => onStatusChange(user.id, 'inactive')}
                >
                  <i className="bi bi-pause-circle me-2 text-secondary"></i>
                  Set Inactive
                </button>
              </li>
              <li>
                <button
                  className="dropdown-item text-xs"
                  onClick={() => onStatusChange(user.id, 'on-leave')}
                >
                  <i className="bi bi-airplane me-2 text-warning"></i>
                  Set On Leave
                </button>
              </li>
            </ul>
          )}
        </div>
      </td>

      {/* Performance */}
      <td className="text-center">
        <div className="d-flex flex-column align-items-center">
          <div className="progress mb-1" style={{width: '60px', height: '4px'}}>
            <div 
              className={`progress-bar bg-${getPerformanceColor(user.performanceScore || 0)}`}
              style={{ width: `${user.performanceScore || 0}%` }}
            ></div>
          </div>
          <span className={`text-${getPerformanceColor(user.performanceScore || 0)} text-xs fw-semibold`}>
            {user.performanceScore || 0}%
          </span>
          <div className="text-muted text-xs mt-1">
            {user.totalTasks} tasks
          </div>
        </div>
      </td>

      {/* Last Active */}
      <td>
        <div className="d-flex flex-column">
          <span className={`text-xs ${isRecentlyActive() ? 'text-body' : 'text-muted'}`}>
            {getLastActiveText(user.lastActive || user.joinDate)}
          </span>
          <span className="text-muted text-xs">
            Joined: {new Date(user.joinDate).toLocaleDateString()}
          </span>
        </div>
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
                onClick={() => onViewProfile(user)}
              >
                <i className="bi bi-person me-2"></i>
                View Profile
              </button>
            </li>
            <li>
              <button 
                className="dropdown-item text-xs"
                onClick={() => onEdit(user)}
                disabled={isCurrentUser}
              >
                <i className="bi bi-pencil me-2"></i>
                Edit
              </button>
            </li>
            <li><hr className="dropdown-divider" /></li>
            <li>
              <button 
                className="dropdown-item text-xs text-danger"
                onClick={() => onDelete(user.id)}
                disabled={isCurrentUser}
              >
                <i className="bi bi-trash me-2"></i>
                Delete
              </button>
            </li>
          </ul>
        </div>
      </td>
    </tr>
  );
}
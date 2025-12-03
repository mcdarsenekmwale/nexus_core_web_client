'use client';

import { useState, useEffect } from 'react';
import type{ User } from '../../types/User';
import type{ Department } from "../../types/Department";
import { apiClient } from '../../lib/api-client';

interface AssignTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAssign: (assigneeId: string | null, departmentId: string, ticketId: string) => void;
  ticketId: string;
  currentAssignee?: User | null;
  currentDepartment: string;
}

interface DepartmentWithUsers extends Department {
  users: User[];
}

export default function AssignTicketModal({
  isOpen,
  onClose,
  onAssign,
  ticketId,
  currentAssignee,
  currentDepartment
}: AssignTicketModalProps) {
  const [departments, setDepartments] = useState<DepartmentWithUsers[]>([]);
  const [selectedDepartment, setSelectedDepartment] = useState<string>(currentDepartment);
  const [selectedUser, setSelectedUser] = useState<string | null>(currentAssignee?.id || null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (isOpen) {
      fetchDepartmentsAndUsers();
    }
  }, [isOpen]);

  const fetchDepartmentsAndUsers = async () => {
    try {
      setFetching(true);
      // In a real implementation, you'd fetch departments with their users
      const mockDepartments: DepartmentWithUsers[] = [
        {
          id: 'it',
          name: 'IT Support',
          description: 'Technical support team',
          headId: 'user-1',
          createdAt: new Date(),
          updatedAt: new Date(),
          users: [
            { id: 'user-1', email: 'mike.chen@nexuscore.com', firstName: 'Mike', lastName: 'Chen', role: 'it_admin', departmentId: 'it', createdAt: new Date(), updatedAt: new Date() },
            { id: 'user-2', email: 'sarah.johnson@nexuscore.com', firstName: 'Sarah', lastName: 'Johnson', role: 'employee', departmentId: 'it', createdAt: new Date(), updatedAt: new Date() },
            { id: 'user-3', email: 'alex.taylor@nexuscore.com', firstName: 'Alex', lastName: 'Taylor', role: 'manager', departmentId: 'it', createdAt: new Date(), updatedAt: new Date() }
          ]
        },
        {
          id: 'hr',
          name: 'Human Resources',
          description: 'HR and people operations',
          headId: 'user-4',
          createdAt: new Date(),
          updatedAt: new Date(),
          users: [
            { id: 'user-4', email: 'emma.wilson@nexuscore.com', firstName: 'Emma', lastName: 'Wilson', role: 'hr_admin', departmentId: 'hr', createdAt: new Date(), updatedAt: new Date() },
            { id: 'user-5', email: 'david.brown@nexuscore.com', firstName: 'David', lastName: 'Brown', role: 'employee', departmentId: 'hr', createdAt: new Date(), updatedAt: new Date() }
          ]
        },
        {
          id: 'facilities',
          name: 'Facilities',
          description: 'Office and equipment management',
          headId: 'user-6',
          createdAt: new Date(),
          updatedAt: new Date(),
          users: [
            { id: 'user-6', email: 'james.miller@nexuscore.com', firstName: 'James', lastName: 'Miller', role: 'manager', departmentId: 'finance', createdAt: new Date(), updatedAt: new Date() }
          ]
        }
      ];

      setDepartments(mockDepartments);
      setSelectedDepartment(currentDepartment);
      setSelectedUser(currentAssignee?.id || null);
    } catch (error) {
      console.error('Failed to fetch departments:', error);
    } finally {
      setFetching(false);
    }
  };

  const handleAssign = async () => {
    try {
      setLoading(true);
      await onAssign(selectedUser, `dept-${selectedDepartment}`, ticketId);
      onClose();
    } catch (error) {
      console.error('Failed to assign ticket:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleUnassign = () => {
    setSelectedUser(null);
  };

  const handleAssignToMe = () => {
    // In a real app, you'd get the current user's ID
    const currentUserId = 'current-user-id';
    setSelectedUser(currentUserId);
  };

  const currentDepartmentUsers = departments.find(dept => dept.id === selectedDepartment)?.users || [];

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
      <div 
        className="modal show d-block" 
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-dialog modal-lg">
          <div className="modal-content modern-card border-0">
            {/* Modal Header */}
            <div className="modal-header">
              <div className="modal-title">
                <h5 className="text-body mb-1">
                  <i className="bi bi-person-plus text-primary me-2"></i>
                  Assign Ticket
                </h5>
                <p className="text-muted small mb-0">
                  Assign this ticket to a team member or department
                </p>
              </div>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
                disabled={loading}
              ><i className="bi bi-x-lg text-danger"></i></button>
            </div>

            {/* Modal Body */}
            <div className="modal-body">
              {fetching ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary mb-3" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <div className="text-muted">Loading teams...</div>
                </div>
              ) : (
                <div className="row g-4">
                  {/* Department Selection */}
                  <div className="col-12">
                    <label className="form-label fw-semibold text-body mb-3">
                      <i className="bi bi-building me-2"></i>
                      Select Department
                    </label>
                    <div className="row g-2">
                      {departments.map((department) => (
                        <div key={department.id} className="col-md-6">
                          <div
                            className={`department-card ${
                              selectedDepartment === department.id ? 'selected' : ''
                            }`}
                            onClick={() => {
                              setSelectedDepartment(department.id);
                              setSelectedUser(null); // Reset user when department changes
                            }}
                          >
                            <div className="department-icon">
                              <i className="bi bi-building"></i>
                            </div>
                            <div className="department-info">
                              <div className="department-name">{department.name}</div>
                              <div className="department-meta">
                                <span className="user-count">
                                  {department.users.length} team members
                                </span>
                              </div>
                            </div>
                            {selectedDepartment === department.id && (
                              <div className="selected-indicator">
                                <i className="bi bi-check-circle-fill text-primary"></i>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* User Selection */}
                  <div className="col-12">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <label className="form-label fw-semibold text-body mb-0">
                        <i className="bi bi-people me-2"></i>
                        Assign to Team Member
                      </label>
                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="btn btn-outline-primary btn-sm"
                          onClick={handleAssignToMe}
                        >
                          <i className="bi bi-person-check me-1"></i>
                          Assign to Me
                        </button>
                        <button
                          type="button"
                          className="btn btn-outline-secondary btn-sm"
                          onClick={handleUnassign}
                        >
                          <i className="bi bi-person-x me-1"></i>
                          Unassign
                        </button>
                      </div>
                    </div>

                    {currentDepartmentUsers.length === 0 ? (
                      <div className="text-center py-4 border rounded-3 bg-body">
                        <i className="bi bi-people text-muted2 fs-1 mb-3"></i>
                        <div className="text-muted2">No team members in this department</div>
                      </div>
                    ) : (
                      <div className="user-selection-grid">
                        {currentDepartmentUsers.map((user) => (
                          <div
                            key={user.id}
                            className={`user-card ${
                              selectedUser === user.id ? 'selected' : ''
                            }`}
                            onClick={() => setSelectedUser(user.id)}
                          >
                            <div className="user-avatar">
                              {user.firstName.charAt(0)}{user.lastName.charAt(0)}
                            </div>
                            <div className="user-info">
                              <div className="user-name">
                                {user.firstName} {user.lastName}
                              </div>
                              <div className="user-role">
                                <span className="role-badge">{user.role}</span>
                              </div>
                              <div className="user-email">{user.email}</div>
                            </div>
                            {selectedUser === user.id && (
                              <div className="selected-indicator">
                                <i className="bi bi-check-circle-fill text-primary"></i>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Assignment Summary */}
                  <div className="col-12">
                    <div className="assignment-summary modern-card bg-secondary-soft border-muted">
                      <div className="card-body">
                        <h6 className="card-title text-primary mb-3">
                          <i className="bi bi-info-circle me-2"></i>
                          Assignment Summary
                        </h6>
                        <div className="row">
                          <div className="col-sm-6">
                            <div className="summary-item">
                              <span className="summary-label">Department:</span>
                              <span className="summary-value text-sm">
                                {departments.find(d => d.id === selectedDepartment)?.name || 'Not selected'}
                              </span>
                            </div>
                          </div>
                          <div className="col-sm-6">
                            <div className="summary-item">
                              <span className="summary-label">Assigned To:</span>
                              <span className="summary-value text-sm">
                                {selectedUser 
                                  ? `${currentDepartmentUsers.find(u => u.id === selectedUser)?.firstName} ${currentDepartmentUsers.find(u => u.id === selectedUser)?.lastName}`
                                  : 'Unassigned'
                                }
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

            {/* Modal Footer */}
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={onClose}
                disabled={loading}
              >
                <i className="bi bi-x-circle me-2"></i>
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={handleAssign}
                disabled={loading || !selectedDepartment}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Assigning...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Apply Assignment
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
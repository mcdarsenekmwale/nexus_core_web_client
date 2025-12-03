'use client';

import { useState, useEffect } from 'react';
import { User, UserRole, UserStatus } from '../../../types/User';

interface UserFormModalProps {
  show: boolean;
  user?: User | null;
  onSubmit: (data: any) => Promise<boolean>;
  onClose: () => void;
}

export default function UserFormModal({ show, user, onSubmit, onClose }: UserFormModalProps) {
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    role: 'employee' as UserRole,
    status: 'active' as UserStatus,
    department: '',
    jobTitle: '',
    phone: '',
    joinDate: '',
    skills: '',
    notes: ''
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (user) {
      setFormData({
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        status: user.status,
        department: user.departmentId || '',
        jobTitle: user.jobTitle || '',
        phone: user.phone || '',
        joinDate: user.joinDate ? new Date(user.joinDate).toISOString().split('T')[0] : '',
        skills: user.skills?.join(', ') || '',
        notes: ''
      });
    } else {
      setFormData({
        email: '',
        firstName: '',
        lastName: '',
        role: 'employee',
        status: 'active',
        department: '',
        jobTitle: '',
        phone: '',
        joinDate: new Date().toISOString().split('T')[0],
        skills: '',
        notes: ''
      });
    }
    setErrors({});
  }, [user]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';

    if (!formData.firstName) newErrors.firstName = 'First name is required';
    if (!formData.lastName) newErrors.lastName = 'Last name is required';
    if (!formData.role) newErrors.role = 'Role is required';
    if (!formData.department) newErrors.department = 'Department is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setLoading(true);

    const submitData = {
      ...formData,
      skills: formData.skills ? formData.skills.split(',').map(s => s.trim()).filter(s => s) : []
    };

    const success = await onSubmit(submitData);
    setLoading(false);
    
    if (success) {
      onClose();
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title text-body">
              {user ? 'Edit User' : 'Add New User'}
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
                {/* Personal Info */}
                <div className="col-md-6">
                  <label className="form-label text-body">Email *</label>
                  <input
                    type="email"
                    className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                    value={formData.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    required
                    disabled={loading || !!user}
                  />
                  {errors.email && <div className="invalid-feedback">{errors.email}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Phone</label>
                  <input
                    type="tel"
                    className="form-control"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    disabled={loading}
                    placeholder="+1 (555) 123-4567"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">First Name *</label>
                  <input
                    type="text"
                    className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                    value={formData.firstName}
                    onChange={(e) => handleChange('firstName', e.target.value)}
                    required
                    disabled={loading}
                  />
                  {errors.firstName && <div className="invalid-feedback">{errors.firstName}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Last Name *</label>
                  <input
                    type="text"
                    className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                    value={formData.lastName}
                    onChange={(e) => handleChange('lastName', e.target.value)}
                    required
                    disabled={loading}
                  />
                  {errors.lastName && <div className="invalid-feedback">{errors.lastName}</div>}
                </div>

                {/* Role & Status */}
                <div className="col-md-6">
                  <label className="form-label text-body">Role *</label>
                  <select
                    className={`form-select ${errors.role ? 'is-invalid' : ''}`}
                    value={formData.role}
                    onChange={(e) => handleChange('role', e.target.value as UserRole)}
                    required
                    disabled={loading}
                  >
                    <option value="employee">Employee</option>
                    <option value="manager">Manager</option>
                    <option value="admin">Admin</option>
                    <option value="contractor">Contractor</option>
                  </select>
                  {errors.role && <div className="invalid-feedback">{errors.role}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Status *</label>
                  <select
                    className="form-select"
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value as UserStatus)}
                    disabled={loading}
                  >
                    <option value="active">Active</option>
                    <option value="inactive">Inactive</option>
                    <option value="on-leave">On Leave</option>
                    <option value="pending">Pending</option>
                  </select>
                </div>

                {/* Department & Job */}
                <div className="col-md-6">
                  <label className="form-label text-body">Department *</label>
                  <select
                    className={`form-select ${errors.department ? 'is-invalid' : ''}`}
                    value={formData.department}
                    onChange={(e) => handleChange('department', e.target.value)}
                    required
                    disabled={loading}
                  >
                    <option value="">Select Department</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="HR">Human Resources</option>
                    <option value="Operations">Operations</option>
                    <option value="Finance">Finance</option>
                    <option value="Support">Support</option>
                  </select>
                  {errors.department && <div className="invalid-feedback">{errors.department}</div>}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Job Title</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.jobTitle}
                    onChange={(e) => handleChange('jobTitle', e.target.value)}
                    disabled={loading}
                    placeholder="e.g., Senior Developer"
                  />
                </div>

                {/* Join Date & Skills */}
                <div className="col-md-6">
                  <label className="form-label text-body">Join Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.joinDate}
                    onChange={(e) => handleChange('joinDate', e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Skills</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.skills}
                    onChange={(e) => handleChange('skills', e.target.value)}
                    disabled={loading}
                    placeholder="React, TypeScript, Node.js"
                  />
                  <div className="form-text text-xs">
                    Separate skills with commas
                  </div>
                </div>

                {/* Notes */}
                <div className="col-12">
                  <label className="form-label text-body">Notes</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => handleChange('notes', e.target.value)}
                    disabled={loading}
                    placeholder="Additional notes about this user..."
                  />
                </div>

                {/* Auto-generated password notice for new users */}
                {!user && (
                  <div className="col-12">
                    <div className="alert alert-info py-2">
                      <i className="bi bi-info-circle me-2"></i>
                      <small>
                        A random password will be generated and sent to the user's email address.
                      </small>
                    </div>
                  </div>
                )}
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
                    {user ? 'Updating...' : 'Creating...'}
                  </>
                ) : (
                  user ? 'Update User' : 'Create User'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
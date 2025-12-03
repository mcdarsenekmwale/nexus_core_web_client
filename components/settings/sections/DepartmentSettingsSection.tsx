'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '../../../lib/api-client';
import { DepartmentMember, DepartmentSettings } from '../../../types/Settings';
import { useCustomConfirmation } from '../../../lib/hooks/useConfirmation';

const roles = [
  'Super Admin',
  'IT Admin',
  'HR Admin',
  'Department Head',
  'Manager',
  'Employee',
  'Viewer',
];

const departments = [
  'Engineering',
  'Design',
  'Marketing',
  'Sales',
  'Support',
  'Human Resources',
  'Finance',
];

export default function DepartmentSettingsSection() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [teamSettings, setDepartmentSettings] = useState<DepartmentSettings>({
    name: 'NexusCore Department',
    description: 'Our awesome team',
    timezone: 'UTC',
    workingHours: {
      start: '09:00',
      end: '17:00',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    },
    defaultRole: 'Employee',
    requireApproval: true,
    allowSelfRegistration: false,
    maxMembers: 100,
  });

  const [teamMembers, setDepartmentMembers] = useState<DepartmentMember[]>([]);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState('Employee');
  const [inviteLoading, setInviteLoading] = useState(false);
  const {confirmCustom, CustomConfirmationDialog} = useCustomConfirmation();


  useEffect(() => {
    fetchDepartmentData();
  }, []);

  const fetchDepartmentData = async () => {
    setLoading(true);
    try {
      const [settingsRes, membersRes] = await Promise.all([
        apiClient.get('/settings/team'),
        apiClient.get('/settings/team/members'),
      ]);
      setDepartmentSettings(settingsRes.data as any);
      setDepartmentMembers(membersRes.data as any);
    } catch (error) {
      console.error('Failed to fetch team data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSettings = async () => {
    setSaving(true);
    try {
      await apiClient.post('/settings/team', teamSettings);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Department settings saved successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to save team settings:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to save team settings' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setSaving(false);
    }
  };

  const handleInviteMember = async () => {
    if (!inviteEmail) return;
    
    setInviteLoading(true);
    try {
      await apiClient.post('/settings/team/invite', {
        email: inviteEmail,
        role: inviteRole,
      });
      
      setInviteEmail('');
      setInviteRole('Employee');
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Invitation sent successfully' 
        }
      });
      window.dispatchEvent(event);
      
      // Refresh team members
      fetchDepartmentData();
    } catch (error) {
      console.error('Failed to send invitation:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to send invitation' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setInviteLoading(false);
    }
  };

  const handleUpdateRole = async (memberId: string, newRole: string) => {
    try {
      await apiClient.put(`/settings/team/members/${memberId}/role`, { role: newRole });
      
      setDepartmentMembers(members =>
        members.map(member =>
          member.id === memberId ? { ...member, role: newRole } : member
        )
      );
    } catch (error) {
      console.error('Failed to update role:', error);
    }
  };

  const handleRemoveMember = async (memberId: string) => {
    const confirm = await confirmCustom('', 'Are you sure you want to remove this team member?', )
    if (!confirm) return;
    try {
      await apiClient.delete(`/settings/team/members/${memberId}`);
      
      setDepartmentMembers(members => members.filter(member => member.id !== memberId));
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Department member removed successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to remove team member:', error);
    }
  };

  if (loading) {
    return (
      <div className="modern-card">
        <div className="card-header">
          <h6 className="mb-0">Department Settings</h6>
        </div>
        <div className="card-body text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modern-card settings-section">
      <div className="card-header section-header py-3">
        <h3 className="mb-0 d-flex">
          <i className="section-icon bi bi-people me-2"></i>
          <div>
            <h4 className='section-title fs-6'>Department Settings</h4>
            <p className="section-subtitle fw-normal text-xs">Manage the department settings and team memberships</p>
          </div>
        </h3>
      </div>
      <div className="card-body section-content">
        {/* Department Information */}
        <div className="mb-4">
          <h6 className="mb-3 fs-6">Department Information</h6>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label  text-xs text-muted2 text-uppercase">Department Name</label>
              <input
                type="text"
                className="form-control"
                value={teamSettings.name}
                onChange={(e) => setDepartmentSettings(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label text-xs text-muted2 text-uppercase">Default Role</label>
              <select
                className="form-select"
                value={teamSettings.defaultRole}
                onChange={(e) => setDepartmentSettings(prev => ({ ...prev, defaultRole: e.target.value }))}
              >
                {roles.map(role => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label text-xs text-muted2 text-uppercase">Description</label>
            <textarea
              className="form-control"
              rows={2}
              value={teamSettings.description}
              onChange={(e) => setDepartmentSettings(prev => ({ ...prev, description: e.target.value }))}
            />
          </div>
        </div>

        {/* Working Hours */}
        <div className="mb-4">
          <h6 className="mb-3 fs-6">Working Hours</h6>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label text-xs text-muted2 text-uppercase">Start Time</label>
              <input
                type="time"
                className="form-control"
                value={teamSettings.workingHours.start}
                onChange={(e) => setDepartmentSettings(prev => ({
                  ...prev,
                  workingHours: { ...prev.workingHours, start: e.target.value }
                }))}
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label text-xs text-muted2 text-uppercase">End Time</label>
              <input
                type="time"
                className="form-control"
                value={teamSettings.workingHours.end}
                onChange={(e) => setDepartmentSettings(prev => ({
                  ...prev,
                  workingHours: { ...prev.workingHours, end: e.target.value }
                }))}
              />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label text-xs text-muted2 text-uppercase">Working Days</label>
            <div className="d-flex flex-wrap gap-2">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                <button
                  key={day}
                  type="button"
                  className={`btn btn-sm ${teamSettings.workingHours.days.includes(day) ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => {
                    const newDays = teamSettings.workingHours.days.includes(day)
                      ? teamSettings.workingHours.days.filter(d => d !== day)
                      : [...teamSettings.workingHours.days, day];
                    setDepartmentSettings(prev => ({
                      ...prev,
                      workingHours: { ...prev.workingHours, days: newDays }
                    }));
                  }}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>
        </div>

        <CustomConfirmationDialog/>
        {/* Invite Member */}
        <div className="mb-4">
          <h6 className="mb-3 fs-6">Invite Department Member</h6>
          <div className="input-group mb-3">
            <input
              type="email"
              className="form-control"
              placeholder="Email address"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
            />
            <select
              className="form-select"
              style={{ maxWidth: '150px' }}
              value={inviteRole}
              onChange={(e) => setInviteRole(e.target.value)}
            >
              {roles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
            <button
              className="btn btn-primary btn-sm"
              onClick={handleInviteMember}
              disabled={inviteLoading || !inviteEmail}
            >
              {inviteLoading ? (
                <span className="spinner-border spinner-border-sm" role="status"></span>
              ) : (
                'Invite'
              )}
            </button>
          </div>
        </div>

        {/* Department Members */}
        <div className="mb-3">
          <h6 className="mb-3 fs-6">Department Members ({teamMembers.length})</h6>
          <div className="modern-table table-responsive rounded-0">
            <table className="table table-sm">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {teamMembers.slice(0, 5).map((member) => (
                  <tr key={member.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="avatar-circle me-2">
                          {member.name.charAt(0)}
                        </div>
                        <div>
                          <div className="fw-medium">{member.name}</div>
                          <small className="text-muted">{member.email}</small>
                        </div>
                      </div>
                    </td>
                    <td>
                      <select
                        className="form-select form-select-sm"
                        value={member.role}
                        onChange={(e) => handleUpdateRole(member.id, e.target.value)}
                      >
                        {roles.map(role => (
                          <option key={role} value={role}>{role}</option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <span className={`badge ${getStatusBadge(member.status)}`}>
                        {member.status}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleRemoveMember(member.id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {teamMembers.length > 5 && (
            <div className="text-center">
              <small className="text-muted">
                Showing 5 of {teamMembers.length} members
              </small>
            </div>
          )}
        </div>

        {/* Save Button */}
        <div className="d-flex justify-content-end">
          <button 
            onClick={handleSaveSettings}
            className="btn btn-primary btn-sm"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Department Settings'}
          </button>
        </div>
      </div>
    </div>
  );
}

function getStatusBadge(status: string) {
  switch (status) {
    case 'active': return 'bg-success';
    case 'inactive': return 'bg-secondary';
    case 'pending': return 'bg-warning text-dark';
    default: return 'bg-secondary';
  }
}
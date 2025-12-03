'use client';

import { useState } from 'react';
import { apiClient } from '../../../lib/api-client';
import { useCustomConfirmation } from '../../../lib/hooks/useConfirmation';

export default function SecuritySection() {
  const [loading, setLoading] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const {confirmCustom, CustomConfirmationDialog} = useCustomConfirmation();

  const [activeSessions, setActiveSessions] = useState([
    { id: 1, device: 'Chrome on Windows', location: 'New York, US', lastActive: '2 hours ago', current: true },
    { id: 2, device: 'Safari on iPhone', location: 'San Francisco, US', lastActive: '1 day ago', current: false },
    { id: 3, device: 'Firefox on Mac', location: 'London, UK', lastActive: '1 week ago', current: false },
  ]);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      alert('New passwords do not match');
      return;
    }

    setLoading(true);
    
    try {
      await apiClient.post('/settings/security/password', {
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });

      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Password updated successfully' 
        }
      });
      window.dispatchEvent(event);
      
    } catch (error) {
      console.error('Password update failed:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to update password' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setLoading(false);
    }
  };

  const handleTwoFactorToggle = async () => {
    const newState = !twoFactorEnabled;
    setTwoFactorEnabled(newState);
    
    try {
      await apiClient.post('/settings/security/two-factor', {
        enabled: newState,
      });
    } catch (error) {
      console.error('Two-factor toggle failed:', error);
      setTwoFactorEnabled(!newState);
    }
  };

  const revokeSession = async (sessionId: number) => {
    const confirm = await confirmCustom('', 'Are you sure you want to revoke this session?', )
    if (confirm) {
      try {
        await apiClient.post(`/settings/security/sessions/revoke`, { sessionId });
        setActiveSessions(sessions => sessions.filter(s => s.id !== sessionId));
      } catch (error) {
        console.error('Session revocation failed:', error);
      }
    }
  };

  return (
    <div className="settings-section">
      <div className="section-header py-4">
        <div className="d-flex align-items-center">
          <div className="section-icon">
            <i className="bi bi-shield-lock"></i>
          </div>
          <div>
            <h3 className="section-title fs-6">Security Settings</h3>
            <p className="section-subtitle text-xs">Manage your account security and access controls</p>
          </div>
        </div>
      </div>

      <div className="section-content">
        {/* Password Change */}
        <div className="mb-4">
          <h5 className="mb-3 text-body fs-6">Change Password</h5>
          <form onSubmit={handlePasswordChange}>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label  text-xs text-muted2 text-uppercase">Current Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={passwordForm.currentPassword}
                  onChange={(e) => setPasswordForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                  required
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label  text-xs text-muted2 text-uppercase">New Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={passwordForm.newPassword}
                  onChange={(e) => setPasswordForm(prev => ({ ...prev, newPassword: e.target.value }))}
                  required
                  minLength={8}
                />
                <small className="text-muted">Minimum 8 characters</small>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label  text-xs text-muted2 text-uppercase">Confirm New Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={passwordForm.confirmPassword}
                  onChange={(e) => setPasswordForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                  required
                />
              </div>
            </div>
            <div className="d-flex justify-content-end">
              <button 
                type="submit" 
                className="btn btn-primary btn-sm"
                disabled={loading}
              >
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          </form>
        </div>

        <CustomConfirmationDialog/>
        {/* Two-Factor Authentication */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <h5 className="mb-0 fs-6">Two-Factor Authentication</h5>
              <p className="text-muted text-xs mb-0">Add an extra layer of security to your account</p>
            </div>
            <div className="form-check form-switch">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                checked={twoFactorEnabled}
                onChange={handleTwoFactorToggle}
                style={{ transform: 'scale(1.2)' }}
              />
            </div>
          </div>
          {twoFactorEnabled ? (
            <div className="alert alert-success">
              <i className="bi bi-check-circle me-2"></i>
              Two-factor authentication is enabled
            </div>
          ) : (
            <div className="alert alert-warning text-sm py-2">
              <i className="bi bi-exclamation-triangle me-2"></i>
              Two-factor authentication is disabled
            </div>
          )}
        </div>

        {/* Active Sessions */}
        <div>
          <h5 className="mb-3 fs-6">Active Sessions</h5>
          <div className="modern-table table-responsive rounded-0">
            <table className="table">
              <thead>
                <tr>
                  <th>Device</th>
                  <th>Location</th>
                  <th>Last Active</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {activeSessions.map((session) => (
                  <tr key={session.id} className='text-sm'>
                    <td>
                      <div className="d-flex align-items-center">
                        <span>{session.device}</span>
                        {session.current && (
                          <span className="badge bg-primary ms-2">Current</span>
                        )}
                      </div>
                    </td>
                    <td>{session.location}</td>
                    <td>{session.lastActive}</td>
                    <td>
                      {!session.current && (
                        <button
                          onClick={() => revokeSession(session.id)}
                          className="btn btn-sm btn-outline-danger"
                        >
                          Revoke
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-end mt-4">
            <button className="btn btn-outline-secondary btn-sm">
              Revoke All Sessions
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
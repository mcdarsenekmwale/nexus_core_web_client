'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '../../../lib/api-client';
import { ApiKey } from '../../../types/Settings';
import { useCustomConfirmation } from '../../../lib/hooks/useConfirmation';



const availablePermissions = [
  { id: 'read:tickets', label: 'Read Tickets', description: 'Read access to tickets' },
  { id: 'write:tickets', label: 'Write Tickets', description: 'Create and update tickets' },
  { id: 'read:users', label: 'Read Users', description: 'Read access to user data' },
  { id: 'write:users', label: 'Write Users', description: 'Create and update users' },
  { id: 'read:reports', label: 'Read Reports', description: 'Access to analytics and reports' },
  { id: 'write:reports', label: 'Write Reports', description: 'Generate and export reports' },
];

export default function ApiKeysSection() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [apiKeys, setApiKeys] = useState<ApiKey[]>([]);
  const [showNewKey, setShowNewKey] = useState(false);
  const [newKeyName, setNewKeyName] = useState('');
  const [newKeyPermissions, setNewKeyPermissions] = useState<string[]>(['read:tickets']);
  const [generatedKey, setGeneratedKey] = useState<string | null>(null);
  const [showKey, setShowKey] = useState<string | null>(null);
  const {confirmCustom, CustomConfirmationDialog} = useCustomConfirmation();

  useEffect(() => {
    fetchApiKeys();
  }, []);

  const fetchApiKeys = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/settings/api-keys');
      setApiKeys(response.data);
    } catch (error) {
      console.error('Failed to fetch API keys:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateKey = async () => {
    if (!newKeyName.trim()) return;
    
    setSaving(true);
    try {
      const response = await apiClient.post('/settings/api-keys/create', {
        name: newKeyName,
        permissions: newKeyPermissions,
      });
      
      setGeneratedKey(response.data as any);
      setShowNewKey(false);
      setNewKeyName('');
      setNewKeyPermissions(['read:tickets']);
      // Refresh list
      fetchApiKeys();
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'API key created successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to create API key:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to create API key' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setSaving(false);
    }
  };

  const handleRevokeKey = async (keyId: string) => {
    const confirm = await confirmCustom('', 'Are you sure you want to revoke this API key?', )
    if (!confirm) return;
    
    try {
      await apiClient.post(`/settings/api-keys/${keyId}/revoke`);
      
      setApiKeys(keys => keys.map(key =>
        key.id === keyId ? { ...key, status: 'revoked' } : key
      ));
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'API key revoked successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to revoke API key:', error);
    }
  };

  const handleRegenerateKey = async (keyId: string) => {

    const confirm = await confirmCustom('', 'Regenerating will invalidate the old key. Continue?', )
    if (!confirm) return;
    
    try {
      const response = await apiClient.post(`/settings/api-keys/${keyId}/regenerate`);
      setGeneratedKey(response.data as any);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'API key regenerated successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to regenerate API key:', error);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Copied to clipboard' 
        }
      });
      window.dispatchEvent(event);
    });
  };

  const togglePermission = (permissionId: string) => {
    setNewKeyPermissions(prev =>
      prev.includes(permissionId)
        ? prev.filter(p => p !== permissionId)
        : [...prev, permissionId]
    );
  };

  if (loading) {
    return (
      <div className="modern-card">
        <div className="card-header">
          <h6 className="mb-0">API Keys</h6>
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
      <div className="card-header section-header">
        <div className="mb-0 d-flex">
          <i className="section-icon bi bi-key me-2"></i>
          <div>
            <h4 className='section-title fs-6'>API Keys</h4>
            <p className="section-subtitle text-xs">Manage your API Keys and Application access </p>
          </div>
        </div>
      </div>
      <div className="card-body section-content">
        {/* Generated Key Alert */}
        {generatedKey && (
          <div className="alert alert-success mb-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6 className="alert-heading mb-1">API Key Generated!</h6>
                <p className="mb-1">
                  Copy this key now. You won't be able to see it again.
                </p>
              </div>
              <button
                className="btn btn-sm btn-outline-success"
                onClick={() => copyToClipboard(generatedKey)}
              >
                <i className="bi bi-clipboard me-1"></i>
                Copy
              </button>
            </div>
            <code className="d-block mt-2 p-2 bg-dark text-light rounded">
              {generatedKey}
            </code>
          </div>
        )}

        {/* Create New Key */}
        {showNewKey ? (
          <div className="mb-4 p-3 border rounded">
            <h6 className="mb-3">Create New API Key</h6>
            <div className="mb-3">
              <label className="form-label">Key Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="e.g., Production Server"
                value={newKeyName}
                onChange={(e) => setNewKeyName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label className="form-label mb-2">Permissions</label>
              <div className="border rounded p-2">
                {availablePermissions.map(permission => (
                  <div key={permission.id} className="form-check mb-2">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={newKeyPermissions.includes(permission.id)}
                      onChange={() => togglePermission(permission.id)}
                      id={`perm-${permission.id}`}
                    />
                    <label className="form-check-label" htmlFor={`perm-${permission.id}`}>
                      <div className="fw-medium">{permission.label}</div>
                      <small className="text-muted">{permission.description}</small>
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div className="d-flex gap-2">
              <button
                className="btn btn-primary"
                onClick={handleCreateKey}
                disabled={saving || !newKeyName.trim()}
              >
                {saving ? 'Creating...' : 'Create API Key'}
              </button>
              <button
                className="btn btn-outline-secondary"
                onClick={() => setShowNewKey(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <div className="mb-4">
            <button
              className="btn btn-primary btn-sm"
              onClick={() => setShowNewKey(true)}
            >
              <i className="bi bi-plus-circle me-1"></i>
              Create New API Key
            </button>
          </div>
        )}

        {/* API Keys List */}
        <div>
          <h6 className="mb-3">Your API Keys ({apiKeys.length})</h6>
          {apiKeys.length === 0 ? (
            <div className="text-center py-4">
              <i className="bi bi-key text-muted fs-1 mb-3 d-block"></i>
              <p className="text-muted mb-0">No API keys created yet</p>
            </div>
          ) : (
            <div className="api-keys-list">
              {apiKeys.map((apiKey) => (
                <div key={apiKey.id} className="api-key-item">
                  <div className="key-header">
                    <div>
                      <h6 className="mb-0">{apiKey.name}</h6>
                      <small className="text-muted">
                        Created {new Date(apiKey.createdAt).toLocaleDateString()}
                      </small>
                    </div>
                    <div>
                      <span className={`badge ${getApiKeyStatusBadge(apiKey.status)} me-2`}>
                        {apiKey.status}
                      </span>
                      {apiKey.status === 'active' && (
                        <>
                          <button
                            className="btn btn-sm btn-outline-secondary me-1"
                            onClick={() => setShowKey(showKey === apiKey.id ? null : apiKey.id)}
                          >
                            <i className="bi bi-eye"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-warning me-1"
                            onClick={() => handleRegenerateKey(apiKey.id)}
                          >
                            <i className="bi bi-arrow-repeat"></i>
                          </button>
                          <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => handleRevokeKey(apiKey.id)}
                          >
                            <i className="bi bi-x-circle"></i>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                  
                  {showKey === apiKey.id && (
                    <div className="key-value mb-2">
                      {apiKey.key}
                      <button
                        className="btn btn-sm btn-outline-light ms-2"
                        onClick={() => copyToClipboard(apiKey.key)}
                      >
                        <i className="bi bi-clipboard"></i>
                      </button>
                    </div>
                  )}
                  
                  <div className="key-permissions">
                    <small className="text-muted">Permissions:</small>
                    <div className="d-flex flex-wrap gap-1 mt-1">
                      {apiKey.permissions.map(perm => (
                        <span key={perm} className="badge bg-secondary">
                          {perm}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {apiKey.lastUsed && (
                    <div className="key-last-used mt-2">
                      <small className="text-muted">
                        Last used: {new Date(apiKey.lastUsed).toLocaleString()}
                      </small>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* API Usage Stats */}
        <div className="mt-4 pt-3 border-top">
          <h6 className="mb-2">API Usage</h6>
          <div className="row">
            <div className="col-6">
              <div className="text-sm text-muted">Total Requests</div>
              <div className="fw-semibold">1,245</div>
            </div>
            <div className="col-6">
              <div className="text-sm text-muted">This Month</div>
              <div className="fw-semibold">247</div>
            </div>
          </div>
          <div className="mt-2">
            <div className="text-sm text-muted mb-1">Rate Limit</div>
            <div className="progress" style={{ height: '4px' }}>
              <div className="progress-bar" style={{ width: '35%' }}></div>
            </div>
            <small className="text-muted">35% of 10,000 requests/hour used</small>
          </div>
        </div>
      </div>

      <CustomConfirmationDialog/>
    </div>
  );
}

function getApiKeyStatusBadge(status: string) {
  switch (status) {
    case 'active': return 'bg-success';
    case 'revoked': return 'bg-danger';
    case 'expired': return 'bg-warning text-dark';
    default: return 'bg-secondary';
  }
}
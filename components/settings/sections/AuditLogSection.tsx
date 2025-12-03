'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '../../../lib/api-client';
import { actionTypes, AuditLogEntry, resourceTypes } from '../../../types/AuditLogEntry';
import AuditDetailsOffCanvas from '../offcanvas/AuditDetailsOffCanvas';


export default function AuditLogSection() {
  const [loading, setLoading] = useState(false);
  const [entries, setEntries] = useState<AuditLogEntry[]>([
    {
      id: '1',
      timestamp: '2024-11-15T10:30:00Z',
      user: { id: 'u1', name: 'John Doe', email: 'john@example.com' },
      action: 'user.login',
      resourceType: 'user',
      resourceId: 'u1',
      resourceName: 'John Doe',
      ipAddress: '192.168.1.1',
      userAgent: 'Chrome/119.0.0.0',
      details: { success: true },
    },
    {
      id: '2',
      timestamp: '2024-11-15T09:15:00Z',
      user: { id: 'u2', name: 'Jane Smith', email: 'jane@example.com' },
      action: 'ticket.create',
      resourceType: 'ticket',
      resourceId: 't123',
      resourceName: 'Login Issue',
      ipAddress: '10.0.0.1',
      userAgent: 'Firefox/118.0.0.0',
      details: { priority: 'high', category: 'technical' },
    },
    {
      id: '3',
      timestamp: '2024-11-14T16:45:00Z',
      user: { id: 'u3', name: 'Bob Wilson', email: 'bob@example.com' },
      action: 'settings.update',
      resourceType: 'settings',
      resourceId: 's1',
      resourceName: 'Team Settings',
      ipAddress: '172.16.0.1',
      userAgent: 'Safari/17.0.0.0',
      details: { field: 'team.name', oldValue: 'Old Team', newValue: 'NexusCore Team' },
    },
  ]);
  const [filters, setFilters] = useState({
    action: '',
    resourceType: '',
    userId: '',
    startDate: '',
    endDate: '',
    search: '',
  });
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [showDetails, setShowDetails] = useState<string | null>(null);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    fetchAuditLogs();
  }, [page, filters]);

  const fetchAuditLogs = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        ...(filters.action && { action: filters.action }),
        ...(filters.resourceType && { resourceType: filters.resourceType }),
        ...(filters.userId && { userId: filters.userId }),
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
        ...(filters.search && { search: filters.search }),
      }).toString();

      const response = await apiClient.get(`/settings/audit-logs?${queryParams}`);
      const data = response.data as any;
      setEntries(data.entries);
      setTotalPages(data.totalPages);
    } catch (error) {
      console.error('Failed to fetch audit logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1); // Reset to first page when filters change
  };

  const handleClearFilters = () => {
    setFilters({
      action: '',
      resourceType: '',
      userId: '',
      startDate: '',
      endDate: '',
      search: '',
    });
    setPage(1);
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const response = await apiClient.get('/settings/audit-logs/export', {}, { responseType: 'blob' });
      
      // Create download link
      const url = window.URL.createObjectURL(response.data as any);
      const a = document.createElement('a');
      a.href = url;
      a.download = `audit-log-${new Date().toISOString().split('T')[0]}.csv`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Export started successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to export audit logs:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to export audit logs' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setExporting(false);
    }
  };

  const formatAction = (action: string) => {
    return action.replace('.', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatResourceType = (type: string) => {
    return type.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getActionIcon = (action: string) => {
    if (action.includes('create')) return 'bi-plus-circle text-success';
    if (action.includes('update')) return 'bi-pencil text-warning';
    if (action.includes('delete')) return 'bi-trash text-danger';
    if (action.includes('login')) return 'bi-box-arrow-in-right text-info';
    if (action.includes('logout')) return 'bi-box-arrow-right text-secondary';
    return 'bi-info-circle text-primary';
  };

  if (loading && entries.length === 0) {
    return (
      <div className="settings-section">
        <div className="section-header">
          <div className="d-flex align-items-center">
            <div className="section-icon">
              <i className="bi bi-clipboard-data"></i>
            </div>
            <div>
              <h3 className="section-title">Audit Log</h3>
              <p className="section-subtitle">Track all activities and changes</p>
            </div>
          </div>
        </div>
        <div className="section-content text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="settings-section">
      <div className="section-header">
        <div className="d-flex align-items-center">
          <div className="section-icon">
            <i className="bi bi-clipboard-data"></i>
          </div>
          <div>
            <h3 className="section-title fs-6">Audit Log</h3>
            <p className="section-subtitle text-xs">Track all activities and changes</p>
          </div>
        </div>
      </div>

      <div className="section-content">
        {/* Filters */}
        <div className="card border mb-4">
          <div className="card-body">
            <div className="row g-3">
              <div className="col-md-3">
                <label className="form-label text-xs text-muted2 text-uppercase">Action Type</label>
                <select
                  className="form-select"
                  value={filters.action}
                  onChange={(e) => handleFilterChange('action', e.target.value)}
                >
                  <option value=""  className='text-sm'>All Actions</option>
                  {actionTypes.map(action => (
                    <option key={action} value={action}  className='text-sm'>{formatAction(action)}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label text-xs text-muted2 text-uppercase">Resource Type</label>
                <select
                  className="form-select text-sm"
                  value={filters.resourceType}
                  onChange={(e) => handleFilterChange('resourceType', e.target.value)}
                >
                  <option value="" className='text-sm'>All Resources</option>
                  {resourceTypes.map(type => (
                    <option key={type} value={type}  className='text-sm'>{formatResourceType(type)}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-3">
                <label className="form-label   text-xs text-muted2 text-uppercase">Start Date</label>
                <input
                  type="date"
                  className="form-control text-sm"
                  value={filters.startDate}
                  onChange={(e) => handleFilterChange('startDate', e.target.value)}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label text-xs text-muted2 text-uppercase">End Date</label>
                <input
                  type="date"
                  className="form-control text-sm"
                  value={filters.endDate}
                  onChange={(e) => handleFilterChange('endDate', e.target.value)}
                />
              </div>
              <div className="col-md-6">
                <label className="form-label text-xs text-muted2 text-uppercase">Search</label>
                <input
                  type="text"
                  className="form-control text-xs"
                  placeholder="Search by user, resource, or details..."
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                />
              </div>
              <div className="col-md-6 d-flex align-items-end gap-2">
                <button
                  className="btn btn-primary btn-sm"
                  onClick={fetchAuditLogs}
                >
                  <i className="bi bi-search me-1"></i>
                  Apply Filters
                </button>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={handleClearFilters}
                >
                  Clear
                </button>
                <button
                  className="btn btn-outline-success btn-sm ms-auto"
                  onClick={handleExport}
                  disabled={exporting}
                >
                  {exporting ? (
                    <span className="spinner-border spinner-border-sm" role="status"></span>
                  ) : (
                    <>
                      <i className="bi bi-download me-1"></i>
                      Export
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Audit Log Table */}
        <div className="modern-table rounded-0 table-responsive">
          <table className="table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User</th>
                <th>Action</th>
                <th>Resource</th>
                <th>IP Address</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {entries.map((entry) => (
                <tr key={entry.id} className='text-sm'>
                  <td>
                    <div className="text-sm">
                      {new Date(entry.timestamp).toLocaleDateString()}
                    </div>
                    <div className="text-xs text-muted">
                      {new Date(entry.timestamp).toLocaleTimeString()}
                    </div>
                  </td>
                  <td>
                    <div className="d-flex align-items-center">
                      <div className="avatar-circle me-2">
                        {entry.user.name.charAt(0)}
                      </div>
                      <div>
                        <div className="fw-medium">{entry.user.name}</div>
                        <small className="text-muted">{entry.user.email}</small>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div className="d-flex align-items-center">
                      <i className={`bi ${getActionIcon(entry.action)} me-2`}></i>
                      <span>{formatAction(entry.action)}</span>
                    </div>
                  </td>
                  <td>
                    <div>
                      <div className="fw-medium">{formatResourceType(entry.resourceType)}</div>
                      <small className="text-muted">{entry.resourceName}</small>
                    </div>
                  </td>
                  <td>
                    <code className="text-xs">{entry.ipAddress}</code>
                  </td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-primary rounded-pill"
                      onClick={() => setShowDetails(showDetails === entry.id ? null : entry.id)}
                    >
                      <i className="bi bi-eye"></i>
                      
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Details Modal */}
        <AuditDetailsOffCanvas
            show = {!!showDetails}
            entryId= {showDetails}
            onClose ={()=>setShowDetails(null)}
            formatAction={formatAction}
            formatResourceType={formatResourceType}
            entries={entries}
        />
      

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="d-flex justify-content-between align-items-center mt-4">
            <div className="text-muted">
              Page {page} of {totalPages}
            </div>
            <div className="btn-group">
              <button
                className="btn btn-outline-secondary"
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                Previous
              </button>
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (page <= 3) {
                  pageNum = i + 1;
                } else if (page >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = page - 2 + i;
                }
                
                return (
                  <button
                    key={pageNum}
                    className={`btn ${page === pageNum ? 'btn-primary' : 'btn-outline-secondary'}`}
                    onClick={() => setPage(pageNum)}
                  >
                    {pageNum}
                  </button>
                );
              })}
              <button
                className="btn btn-outline-secondary"
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
              >
                Next
              </button>
            </div>
          </div>
        )}

        {/* Statistics */}
        <div className="row mt-5 pt-4 border-top">
          <div className="col-md-3">
            <div className="card border">
              <div className="card-body text-center">
                <div className="h4 mb-1">247</div>
                <div className="text-muted text-sm">Total Logs</div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border">
              <div className="card-body text-center">
                <div className="h4 mb-1">47</div>
                <div className="text-muted text-sm">Today</div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border">
              <div className="card-body text-center">
                <div className="h4 mb-1">15</div>
                <div className="text-muted text-sm">Unique Users</div>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card border">
              <div className="card-body text-center">
                <div className="h4 mb-1">5</div>
                <div className="text-muted text-sm">Most Active</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
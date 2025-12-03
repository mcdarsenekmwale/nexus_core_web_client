'use client';

import { useState, useEffect } from 'react';
import { AuditLogEntry } from "../../../types/AuditLogEntry";
import { useToast } from "../../toasts/ToastContainer";

interface AuditDetailsOffCanvasProps {
  show: boolean;
  entryId: string;
  entries: AuditLogEntry[];
  onClose: () => void;
  formatAction: (action: string) => string;
  formatResourceType: (resourceType: string) => string;
}

export default function AuditDetailsOffCanvas({ 
  show, 
  entryId, 
  entries, 
  onClose, 
  formatAction, 
  formatResourceType 
}: AuditDetailsOffCanvasProps) {
  const [entry, setEntry] = useState<AuditLogEntry | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'changes' | 'metadata'>('details');
  const { showToast } = useToast();

  // Find the selected entry
  useEffect(() => {
    if (show && entryId) {
      setLoading(true);
      const foundEntry = entries.find(e => e.id === entryId);
      
      if (foundEntry) {
        setEntry(foundEntry);
        // Simulate API loading
        setTimeout(() => setLoading(false), 300);
      } else {
        setLoading(false);
        showToast({
          title: 'Error',
          message: 'Audit log entry not found',
          type: 'error'
        });
        onClose();
      }
    } else {
      setEntry(null);
    }
  }, [show, entryId, entries]);

  // Get action badge color
  const getActionColor = (action: string) => {
    switch (action) {
      case 'create': return 'success';
      case 'update': return 'primary';
      case 'delete': return 'danger';
      case 'login': return 'info';
      case 'logout': return 'secondary';
      default: return 'warning';
    }
  };

  // Get action icon
  const getActionIcon = (action: string) => {
    switch (action) {
      case 'create': return 'bi-plus-circle';
      case 'update': return 'bi-pencil-square';
      case 'delete': return 'bi-trash';
      case 'login': return 'bi-box-arrow-in-right';
      case 'logout': return 'bi-box-arrow-right';
      default: return 'bi-clock-history';
    }
  };

  // Get severity badge color
  const getSeverityColor = (severity: string) => {
    switch (severity?.toLowerCase()) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'secondary';
    }
  };

  // Format timestamp nicely
  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffMinutes < 1) return 'Just now';
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Parse JSON safely
  const parseDetails = (details: any) => {
    try {
      return typeof details === 'string' ? JSON.parse(details) : details;
    } catch {
      return details;
    }
  };

  // Extract changes from details
  const getChanges = (details: any) => {
    const parsed = parseDetails(details);
    if (!parsed || typeof parsed !== 'object') return null;
    
    // Look for common change patterns
    if (parsed.changes) return parsed.changes;
    if (parsed.before && parsed.after) {
      return { before: parsed.before, after: parsed.after };
    }
    if (parsed.diff) return parsed.diff;
    
    return parsed;
  };

  // Get browser info from user agent
  const getBrowserInfo = (userAgent: string) => {
    if (!userAgent) return 'Unknown';
    
    if (userAgent.includes('Chrome')) return 'Chrome';
    if (userAgent.includes('Firefox')) return 'Firefox';
    if (userAgent.includes('Safari') && !userAgent.includes('Chrome')) return 'Safari';
    if (userAgent.includes('Edge')) return 'Edge';
    return 'Other';
  };

  // Get OS info from user agent
  const getOSInfo = (userAgent: string) => {
    if (!userAgent) return 'Unknown';
    
    if (userAgent.includes('Windows')) return 'Windows';
    if (userAgent.includes('Mac OS')) return 'macOS';
    if (userAgent.includes('Linux')) return 'Linux';
    if (userAgent.includes('Android')) return 'Android';
    if (userAgent.includes('iOS') || userAgent.includes('iPhone')) return 'iOS';
    return 'Other';
  };

  // Copy details to clipboard
  const handleCopyDetails = () => {
    if (!entry) return;
    
    const details = JSON.stringify(entry.details, null, 2);
    navigator.clipboard.writeText(details);
    
    showToast({
      title: 'Copied',
      message: 'Details copied to clipboard',
      type: 'success'
    });
  };

  // Export entry as JSON
  const handleExportEntry = () => {
    if (!entry) return;
    
    const dataStr = JSON.stringify(entry, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileName = `audit_log_${entry.id}_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileName);
    linkElement.click();
  };

  if (!show || !entry) return null;

  const changes = getChanges(entry.details);
  const details = parseDetails(entry.details);

  return (
    <>
        <div className='fade offcanvas-backdrop opacity-25 show'></div>
        <div 
            className={`offcanvas offcanvas-end ${show ? 'show' : ''} `}
            style={{ 
                visibility: show ? 'visible' : 'hidden',
                width: '500px'
            }}
            tabIndex={-1} id="offcanvasResponsive" aria-labelledby="offcanvasResponsiveLabel"
            
            >
            <div className="offcanvas-header border-bottom py-3">
                <div className="d-flex align-items-center gap-3">
                <div className={`audit-icon bg-${getActionColor(entry.action)}-subtle p-2`} style={{borderRadius: '6px'}}>
                    <i className={`${getActionIcon(entry.action)} text-${getActionColor(entry.action)}`}></i>
                </div>
                <div>
                    <h5 className="offcanvas-title text-body mb-1">Audit Log Details</h5>
                    <p className="text-muted mb-0 text-xs">
                    ID: <span className="text-body">{entry.id.substring(0, 8)}...</span>
                    </p>
                </div>
                </div>
                <button
                type="button"
                className="btn-close"
                onClick={onClose}
                disabled={loading}
                ></button>
            </div>

            <div className="offcanvas-body p-0">
                {loading ? (
                <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
                    <div className="text-center">
                    <div className="spinner-border text-primary mb-3" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <div className="text-muted text-xs">Loading audit details...</div>
                    </div>
                </div>
                ) : (
                <>
                    {/* Summary Card */}
                    <div className="modern-card m-3">
                    <div className="card-body p-3">
                        <div className="row g-2">
                        <div className="col-12">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-muted text-xs">Action</span>
                            <span className={`badge bg-${getActionColor(entry.action)}-subtle text-${getActionColor(entry.action)} text-xs`}>
                                <i className={`${getActionIcon(entry.action)} me-1`}></i>
                                {formatAction(entry.action)}
                            </span>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-muted text-xs">Resource</span>
                            <span className="text-body text-xs">
                                {formatResourceType(entry.resourceType)}: {entry.resourceName}
                            </span>
                            </div>
                        </div>
                        <div className="col-12">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="text-muted text-xs">Timestamp</span>
                            <span className="text-body text-xs">
                                {formatTimestamp(entry.timestamp)}
                            </span>
                            </div>
                        </div>
                        {entry.severity && (
                            <div className="col-12">
                            <div className="d-flex justify-content-between align-items-center">
                                <span className="text-muted text-xs">Severity</span>
                                <span className={`badge bg-${getSeverityColor(entry.severity)}-subtle text-${getSeverityColor(entry.severity)} text-xs`}>
                                {entry.severity}
                                </span>
                            </div>
                            </div>
                        )}
                        </div>
                    </div>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="px-3">
                    <ul className="nav nav-pills nav-fill">
                        <li className="nav-item">
                        <button
                            className={`nav-link text-xs ${activeTab === 'details' ? 'active' : 'not-active'}`}
                            onClick={() => setActiveTab('details')}
                        >
                            <i className="bi bi-info-circle me-1"></i>
                            Details
                        </button>
                        </li>
                        {changes && (
                        <li className="nav-item">
                            <button
                            className={`nav-link text-xs ${activeTab === 'changes' ? 'active' : 'not-active'}`}
                            onClick={() => setActiveTab('changes')}
                            >
                            <i className="bi bi-arrow-left-right me-1"></i>
                            Changes
                            </button>
                        </li>
                        )}
                        <li className="nav-item">
                        <button
                            className={`nav-link text-xs ${activeTab === 'metadata' ? 'active' : 'not-active'}`}
                            onClick={() => setActiveTab('metadata')}
                        >
                            <i className="bi bi-gear me-1"></i>
                            Metadata
                        </button>
                        </li>
                    </ul>
                    </div>

                    {/* Tab Content */}
                    <div className="p-3">
                    {/* Details Tab */}
                    {activeTab === 'details' && (
                        <div className="details-tab">
                        <div className="modern-card">
                            <div className="card-body p-3">
                            <h6 className="text-body mb-3">Audit Details</h6>
                            <div className="details-container bg-light p-3 rounded" style={{maxHeight: '300px', overflow: 'auto'}}>
                                <pre className="text-xs mb-0" style={{fontFamily: 'SFMono-Regular, Menlo, Monaco, Consolas, monospace'}}>
                                {JSON.stringify(details, null, 2)}
                                </pre>
                            </div>
                            <div className="d-flex justify-content-end gap-2 mt-3">
                                <button
                                className="btn btn-outline-secondary btn-sm"
                                onClick={handleCopyDetails}
                                >
                                <i className="bi bi-clipboard me-1"></i>
                                Copy
                                </button>
                                <button
                                className="btn btn-outline-primary btn-sm"
                                onClick={handleExportEntry}
                                >
                                <i className="bi bi-download me-1"></i>
                                Export
                                </button>
                            </div>
                            </div>
                        </div>
                        </div>
                    )}

                    {/* Changes Tab */}
                    {activeTab === 'changes' && changes && (
                        <div className="changes-tab">
                        <div className="modern-card">
                            <div className="card-body p-3">
                            <h6 className="text-body mb-3">Changes Detected</h6>
                            
                            {/* Before/After Comparison */}
                            {changes.before && changes.after && (
                                <div className="changes-comparison">
                                <div className="row g-3">
                                    <div className="col-md-6">
                                    <div className="change-section bg-danger-subtle p-3 rounded">
                                        <h6 className="text-danger text-xs mb-2">Before</h6>
                                        <pre className="text-xs mb-0" style={{fontFamily: 'SFMono-Regular, Menlo, Monaco, Consolas, monospace'}}>
                                        {JSON.stringify(changes.before, null, 2)}
                                        </pre>
                                    </div>
                                    </div>
                                    <div className="col-md-6">
                                    <div className="change-section bg-success-subtle p-3 rounded">
                                        <h6 className="text-success text-xs mb-2">After</h6>
                                        <pre className="text-xs mb-0" style={{fontFamily: 'SFMono-Regular, Menlo, Monaco, Consolas, monospace'}}>
                                        {JSON.stringify(changes.after, null, 2)}
                                        </pre>
                                    </div>
                                    </div>
                                </div>
                                </div>
                            )}

                            {/* Diff View */}
                            {changes.diff && (
                                <div className="changes-diff mt-3">
                                <pre className="bg-light p-3 rounded text-xs" style={{maxHeight: '200px', overflow: 'auto'}}>
                                    {JSON.stringify(changes.diff, null, 2)}
                                </pre>
                                </div>
                            )}

                            {/* Simple Changes */}
                            {!changes.before && !changes.diff && (
                                <div className="changes-simple">
                                <pre className="bg-light p-3 rounded text-xs" style={{maxHeight: '200px', overflow: 'auto'}}>
                                    {JSON.stringify(changes, null, 2)}
                                </pre>
                                </div>
                            )}
                            </div>
                        </div>
                        </div>
                    )}

                    {/* Metadata Tab */}
                    {activeTab === 'metadata' && (
                        <div className="metadata-tab">
                        <div className="modern-card">
                            <div className="card-body p-3">
                            <h6 className="text-body mb-3">System Metadata</h6>
                            
                            {/* User Information */}
                            <div className="mb-4">
                                <h6 className="text-body text-sm mb-2">User Information</h6>
                                <div className="row g-2">
                                <div className="col-md-6">
                                    <div className="text-muted text-xs">Name</div>
                                    <div className="text-body text-xs">{entry.user.name}</div>
                                </div>
                                <div className="col-md-6">
                                    <div className="text-muted text-xs">Email</div>
                                    <div className="text-body text-xs">{entry.user.email}</div>
                                </div>
                                {entry.user.role && (
                                    <div className="col-12">
                                    <div className="text-muted text-xs">Role</div>
                                    <div className="text-body text-xs">{entry.user.role}</div>
                                    </div>
                                )}
                                </div>
                            </div>

                            {/* Network Information */}
                            <div className="mb-4">
                                <h6 className="text-body text-sm mb-2">Network Information</h6>
                                <div className="row g-2">
                                <div className="col-md-6">
                                    <div className="text-muted text-xs">IP Address</div>
                                    <div className="text-body text-xs">
                                    <span className="badge bg-info-subtle text-info text-xs">
                                        {entry.ipAddress || 'Unknown'}
                                    </span>
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="text-muted text-xs">Location</div>
                                    <div className="text-body text-xs">
                                    {entry.location || 'Not available'}
                                    </div>
                                </div>
                                </div>
                            </div>

                            {/* Device Information */}
                            <div className="mb-4">
                                <h6 className="text-body text-sm mb-2">Device Information</h6>
                                <div className="row g-2">
                                <div className="col-md-6">
                                    <div className="text-muted text-xs">Browser</div>
                                    <div className="text-body text-xs">
                                    {getBrowserInfo(entry.userAgent)}
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="text-muted text-xs">Operating System</div>
                                    <div className="text-body text-xs">
                                    {getOSInfo(entry.userAgent)}
                                    </div>
                                </div>
                                <div className="col-12">
                                    <div className="text-muted text-xs">User Agent</div>
                                    <div className="text-body text-xs small">
                                    <code className="text-xs">{entry.userAgent || 'Not available'}</code>
                                    </div>
                                </div>
                                </div>
                            </div>

                            {/* Additional Metadata */}
                            {(entry.sessionId || entry.correlationId) && (
                                <div>
                                <h6 className="text-body text-sm mb-2">Additional Metadata</h6>
                                <div className="row g-2">
                                    {entry.sessionId && (
                                    <div className="col-md-6">
                                        <div className="text-muted text-xs">Session ID</div>
                                        <div className="text-body text-xs">
                                        <code className="text-xs">{entry.sessionId}</code>
                                        </div>
                                    </div>
                                    )}
                                    {entry.correlationId && (
                                    <div className="col-md-6">
                                        <div className="text-muted text-xs">Correlation ID</div>
                                        <div className="text-body text-xs">
                                        <code className="text-xs">{entry.correlationId}</code>
                                        </div>
                                    </div>
                                    )}
                                </div>
                                </div>
                            )}
                            </div>
                        </div>
                        </div>
                    )}
                    </div>
                </>
                )}
            </div>

            {/* Footer Actions */}
            <div className="offcanvas-footer border-top p-3">
                <div className="d-flex justify-content-between">
                <div className="d-flex align-items-center">
                    <span className="text-muted text-xs me-2">Status:</span>
                    <span className="badge bg-success-subtle text-success text-xs">
                    <i className="bi bi-check-circle me-1"></i>
                    Verified
                    </span>
                </div>
                <div className="d-flex gap-2">
                    <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={onClose}
                    disabled={loading}
                    >
                    Close
                    </button>
                    <button
                    className="btn btn-primary btn-sm"
                    onClick={handleExportEntry}
                    disabled={loading}
                    >
                    <i className="bi bi-download me-1"></i>
                    Export
                    </button>
                </div>
                </div>
            </div>

            {/* Audit Trail Badge */}
            <div className="position-absolute top-0 start-0 translate-middle mt-1 ms-5">
                <div className="badge bg-dark text-white py-1 px-2" style={{fontSize: '0.6rem'}}>
                <i className="bi bi-shield-check me-1"></i>
                Audit Trail
                </div>
            </div>
        </div>
    </>
  );
}
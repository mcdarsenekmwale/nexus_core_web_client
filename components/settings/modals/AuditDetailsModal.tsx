import { AuditLogEntry } from "../../../types/AuditLogEntry";

interface AuditDetailsModalProps{
    showEntry: string;
    onClick:any;
    formatAction: any;
    formatResourceType: any;
    entries: AuditLogEntry[]
}

export default function AuditDetailsModal({showEntry, onClick, formatAction, formatResourceType, entries}: AuditDetailsModalProps) {
    return (
        <div className={`modal fade ${showEntry ?'show d-block':''}`} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg">
              <div className="modal-content">
                <div className="modal-header">
                  <h5 className="modal-title">Audit Log Details</h5>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={() => onClick}
                  ></button>
                </div>
                <div className="modal-body">
                  {(() => {
                    const entry = entries.find(e => e.id === showEntry);
                    if (!entry) return null;
                    
                    return (
                      <div className="row">
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Timestamp</label>
                          <div className="form-control bg-light">
                            {new Date(entry.timestamp).toLocaleString()}
                          </div>
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">User</label>
                          <div className="form-control bg-light">
                            {entry.user.name} ({entry.user.email})
                          </div>
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Action</label>
                          <div className="form-control bg-light">
                            {formatAction(entry.action)}
                          </div>
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">Resource</label>
                          <div className="form-control bg-light">
                            {formatResourceType(entry.resourceType)}: {entry.resourceName}
                          </div>
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">IP Address</label>
                          <div className="form-control bg-light">
                            {entry.ipAddress}
                          </div>
                        </div>
                        <div className="col-md-6 mb-3">
                          <label className="form-label">User Agent</label>
                          <div className="form-control bg-light">
                            {entry.userAgent}
                          </div>
                        </div>
                        <div className="col-12 mb-3">
                          <label className="form-label">Details</label>
                          <pre className="form-control bg-light" style={{ minHeight: '200px' }}>
                            {JSON.stringify(entry.details, null, 2)}
                          </pre>
                        </div>
                      </div>
                    );
                  })()}
                </div>
                <div className="modal-footer">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => onClick}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
    );
}
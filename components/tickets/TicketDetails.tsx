import { Ticket } from "../../types/Ticket";


interface TicketDetailsProps {
  ticket: Ticket;
}

export default function TicketDetails({ ticket }: TicketDetailsProps) {
  return (
    <div className="row">
      <div className="col-md-7">
        {/* Description */}
        <div className="mb-4">
          <h5 className="text-body mb-3">
            <i className="bi bi-card-text text-primary me-2"></i>
            Description
          </h5>
          <div className="bg-body rounded p-3">
            <p className="mb-0 text-body text-sm">{ticket.description}</p>
          </div>
        </div>

        {/* Attachments */}
        <div className="mb-4">
          <h5 className="text-body mb-3">
            <i className="bi bi-paperclip text-primary me-2"></i>
            Attachments
          </h5>
          <div className="d-flex gap-2 flex-wrap">
            <div className="attachment-card">
              <div className="attachment-icon">
                <i className="bi bi-file-earmark-text"></i>
              </div>
              <div className="attachment-info">
                <div className="attachment-name">error_logs.txt</div>
                <div className="attachment-size">2.4 MB</div>
              </div>
              <button className="attachment-action">
                <i className="bi bi-download"></i>
              </button>
            </div>
            
            <div className="attachment-card">
              <div className="attachment-icon">
                <i className="bi bi-image"></i>
              </div>
              <div className="attachment-info">
                <div className="attachment-name">screenshot.png</div>
                <div className="attachment-size">1.1 MB</div>
              </div>
              <button className="attachment-action">
                <i className="bi bi-download"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="col-md-5">
        {/* Ticket Information */}
        <div className="modern-card">
          <div className="card-header">
            <h6 className="card-title mb-0 ">
              <i className="bi bi-info-circle me-2"></i>
              Ticket Information
            </h6>
          </div>
          <div className="card-body">
            <div className="info-item">
              <div className="info-label">Ticket ID</div>
              <div className="info-value">{ticket.id}</div>
            </div>
            
            <div className="info-item">
              <div className="info-label">Created</div>
              <div className="info-value">
                {new Date(ticket.createdAt).toLocaleDateString()} at{' '}
                {new Date(ticket.createdAt).toLocaleTimeString()}
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-label">Last Updated</div>
              <div className="info-value">
                {new Date(ticket.updatedAt).toLocaleDateString()} at{' '}
                {new Date(ticket.updatedAt).toLocaleTimeString()}
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-label">SLA Status</div>
              <div className="info-value">
                <span className={`badge ${
                  ticket.slaStatus === 'within_sla' ? 'badge-success' : 
                  ticket.slaStatus === 'at_risk' ? 'badge-warning' : 'badge-error'
                }`}>
                  {ticket.slaStatus.replace('_', ' ')}
                </span>
              </div>
            </div>
            
            <div className="info-item">
              <div className="info-label">Department</div>
              <div className="info-value text-capitalize">{ticket.assignedDepartment}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
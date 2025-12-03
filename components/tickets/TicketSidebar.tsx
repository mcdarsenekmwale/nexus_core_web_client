import { useAssign } from '../../lib/hooks/useAssign';
import { Ticket } from '../../types/Ticket';

interface TicketSidebarProps {
  ticket: Ticket;
  onAssign: any
}

export default function TicketSidebar(props: TicketSidebarProps) {

    const {setShowAssignModal} = useAssign();
  return (
    <div className="sidebar-cards">
      {/* Assigned To */}
      <div className="modern-card mb-4">
        <div className="card-header">
          <h6 className="card-title mb-0">
            <i className="bi bi-person me-2"></i>
            Assigned To
          </h6>
        </div>
        <div className="card-body">
          {props.ticket.assignedTo ? (
            <div className="assigned-user">
              <div className="user-avatar large">
                JD
              </div>
              <div className="user-info">
                <div className="user-name">John Doe</div>
                <div className="user-role">IT Support Specialist</div>
                <div className="user-status">
                  <span className="status-indicator online"></span>
                  Online
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-3">
              <i className="bi bi-person-x text-muted fs-1 mb-2"></i>
              <div className="text-muted">Not assigned</div>
              <button className="btn btn-primary btn-sm mt-2" onClick={props.onAssign}>
                <i className="bi bi-person-plus me-1"></i>
                Assign Ticket
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Related Tickets */}
      <div className="modern-card mb-4">
        <div className="card-header">
          <h6 className="card-title mb-0">
            <i className="bi bi-link-45deg me-2"></i>
            Related Tickets
          </h6>
        </div>
        <div className="card-body">
          <div className="related-ticket">
            <div className="ticket-title">Login authentication issue</div>
            <div className="ticket-meta">
              <span className="badge badge-warning">In Progress</span>
              <span className="text-muted2">#TKT-001</span>
            </div>
          </div>
          <div className="related-ticket">
            <div className="ticket-title">Password reset not working</div>
            <div className="ticket-meta">
              <span className="badge badge-success">Resolved</span>
              <span className="text-muted2">#TKT-045</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="modern-card">
        <div className="card-header">
          <h6 className="card-title mb-0">
            <i className="bi bi-lightning me-2"></i>
            Quick Actions
          </h6>
        </div>
        <div className="card-body">
          <div className="d-grid gap-2">
            <button className="btn btn-outline-primary btn-sm">
              <i className="bi bi-telephone me-2"></i>
              Call Requester
            </button>
            <button className="btn btn-outline-primary btn-sm">
              <i className="bi bi-envelope me-2"></i>
              Email Update
            </button>
            <button className="btn btn-outline-primary btn-sm">
              <i className="bi bi-clock me-2"></i>
              Set Reminder
            </button>
            <button className="btn btn-outline-primary btn-sm">
              <i className="bi bi-share me-2"></i>
              Share Ticket
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
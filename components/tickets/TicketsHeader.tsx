interface TicketsHeaderProps {
    ticketCount: number;
    onCreateTicket: () => void;
  }
  
  export default function TicketsHeader({ ticketCount, onCreateTicket }: TicketsHeaderProps) {
    return (
      <div className="border-b border-gray-200">
        <div className="container-fluid py-2">
          <div className="row align-items-center">
            <div className="col">
              <div className="d-flex align-items-center">
                <div className="flex-shrink-0">
                  <div className="bg-primary rounded-1 px-3 py-2">
                    <i className="bi bi-ticket-detailed text-white fs-4"></i>
                  </div>
                </div>
                <div className="flex-grow-1 ms-4">
                  <h1 className="h4 mb-1 text-gray-900">Support Tickets</h1>
                  <p className="fs-8 mb-0 text-muted">
                    Manage and track all support requests in one place
                    {ticketCount > 0 && ` • ${ticketCount} tickets`}
                  </p>
                </div>
              </div>
            </div>
            <div className="col-auto">
              <div className="d-flex gap-3 align-items-center">
                {/* Quick Stats */}
                <div className="text-end d-none d-md-block">
                  <div className="text-xs text-muted">Avg. Response Time</div>
                  <div className="fw-lightbold text-sm text-success">2.5 hours</div>
                </div>
                
                {/* Create Ticket Button */}
                <button
                  onClick={onCreateTicket}
                  className="btn btn-primary btn-sm rounded-1"
                >
                  <i className="bi bi-plus-circle me-2"></i>
                  Create Ticket
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
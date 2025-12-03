import Link from 'next/link';
import { Ticket } from '@nexuscore/shared-types';

interface TicketsTableProps {
  tickets: Ticket[];
  loading: boolean;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  onPageChange: (page: number) => void;
  onRefresh: () => void;
  error: any;
}

export default function TicketsTable({
  tickets,
  loading,
  pagination,
  onPageChange,
  onRefresh,
  error
}: TicketsTableProps) {
  
  const getStatusBadgeClass = (status: string) => {
    const classes = {
      open: 'badge-primary',
      in_progress: 'badge-warning',
      resolved: 'badge-success',
      closed: 'badge-secondary'
    };
    return classes[status as keyof typeof classes] || 'badge-secondary';
  };

  const getPriorityBadgeClass = (priority: string) => {
    const classes = {
      low: 'badge-success',
      medium: 'badge-warning',
      high: 'badge-danger',
      critical: 'badge-danger'
    };
    return classes[priority as keyof typeof classes] || 'badge-secondary';
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      technical: '🔧',
      hr: '👥',
      facilities: '🏢',
      finance: '💰'
    };
    return icons[category as keyof typeof icons] || '📋';
  };

  const textTruncate = (text:string, length: number = 120): string =>{
    return String(text).substring(0, length).concat(' ...');
  }

  if (loading && tickets.length === 0) {
    return (
      <div className="modern-card">
        <div className="card-body">
          <div className="text-center py-5">
            <div className="spinner-border text-primary mb-3" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
            <p className="text-muted">Loading tickets...</p>
          </div>
        </div>
      </div>
    );
  }

  if (tickets.length === 0) {
    return (
      <div className="modern-card">
        <div className="card-body">
          <div className="text-center py-5">
            <i className="bi bi-inbox display-1 text-muted mb-3"></i>
            <h5 className="text-gray-900 mb-2">No tickets found</h5>
            <p className="text-muted mb-4">
              There are no tickets matching your current filters.
            </p>
            <button onClick={onRefresh} className="btn btn-primary">
              <i className="bi bi-arrow-clockwise me-2"></i>
              Refresh
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modern-card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <h5 className="card-title mb-0 h6">All Tickets</h5>
        <div className="d-flex gap-2 align-items-center">
          <span className="text-muted text-sm">
            Showing {((pagination.page - 1) * pagination.limit) + 1}-
            {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total}
          </span>
          <button 
            onClick={onRefresh}
            className="btn btn-outline-secondary btn-sm"
            disabled={loading}
          >
            <i className={`${loading ? 'spinner-border spinner-border-sm' : 'bi bi-arrow-clockwise '}`}></i>
          </button>
        </div>
      </div>
      
      <div className="card-body p-0">
        <div className="table-responsive">
          <table className="table table-hover align-middle">
            <thead className="bg-table-header">
              <tr>
                <th scope="col" className="ps-3">Ticket</th>
                <th scope="col">Category</th>
                <th scope="col">Priority</th>
                <th scope="col">Status</th>
                <th scope="col">Assignee</th>
                <th scope="col">Created</th>
                <th scope="col" className="pe-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="cursor-pointer">
                  <td className="ps-3">
                    <Link 
                      href={`/tickets/${ticket.id}`}
                      className="text-decoration-none text-body"
                    >
                      <div className="d-flex align-items-start">
                        <span className="me-2 mt-1">{getCategoryIcon(ticket.category)}</span>
                        <div>
                          <div className="fw-lightbold fs-8 text-truncate" style={{ maxWidth: '250px' }}>
                            {ticket.title}
                          </div>
                          <small className="text-muted2 text-xs text-wrap  d-block" style={{ maxWidth: '250px' }}>
                            {textTruncate(ticket.description, 70)}
                          </small>
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td>
                    <span className="text-capitalize text-sm text-body">{ticket.category}</span>
                  </td>
                  <td>
                    <span className={`badge ${getPriorityBadgeClass(ticket.priority)}`}>
                      {ticket.priority}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${getStatusBadgeClass(ticket.status)}`}>
                      {ticket.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td>
                    {ticket.assignedTo ? (
                      <div className="d-flex align-items-center">
                        <div className="avatar-sm bg-primary rounded-circle d-flex align-items-center justify-content-center me-2">
                          <span className="text-white text-xs fw-bold">
                            {ticket.assignedTo.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <span className="small text-muted2 text-xs">Tech Support</span>
                      </div>
                    ) : (
                      <span className="text-muted2 small text-xs">Unassigned</span>
                    )}
                  </td>
                  <td>
                    <small className="text-muted text-xs">
                      {new Date(ticket.createdAt).toLocaleDateString()}
                    </small>
                  </td>
                  <td className="pe-4">
                    <div className="d-flex gap-2">
                      <Link 
                        href={`/tickets/${ticket.id}`}
                        className="btn btn-outline-primary btn-sm rounded-circle"
                        title="View details"
                      >
                        <i className="bi bi-eye"></i>
                      </Link>
                      <button 
                        className="btn btn-outline-secondary btn-sm rounded-circle"
                        title="Quick actions"
                      >
                        <i className="bi bi-three-dots"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="card-footer">
          <div className="d-flex justify-content-between align-items-center">
            <small className="text-muted">
              Page {pagination.page} of {pagination.totalPages}
            </small>
            
            <div className="d-flex gap-2">
              <button
                className="btn btn-outline-primary btn-sm"
                disabled={pagination.page === 1}
                onClick={() => onPageChange(pagination.page - 1)}
              >
                <i className="bi bi-chevron-left"></i> Previous
              </button>
              
              <button
                className="btn btn-outline-primary btn-sm"
                disabled={pagination.page === pagination.totalPages}
                onClick={() => onPageChange(pagination.page + 1)}
              >
                Next <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
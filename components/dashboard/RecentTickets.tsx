import { Ticket } from '@nexuscore/shared-types';
import Link from 'next/link';

interface RecentTicketsProps {
  tickets: Ticket[];
}

export default function RecentTickets({ tickets }: RecentTicketsProps) {
 
  const getPriorityBadgeClass = (priority: string) => {
    const classes = {
      low: 'badge-success',
      medium: 'badge-warning',
      high: 'badge-error',
      critical: 'badge-error'
    };
    return classes[priority as keyof typeof classes] || 'badge-secondary';
  };

  const getStatusBadgeClass = (status: string) => {
    const classes = {
      open: 'badge-primary',
      in_progress: 'badge-warning',
      resolved: 'badge-success',
      closed: 'badge-secondary'
    };
    return classes[status as keyof typeof classes] || 'badge-secondary';
  };

  return (
    <div className="modern-card">
      <div className="card-header d-flex justify-content-between align-items-center">
        <div>
          <h3 className="card-title text-color">Recent Tickets</h3>
          <p className="card-subtitle">Latest support requests from your team</p>
        </div>
        <Link href="/dashboard/tickets" className="btn btn-outline-primary btn-sm">
          View All
        </Link>
      </div>
      <div className="card-body p-0">
        {tickets.length === 0 ? (
          <div className="text-center py-5">
            <div className="text-muted">No tickets found</div>
          </div>
        ) : (
          <div className="modern-table border-top-radius-0">
            <table className="table table-hover ">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Created</th>
                </tr>
              </thead>
              <tbody>
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="cursor-pointer">
                    <td>
                      <div className="fw-lightbold fs-7">{ticket.title}</div>
                      <small className="text-muted text-capitalize fs-8">{ticket.category}</small>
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
                      <div className="text-sm text-muted">
                        {new Date(ticket.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
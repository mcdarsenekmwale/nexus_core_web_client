import Link from 'next/link';

export default function QuickActions() {
  // In QuickActions.tsx - Update the actions array:
const actions = [
    {
      title: 'Create Ticket',
      description: 'Submit a new support request',
      icon: 'bi-ticket-perforated',
      href: '/dashboard/tickets/new',
      color: 'primary'
    },
    {
      title: 'Request Leave',
      description: 'Submit time off request',
      icon: 'bi-airplane',
      href: '/dashboard/leave/new',
      color: 'success'
    },
    {
      title: 'Clock In/Out',
      description: 'Record your attendance',
      icon: 'bi-clock',
      href: '/dashboard/attendance',
      color: 'warning'
    },
    {
      title: 'Asset Request',
      description: 'Request equipment or tools',
      icon: 'bi-laptop',
      href: '/dashboard/requests/new',
      color: 'info'
    }
  ];
  

  return (
    <div className="modern-card">
      <div className="card-header">
        <h3 className="card-title text-color">Quick Actions</h3>
        <p className="card-subtitle">Frequently used actions</p>
      </div>
      <div className="card-body">
        <div className="row g-3">
          {actions.map((action, index) => (
            <div key={index} className="col-6">
              <Link 
                href={action.href}
                className="d-block p-3 text-decoration-none border rounded-3 text-dark hover-lift"
                style={{ 
                  borderColor: 'var(--bs-border-color)',
                  transition: 'all 0.2s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <div className="d-flex align-items-center">
                    <div 
                        className="flex-shrink-0 rounded-2 d-flex align-items-center justify-content-center me-3"
                        style={{
                        width: '40px',
                        height: '40px',
                        background: `var(--bs-${action.color}-bg-subtle)`,
                        color: `var(--bs-${action.color})`
                        }}
                    >
                        <i className={action.icon} style={{ fontSize: '1.25rem' }}></i>
                    </div>
                  <div className="flex-grow-1">
                    <div className="fw-semibold text-sm text-body">{action.title}</div>
                    <small className="text-muted">{action.description}</small>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
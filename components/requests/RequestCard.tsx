'use client';

import Link from 'next/link';
import { AssetRequest, RequestStatus } from '../../types/Asset';

interface RequestCardProps {
  request: AssetRequest;
  canApprove: boolean;
}

export default function RequestCard({ request, canApprove }: RequestCardProps) {
  const getStatusBadgeClass = (status: RequestStatus) => {
    const classes = {
      pending: 'warning',
      under_review: 'info',
      approved: 'success',
      rejected: 'danger',
      fulfilled: 'primary',
      cancelled: 'secondary'
    };
    return `bg-${classes[status] || 'secondary'}-subtle text-${classes[status] || 'secondary'}`;
  };

  const getUrgencyBadgeClass = (urgency: string) => {
    const classes = {
      low: 'success',
      medium: 'primary',
      high: 'warning',
      critical: 'danger'
    };
    return `bg-${classes[urgency as keyof typeof classes] || 'secondary'}-subtle text-${classes[urgency as keyof typeof classes] || 'secondary'}`;
  };

  const getAssetIcon = (assetType: string) => {
    const icons: Record<string, string> = {
      laptop: 'laptop',
      desktop: 'pc-display',
      monitor: 'display',
      phone: 'phone',
      tablet: 'tablet',
      printer: 'printer',
      server: 'hdd-stack',
      network: 'router',
      software: 'code-slash',
      accessory: 'usb-drive',
      furniture: 'chair',
      other: 'box'
    };
    return icons[assetType.toLowerCase()] || 'box';
  };

  const getStatusIcon = (status: RequestStatus) => {
    const icons = {
      pending: 'bi-clock',
      under_review: 'bi-eye',
      approved: 'bi-check-circle',
      rejected: 'bi-x-circle',
      fulfilled: 'bi-box-check',
      cancelled: 'bi-dash-circle'
    };
    return icons[status] || 'bi-question-circle';
  };

  const isOverdue = () => {
    if (request.status === 'pending' && request.createdAt) {
      const created = new Date(request.createdAt);
      const now = new Date();
      const diffHours = (now.getTime() - created.getTime()) / (1000 * 60 * 60);
      return diffHours > 48; // Overdue if pending for more than 48 hours
    }
    return false;
  };

  return (
    <div className="request-card modern-card hover-lift h-100">
      <div className="card-body p-3">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <div className="d-flex align-items-center mb-2">
              <div className={`icon-wrapper bg-light rounded-2 p-2 me-3`}>
                <i className={`bi bi-${getAssetIcon(request.assetType)} text-primary fs-5`}></i>
              </div>
              <div>
                <h6 className="card-title text-body mb-0">{request.requestNumber}</h6>
                <div className="text-muted text-xs">{request.assetType?.toString().replace('_', ' ')}</div>
              </div>
            </div>
          </div>
          <div className="dropdown">
            <button 
              className="btn btn-sm btn-link text-muted p-0"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="bi bi-three-dots-vertical"></i>
            </button>
            <ul className="dropdown-menu custom-dropdown-menu dropdown-menu-end">
              <li>
                <Link 
                  href={`/requests/${request.id}`}
                  className="dropdown-item text-xs"
                >
                  <i className="bi bi-eye me-2"></i>
                  View Details
                </Link>
              </li>
              {canApprove && request.status === 'pending' && (
                <li>
                  <Link 
                    href={`/requests/${request.id}/review`}
                    className="dropdown-item text-xs"
                  >
                    <i className="bi bi-check-circle me-2"></i>
                    Review Request
                  </Link>
                </li>
              )}
              <li>
                <button className="dropdown-item text-xs text-danger">
                  <i className="bi bi-trash me-2"></i>
                  Delete
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Description */}
        <p className="text-muted text-xs mb-3 line-clamp-2">{request.reason}</p>

        {/* Badges */}
        <div className="d-flex flex-wrap gap-2 mb-3">
          <span className={`badge ${getUrgencyBadgeClass(request.urgency)} text-xs`}>
            <i className="bi bi-lightning me-1"></i>
            {request.urgency}
          </span>
          <span className={`badge ${getStatusBadgeClass(request.status)} d-inline-flex align-items-center text-xs`}>
            <i className={`${getStatusIcon(request.status)} me-1`}></i>
            {request.status.replace('_', ' ')}
          </span>
          {isOverdue() && (
            <span className="badge bg-danger-subtle text-danger text-xs">
              <i className="bi bi-exclamation-triangle me-1"></i>
              Overdue
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="d-flex justify-content-between align-items-center pt-3 border-top">
          <div>
            <div className="text-muted text-xs">Quantity</div>
            <div className="fw-semibold text-body">{request.quantity}</div>
          </div>
          <div>
            <div className="text-muted text-xs">Requested</div>
            <div className="text-sm text-body">
              {new Date(request.createdAt).toLocaleDateString()}
            </div>
          </div>
          <div className="d-flex gap-1">
            <Link 
              href={`/requests/${request.id}`}
              className="btn btn-outline-primary btn-sm rounded-pill"
              title="View Details"
            >
              <i className="bi bi-eye"></i>
            </Link>
            {canApprove && request.status === 'pending' && (
              <Link 
                href={`/requests/${request.id}/review`}
                className="btn btn-outline-success btn-sm"
                title="Review Request"
              >
                <i className="bi bi-check-circle"></i>
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
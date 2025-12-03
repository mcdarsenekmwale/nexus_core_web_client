import { AssetRequest, RequestStatus } from "../../types/Asset";
import Link from 'next/link';

// Request Row Component for List View
export const RequestRow = ({ request, canApprove }: { request: AssetRequest; canApprove: boolean }) => {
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

  return (
    <tr className="border-bottom cursor-pointer">
      <td className="ps-3">
        <div>
          <div className="fw-semibold text-body text-sm">{request.requestNumber}</div>
          <div className="text-muted text-xs line-clamp-1">{request.reason}</div>
        </div>
      </td>
      <td>
        <div className="d-flex align-items-center">
          <div className={`icon-wrapper bg-light rounded-2 p-2 me-2`}>
            <i className={`bi bi-${getAssetIcon(request.assetType)} text-primary`}></i>
          </div>
          <span className="text-capitalize text-sm">
            {request.assetType?.toString().replace('_', ' ')}
          </span>
        </div>
      </td>
      <td>
        <div className="text-center">
          <span className="badge bg-light text-body">{request.quantity}</span>
        </div>
      </td>
      <td>
        <span className={`badge ${getUrgencyBadgeClass(request.urgency)} text-xs`}>
          {request.urgency}
        </span>
      </td>
      <td>
        <span className={`badge ${getStatusBadgeClass(request.status)} d-inline-flex align-items-center text-xs`}>
          <i className={`${getStatusIcon(request.status)} me-1`}></i>
          {request.status.replace('_', ' ')}
        </span>
      </td>
      <td>
        <div className="text-sm text-muted">
          {new Date(request.createdAt).toLocaleDateString()}
        </div>
      </td>
      <td className="pe-3">
        <div className="d-flex gap-2">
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
              className="btn btn-outline-success btn-sm rounded-pill"
              title="Review Request"
            >
              <i className="bi bi-check-circle"></i>
            </Link>
          )}
        </div>
      </td>
    </tr>
  );
};

// Helper function for asset icons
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
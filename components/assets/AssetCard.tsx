'use client';

import { Asset } from '../../types/Asset';

interface AssetCardProps {
  asset: Asset;
  onEdit: (asset: Asset) => void;
  onDelete: (assetId: string) => void;
  onMaintenance: (asset: Asset) => void;
  onAssign: (assetId: string, assigneeId: string) => void;
  onReturn: (assetId: string) => void;
}

export default function AssetCard({ 
  asset, 
  onEdit, 
  onDelete, 
  onMaintenance,
  onAssign,
  onReturn
}: AssetCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available': return 'success';
      case 'assigned': return 'primary';
      case 'maintenance': return 'warning';
      case 'retired': return 'secondary';
      case 'lost': return 'danger';
      default: return 'secondary';
    }
  };

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case 'excellent': return 'success';
      case 'good': return 'info';
      case 'fair': return 'warning';
      case 'poor': return 'danger';
      case 'broken': return 'dark';
      default: return 'secondary';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'laptop': return 'bi-laptop';
      case 'mobile': return 'bi-phone';
      case 'tablet': return 'bi-tablet';
      case 'monitor': return 'bi-display';
      case 'accessory': return 'bi-headset';
      case 'furniture': return 'bi-chair';
      default: return 'bi-box';
    }
  };

  const isMaintenanceDue = asset.nextMaintenance && new Date(asset.nextMaintenance) <= new Date();
  const isWarrantyExpiring = asset.warrantyExpiry && 
    new Date(asset.warrantyExpiry) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  return (
    <div className="asset-card modern-card h-100">
      <div className="card-body p-3">
        {/* Header */}
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className="d-flex align-items-center gap-2">
            <div className={`category-icon bg-${getStatusColor(asset.status)}-subtle p-2`} style={{borderRadius: '6px'}}>
              <i className={`${getCategoryIcon(asset.category)} text-${getStatusColor(asset.status)}`}></i>
            </div>
            <div>
              <h6 className="card-title text-body mb-0 text-sm">{asset.name}</h6>
              <div className="text-muted text-xs">{asset.brand} {asset.model}</div>
            </div>
          </div>
          <div className="dropdown">
            <button 
              className="btn btn-sm btn-link text-muted p-0 px-1 rounded-circle"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="bi bi-three-dots-vertical"></i>
            </button>
            <ul className="dropdown-menu custom-dropdown-menu  dropdown-menu-end">
              <li>
                <button 
                  className="dropdown-item text-xs"
                  onClick={() => onEdit(asset)}
                >
                  <i className="bi bi-pencil me-2"></i>
                  Edit
                </button>
              </li>
              {asset.status === 'available' && (
                <li>
                  <button 
                    className="dropdown-item text-xs"
                    onClick={() => onAssign(asset.id, 'current-user')}
                  >
                    <i className="bi bi-person-plus me-2"></i>
                    Assign to Me
                  </button>
                </li>
              )}
              {asset.status === 'assigned' && (
                <li>
                  <button 
                    className="dropdown-item text-xs"
                    onClick={() => onReturn(asset.id)}
                  >
                    <i className="bi bi-arrow-return-left me-2"></i>
                    Return Asset
                  </button>
                </li>
              )}
              <li>
                <button 
                  className="dropdown-item text-xs"
                  onClick={() => onMaintenance(asset)}
                >
                  <i className="bi bi-tools me-2"></i>
                  Log Maintenance
                </button>
              </li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <button 
                  className="dropdown-item text-xs text-danger"
                  onClick={() => onDelete(asset.id)}
                >
                  <i className="bi bi-trash me-2"></i>
                  Delete
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Serial Number */}
        <div className="mb-2">
          <span className="text-muted text-xs">Serial: </span>
          <span className="text-body text-xs">{asset.serialNumber}</span>
        </div>

        {/* Status and Condition */}
        <div className="d-flex justify-content-between align-items-center mb-3">
          <span className={`badge bg-${getStatusColor(asset.status)}-subtle text-${getStatusColor(asset.status)} text-xs`}>
            {asset.status}
          </span>
          <span className={`badge bg-${getConditionColor(asset.condition)}-subtle text-${getConditionColor(asset.condition)} text-xs`}>
            {asset.condition}
          </span>
        </div>

        {/* Assignment Info */}
        {asset.assignedTo && (
          <div className="mb-2 p-2 bg-light rounded">
            <div className="d-flex align-items-center gap-2">
              <i className="bi bi-person text-primary"></i>
              <div>
                <div className="text-body text-xs">Assigned to {asset.assignedToName}</div>
                <div className="text-muted text-xs">
                  Since {asset.assignedDate ? new Date(asset.assignedDate).toLocaleDateString() : 'N/A'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Financial Info */}
        <div className="row text-center mb-2">
          <div className="col-6">
            <div className="text-xs text-muted">Purchase Price</div>
            <div className="text-body text-sm fw-semibold">${asset.purchasePrice}</div>
          </div>
          <div className="col-6">
            <div className="text-xs text-muted">Current Value</div>
            <div className="text-body text-sm fw-semibold">${asset.currentValue}</div>
          </div>
        </div>

        {/* Location and Department */}
        <div className="d-flex justify-content-between mb-2">
          <div>
            <span className="text-muted text-xs">Location: </span>
            <span className="text-body text-xs">{asset.location}</span>
          </div>
          <div>
            <span className="text-muted text-xs">Dept: </span>
            <span className="text-body text-xs">{asset.department}</span>
          </div>
        </div>

        {/* Maintenance Alerts */}
        <div className="mt-3">
          {isMaintenanceDue && (
            <div className="alert alert-warning text-xs rounded-0 py-1 mb-1">
              <i className="bi bi-exclamation-triangle me-1"></i>
              <small>Maintenance overdue</small>
            </div>
          )}
          {isWarrantyExpiring && (
            <div className="alert alert-danger text-xs rounded-0 py-1">
              <i className="bi bi-clock me-1"></i>
              <small>Warranty expiring soon</small>
            </div>
          )}
          {asset.nextMaintenance && !isMaintenanceDue && (
            <div className="text-muted text-xs">
              <i className="bi bi-calendar me-1"></i>
              Next maintenance: {new Date(asset.nextMaintenance).toLocaleDateString()}
            </div>
          )}
        </div>

        {/* Tags */}
        {asset.tags && asset.tags.length > 0 && (
          <div className="mt-2 pt-2 border-top">
            <div className="d-flex flex-wrap gap-1">
              {asset.tags.map((tag, index) => (
                <span key={index} className="badge bg-light text-body text-xs">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
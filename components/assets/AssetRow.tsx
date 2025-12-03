'use client';

import { Asset } from '../../types/Asset';

interface AssetRowProps {
  asset: Asset;
  isSelected: boolean;
  onSelect: (assetId: string) => void;
  onEdit: (asset: Asset) => void;
  onDelete: (assetId: string) => void;
  onMaintenance: (asset: Asset) => void;
  onAssign: (assetId: string, assigneeId: string) => void;
  onReturn: (assetId: string) => void;
}

export default function AssetRow({ 
  asset, 
  isSelected, 
  onSelect, 
  onEdit, 
  onDelete, 
  onMaintenance,
  onAssign,
  onReturn
}: AssetRowProps) {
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
    <tr className={isSelected ? 'table-active' : ''}>
      {/* Checkbox */}
      <td className="ps-3">
        <div className="form-check">
          <input
            className="form-check-input"
            type="checkbox"
            checked={isSelected}
            onChange={() => onSelect(asset.id)}
          />
        </div>
      </td>

      {/* Asset Details */}
      <td>
        <div className="d-flex align-items-center gap-2">
          <div className={`category-icon bg-${getStatusColor(asset.status)}-subtle p-2`} style={{borderRadius: '6px'}}>
            <i className={`${getCategoryIcon(asset.category)} text-${getStatusColor(asset.status)}`}></i>
          </div>
          <div>
            <div className="text-body text-sm fw-semibold">{asset.name}</div>
            <div className="text-muted text-xs">{asset.brand} {asset.model}</div>
          </div>
          {(isMaintenanceDue || isWarrantyExpiring) && (
            <div className="ms-2">
              {isMaintenanceDue && (
                <i className="bi bi-exclamation-triangle text-warning" title="Maintenance overdue"></i>
              )}
              {isWarrantyExpiring && (
                <i className="bi bi-clock text-danger" title="Warranty expiring soon"></i>
              )}
            </div>
          )}
        </div>
      </td>

      {/* Category */}
      <td>
        <span className="text-capitalize text-body text-xs">{asset.category}</span>
      </td>

      {/* Serial Number */}
      <td>
        <code className="text-xs text-muted">{asset.serialNumber}</code>
      </td>

      {/* Status */}
      <td className="text-center">
        <div className="dropdown">
          <button
            className={`btn btn-sm bg-${getStatusColor(asset.status)}-subtle text-${getStatusColor(asset.status)} border-0 text-xs`}
            type="button"
            data-bs-toggle="dropdown"
          >
            {asset.status}
          </button>
          <ul className="dropdown-menu">
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onEdit({ ...asset, status: 'available' })}
              >
                <i className="bi bi-check-circle me-2"></i>
                Available
              </button>
            </li>
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onEdit({ ...asset, status: 'assigned' })}
              >
                <i className="bi bi-person me-2"></i>
                Assigned
              </button>
            </li>
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onEdit({ ...asset, status: 'maintenance' })}
              >
                <i className="bi bi-tools me-2"></i>
                Maintenance
              </button>
            </li>
            <li>
              <button
                className="dropdown-item text-xs"
                onClick={() => onEdit({ ...asset, status: 'retired' })}
              >
                <i className="bi bi-archive me-2"></i>
                Retired
              </button>
            </li>
          </ul>
        </div>
      </td>

      {/* Condition */}
      <td className="text-center">
        <span className={`badge bg-${getConditionColor(asset.condition)}-subtle text-${getConditionColor(asset.condition)} text-xs`}>
          {asset.condition}
        </span>
      </td>

      {/* Current Value */}
      <td className="text-end">
        <div className="text-body text-sm fw-semibold">${asset.currentValue}</div>
        <div className="text-muted text-xs">
          <s>${asset.purchasePrice}</s>
        </div>
      </td>

      {/* Assigned To */}
      <td>
        {asset.assignedTo ? (
          <div>
            <div className="text-body text-xs">{asset.assignedToName}</div>
            <div className="text-muted text-xs">
              {asset.assignedDate ? new Date(asset.assignedDate).toLocaleDateString() : 'N/A'}
            </div>
          </div>
        ) : (
          <span className="text-muted text-xs">Unassigned</span>
        )}
      </td>

      {/* Actions */}
      <td className="text-center">
        <div className="dropdown">
          <button
            className="btn btn-sm btn-link text-muted p-0"
            type="button"
            data-bs-toggle="dropdown"
          >
            <i className="bi bi-three-dots-vertical"></i>
          </button>
          <ul className="dropdown-menu dropdown-menu-end">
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
      </td>
    </tr>
  );
}
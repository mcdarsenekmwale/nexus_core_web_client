'use client';

import { useState } from 'react';
import { Asset, AssetStatus } from '../../types/Asset';
import AssetRow from './AssetRow';

interface AssetsTableProps {
  assets: Asset[];
  onEditAsset: (asset: Asset) => void;
  onDeleteAsset: (assetId: string) => void;
  onMaintenance: (asset: Asset) => void;
  onAssignAsset: (assetId: string, assigneeId: string) => void;
  onReturnAsset: (assetId: string) => void;
}

type SortField = 'name' | 'category' | 'status' | 'purchaseDate' | 'currentValue' | 'assignedToName' | 'location';
type SortDirection = 'asc' | 'desc';

export default function AssetsTable({ 
  assets, 
  onEditAsset, 
  onDeleteAsset, 
  onMaintenance,
  onAssignAsset,
  onReturnAsset
}: AssetsTableProps) {
  const [sortField, setSortField] = useState<SortField>('name');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [selectedAssets, setSelectedAssets] = useState<string[]>([]);

  /**
   * Handle sorting
   */
  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  /**
   * Sort assets based on current sort settings
   */
  const getSortedAssets = () => {
    return [...assets].sort((a, b) => {
      let aValue: any, bValue: any;

      switch (sortField) {
        case 'name':
          aValue = a.name.toLowerCase();
          bValue = b.name.toLowerCase();
          break;
        case 'category':
          aValue = a.category.toLowerCase();
          bValue = b.category.toLowerCase();
          break;
        case 'status':
          const statusOrder = { 'available': 1, 'assigned': 2, 'maintenance': 3, 'retired': 4, 'lost': 5 };
          aValue = statusOrder[a.status] || 0;
          bValue = statusOrder[b.status] || 0;
          break;
        case 'purchaseDate':
          aValue = a.purchaseDate ? new Date(a.purchaseDate).getTime() : 0;
          bValue = b.purchaseDate ? new Date(b.purchaseDate).getTime() : 0;
          break;
        case 'currentValue':
          aValue = a.currentValue || 0;
          bValue = b.currentValue || 0;
          break;
        case 'assignedToName':
          aValue = a.assignedToName?.toLowerCase() || '';
          bValue = b.assignedToName?.toLowerCase() || '';
          break;
        case 'location':
          aValue = a.location.toLowerCase();
          bValue = b.location.toLowerCase();
          break;
        default:
          return 0;
      }

      if (aValue < bValue) return sortDirection === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });
  };

  /**
   * Handle asset selection
   */
  const handleAssetSelect = (assetId: string) => {
    setSelectedAssets(prev =>
      prev.includes(assetId)
        ? prev.filter(id => id !== assetId)
        : [...prev, assetId]
    );
  };

  /**
   * Handle select all
   */
  const handleSelectAll = () => {
    setSelectedAssets(selectedAssets.length === assets.length ? [] : assets.map(a => a.id));
  };

  /**
   * Handle bulk status change
   */
  const handleBulkStatusChange = (newStatus: AssetStatus) => {
    selectedAssets.forEach(assetId => {
      // Find the asset to update
      const asset = assets.find(a => a.id === assetId);
      if (asset) {
        onEditAsset({ ...asset, status: newStatus });
      }
    });
    setSelectedAssets([]);
  };

  /**
   * Handle bulk delete
   */
  const handleBulkDelete = () => {
    if (confirm(`Are you sure you want to delete ${selectedAssets.length} assets?`)) {
      selectedAssets.forEach(assetId => {
        onDeleteAsset(assetId);
      });
      setSelectedAssets([]);
    }
  };

  const sortedAssets = getSortedAssets();
  const allSelected = assets.length > 0 && selectedAssets.length === assets.length;
  const someSelected = selectedAssets.length > 0 && selectedAssets.length < assets.length;

  const getSortIcon = (field: SortField) => {
    if (sortField !== field) return 'bi-arrow-down-up';
    return sortDirection === 'asc' ? 'bi-arrow-up' : 'bi-arrow-down';
  };

  return (
    <div className="assets-table">
      {/* Bulk Actions */}
      {selectedAssets.length > 0 && (
        <div className="modern-card mb-3">
          <div className="card-body py-2">
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-2">
                <span className="text-body text-sm">
                  {selectedAssets.length} asset{selectedAssets.length !== 1 ? 's' : ''} selected
                </span>
              </div>
              <div className="d-flex gap-2">
                <div className="dropdown">
                  <button
                    className="btn btn-outline-primary btn-sm dropdown-toggle"
                    type="button"
                    data-bs-toggle="dropdown"
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i>
                    Change Status
                  </button>
                  <ul className="dropdown-menu">
                    <li>
                      <button
                        className="dropdown-item text-xs"
                        onClick={() => handleBulkStatusChange('available')}
                      >
                        <i className="bi bi-check-circle me-2"></i>
                        Available
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-xs"
                        onClick={() => handleBulkStatusChange('assigned')}
                      >
                        <i className="bi bi-person me-2"></i>
                        Assigned
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-xs"
                        onClick={() => handleBulkStatusChange('maintenance')}
                      >
                        <i className="bi bi-tools me-2"></i>
                        Maintenance
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-xs"
                        onClick={() => handleBulkStatusChange('retired')}
                      >
                        <i className="bi bi-archive me-2"></i>
                        Retired
                      </button>
                    </li>
                  </ul>
                </div>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleBulkDelete}
                >
                  <i className="bi bi-trash me-1"></i>
                  Delete
                </button>
                <button
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setSelectedAssets([])}
                >
                  <i className="bi bi-x me-1"></i>
                  Clear
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assets Table */}
      <div className="modern-card">
        <div className="card-body p-0">
          {sortedAssets.length === 0 ? (
            <div className="text-center py-4">
              <i className="bi bi-inbox text-muted mb-2" style={{fontSize: '2rem'}}></i>
              <h6 className="text-body">No Assets Found</h6>
              <p className="text-muted text-xs mb-0">No assets match your current filters.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover mb-0">
                <thead className="bg-table-header">
                  <tr>
                    <th className="py-2 ps-3" style={{width: '40px'}}>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          checked={allSelected}
                          ref={input => {
                            if (input) {
                              input.indeterminate = someSelected;
                            }
                          }}
                          onChange={handleSelectAll}
                        />
                      </div>
                    </th>
                    <th className="py-2" style={{width: '20%'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('name')}
                      >
                        Asset
                        <i className={`bi ${getSortIcon('name')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2" style={{width: '12%'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('category')}
                      >
                        Category
                        <i className={`bi ${getSortIcon('category')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2" style={{width: '15%'}}>
                      Serial Number
                    </th>
                    <th className="py-2 text-center" style={{width: '10%'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('status')}
                      >
                        Status
                        <i className={`bi ${getSortIcon('status')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '10%'}}>
                      Condition
                    </th>
                    <th className="py-2 text-end" style={{width: '10%'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('currentValue')}
                      >
                        Value
                        <i className={`bi ${getSortIcon('currentValue')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2" style={{width: '15%'}}>
                      <button
                        className="btn btn-link p-0 text-xs text-muted text-decoration-none fw-semibold"
                        onClick={() => handleSort('assignedToName')}
                      >
                        Assigned To
                        <i className={`bi ${getSortIcon('assignedToName')} ms-1`}></i>
                      </button>
                    </th>
                    <th className="py-2 text-center" style={{width: '80px'}}>
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {sortedAssets.map((asset) => (
                    <AssetRow
                      key={asset.id}
                      asset={asset}
                      isSelected={selectedAssets.includes(asset.id)}
                      onSelect={handleAssetSelect}
                      onEdit={onEditAsset}
                      onDelete={onDeleteAsset}
                      onMaintenance={onMaintenance}
                      onAssign={onAssignAsset}
                      onReturn={onReturnAsset}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Summary Footer */}
      {sortedAssets.length > 0 && (
        <div className="row mt-2">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body py-2">
                <div className="d-flex justify-content-between align-items-center">
                  <div className="text-muted text-xs">
                    Showing {sortedAssets.length} of {assets.length} assets
                  </div>
                  <div className="d-flex gap-3 text-xs">
                    <div>
                      <span className="text-muted">Total Value:</span>
                      <span className="text-success fw-semibold ms-1">
                        ${assets.reduce((sum, asset) => sum + asset.currentValue, 0).toLocaleString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">Available:</span>
                      <span className="text-success fw-semibold ms-1">
                        {assets.filter(a => a.status === 'available').length}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">Assigned:</span>
                      <span className="text-primary fw-semibold ms-1">
                        {assets.filter(a => a.status === 'assigned').length}
                      </span>
                    </div>
                    <div>
                      <span className="text-muted">Maintenance:</span>
                      <span className="text-warning fw-semibold ms-1">
                        {assets.filter(a => a.status === 'maintenance').length}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
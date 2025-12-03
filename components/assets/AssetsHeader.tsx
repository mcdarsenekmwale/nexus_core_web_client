'use client';

import { useState } from 'react';

interface AssetsHeaderProps {
  assetCount: number;
  totalValue: number;
  activeView: 'grid' | 'table';
  onViewChange: (view: 'grid' | 'table') => void;
  onFilterChange: (filters: any) => void;
  onAddAsset: () => void;
}

export default function AssetsHeader({ 
  assetCount, 
  totalValue, 
  activeView, 
  onViewChange, 
  onFilterChange,
  onAddAsset 
}: AssetsHeaderProps) {
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    department: '',
    location: '',
    search: ''
  });

  const handleFilterChange = (field: string, value: string) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    const newFilters = { status: '', category: '', department: '', location: '', search: '' };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <div className="assets-header mb-3">
      <div className="row">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body py-3">
              <div className="row align-items-center">
                {/* Title and Stats */}
                <div className="col-md-4 mb-3 mb-md-0">
                  <div>
                    <h1 className="h4 text-body mb-1">Asset Inventory</h1>
                    <p className="text-muted mb-0 text-xs">
                      {assetCount} assets • Total value: ${totalValue.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* View Toggle */}
                <div className="col-md-4 mb-3 mb-md-0">
                  <div className="text-center">
                    <div className="btn-group" role="group">
                      <button
                        type="button"
                        className={`btn btn-sm ${activeView === 'grid' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => onViewChange('grid')}
                      >
                        <i className="bi bi-grid-3x3-gap me-1"></i>
                        Grid
                      </button>
                      <button
                        type="button"
                        className={`btn btn-sm ${activeView === 'table' ? 'btn-primary' : 'btn-outline-primary'}`}
                        onClick={() => onViewChange('table')}
                      >
                        <i className="bi bi-list-ul me-1"></i>
                        Table
                      </button>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="col-md-4">
                  <div className="d-flex justify-content-end gap-2">
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={clearFilters}
                    >
                      <i className="bi bi-filter me-1"></i>
                      Clear
                    </button>
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={onAddAsset}
                    >
                      <i className="bi bi-plus-circle me-1"></i>
                      Add Asset
                    </button>
                  </div>
                </div>
              </div>

              {/* Search and Filters */}
              <div className="row mt-3 pt-3 border-top">
                <div className="col-12">
                  <div className="row g-2 align-items-end">
                    <div className="col-md-3">
                      <label className="form-label text-xs text-muted mb-1">Search</label>
                      <div className="input-group input-group-sm">
                        <span className="input-group-text">
                          <i className="bi bi-search"></i>
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search assets..."
                          value={filters.search}
                          onChange={(e) => handleFilterChange('search', e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="col-md-2">
                      <label className="form-label text-xs text-muted mb-1">Status</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.status}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                      >
                        <option value="">All Status</option>
                        <option value="available">Available</option>
                        <option value="assigned">Assigned</option>
                        <option value="maintenance">Maintenance</option>
                        <option value="retired">Retired</option>
                      </select>
                    </div>
                    <div className="col-md-2">
                      <label className="form-label text-xs text-muted mb-1">Category</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.category}
                        onChange={(e) => handleFilterChange('category', e.target.value)}
                      >
                        <option value="">All Categories</option>
                        <option value="laptop">Laptop</option>
                        <option value="mobile">Mobile</option>
                        <option value="tablet">Tablet</option>
                        <option value="monitor">Monitor</option>
                        <option value="accessory">Accessory</option>
                        <option value="furniture">Furniture</option>
                      </select>
                    </div>
                    <div className="col-md-2">
                      <label className="form-label text-xs text-muted mb-1">Department</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.department}
                        onChange={(e) => handleFilterChange('department', e.target.value)}
                      >
                        <option value="">All Departments</option>
                        <option value="Engineering">Engineering</option>
                        <option value="Design">Design</option>
                        <option value="IT">IT</option>
                        <option value="HR">HR</option>
                        <option value="Finance">Finance</option>
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label text-xs text-muted mb-1">Location</label>
                      <select
                        className="form-select form-select-sm"
                        value={filters.location}
                        onChange={(e) => handleFilterChange('location', e.target.value)}
                      >
                        <option value="">All Locations</option>
                        <option value="New York Office">New York Office</option>
                        <option value="Remote">Remote</option>
                        <option value="IT Department">IT Department</option>
                        <option value="Storage">Storage</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
'use client';

import { useState, useEffect } from 'react';
import { Asset, AssetStatus, AssetCategory, AssetCondition } from '../../types/Asset';

interface AssetFormModalProps {
  show: boolean;
  asset?: Asset | null;
  onSubmit: (data: any) => Promise<boolean>;
  onClose: () => void;
}

export default function AssetFormModal({ show, asset, onSubmit, onClose }: AssetFormModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: 'laptop' as AssetCategory,
    model: '',
    serialNumber: '',
    brand: '',
    status: 'available' as AssetStatus,
    condition: 'good' as AssetCondition,
    purchaseDate: '',
    purchasePrice: '',
    location: '',
    department: '',
    warrantyExpiry: '',
    assignedTo: '',
    specifications: '',
    notes: '',
    tags: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (asset) {
      setFormData({
        name: asset.name,
        category: asset.category,
        model: asset.model || '',
        serialNumber: asset.serialNumber,
        brand: asset.brand || '',
        status: asset.status,
        condition: asset.condition,
        purchaseDate: asset.purchaseDate ? new Date(asset.purchaseDate).toISOString().split('T')[0] : '',
        purchasePrice: asset.purchasePrice.toString(),
        location: asset.location,
        department: asset.department,
        warrantyExpiry: asset.warrantyExpiry ? new Date(asset.warrantyExpiry).toISOString().split('T')[0] : '',
        assignedTo: asset.assignedTo || '',
        specifications: asset.specifications ? JSON.stringify(asset.specifications, null, 2) : '',
        notes: asset.notes || '',
        tags: asset.tags?.join(', ') || ''
      });
    } else {
      setFormData({
        name: '',
        category: 'laptop',
        model: '',
        serialNumber: '',
        brand: '',
        status: 'available',
        condition: 'good',
        purchaseDate: '',
        purchasePrice: '',
        location: '',
        department: '',
        warrantyExpiry: '',
        assignedTo: '',
        specifications: '',
        notes: '',
        tags: ''
      });
    }
  }, [asset]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        purchasePrice: parseFloat(formData.purchasePrice) || 0,
        specifications: formData.specifications ? JSON.parse(formData.specifications) : {},
        tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : []
      };

      const success = await onSubmit(submitData);
      if (success) {
        onClose();
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title text-body">
              {asset ? 'Edit Asset' : 'Add New Asset'}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              disabled={loading}
            ></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row g-3">
                {/* Basic Information */}
                <div className="col-md-6">
                  <label className="form-label text-body">Asset Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    required
                    disabled={loading}
                    placeholder="e.g., MacBook Pro 16"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Category *</label>
                  <select
                    className="form-select"
                    value={formData.category}
                    onChange={(e) => handleChange('category', e.target.value)}
                    required
                    disabled={loading}
                  >
                    <option value="laptop">Laptop</option>
                    <option value="mobile">Mobile</option>
                    <option value="tablet">Tablet</option>
                    <option value="monitor">Monitor</option>
                    <option value="accessory">Accessory</option>
                    <option value="furniture">Furniture</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Brand</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.brand}
                    onChange={(e) => handleChange('brand', e.target.value)}
                    disabled={loading}
                    placeholder="e.g., Apple, Dell, Lenovo"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Model</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.model}
                    onChange={(e) => handleChange('model', e.target.value)}
                    disabled={loading}
                    placeholder="e.g., MacBook Pro 16 M1 Max"
                  />
                </div>

                <div className="col-12">
                  <label className="form-label text-body">Serial Number *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.serialNumber}
                    onChange={(e) => handleChange('serialNumber', e.target.value)}
                    required
                    disabled={loading}
                    placeholder="Unique serial number"
                  />
                </div>

                {/* Status and Condition */}
                <div className="col-md-6">
                  <label className="form-label text-body">Status</label>
                  <select
                    className="form-select"
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value)}
                    disabled={loading}
                  >
                    <option value="available">Available</option>
                    <option value="assigned">Assigned</option>
                    <option value="maintenance">Maintenance</option>
                    <option value="retired">Retired</option>
                    <option value="lost">Lost</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Condition</label>
                  <select
                    className="form-select"
                    value={formData.condition}
                    onChange={(e) => handleChange('condition', e.target.value)}
                    disabled={loading}
                  >
                    <option value="excellent">Excellent</option>
                    <option value="good">Good</option>
                    <option value="fair">Fair</option>
                    <option value="poor">Poor</option>
                    <option value="broken">Broken</option>
                  </select>
                </div>

                {/* Financial Information */}
                <div className="col-md-6">
                  <label className="form-label text-body">Purchase Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.purchaseDate}
                    onChange={(e) => handleChange('purchaseDate', e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Purchase Price ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.purchasePrice}
                    onChange={(e) => handleChange('purchasePrice', e.target.value)}
                    disabled={loading}
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                  />
                </div>

                {/* Location and Department */}
                <div className="col-md-6">
                  <label className="form-label text-body">Location *</label>
                  <select
                    className="form-select"
                    value={formData.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    required
                    disabled={loading}
                  >
                    <option value="">Select Location</option>
                    <option value="New York Office">New York Office</option>
                    <option value="Remote">Remote</option>
                    <option value="IT Department">IT Department</option>
                    <option value="Storage">Storage</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Department *</label>
                  <select
                    className="form-select"
                    value={formData.department}
                    onChange={(e) => handleChange('department', e.target.value)}
                    required
                    disabled={loading}
                  >
                    <option value="">Select Department</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                    <option value="IT">IT</option>
                    <option value="HR">HR</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>

                {/* Warranty */}
                <div className="col-md-6">
                  <label className="form-label text-body">Warranty Expiry</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.warrantyExpiry}
                    onChange={(e) => handleChange('warrantyExpiry', e.target.value)}
                    disabled={loading}
                  />
                </div>

                {/* Specifications */}
                <div className="col-12">
                  <label className="form-label text-body">Specifications (JSON)</label>
                  <textarea
                    className="form-control"
                    rows={4}
                    value={formData.specifications}
                    onChange={(e) => handleChange('specifications', e.target.value)}
                    disabled={loading}
                    placeholder='{"processor": "M1 Max", "memory": "32GB", "storage": "1TB SSD"}'
                  />
                  <div className="form-text text-xs">
                    Enter specifications as JSON format (optional)
                  </div>
                </div>

                {/* Tags and Notes */}
                <div className="col-md-6">
                  <label className="form-label text-body">Tags</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.tags}
                    onChange={(e) => handleChange('tags', e.target.value)}
                    disabled={loading}
                    placeholder="development, primary, macbook"
                  />
                  <div className="form-text text-xs">
                    Separate tags with commas
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Notes</label>
                  <textarea
                    className="form-control"
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => handleChange('notes', e.target.value)}
                    disabled={loading}
                    placeholder="Additional notes about this asset..."
                  />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    {asset ? 'Updating...' : 'Creating...'}
                  </>
                ) : (
                  asset ? 'Update Asset' : 'Create Asset'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
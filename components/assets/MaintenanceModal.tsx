'use client';

import { useState, useEffect } from 'react';
import { Asset, AssetCondition } from '../../types/Asset';

interface MaintenanceModalProps {
  show: boolean;
  asset?: Asset | null;
  onSubmit: (data: any) => Promise<boolean>;
  onClose: () => void;
}

export default function MaintenanceModal({ show, asset, onSubmit, onClose }: MaintenanceModalProps) {
  const [formData, setFormData] = useState({
    type: 'routine' as 'routine' | 'repair' | 'upgrade' | 'inspection',
    description: '',
    cost: '',
    performedBy: '',
    performedDate: '',
    nextMaintenance: '',
    condition: 'good' as AssetCondition,
    notes: ''
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (asset) {
      setFormData({
        type: 'routine',
        description: '',
        cost: '',
        performedBy: 'current-user',
        performedDate: new Date().toISOString().split('T')[0],
        nextMaintenance: asset.nextMaintenance ? new Date(asset.nextMaintenance).toISOString().split('T')[0] : '',
        condition: asset.condition,
        notes: ''
      });
    }
  }, [asset]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const submitData = {
        ...formData,
        assetId: asset?.id,
        cost: parseFloat(formData.cost) || 0,
        performedByName: 'You' // In real app, fetch from user service
      };

      const success = await onSubmit(submitData);
      if (success) {
        onClose();
      }
    } catch (error) {
      console.error('Error submitting maintenance:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  // Calculate next maintenance date (6 months from performed date by default)
  const calculateNextMaintenance = (performedDate: string) => {
    if (!performedDate) return '';
    
    const date = new Date(performedDate);
    date.setMonth(date.getMonth() + 6);
    return date.toISOString().split('T')[0];
  };

  if (!show || !asset) return null;

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title text-body">
              Log Maintenance - {asset.name}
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
                {/* Asset Information */}
                <div className="col-12">
                  <div className="bg-light p-2 rounded">
                    <div className="row">
                      <div className="col-6">
                        <div className="text-xs text-muted">Serial Number</div>
                        <div className="text-body text-sm">{asset.serialNumber}</div>
                      </div>
                      <div className="col-6">
                        <div className="text-xs text-muted">Current Condition</div>
                        <div className="text-body text-sm text-capitalize">{asset.condition}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Maintenance Type */}
                <div className="col-md-6">
                  <label className="form-label text-body">Maintenance Type *</label>
                  <select
                    className="form-select"
                    value={formData.type}
                    onChange={(e) => handleChange('type', e.target.value)}
                    required
                    disabled={loading}
                  >
                    <option value="routine">Routine Maintenance</option>
                    <option value="repair">Repair</option>
                    <option value="upgrade">Upgrade</option>
                    <option value="inspection">Inspection</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Performed Date *</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.performedDate}
                    onChange={(e) => {
                      handleChange('performedDate', e.target.value);
                      // Auto-calculate next maintenance if not set
                      if (!formData.nextMaintenance) {
                        handleChange('nextMaintenance', calculateNextMaintenance(e.target.value));
                      }
                    }}
                    required
                    disabled={loading}
                  />
                </div>

                {/* Description */}
                <div className="col-12">
                  <label className="form-label text-body">Description *</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    required
                    disabled={loading}
                    placeholder="Describe the maintenance performed..."
                  />
                </div>

                {/* Cost and Condition */}
                <div className="col-md-6">
                  <label className="form-label text-body">Cost ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.cost}
                    onChange={(e) => handleChange('cost', e.target.value)}
                    disabled={loading}
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Condition After Maintenance</label>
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
                  </select>
                </div>

                {/* Next Maintenance */}
                <div className="col-12">
                  <label className="form-label text-body">Next Maintenance Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.nextMaintenance}
                    onChange={(e) => handleChange('nextMaintenance', e.target.value)}
                    disabled={loading}
                  />
                  <div className="form-text text-xs">
                    Set the date for the next scheduled maintenance
                  </div>
                </div>

                {/* Notes */}
                <div className="col-12">
                  <label className="form-label text-body">Notes</label>
                  <textarea
                    className="form-control"
                    rows={2}
                    value={formData.notes}
                    onChange={(e) => handleChange('notes', e.target.value)}
                    disabled={loading}
                    placeholder="Additional notes about this maintenance..."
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
                    Logging...
                  </>
                ) : (
                  'Log Maintenance'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
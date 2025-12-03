'use client';

import { useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { AssetCategory } from '../../../../types/Asset';// Assuming this is the correct path
import { useToast } from '../../../../components/toasts/ToastContainer';

export default function NewAssetRequestPage() {
  const { user } = useUser();
  const router = useRouter();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    assetType: '' as AssetCategory,
    quantity: 1,
    reason: '',
    urgency: 'medium' as 'low' | 'medium' | 'high' | 'critical',
    neededBy: '',
    additionalNotes: '',
  });

  const assetCategories: { value: AssetCategory; label: string; icon: string }[] = [
    { value: 'laptop', label: 'Laptop', icon: 'bi-laptop' },
    { value: 'desktop', label: 'Desktop Computer', icon: 'bi-pc-display' },
    { value: 'monitor', label: 'Monitor', icon: 'bi-display' },
    { value: 'phone', label: 'Phone', icon: 'bi-phone' },
    { value: 'tablet', label: 'Tablet', icon: 'bi-tablet' },
    { value: 'printer', label: 'Printer', icon: 'bi-printer' },
    { value: 'server', label: 'Server', icon: 'bi-hdd-rack' },
    { value: 'network', label: 'Network Equipment', icon: 'bi-router' },
    { value: 'accessory', label: 'Accessory', icon: 'bi-plug' },
    { value: 'software', label: 'Software', icon: 'bi-code-slash' }
  ];

  const urgencyOptions = [
    { value: 'low', label: 'Low Priority', color: 'success', desc: 'Whenever available' },
    { value: 'medium', label: 'Medium Priority', color: 'info', desc: 'Within 2 weeks' },
    { value: 'high', label: 'High Priority', color: 'warning', desc: 'Within 1 week' },
    { value: 'critical', label: 'Critical', color: 'danger', desc: 'ASAP (48 hours)' }
  ];


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('/api/assets/requests', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          userId: user?.id,
          departmentId: user?.publicMetadata?.department || 'general',
          neededBy: formData.neededBy ? new Date(formData.neededBy) : undefined
        }),
      });

      if (response.ok) {
        showToast({
          title: 'Success',
          message: 'Asset request submitted successfully!',
          type: 'success',
          date: new Date().toISOString(),
          autoHide: true
        });
        router.push('/requests');
      } else {
        const error = await response.json();
        showToast({
          title: 'Error',
          message: `Failed to create request: ${error.error || 'Please try again.'}`,
          type: 'error',
          date: new Date().toISOString(),
          autoHide: true
        });
      }
    } catch (error) {
      console.error('Error creating request:', error);
      showToast({
        title: 'Error',
        message: 'Failed to create request. Please try again.',
        type: 'error',
        date: new Date().toISOString(),
        autoHide: true
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'danger';
      case 'high': return 'warning';
      case 'medium': return 'info';
      case 'low': return 'success';
      default: return 'secondary';
    }
  };

  return (
    <div className="new-asset-request-page nexus-core-app">
      <div className="min-h-screen ">
        <div className="container-fluid ">
          {/* Header */}
          <div className="row mb-4">
            <div className="col-12">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="d-flex align-items-center mb-2">
                    <div className="icon-container bg-primary-subtle rounded p-2 me-3">
                      <i className="bi bi-cart-plus text-primary fs-5"></i>
                    </div>
                    <div>
                      <h1 className="h4 text-body ">New Asset Request</h1>
                      <p className="text-muted text-sm mb-0">
                        Request new equipment or assets for your work
                      </p>
                    </div>
                  </div>
                </div>
                <button 
                  type="button"
                  className="btn btn-outline-secondary btn-sm d-flex align-items-center"
                  onClick={() => router.back()}
                >
                  <i className="bi bi-arrow-left me-2"></i>
                  Back to Requests
                </button>
              </div>
            </div>
          </div>

          <div className="row g-4">
            {/* Main Form */}
            <div className="col-lg-8">
              <div className="modern-card hover-lift">
                <div className="card-body p-4">
                  <div className="form-header mb-4">
                    <h5 className="card-title text-body mb-2">
                      <i className="bi bi-pencil-square me-2"></i>
                      Request Details
                    </h5>
                    <p className="text-muted text-xs mb-0">
                      Fill in all required fields to submit your asset request
                    </p>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <div className="row g-4">
                      {/* Asset Type Selection */}
                      <div className="col-12">
                        <label className="form-label text-body fw-semibold mb-3">
                          Select Asset Type <span className="text-danger">*</span>
                        </label>
                        <div className="row g-3">
                          {assetCategories.map((category) => (
                            <div key={category.value} className="col-md-6 col-lg-4">
                              <div 
                                className={`asset-option card border ${formData.assetType === category.value ? 'border-primary bg-primary-subtle' : 'border-light'}`}
                                onClick={() => handleChange('assetType', category.value)}
                              >
                                <div className="card-body text-center p-3">
                                  <div className={`asset-icon mb-2 ${formData.assetType === category.value ? 'text-primary' : 'text-muted'}`}>
                                    <i className={`bi ${category.icon} fs-3`}></i>
                                  </div>
                                  <div className="asset-name text-xs fw-semibold">
                                    {category.label}
                                  </div>
                                  {formData.assetType === category.value && (
                                    <div className="selected-indicator mt-2">
                                      <i className="bi bi-check-circle-fill text-primary fs-6"></i>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Quantity & Urgency */}
                      <div className="col-md-6">
                        <div className="form-group">
                          <label className="form-label text-body fw-semibold mb-2">
                            Quantity <span className="text-danger">*</span>
                          </label>
                          <div className="quantity-input">
                            <div className="input-group">
                              <button 
                                type="button" 
                                className="btn btn-outline-secondary"
                                onClick={() => handleChange('quantity', Math.max(1, formData.quantity - 1))}
                                disabled={formData.quantity <= 1}
                              >
                                <i className="bi bi-dash"></i>
                              </button>
                              <input
                                type="number"
                                className="form-control text-center"
                                min="1"
                                max="10"
                                value={formData.quantity}
                                onChange={(e) => handleChange('quantity', parseInt(e.target.value) || 1)}
                                required
                              />
                              <button 
                                type="button" 
                                className="btn btn-outline-secondary"
                                onClick={() => handleChange('quantity', Math.min(10, formData.quantity + 1))}
                                disabled={formData.quantity >= 10}
                              >
                                <i className="bi bi-plus"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-md-6">
                        <div className="form-group">
                          <label className="form-label text-body fw-semibold mb-2">
                            Urgency Level <span className="text-danger">*</span>
                          </label>
                          <div className="urgency-buttons">
                            <div className="row g-2">
                              {urgencyOptions.map((option) => (
                                <div key={option.value} className="col-6">
                                  <button
                                    type="button"
                                    className={`btn btn-sm w-100 ${formData.urgency === option.value ? `btn-${option.color}` : `btn-outline-${option.color}`}`}
                                    onClick={() => handleChange('urgency', option.value)}
                                  >
                                    <div className="d-flex align-items-center justify-content-center">
                                      <i className={`bi bi-circle-fill me-2 fs-6`}></i>
                                      <span className="text-nowrap">{option.label}</span>
                                    </div>
                                  </button>
                                  <div className="text-xs text-muted text-center mt-1">
                                    {option.desc}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Needed By Date */}
                      <div className="col-12">
                        <div className="form-group">
                          <label className="form-label text-body fw-semibold mb-2">
                            <i className="bi bi-calendar-event me-2"></i>
                            Needed By Date (Optional)
                          </label>
                          <div className="date-input">
                            <input
                              type="date"
                              className="form-control"
                              value={formData.neededBy}
                              onChange={(e) => handleChange('neededBy', e.target.value)}
                              min={new Date().toISOString().split('T')[0]}
                            />
                            <div className="form-text text-xs mt-1">
                              Leave empty if no specific deadline
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Reason for Request */}
                      <div className="col-12">
                        <div className="form-group">
                          <label className="form-label text-body fw-semibold mb-2">
                            <i className="bi bi-chat-left-text me-2"></i>
                            Reason for Request <span className="text-danger">*</span>
                          </label>
                          <div className="reason-input">
                            <textarea
                              className="form-control"
                              rows={4}
                              placeholder="Please explain why you need this asset and how it will be used..."
                              value={formData.reason}
                              onChange={(e) => handleChange('reason', e.target.value)}
                              required
                            />
                            <div className="character-count text-xs text-end text-muted mt-1">
                              {formData.reason.length}/500 characters
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Additional Notes */}
                      <div className="col-12">
                        <div className="form-group">
                          <label className="form-label text-body fw-semibold mb-2">
                            <i className="bi bi-card-checklist me-2"></i>
                            Additional Notes (Optional)
                          </label>
                          <div className="notes-input">
                            <textarea
                              className="form-control"
                              rows={3}
                              placeholder="Any specific requirements, preferences, or additional information..."
                              value={formData.additionalNotes}
                              onChange={(e) => handleChange('additionalNotes', e.target.value)}
                            />
                            <div className="form-text text-xs mt-1">
                              Include brand preferences, specifications, or special requirements
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Summary Preview */}
                      <div className="col-12">
                        <div className="request-summary modern-card bg-light border">
                          <div className="card-body p-3">
                            <h6 className="card-title text-body mb-3">
                              <i className="bi bi-eye me-2"></i>
                              Request Summary
                            </h6>
                            <div className="row">
                              <div className="col-md-6 mb-2">
                                <div className="summary-item">
                                  <span className="text-muted text-xs">Asset Type:</span>
                                  <span className="text-body fw-semibold ms-2">
                                    {formData.assetType ? 
                                      assetCategories.find(c => c.value === formData.assetType)?.label : 
                                      'Not selected'}
                                  </span>
                                </div>
                              </div>
                              <div className="col-md-6 mb-2">
                                <div className="summary-item">
                                  <span className="text-muted text-xs">Quantity:</span>
                                  <span className="text-body fw-semibold ms-2">{formData.quantity}</span>
                                </div>
                              </div>
                              <div className="col-md-6 mb-2">
                                <div className="summary-item">
                                  <span className="text-muted text-xs">Urgency:</span>
                                  <span className={`badge bg-${getUrgencyColor(formData.urgency)}-subtle text-${getUrgencyColor(formData.urgency)} ms-2`}>
                                    {urgencyOptions.find(u => u.value === formData.urgency)?.label}
                                  </span>
                                </div>
                              </div>
                              <div className="col-md-6 mb-2">
                                <div className="summary-item">
                                  <span className="text-muted text-xs">Needed By:</span>
                                  <span className="text-body fw-semibold ms-2">
                                    {formData.neededBy ? new Date(formData.neededBy).toLocaleDateString() : 'Not specified'}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Form Actions */}
                      <div className="col-12">
                        <div className="form-actions border-top pt-4">
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="text-muted text-xs">
                              <i className="bi bi-info-circle me-1"></i>
                              Your request will be reviewed by the IT department
                            </div>
                            <div className="d-flex gap-3">
                              <button
                                type="button"
                                className="btn btn-outline-secondary btn-sm"
                                onClick={() => router.back()}
                                disabled={loading}
                              >
                                <i className="bi bi-x-circle me-2"></i>
                                Cancel
                              </button>
                              <button
                                type="submit"
                                className="btn btn-primary btn-sm"
                                disabled={loading || !formData.assetType || !formData.reason}
                              >
                                {loading ? (
                                  <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                                    Submitting...
                                  </>
                                ) : (
                                  <>
                                    <i className="bi bi-send me-2"></i>
                                    Submit Request
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>

            {/* Sidebar - Help Information */}
            <div className="col-lg-4">
              <div className="sticky-top" style={{top: '20px'}}>
                {/* Guidelines Card */}
                <div className="modern-card mb-4">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center mb-3">
                      <div className="icon-container bg-info-subtle rounded p-2 me-3">
                        <i className="bi bi-lightbulb text-info fs-5"></i>
                      </div>
                      <h5 className="card-title text-body mb-0">Request Guidelines</h5>
                    </div>
                    <ul className="guidelines-list">
                      <li className="d-flex mb-3">
                        <i className="bi bi-check-circle text-success me-3"></i>
                        <div>
                          <div className="fw-semibold text-body text-sm">Clear Justification</div>
                          <div className="text-muted text-xs">Provide detailed reasoning to help with approval</div>
                        </div>
                      </li>
                      <li className="d-flex mb-3">
                        <i className="bi bi-clock text-warning me-3"></i>
                        <div>
                          <div className="fw-semibold text-body text-sm">Appropriate Urgency</div>
                          <div className="text-muted text-xs">Choose urgency level based on actual needs</div>
                        </div>
                      </li>
                      <li className="d-flex mb-3">
                        <i className="bi bi-calendar-check text-primary me-3"></i>
                        <div>
                          <div className="fw-semibold text-body text-sm">Processing Time</div>
                          <div className="text-muted text-xs">Standard approval takes 3-5 business days</div>
                        </div>
                      </li>
                      <li className="d-flex">
                        <i className="bi bi-bell text-success me-3"></i>
                        <div>
                          <div className="fw-semibold text-body text-sm">Notifications</div>
                          <div className="text-muted text-xs">You'll be notified via email about request status</div>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="modern-card">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center mb-3">
                      <div className="icon-container bg-warning-subtle rounded p-2 me-3">
                        <i className="bi bi-graph-up text-warning fs-5"></i>
                      </div>
                      <h5 className="card-title text-body mb-0">Request Stats</h5>
                    </div>
                    <div className="stats-grid">
                      <div className="stat-item text-center p-3">
                        <div className="stat-value text-primary">3-5</div>
                        <div className="stat-label text-xs text-muted">Days Approval Time</div>
                      </div>
                      <div className="stat-item text-center p-3">
                        <div className="stat-value text-success">85%</div>
                        <div className="stat-label text-xs text-muted">Approval Rate</div>
                      </div>
                      <div className="stat-item text-center p-3">
                        <div className="stat-value text-info">24h</div>
                        <div className="stat-label text-xs text-muted">Initial Response</div>
                      </div>
                      <div className="stat-item text-center p-3">
                        <div className="stat-value text-warning">2-3</div>
                        <div className="stat-label text-xs text-muted">Review Stages</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Contact Support */}
                <div className="modern-card mt-4">
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center mb-3">
                      <div className="icon-container bg-primary-subtle rounded p-2 me-3">
                        <i className="bi bi-headset text-primary fs-5"></i>
                      </div>
                      <h5 className="card-title text-body mb-0">Need Help?</h5>
                    </div>
                    <p className="text-muted text-xs mb-3">
                      Contact our IT support team for assistance with your request.
                    </p>
                    <div className="contact-info">
                      <div className="contact-item d-flex align-items-center mb-2">
                        <i className="bi bi-envelope text-muted me-3"></i>
                        <span className="text-xs">it-support@company.com</span>
                      </div>
                      <div className="contact-item d-flex align-items-center">
                        <i className="bi bi-telephone text-muted me-3"></i>
                        <span className="text-xs">+1 (555) 123-4567</span>
                      </div>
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
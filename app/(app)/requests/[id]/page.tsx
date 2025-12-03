'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import { useParams, useRouter } from 'next/navigation';
import { AssetRequest, RequestStatus } from '../../../../types/Asset';

export default function AssetRequestDetailsPage() {
  const { user } = useUser();
  const params = useParams();
  const router = useRouter();
  const [request, setRequest] = useState<AssetRequest | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (params.id) {
      fetchRequest(params.id as string);
    }
  }, [params.id]);

  const fetchRequest = async (requestId: string) => {
    try {
      const response = await fetch(`/api/assets/requests/${requestId}`);
      
      if (response.ok) {
        const json = await response.json();
        setRequest(json.data);
      } else {
        console.error('Failed to fetch request');
      }
    } catch (error) {
      console.error('Error fetching request:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeClass = (status: RequestStatus) => {
    const classes = {
      pending: 'badge-warning',
      under_review: 'badge-info',
      approved: 'badge-success',
      rejected: 'badge-error',
      fulfilled: 'badge-primary',
      cancelled: 'badge-secondary'
    };
    return classes[status] || 'badge-secondary';
  };

  const getUrgencyBadgeClass = (urgency: string) => {
    const classes = {
      low: 'badge-success',
      medium: 'badge-info',
      high: 'badge-warning',
      critical: 'badge-error'
    };
    return classes[urgency as keyof typeof classes] || 'badge-secondary';
  };

  if (loading) {
    return (
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="text-center py-5">
              <div className="spinner-border text-primary mb-3" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
              <div className="text-muted">Loading request details...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="container-fluid">
        <div className="row">
          <div className="col-12">
            <div className="text-center py-5">
              <div className="text-danger mb-3">
                <i className="bi bi-exclamation-triangle display-4"></i>
              </div>
              <h5 className="text-body h5">Request Not Found</h5>
              <p className="text-muted mb-4 text-sm">
                The asset request you're looking for doesn't exist or you don't have permission to view it.
              </p>
              <button 
                className="btn btn-primary btn-sm"
                onClick={() => router.push('/requests')}
              >
                <i className="bi bi-arrow-left me-2"></i>
                Back to Requests
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
  

  const role = user?.publicMetadata?.role as any;
  const canApprove = role?.includes('admin') || 
                    role?.includes('manager') ||
                    role?.includes('it_admin');

  return (
    <div className="container-fluid">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <button 
                className="btn btn-outline-secondary btn-sm mb-2 me-3"
                onClick={() => router.back()}
              >
                <i className="bi bi-arrow-left"></i>
              </button>
              <h1 className="h4 d-inline-block text-body mb-2">
                Request <span className='text-muted2 h4'>{request.requestNumber}</span> 
              </h1>
              <p className="text-muted mb-0 text-sm">
                Asset request details and approval status
              </p>
            </div>
            <div className="d-flex gap-2">
              {canApprove && request.status === 'pending' && (
                <button 
                  className="btn btn-success btn-sm"
                  onClick={() => router.push(`/requests/${request.id}/review`)}
                >
                  <i className="bi bi-check-circle me-2"></i>
                  Review Request
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        {/* Main Details */}
        <div className="col-lg-8">
          <div className="modern-card card mb-4">
            <div className="card-body">
              <h5 className="card-title h4 mb-4">Request Information</h5>
              
              <div className="row g-4">
                <div className="col-md-6">
                  <label className="form-label text-muted text-sm fw-lightbold text-uppercase">Asset Type</label>
                  <div className="fw-semibold text-capitalize">
                    {request.assetType?.toString().replace('_', ' ')}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <label className="form-label text-muted text-sm fw-lightbold text-uppercase">Quantity</label>
                  <div className="fw-semibold">{request?.quantity}</div>
                </div>
                
                <div className="col-md-6">
                  <label className="form-label text-muted text-sm fw-lightbold text-uppercase">Urgency</label>
                  <div>
                    <span className={`text-capitalize  badge ${getUrgencyBadgeClass(request?.urgency)}`}>
                      {request?.urgency}
                    </span>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <label className="form-label text-muted text-sm fw-lightbold text-uppercase">Status</label>
                  <div>
                    <span className={`text-capitalize badge ${getStatusBadgeClass(request?.status)}`}>
                      {request.status?.toString().replace('_', ' ')}
                    </span>
                  </div>
                </div>
                
                <div className="col-md-6">
                  <label className="form-label text-muted text-sm fw-lightbold text-uppercase">Requested On</label>
                  <div className="fw-semibold">
                    {new Date(request.createdAt)?.toLocaleDateString()} at {' '}
                    {new Date(request.createdAt)?.toLocaleTimeString()}
                  </div>
                </div>
                
                {request.neededBy && (
                  <div className="col-md-6">
                    <label className="form-label text-muted text-sm fw-lightbold text-uppercase">Needed By</label>
                    <div className="fw-semibold">
                      {new Date(request?.neededBy)?.toLocaleDateString()}
                    </div>
                  </div>
                )}
                
                <div className="col-12">
                  <label className="form-label text-muted text-sm fw-lightbold text-uppercase">Reason</label>
                  <div className="border text-sm rounded p-3 bg-light">
                    {request.reason || ''}
                  </div>
                </div>
                
                {request.additionalNotes && (
                  <div className="col-12">
                    <label className="form-label text-muted text-sm fw-lightbold text-uppercase">Additional Notes</label>
                    <div className="border rounded p-3 bg-light">
                      {request?.additionalNotes || ''}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Approval History */}
          {request?.approvalHistory?.length > 0 && (
            <div className="modern-card card">
              <div className="card-body">
                <h5 className="card-title mb-4">Approval History</h5>
                
                <div className="timeline">
                  {request?.approvalHistory?.map((history, index) => (
                    <div key={index} className="timeline-item">
                      <div className="timeline-marker"></div>
                      <div className="timeline-content">
                        <div className="d-flex justify-content-between">
                          <div className="fw-semibold">
                            {history.action.replace('_', ' ')}
                          </div>
                          <small className="text-muted">
                            {new Date(history.timestamp).toLocaleDateString()} at {' '}
                            {new Date(history.timestamp).toLocaleTimeString()}
                          </small>
                        </div>
                        <div className="text-muted small">
                          By User {history.approverId}
                        </div>
                        {history.comments && (
                          <div className="mt-2 p-2 bg-light rounded">
                            {history.comments}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          {/* Status Card */}
          <div className="card mb-4">
            <div className="card-body">
              <h6 className="card-title mb-3">Request Status</h6>
              
              <div className="progress mb-3" style={{ height: '8px' }}>
                <div 
                  className="progress-bar" 
                  style={{ 
                    width: request?.status === 'fulfilled' ? '100%' : 
                           request?.status === 'approved' ? '75%' :
                           request?.status === 'under_review' ? '50%' : '25%' 
                  }}
                ></div>
              </div>
              
              <div className="d-flex justify-content-between text-sm text-muted mb-1">
                <span>Submitted</span>
                <span>Under Review</span>
                <span>Approved</span>
                <span>Fulfilled</span>
              </div>
              
              <div className="mt-3">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="text-muted">Current Status:</span>
                  <span className={`badge ${getStatusBadgeClass(request?.status)}`}>
                    {request.status?.toString().replace('_', ' ')}
                  </span>
                </div>
                
                {request?.resolvedAt && (
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="text-muted">Resolved:</span>
                    <span className="fw-semibold">
                      {new Date(request.resolvedAt).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <div className="card-body">
              <h6 className="card-title mb-3">Quick Actions</h6>
              
              <div className="d-grid gap-2">
                <button 
                  className="btn btn-outline-primary btn-sm"
                  onClick={() => window.print()}
                >
                  <i className="bi bi-printer me-2"></i>
                  Print Request
                </button>
                
                {request.status === 'pending' && (
                  <button 
                    className="btn btn-outline-primary btn-sm"
                    onClick={() => {/* Implement cancel functionality */}}
                  >
                    <i className="bi bi-x-circle me-2"></i>
                    Cancel Request
                  </button>
                )}
                
                <button 
                  className="btn btn-outline-secondary btn-sm "
                  onClick={() => router.push('/requests')}
                >
                  <i className="bi bi-arrow-left me-2"></i>
                  Back to List
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
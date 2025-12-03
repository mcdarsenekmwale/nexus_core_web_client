'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '../../../lib/api-client';
import { BillingInfo, Invoice, PaymentMethod } from '../../../types/Billing';
import { useCustomConfirmation } from '../../../lib/hooks/useConfirmation';


const plans = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    features: ['Up to 10 users', 'Basic ticketing', '1GB storage'],
  },
  {
    id: 'starter',
    name: 'Starter',
    price: 29,
    features: ['Up to 50 users', 'Advanced ticketing', '10GB storage', 'Priority support'],
  },
  {
    id: 'professional',
    name: 'Professional',
    price: 79,
    features: ['Up to 200 users', 'All features', '100GB storage', '24/7 support', 'Custom branding'],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 199,
    features: ['Unlimited users', 'All features', 'Unlimited storage', 'Dedicated support', 'SLA guarantee'],
  },
];


export default function BillingSection() {
  const [loading, setLoading] = useState(false);
  const [billingInfo, setBillingInfo] = useState<BillingInfo>({
    plan: 'professional',
    status: 'active',
    nextBillingDate: '2024-12-01',
    amount: 79,
    currency: 'USD',
    billingCycle: 'monthly',
    seats: 200,
    usedSeats: 47,
  });
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    { id: '1', type: 'card', last4: '4242', brand: 'Visa', expiry: '12/25', isDefault: true },
    { id: '2', type: 'card', last4: '1881', brand: 'Mastercard', expiry: '08/24', isDefault: false },
  ]);
  const [invoices, setInvoices] = useState<Invoice[]>([
    { id: 'INV-001', date: '2024-11-01', amount: 79, status: 'paid', pdfUrl: '#' },
    { id: 'INV-002', date: '2024-10-01', amount: 79, status: 'paid', pdfUrl: '#' },
    { id: 'INV-003', date: '2024-09-01', amount: 79, status: 'paid', pdfUrl: '#' },
  ]);
  const [updatingPlan, setUpdatingPlan] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState('professional');
  const [showCardForm, setShowCardForm] = useState(false);
  const {confirmCustom, CustomConfirmationDialog} = useCustomConfirmation();

  useEffect(() => {
    fetchBillingData();
  }, []);

  const fetchBillingData = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/settings/billing');
      setBillingInfo(response.data as any);
    } catch (error) {
      console.error('Failed to fetch billing data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePlanChange = async (planId: string) => {
    setUpdatingPlan(true);
    try {
      await apiClient.post('/settings/billing/plan', { plan: planId });
      setBillingInfo(prev => ({ ...prev, plan: planId as any }));
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Plan updated successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to update plan:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to update plan' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setUpdatingPlan(false);
    }
  };

  const handleCycleToggle = async () => {
    const newCycle = billingInfo.billingCycle === 'monthly' ? 'yearly' : 'monthly';
    try {
      await apiClient.post('/settings/billing/cycle', { cycle: newCycle });
      setBillingInfo(prev => ({ ...prev, billingCycle: newCycle }));
    } catch (error) {
      console.error('Failed to update billing cycle:', error);
    }
  };

  const handleSetDefaultPayment = async (methodId: string) => {
    try {
      await apiClient.post('/settings/billing/payment-methods/default', { methodId });
      setPaymentMethods(methods =>
        methods.map(method => ({
          ...method,
          isDefault: method.id === methodId
        }))
      );
    } catch (error) {
      console.error('Failed to set default payment method:', error);
    }
  };

  const handleRemovePaymentMethod = async (methodId: string) => {
    
    const confirm = await confirmCustom('', 'Are you sure you want to remove this payment method?', )
    if (!confirm) return;
    try {
      await apiClient.delete(`/settings/billing/payment-methods/${methodId}`);
      setPaymentMethods(methods => methods.filter(m => m.id !== methodId));
    } catch (error) {
      console.error('Failed to remove payment method:', error);
    }
  };

  if (loading) {
    return (
      <div className="settings-section">
        <div className="section-header py-3">
          <div className="d-flex align-items-center">
            <div className="section-icon">
              <i className="bi bi-credit-card"></i>
            </div>
            <div>
              <h3 className="section-title fs-6">Billing</h3>
              <p className="section-subtitle text-xs">Manage your subscription and payment methods</p>
            </div>
          </div>
        </div>
        <div className="section-content text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="settings-section">
      <div className="section-header py-3">
        <div className="d-flex align-items-center">
          <div className="section-icon">
            <i className="bi bi-credit-card"></i>
          </div>
          <div>
            <h3 className="section-title fs-6">Billing</h3>
            <p className="section-subtitle text-xs">Manage your subscription and payment methods</p>
          </div>
        </div>
      </div>

      <div className="section-content">
        {/* Current Plan */}
        <div className="mb-4">
          <h5 className="mb-3 fs-6">Current Plan</h5>
          <div className="row">
            <div className="col-md-8">
              <div className="card border">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h4 className="mb-1 fs-6 text-body text-uppercase">
                        {billingInfo.plan.charAt(0).toUpperCase() + billingInfo.plan.slice(1)} Plan
                      </h4>
                      <p className="text-muted mb-2 text-sm">
                        ${billingInfo.amount} per {billingInfo.billingCycle === 'monthly' ? 'Month' : 'Year'}
                      </p>
                      <div className="d-flex align-items-center gap-3">
                        <span className={`badge ${getPlanStatusBadge(billingInfo.status)}`}>
                          {billingInfo.status.replace('_', ' ')}
                        </span>
                        <span className="text-muted text-sm">
                          Next billing: {new Date(billingInfo.nextBillingDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div>
                      <button
                        className="btn btn-outline-primary btn-sm"
                        onClick={handleCycleToggle}
                      >
                        Switch to {billingInfo.billingCycle === 'monthly' ? 'Yearly' : 'Monthly'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border">
                <div className="card-body">
                  <h6 className="mb-2 fs-6">Seats Usage</h6>
                  <div className="d-flex justify-content-between mb-1">
                    <span className="text-muted">Used</span>
                    <span>{billingInfo.usedSeats}/{billingInfo.seats}</span>
                  </div>
                  <div className="progress mb-3" style={{ height: '6px' }}>
                    <div 
                      className="progress-bar" 
                      style={{ width: `${(billingInfo.usedSeats / billingInfo.seats) * 100}%` }}
                    ></div>
                  </div>
                  <button className="btn btn-sm btn-outline-secondary w-100">
                    Manage Seats
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Change Plan */}
        <div className="mb-4">
          <h5 className="mb-3 fs-6">Change Plan</h5>
          <div className="row">
            {plans.map((plan) => (
              <div key={plan.id} className="col-md-3 mb-3">
                <div 
                  className={`card border ${selectedPlan === plan.id ? 'border-primary' : ''} cursor-pointer`}
                  onClick={() => setSelectedPlan(plan.id)}
                  style={{ 
                    transition: 'all 0.2s ease',
                    ...(selectedPlan === plan.id && { borderWidth: '2px' })
                  }}
                >
                  <div className="card-body">
                    <h6 className="mb-2">{plan.name}</h6>
                    <div className="mb-3">
                      <span className="h4 text-capitalize">${plan.price}</span>
                      <span className="text-muted">/Month</span>
                    </div>
                    <ul className="list-unstyled mb-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="mb-1">
                          <i className="bi bi-check text-success me-2"></i>
                          <small className='text-xs'>{feature}</small>
                        </li>
                      ))}
                    </ul>
                    <button
                      className={`btn btn-sm w-100 ${selectedPlan === plan.id ? 'btn-primary' : 'btn-outline-primary'}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        handlePlanChange(plan.id);
                      }}
                      disabled={updatingPlan || billingInfo.plan === plan.id}
                    >
                      {billingInfo.plan === plan.id ? 'Current Plan' : 'Select Plan'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0 fs-6">Payment Methods</h5>
            <button
              className="btn btn-primary btn-sm"
              onClick={() => setShowCardForm(!showCardForm)}
            >
              <i className="bi bi-plus me-1"></i>
              Add Payment Method
            </button>
          </div>

          {showCardForm && (
            <div className="card border mb-3">
              <div className="card-body">
                <h6 className="mb-3 fs-6">Add New Card</h6>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label  text-xs text-muted2 text-uppercase">Card Number</label>
                    <input type="text" className="form-control" placeholder="4242 4242 4242 4242" />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label  text-xs text-muted2 text-uppercase">Expiry Date</label>
                    <input type="text" className="form-control" placeholder="MM/YY" />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label  text-xs text-muted2 text-uppercase">CVC</label>
                    <input type="text" className="form-control" placeholder="123" />
                  </div>
                </div>
                <div className="d-flex gap-2">
                  <button className="btn btn-primary btn-sm">Add Card</button>
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => setShowCardForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="row">
            {paymentMethods.map((method) => (
              <div key={method.id} className="col-md-6 mb-3">
                <div className="card border">
                  <div className="card-body">
                    <div className="d-flex justify-content-between align-items-start">
                      <div>
                        <div className="d-flex align-items-center mb-2">
                          <i className="bi bi-credit-card me-2"></i>
                          <span className="fw-medium">{method.brand} •••• {method.last4}</span>
                          {method.isDefault && (
                            <span className="badge bg-success ms-2">Default</span>
                          )}
                        </div>
                        <small className="text-muted">Expires {method.expiry}</small>
                      </div>
                      <div className="dropdown">
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          type="button"
                          data-bs-toggle="dropdown"
                        >
                          <i className="bi bi-three-dots"></i>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end">
                          {!method.isDefault && (
                            <li>
                              <button
                                className="dropdown-item"
                                onClick={() => handleSetDefaultPayment(method.id)}
                              >
                                Set as Default
                              </button>
                            </li>
                          )}
                          <li>
                            <button
                              className="dropdown-item text-danger"
                              onClick={() => handleRemovePaymentMethod(method.id)}
                            >
                              Remove
                            </button>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Invoices */}
        <div>
          <h5 className="mb-3">Recent Invoices</h5>
          <div className="modern-table table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>Invoice ID</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((invoice) => (
                  <tr key={invoice.id} className='text-sm'>
                    <td className="fw-medium">{invoice.id}</td>
                    <td>{new Date(invoice.date).toLocaleDateString()}</td>
                    <td>${invoice.amount}</td>
                    <td>
                      <span className={`badge ${getInvoiceStatusBadge(invoice.status)}`}>
                        {invoice.status}
                      </span>
                    </td>
                    <td>
                      <button className="btn btn-sm btn-outline-primary">
                        <i className="bi bi-download me-1"></i>
                        Download
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-end mt-5">
            <button className="btn btn-outline-secondary btn-sm">
              View All Invoices
            </button>
          </div>
        </div>
      </div>
      <CustomConfirmationDialog/>
    </div>
  );
}

function getPlanStatusBadge(status: string) {
  switch (status) {
    case 'active': return 'bg-success';
    case 'canceled': return 'bg-secondary';
    case 'past_due': return 'bg-danger';
    case 'trialing': return 'bg-info';
    default: return 'bg-secondary';
  }
}

function getInvoiceStatusBadge(status: string) {
  switch (status) {
    case 'paid': return 'bg-success';
    case 'pending': return 'bg-warning text-dark';
    case 'failed': return 'bg-danger';
    default: return 'bg-secondary';
  }
}
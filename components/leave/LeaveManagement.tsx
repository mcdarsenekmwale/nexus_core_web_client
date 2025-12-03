'use client';

import { useState, useEffect } from 'react';
import { LeaveRequest, LeaveType, Holiday } from '../../types/Leave';
import { useToast } from '../toasts/ToastContainer';
import LeaveFormModal from './LeaveFormModal';
import LoadingSkeleton from './LoadingSkeleton';
import BalanceCard from './BalanceCard';
import EmptyState from './EmptyState';
import LeaveRequestCard from './LeaveRequestCard';
import HolidayItem from './HolidayItem';

interface LeaveManagementProps {
  userId?: string;
  onLeaveUpdate?: () => void;
}

interface LeaveBalance {
  annual: number;
  sick: number;
  personal: number;
}

export default function LeaveManagement({ userId, onLeaveUpdate }: LeaveManagementProps) {
  const [leaveRequests, setLeaveRequests] = useState<LeaveRequest[]>([]);
  const [holidays, setHolidays] = useState<Holiday[]>([]);
  const [leaveBalance, setLeaveBalance] = useState<LeaveBalance>({ annual: 15, sick: 10, personal: 5 });
  const [loading, setLoading] = useState(true);
  const [showApplyForm, setShowApplyForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const { showToast } = useToast();

  const fetchLeaveData = async () => {
    if (!userId) return;

    try {
      setLoading(true);
      const [leaveResponse, holidaysResponse] = await Promise.all([
        fetch(`/api/leave-requests?userId=${userId}&limit=10`),
        fetch('/api/holidays')
      ]);

      if (leaveResponse.ok) {
        const leaveData = await leaveResponse.json();
        setLeaveRequests(leaveData.requests || []);
      }

      if (holidaysResponse.ok) {
        const { data: holidaysData } = await holidaysResponse.json();
        setHolidays(holidaysData || []);
      }
    } catch (error) {
      console.error('Error fetching leave data:', error);
      // Fallback mock data
      setLeaveRequests(getMockLeaveRequests(userId));
      setHolidays(getMockHolidays());
    } finally {
      setLoading(false);
    }
  };

  const getMockLeaveRequests = (userId: string): LeaveRequest[] => [
    {
      id: '1',
      userId,
      leaveType: 'annual',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-01-19'),
      totalDays: 5,
      isActive: false,
      status: 'approved',
      reason: 'Family vacation',
      approverId: 'manager-123',
      approvedAt: new Date('2024-01-10'),
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-10')
    },
    {
      id: '2',
      userId,
      leaveType: 'sick',
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-02-02'),
      totalDays: 2,
      isActive: false,
      status: 'pending',
      reason: 'Medical appointment',
      approverId: '',
      approvedAt: null,
      createdAt: new Date('2024-01-25'),
      updatedAt: new Date('2024-01-25')
    }
  ];

  const getMockHolidays = (): Holiday[] => [
    {
      id: '1',
      name: 'New Year',
      date: '2024-01-01',
      type: 'public',
      description: 'New Year Holiday',
      recurring: true
    },
    {
      id: '2',
      name: 'Christmas',
      date: '2024-12-25',
      type: 'public',
      description: 'Christmas Holiday',
      recurring: true
    },
    {
      id: '3',
      name: 'Thanksgiving',
      date: '2024-11-28',
      type: 'public',
      description: 'Thanksgiving Holiday',
      recurring: true
    }
  ];

  useEffect(() => {
    if (userId) fetchLeaveData();
  }, [userId]);

  const handleApplyLeave = async (formData: any) => {
    if (!userId) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/leave-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, ...formData })
      });

      if (response.ok) {
        const newRequest = await response.json();
        setLeaveRequests(prev => [newRequest, ...prev]);
        setShowApplyForm(false);
        onLeaveUpdate?.();
        
        showToast({
          title: 'Success',
          message: 'Leave application submitted successfully!',
          type: 'success'
        });
      } else {
        const error = await response.json();
        throw new Error(error.error || 'Failed to submit leave application');
      }
    } catch (error: any) {
      showToast({
        title: 'Error',
        message: error.message || 'Failed to submit leave application',
        type: 'error'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { class: 'warning', icon: 'bi-clock' },
      approved: { class: 'success', icon: 'bi-check-circle' },
      rejected: { class: 'danger', icon: 'bi-x-circle' },
      cancelled: { class: 'secondary', icon: 'bi-dash-circle' }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.pending;
    
    return (
      <span className={`badge bg-${config.class}-subtle text-${config.class} d-inline-flex align-items-center`}>
        <i className={`${config.icon} me-1`}></i>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const getLeaveTypeColor = (type: LeaveType) => {
    const colors = {
      annual: 'primary',
      sick: 'info',
      personal: 'warning',
      maternity: 'purple',
      paternity: 'blue',
      unpaid: 'secondary'
    };
    return colors[type] || 'secondary';
  };

  if (loading) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="container-fluid py-2">
      {/* Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <h1 className="h4 mb-1 text-body">Leave Management</h1>
              <p className="text-muted mb-0 text-sm">Manage your leave applications and track balances</p>
            </div>
            <button
              onClick={() => setShowApplyForm(true)}
              className="btn btn-primary d-inline-flex btn-sm align-items-center"
            >
              <i className="bi bi-plus-circle me-2"></i>
              Apply for Leave
            </button>
          </div>
        </div>
      </div>

      {/* Leave Form Modal */}
      <LeaveFormModal 
        show={showApplyForm}
        submitting={submitting}
        onApplyLeave={handleApplyLeave}
        onClose={() => setShowApplyForm(false)}
      />

      <div className="row g-4">
        {/* Leave Balance Cards */}
        <div className="col-lg-4">
          <div className="d-flex flex-column gap-3">
            <BalanceCard 
              title="Annual Leave" 
              days={leaveBalance.annual} 
              color="primary" 
              used={5} 
            />
            <BalanceCard 
              title="Sick Leave" 
              days={leaveBalance.sick} 
              color="info" 
              used={2} 
            />
            <BalanceCard 
              title="Personal Leave" 
              days={leaveBalance.personal} 
              color="warning" 
              used={1} 
            />
          </div>
        </div>

        {/* Main Content */}
        <div className="col-lg-8">
          <div className="d-flex flex-column gap-4">
            {/* Leave Requests */}
            <div className="modern-card">
              <div className="card-header border-bottom">
                <h5 className="card-title mb-0 d-flex align-items-center">
                  <i className="bi bi-list-check me-2"></i>
                  My Leave Requests
                </h5>
              </div>
              <div className="card-body">
                {leaveRequests.length === 0 ? (
                  <EmptyState onApplyLeave={() => setShowApplyForm(true)} />
                ) : (
                  <div className="d-flex flex-column gap-3">
                    {leaveRequests.map((request) => (
                      <LeaveRequestCard 
                        key={request.id}
                        request={request}
                        getStatusBadge={getStatusBadge}
                        getLeaveTypeColor={getLeaveTypeColor}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Upcoming Holidays */}
            <div className="modern-card">
              <div className="card-header border-bottom">
                <h5 className="card-title mb-0 d-flex align-items-center">
                  <i className="bi bi-calendar-event me-2"></i>
                  Upcoming Holidays
                </h5>
              </div>
              <div className="card-body">
                <div className="d-flex flex-column gap-3">
                  {holidays.slice(0, 3).map((holiday) => (
                    <HolidayItem key={holiday.id} holiday={holiday} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}




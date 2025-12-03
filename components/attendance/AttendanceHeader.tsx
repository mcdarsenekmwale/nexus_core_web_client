'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';

interface AttendanceHeaderProps {
  onPeriodChange?: (period: string) => void;
}

export default function AttendanceHeader({ onPeriodChange }: AttendanceHeaderProps) {
  const { user } = useUser();
  const [currentPeriod, setCurrentPeriod] = useState('month');
  const [todaySummary, setTodaySummary] = useState<{
    status: string;
    hours: number;
    lastAction: string;
  } | null>(null);

  const fetchTodaySummary = async () => {
    if (!user?.id) return;

    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await fetch(
        `/api/attendance/records?userId=${user.id}&startDate=${today}&endDate=${today}&limit=1`
      );

      if (response.ok) {
        const data = await response.json();
        
        if (data.records.length > 0) {
          const record = data.records[0];
          setTodaySummary({
            status: record.clockOut ? 'Completed' : 'In Progress',
            hours: record.totalHours || 0,
            lastAction: record.clockOut ? 'Clocked Out' : 'Clocked In'
          });
        } else {
          setTodaySummary({
            status: 'Not Started',
            hours: 0,
            lastAction: 'No activity'
          });
        }
      }
    } catch (error) {
      console.error('Error fetching today summary:', error);
      setTodaySummary({
        status: 'Not Started',
        hours: 0,
        lastAction: 'No activity'
      });
    }
  };

  useEffect(() => {
    fetchTodaySummary();
  }, [user?.id]);

  const handlePeriodChange = (period: string) => {
    setCurrentPeriod(period);
    onPeriodChange?.(period);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'success';
      case 'In Progress': return 'primary';
      case 'Not Started': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="attendance-header">
      <div className="row">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body py-3">
              <div className="row align-items-center">
                {/* User Info */}
                <div className="col-md-4 mb-3 mb-md-0">
                  <div className="d-flex align-items-center">
                    <div className="avatar-section me-3">
                      <div className="avatar bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{width: '44px', height: '44px'}}>
                        <i className="bi bi-person-fill text-white"></i>
                      </div>
                    </div>
                    <div>
                      <h5 className="mb-1 text-body">{user?.firstName} {user?.lastName}</h5>
                      <span className="badge bg-light text-body text-xs">
                        <i className="bi bi-briefcase me-1"></i>
                        Employee
                      </span>
                    </div>
                  </div>
                </div>

                {/* Today's Status */}
                <div className="col-md-4 mb-3 mb-md-0">
                  <div className="text-center">
                    <div className="today-status">
                      <div className="status-badge mb-2">
                        <span className={`badge bg-${getStatusColor(todaySummary?.status || 'Not Started')}-subtle text-${getStatusColor(todaySummary?.status || 'Not Started')}`}>
                          {todaySummary?.status}
                        </span>
                      </div>
                      <div className="today-hours">
                        <span className="h4 text-body">{todaySummary?.hours.toFixed(1)}h</span>
                        <small className="text-muted d-block text-xs">Today</small>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Period Selector */}
                <div className="col-md-4">
                  <div className="text-end">
                    <div className="period-selector">
                      <label className="form-label small text-muted mb-1">View Period</label>
                      <div className="d-block btn-group btn-group-sm" role="group">
                        {['week', 'month', 'year'].map((period) => (
                          <button
                            key={period}
                            type="button"
                            className={`btn ${currentPeriod === period ? 'btn-primary' : 'btn-outline-primary'}`}
                            onClick={() => handlePeriodChange(period)}
                          >
                            {period.charAt(0).toUpperCase() + period.slice(1)}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Stats Row */}
              <div className="row mt-3 pt-3 border-top">
                <div className="col-12">
                  <div className="quick-stats-row">
                    <div className="row text-center">
                      <div className="col">
                        <div className="stat-item">
                          <i className="bi bi-clock-history text-primary mb-1"></i>
                          <div className="stat-value text-xs">{todaySummary?.lastAction}</div>
                          <div className="stat-label text-xs">Last Action</div>
                        </div>
                      </div>
                      <div className="col">
                        <div className="stat-item">
                          <i className="bi bi-calendar-check text-success mb-1"></i>
                          <div className="stat-value text-xs">
                            {new Date().toLocaleDateString('en-US', { weekday: 'short' })}
                          </div>
                          <div className="stat-label text-xs">Today</div>
                        </div>
                      </div>
                      <div className="col">
                        <div className="stat-item">
                          <i className="bi bi-geo-alt text-info mb-1"></i>
                          <div className="stat-value text-xs">Office</div>
                          <div className="stat-label text-xs">Location</div>
                        </div>
                      </div>
                      <div className="col">
                        <div className="stat-item">
                          <i className="bi bi-bell text-warning mb-1"></i>
                          <div className="stat-value text-xs">On Time</div>
                          <div className="stat-label text-xs">Schedule</div>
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
    </div>
  );
}
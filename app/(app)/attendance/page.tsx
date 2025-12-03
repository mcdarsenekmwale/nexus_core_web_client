'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import AttendanceHeader from '../../../components/attendance/AttendanceHeader';
import AttendanceStats from '../../../components/attendance/AttendanceStats';
import TimeTracker from '../../../components/attendance/TimeTracker';
import AttendanceHistory from '../../../components/attendance/AttendanceHistory';
import { AttendanceSummary, AttendanceRecord } from '../../../types/Attendance';

export default function AttendancePage() {
  const { user } = useUser();
  const [activeTab, setActiveTab] = useState<'tracker' | 'history'>('tracker');
  const [summary, setSummary] = useState<AttendanceSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAttendanceSummary = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`/api/attendance/summary?userId=${user.id}&period=month`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch attendance summary');
      }

      const data = await response.json();
      setSummary(data);
    } catch (err) {
      console.error('Error fetching attendance summary:', err);
      setError('Failed to load attendance data');
      
      // Fallback mock data
      setSummary({
        userId: user.id,
        period: 'month',
        totalWorkedHours: 156.5,
        averageHoursPerDay: 7.8,
        daysPresent: 20,
        daysAbsent: 2,
        daysLate: 1,
        leaveDaysTaken: 3,
        leaveDaysRemaining: 17,
        overtimeHours: 12.5
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) {
      fetchAttendanceSummary();
    }
  }, [user?.id]);

  const handleAttendanceUpdate = () => {
    fetchAttendanceSummary();
  };

  if (loading && !summary) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
        <div className="text-center">
          <div className="spinner-border text-primary mb-3" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <div className="text-muted">Loading attendance data...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="attendance-page nexus-core-app">
      <div className="min-h-screen bg-light">
        <div className="container-fluid py-3">
          {/* Page Header */}
          <div className="row mb-3">
            <div className="col-12">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h1 className="h4 text-body mb-1">Attendance Management</h1>
                  <p className="text-muted mb-0 text-xs">
                    Track your working hours and view attendance history
                  </p>
                </div>
                <div className="text-end d-none d-md-block">
                  <div className="text-xs text-muted">Current Period</div>
                  <div className="fw-semibold text-sm">
                    {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="row mb-3">
              <div className="col-12">
                <div className="alert alert-warning d-flex align-items-center text-xs py-2" role="alert">
                  <i className="bi bi-exclamation-triangle me-2"></i>
                  <div>
                    <strong>Note:</strong> {error}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Attendance Header */}
          <div className='mb-3'>
            <AttendanceHeader onPeriodChange={null}/>
          </div>

          {/* Attendance Stats */}
          {summary && <AttendanceStats summary={summary} />}

          {/* Navigation Tabs */}
          <div className="row mb-3">
            <div className="col-12">
              <div className="modern-card">
                <div className="card-body py-2">
                  <ul className="nav nav-pills nav-justified">
                    <li className="nav-item">
                      <button
                        className={`nav-link ${activeTab === 'tracker' ? 'active' : 'not-active'}`}
                        onClick={() => setActiveTab('tracker')}
                      >
                        <i className="bi bi-clock me-2"></i>
                        Time Tracker
                      </button>
                    </li>
                    <li className="nav-item">
                      <button
                        className={`nav-link ${activeTab === 'history' ? 'active' : 'not-active'}`}
                        onClick={() => setActiveTab('history')}
                      >
                        <i className="bi bi-calendar-week me-2"></i>
                        History
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="row">
            <div className="col-12">
              {activeTab === 'tracker' && (
                <TimeTracker 
                  userId={user?.id} 
                  onAttendanceUpdate={handleAttendanceUpdate}
                />
              )}
              
              {activeTab === 'history' && (
                <AttendanceHistory userId={user?.id} />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
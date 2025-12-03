'use client';

import { useState, useEffect } from 'react';
import { AttendanceRecord } from '../../types/Attendance';
import { useToast } from '../toasts/ToastContainer';
import { useUser } from '@clerk/nextjs';

interface TimeTrackerProps {
  userId?: string;
  onAttendanceUpdate: () => void;
}

export default function TimeTracker({ userId, onAttendanceUpdate }: TimeTrackerProps) {
  const [currentRecord, setCurrentRecord] = useState<AttendanceRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [breakLoading, setBreakLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const { showToast } = useToast();
  const { user } = useUser();

  const fetchTodayRecord = async () => {
    if (!userId) return;

    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await fetch(
        `/api/attendance/records?userId=${userId}&startDate=${today}&endDate=${today}&limit=1`
      );

      if (response.ok) {
        const data = await response.json();
        if (data.records.length > 0) {
          setCurrentRecord(data.records[0]);
        } else {
          setCurrentRecord(null);
        }
      }
    } catch (error) {
      console.error('Error fetching today record:', error);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchTodayRecord();
      
      const interval = setInterval(() => {
        if (currentRecord && !currentRecord.clockOut) {
          fetchTodayRecord();
        }
      }, 60000);

      return () => clearInterval(interval);
    }
  }, [userId, currentRecord]);

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 5000);
  };

  const handleClockIn = async () => {
    if (!userId) return;

    setLoading(true);
    try {
      const response = await fetch('/api/attendance/clock-in', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          userId,
          location: window.location.hostname,
          ipAddress: 'detected'
        })
      });

      if (response.ok) {
        const record = await response.json();
        setCurrentRecord(record);
        onAttendanceUpdate();
        showMessage('success', 'Successfully clocked in!');
        showToast({
          title: 'Clocked In',
          message: `${user?.fullName} has successfully clocked in at ${new Date().toLocaleTimeString()}`
        });
      } else {
        const error = await response.json();
        showMessage('error', error.error || 'Failed to clock in');
      }
    } catch (error) {
      console.error('Clock in error:', error);
      showMessage('error', 'Failed to clock in');
    } finally {
      setLoading(false);
    }
  };

  const handleClockOut = async () => {
    if (!userId || !currentRecord) return;

    setLoading(true);
    try {
      const response = await fetch('/api/attendance/clock-out', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId })
      });

      if (response.ok) {
        const record = await response.json();
        setCurrentRecord(record);
        onAttendanceUpdate();
        showMessage('success', 'Successfully clocked out!');
        showToast({
          title: 'Clocked Out',
          message: `${user?.fullName} has successfully clocked out at ${new Date().toLocaleTimeString()}`
        });
      } else {
        const error = await response.json();
        showMessage('error', error.error || 'Failed to clock out');
      }
    } catch (error) {
      console.error('Clock out error:', error);
      showMessage('error', 'Failed to clock out');
    } finally {
      setLoading(false);
    }
  };

  const handleStartBreak = async () => {
    if (!userId || !currentRecord) return;

    setBreakLoading(true);
    try {
      const response = await fetch('/api/attendance/break', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId , action:'start'})
      });

      if (response.ok) {
        const record = await response.json();
        setCurrentRecord(record);
        showMessage('success', 'Break started!');
        showToast({
          title: 'Break Started',
          message: `${user?.fullName} started a break at ${new Date().toLocaleTimeString()}`
        });
      } else {
        const error = await response.json();
        showMessage('error', error.error || 'Failed to start break');
      }
    } catch (error) {
      console.error('Start break error:', error);
      showMessage('error', 'Failed to start break');
    } finally {
      setBreakLoading(false);
    }
  };

  const handleEndBreak = async () => {
    if (!userId || !currentRecord) return;

    setBreakLoading(true);
    try {
      const response = await fetch('/api/attendance/break', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId ,  action:'end'})
      });

      if (response.ok) {
        const record = await response.json();
        setCurrentRecord(record);
        showMessage('success', 'Break ended!');
        showToast({
          title: 'Break Ended',
          message: `${user?.fullName} ended break at ${new Date().toLocaleTimeString()}`
        });
      } else {
        const error = await response.json();
        showMessage('error', error.error || 'Failed to end break');
      }
    } catch (error) {
      console.error('End break error:', error);
      showMessage('error', 'Failed to end break');
    } finally {
      setBreakLoading(false);
    }
  };

  const getCurrentDuration = () => {
    if (!currentRecord || currentRecord.clockOut) return null;

    const startTime = new Date(currentRecord.clockIn).getTime();
    const currentTime = new Date().getTime();
    const durationMs = currentTime - startTime;
    
    const hours = Math.floor(durationMs / (1000 * 60 * 60));
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return { hours, minutes };
  };

  const getBreakDuration = () => {
    if (!currentRecord?.breakStart || currentRecord.breakEnd) return null;

    const breakStart = new Date(currentRecord.breakStart).getTime();
    const currentTime = new Date().getTime();
    const durationMs = currentTime - breakStart;
    
    const hours = Math.floor(durationMs / (1000 * 60 * 60));
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return { hours, minutes };
  };

  const getTotalBreakTime = () => {
    if (!currentRecord?.breakStart || !currentRecord?.breakEnd) return null;

    const breakStart = new Date(currentRecord.breakStart).getTime();
    const breakEnd = new Date(currentRecord.breakEnd).getTime();
    const durationMs = breakEnd - breakStart;
    
    const hours = Math.floor(durationMs / (1000 * 60 * 60));
    const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60));
    
    return { hours, minutes };
  };

  const duration = getCurrentDuration();
  const breakDuration = getBreakDuration();
  const totalBreak = getTotalBreakTime();

  const isOnBreak = currentRecord?.breakStart && !currentRecord?.breakEnd;
  const hasTakenBreak = currentRecord?.breakStart && currentRecord?.breakEnd;

  return (
    <div className="time-tracker">
      {/* Status Message */}
      {message && (
        <div className={`alert d-flex alert-${message.type === 'success' ? 'success' : 'danger'} mb-3 py-2`}>
          <i className={`bi bi-${message.type === 'success' ? 'check-circle' : 'exclamation-circle'} me-2`}></i>
          {message.text}
        </div>
      )}

      <div className="row g-3">
        {/* Current Status Card */}
        <div className="col-lg-8">
          <div className="modern-card">
            <div className="card-header">
              <h5 className="card-title mb-0 text-body">
                <i className="bi bi-clock-history me-2"></i>
                Today's Attendance
              </h5>
            </div>
            <div className="card-body">
              <div className="row align-items-center">
                <div className="col-md-6">
                  <div className="current-status">
                    <div className="status-indicator mb-3">
                      <div className={`badge ${isOnBreak ? 'bg-warning-subtle text-warning' : currentRecord ? 'bg-success-subtle text-success' : 'bg-secondary-subtle text-secondary'} p-2`}>
                        <i className={`bi bi-${isOnBreak ? 'cup-hot' : currentRecord ? 'play-circle' : 'pause-circle'} me-2`}></i>
                        {isOnBreak ? 'On Break' : currentRecord ? 'Clocked In' : 'Not Clocked In'}
                      </div>
                    </div>
                    
                    {currentRecord && (
                      <div className="session-info">
                        <div className="info-item d-flex justify-content-between mb-2">
                          <span className="label text-muted text-xs">Clocked In:</span>
                          <span className="value text-body text-xs">
                            {new Date(currentRecord.clockIn).toLocaleTimeString()}
                          </span>
                        </div>
                        
                        {duration && (
                          <div className="info-item d-flex justify-content-between mb-2">
                            <span className="label text-muted text-xs">Current Session:</span>
                            <span className="value text-primary fw-bold text-xs">
                              {duration.hours}h {duration.minutes}m
                            </span>
                          </div>
                        )}

                        {isOnBreak && breakDuration && (
                          <div className="info-item d-flex justify-content-between mb-2">
                            <span className="label text-muted text-xs">Break Duration:</span>
                            <span className="value text-warning fw-bold text-xs">
                              {breakDuration.hours}h {breakDuration.minutes}m
                            </span>
                          </div>
                        )}

                        {hasTakenBreak && totalBreak && (
                          <div className="info-item d-flex justify-content-between mb-2">
                            <span className="label text-muted text-xs">Total Break:</span>
                            <span className="value text-info text-xs">
                              {totalBreak.hours}h {totalBreak.minutes}m
                            </span>
                          </div>
                        )}

                        {currentRecord.clockOut && (
                          <div className="info-item d-flex justify-content-between">
                            <span className="label text-muted text-xs">Clocked Out:</span>
                            <span className="value text-body text-xs">
                              {new Date(currentRecord.clockOut).toLocaleTimeString()}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="col-md-6">
                  <div className="action-buttons text-center">
                    {!currentRecord ? (
                      <button
                        className="btn btn-primary btn-lg px-4 py-2"
                        onClick={handleClockIn}
                        disabled={loading}
                      >
                        <i className="bi bi-play-circle me-2"></i>
                        {loading ? 'Clocking In...' : 'Clock In'}
                      </button>
                    ) : !currentRecord.clockOut ? (
                      <div className="d-flex flex-column gap-2">
                        {!isOnBreak ? (
                          <button
                            className="btn btn-warning px-3 py-2"
                            onClick={handleStartBreak}
                            disabled={breakLoading}
                          >
                            <i className="bi bi-cup-hot me-2"></i>
                            {breakLoading ? 'Starting...' : 'Start Break'}
                          </button>
                        ) : (
                          <button
                            className="btn btn-success px-3 py-2"
                            onClick={handleEndBreak}
                            disabled={breakLoading}
                          >
                            <i className="bi bi-cup me-2"></i>
                            {breakLoading ? 'Ending...' : 'End Break'}
                          </button>
                        )}
                        
                        <button
                          className="btn btn-outline-danger px-3 py-2"
                          onClick={handleClockOut}
                          disabled={loading || isOnBreak}
                        >
                          <i className="bi bi-stop-circle me-2"></i>
                          {loading ? 'Clocking Out...' : 'Clock Out'}
                        </button>

                        {isOnBreak && (
                          <small className="text-muted text-xs">
                            Finish your break before clocking out
                          </small>
                        )}
                      </div>
                    ) : (
                      <div className="completed-session">
                        <i className="bi bi-check-circle text-success mb-2" style={{fontSize: '2.5rem'}}></i>
                        <div className="text-muted text-xs">Today completed</div>
                      </div>
                    )}
                    
                    <div className="current-time mt-3">
                      <div className="text-muted text-xs">Current Time</div>
                      <div className="fw-bold text-body text-sm">
                        {new Date().toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="col-lg-4">
          <div className="modern-card">
            <div className="card-header">
              <h6 className="card-title mb-0 text-body">Today's Summary</h6>
            </div>
            <div className="card-body">
              <div className="quick-stats">
                <div className="stat-item d-flex align-items-center mb-3">
                  <div className="stat-icon bg-primary text-white rounded p-2 me-3">
                    <i className="bi bi-clock"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value text-body text-sm">
                      {currentRecord?.totalHours || '0.0'}h
                    </div>
                    <div className="stat-label text-xs text-muted">Hours Worked</div>
                  </div>
                </div>
                
                <div className="stat-item d-flex align-items-center mb-3">
                  <div className="stat-icon bg-success text-white rounded p-2 me-3">
                    <i className="bi bi-check-circle"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value text-body text-sm">
                      {currentRecord ? (isOnBreak ? 'On Break' : 'Working') : '--'}
                    </div>
                    <div className="stat-label text-xs text-muted">Status</div>
                  </div>
                </div>
                
                <div className="stat-item d-flex align-items-center mb-3">
                  <div className="stat-icon bg-info text-white rounded p-2 me-3">
                    <i className="bi bi-cup-hot"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value text-body text-sm">
                      {hasTakenBreak ? 'Yes' : isOnBreak ? 'In Progress' : 'No'}
                    </div>
                    <div className="stat-label text-xs text-muted">Break Taken</div>
                  </div>
                </div>

                <div className="stat-item d-flex align-items-center">
                  <div className="stat-icon bg-warning text-white rounded p-2 me-3">
                    <i className="bi bi-geo-alt"></i>
                  </div>
                  <div className="stat-content">
                    <div className="stat-value text-body text-sm">Office</div>
                    <div className="stat-label text-xs text-muted">Location</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Break Information Card */}
          {(isOnBreak || hasTakenBreak) && (
            <div className="modern-card mt-3">
              <div className="card-header">
                <h6 className="card-title mb-0 text-body">
                  <i className="bi bi-cup-hot me-2"></i>
                  Break Information
                </h6>
              </div>
              <div className="card-body">
                {isOnBreak && currentRecord.breakStart && (
                  <div className="break-info">
                    <div className="info-item d-flex justify-content-between mb-2">
                      <span className="label text-xs text-muted">Break Started:</span>
                      <span className="value text-xs text-body">
                        {new Date(currentRecord.breakStart).toLocaleTimeString()}
                      </span>
                    </div>
                    {breakDuration && (
                      <div className="info-item d-flex justify-content-between mb-2">
                        <span className="label text-xs text-muted">Duration:</span>
                        <span className="value text-xs text-warning fw-bold">
                          {breakDuration.hours}h {breakDuration.minutes}m
                        </span>
                      </div>
                    )}
                    <div className="alert alert-warning mt-2 py-2">
                      <small className="text-xs">
                        <i className="bi bi-info-circle me-1"></i>
                        You are currently on break
                      </small>
                    </div>
                  </div>
                )}
                
                {hasTakenBreak && currentRecord.breakStart && currentRecord.breakEnd && (
                  <div className="break-info">
                    <div className="info-item d-flex justify-content-between mb-2">
                      <span className="label text-xs text-muted">Break Period:</span>
                      <span className="value text-xs text-body">
                        {new Date(currentRecord.breakStart).toLocaleTimeString()} - {' '}
                        {new Date(currentRecord.breakEnd).toLocaleTimeString()}
                      </span>
                    </div>
                    {totalBreak && (
                      <div className="info-item d-flex justify-content-between">
                        <span className="label text-xs text-muted">Total Duration:</span>
                        <span className="value text-xs text-info fw-bold">
                          {totalBreak.hours}h {totalBreak.minutes}m
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Additional Info */}
      <div className="row mt-3">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body p-3">
              <h6 className="card-title text-body mb-2">Working Hours Information</h6>
              <div className="row text-center">
                <div className="col-md-2 mb-2">
                  <div className="info-box">
                    <div className="info-value text-primary text-sm">9:00 AM</div>
                    <div className="info-label text-xs text-muted">Standard Start</div>
                  </div>
                </div>
                <div className="col-md-2 mb-2">
                  <div className="info-box">
                    <div className="info-value text-primary text-sm">5:00 PM</div>
                    <div className="info-label text-xs text-muted">Standard End</div>
                  </div>
                </div>
                <div className="col-md-2 mb-2">
                  <div className="info-box">
                    <div className="info-value text-success text-sm">8.0h</div>
                    <div className="info-label text-xs text-muted">Daily Target</div>
                  </div>
                </div>
                <div className="col-md-2 mb-2">
                  <div className="info-box">
                    <div className="info-value text-info text-sm">1.0h</div>
                    <div className="info-label text-xs text-muted">Lunch Break</div>
                  </div>
                </div>
                <div className="col-md-2 mb-2">
                  <div className="info-box">
                    <div className="info-value text-warning text-sm">2x15m</div>
                    <div className="info-label text-xs text-muted">Short Breaks</div>
                  </div>
                </div>
                <div className="col-md-2 mb-2">
                  <div className="info-box">
                    <div className="info-value text-secondary text-sm">Flexible</div>
                    <div className="info-label text-xs text-muted">Break Policy</div>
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
'use client';

import { useState, useEffect } from 'react';
import { AttendanceRecord } from '../../types/Attendance';

interface AttendanceHistoryProps {
  userId?: string;
}

export default function AttendanceHistory({ userId }: AttendanceHistoryProps) {
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    status: ''
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0
  });

  const fetchAttendanceRecords = async (page = 1) => {
    if (!userId) return;

    try {
      setLoading(true);
      
      const queryParams = new URLSearchParams({
        userId,
        page: page.toString(),
        limit: pagination.limit.toString(),
        ...(filters.startDate && { startDate: filters.startDate }),
        ...(filters.endDate && { endDate: filters.endDate }),
        ...(filters.status && { status: filters.status })
      });

      const response = await fetch(`/api/attendance/records?${queryParams}`);

      if (response.ok) {
        const data = await response.json();
        setRecords(data.records || []);
        setPagination(prev => ({ ...prev, page, total: data.total || 0 }));
      } else {
        throw new Error('Failed to fetch attendance records');
      }
    } catch (error) {
      console.error('Error fetching attendance records:', error);
      // Mock data for demo
      const mockRecords: AttendanceRecord[] = [
        {
          id: '1',
          userId: userId,
          date: '2024-01-15',
          clockIn: '2024-01-15T09:00:00Z',
          clockOut: '2024-01-15T17:30:00Z',
          totalHours: 8.5,
          isActive: true,
          status: 'present',
          location: 'Office',
          ipAddress: '192.168.1.100',
          createdAt: new Date('2024-01-15'),
          updatedAt: new Date('2024-01-15')
        },
        {
          id: '2',
          userId: userId,
          date: '2024-01-14',
          clockIn: '2024-01-14T09:15:00Z',
          clockOut: '2024-01-14T17:00:00Z',
          totalHours: 7.75,
          status: 'late',
          isActive: true,
          location: 'Office',
          ipAddress: '192.168.1.100',
          createdAt: new Date('2024-01-14'),
          updatedAt: new Date('2024-01-14')
        },
        {
          id: '3',
          userId: userId,
          date: '2024-01-13',
          clockIn: '2024-01-13T08:45:00Z',
          clockOut: '2024-01-13T17:15:00Z',
          totalHours: 8.5,
          isActive: true,
          status: 'present',
          location: 'Remote',
          ipAddress: '192.168.1.150',
          createdAt: new Date('2024-01-13'),
          updatedAt: new Date('2024-01-13')
        },
        {
          id: '4',
          userId: userId,
          date: '2024-01-12',
          clockIn: '2024-01-12T09:05:00Z',
          clockOut: '2024-01-12T17:20:00Z',
          totalHours: 8.25,
          isActive: true,
          status: 'present',
          location: 'Office',
          ipAddress: '192.168.1.100',
          createdAt: new Date('2024-01-12'),
          updatedAt: new Date('2024-01-12')
        },
        {
          id: '5',
          userId: userId,
          date: '2024-01-11',
          clockIn: '2024-01-11T10:30:00Z',
          clockOut: '2024-01-11T17:00:00Z',
          totalHours: 6.5,
          status: 'late',
          isActive: true,
          location: 'Office',
          ipAddress: '192.168.1.100',
          createdAt: new Date('2024-01-11'),
          updatedAt: new Date('2024-01-11')
        }
      ];
      setRecords(mockRecords);
      setPagination(prev => ({ ...prev, page, total: mockRecords.length }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchAttendanceRecords(1);
    }
  }, [userId, filters]);

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({ startDate: '', endDate: '', status: '' });
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      present: { class: 'success', label: 'Present', icon: 'bi-check-circle' },
      absent: { class: 'danger', label: 'Absent', icon: 'bi-x-circle' },
      late: { class: 'warning', label: 'Late', icon: 'bi-clock-history' },
      'half-day': { class: 'info', label: 'Half Day', icon: 'bi-clock' },
      holiday: { class: 'secondary', label: 'Holiday', icon: 'bi-calendar' }
    };

    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.present;
    
    return (
      <span className={`badge bg-${config.class}-subtle text-${config.class} d-inline-flex align-items-center text-xs`}>
        <i className={`${config.icon} me-1`}></i>
        {config.label}
      </span>
    );
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  };

  const calculateNetHours = (record: AttendanceRecord) => {
    if (!record.clockOut) return '--';
    
    let breakDuration = 0;
    if (record.breakStart && record.breakEnd) {
      const breakStart = new Date(record.breakStart).getTime();
      const breakEnd = new Date(record.breakEnd).getTime();
      breakDuration = (breakEnd - breakStart) / (1000 * 60 * 60);
    }

    const totalHours = record.totalHours || 0;
    const netHours = Math.max(0, totalHours - breakDuration);
    
    return `${netHours.toFixed(1)}h`;
  };

  const totalPages = Math.ceil(pagination.total / pagination.limit);

  return (
    <div className="attendance-history">
      {/* Filters */}
      <div className="modern-card mb-3">
        <div className="card-body p-3">
          <div className="row g-2 align-items-end">
            <div className="col-md-3">
              <label className="form-label text-xs text-muted mb-1">Start Date</label>
              <input
                type="date"
                className="form-control form-control-sm"
                value={filters.startDate}
                onChange={(e) => handleFilterChange('startDate', e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label text-xs text-muted mb-1">End Date</label>
              <input
                type="date"
                className="form-control form-control-sm"
                value={filters.endDate}
                onChange={(e) => handleFilterChange('endDate', e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <label className="form-label text-xs text-muted mb-1">Status</label>
              <select
                className="form-select form-select-sm"
                value={filters.status}
                onChange={(e) => handleFilterChange('status', e.target.value)}
              >
                <option value="">All Status</option>
                <option value="present">Present</option>
                <option value="absent">Absent</option>
                <option value="late">Late</option>
                <option value="half-day">Half Day</option>
              </select>
            </div>
            <div className="col-md-3">
              <button
                className="btn btn-outline-secondary btn-sm w-100"
                onClick={clearFilters}
              >
                <i className="bi bi-arrow-clockwise me-1"></i>
                Clear Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Records Table */}
      <div className="modern-card">
        <div className="card-header">
          <h5 className="card-title mb-0 text-body">
            <i className="bi bi-clock-history me-2"></i>
            Attendance History
          </h5>
        </div>
        <div className="card-body p-0">
          {loading ? (
            <div className="text-center py-4">
              <div className="spinner-border text-primary mb-2" role="status" style={{width: '1.5rem', height: '1.5rem'}}>
                <span className="visually-hidden">Loading...</span>
              </div>
              <div className="text-muted text-xs">Loading attendance records...</div>
            </div>
          ) : records.length === 0 ? (
            <div className="text-center py-4">
              <i className="bi bi-inbox text-muted mb-2" style={{fontSize: '2rem'}}></i>
              <h6 className="text-body">No Records Found</h6>
              <p className="text-muted text-xs mb-3">No attendance records match your current filters.</p>
              <button
                className="btn btn-primary btn-sm"
                onClick={clearFilters}
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="table-responsive">
                <table className="table table-hover mb-0">
                  <thead className="bg-table-header">
                    <tr>
                      <th className="text-xs text-muted py-2 ps-3">Date</th>
                      <th className="text-xs text-muted py-2">Day</th>
                      <th className="text-xs text-muted py-2">Clock In</th>
                      <th className="text-xs text-muted py-2">Clock Out</th>
                      <th className="text-xs text-muted py-2">Total Hours</th>
                      <th className="text-xs text-muted py-2">Status</th>
                      <th className="text-xs text-muted py-2">Location</th>
                      <th className="text-xs text-muted py-2 pe-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {records.map((record) => (
                      <tr key={record.id} className="border-bottom">
                        <td className="py-2 ps-3">
                          <div className="fw-semibold text-body text-xs">
                            {new Date(record.createdAt).toLocaleDateString()}
                          </div>
                        </td>
                        <td className="py-2">
                          <span className="text-muted text-xs">
                            {new Date(record.createdAt).toLocaleDateString('en-US', { weekday: 'short' })}
                          </span>
                        </td>
                        <td className="py-2">
                          <span className="text-body text-xs">
                            {record.clockIn ? formatTime(record.clockIn) : '--'}
                          </span>
                        </td>
                        <td className="py-2">
                          <span className="text-body text-xs">
                            {record.clockOut ? formatTime(record.clockOut) : '--'}
                          </span>
                        </td>
                        <td className="py-2">
                          <span className={`fw-bold text-xs ${
                            (record.totalHours || 0) >= 8 ? 'text-success' : 
                            (record.totalHours || 0) >= 6 ? 'text-warning' : 'text-danger'
                          }`}>
                            {calculateNetHours(record)}
                          </span>
                        </td>
                        <td className="py-2">
                          {getStatusBadge(record.status)}
                        </td>
                        <td className="py-2">
                          <small className="text-muted text-xs">{record.location || 'Office'}</small>
                        </td>
                        <td className="py-2 pe-3">
                          <button
                            className="btn btn-sm btn-outline-primary"
                            title="View Details"
                            style={{padding: '0.25rem 0.5rem'}}
                          >
                            <i className="bi bi-eye"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-between align-items-center p-3 border-top">
                  <div className="text-muted text-xs">
                    Showing {((pagination.page - 1) * pagination.limit) + 1} to{' '}
                    {Math.min(pagination.page * pagination.limit, pagination.total)} of{' '}
                    {pagination.total} records
                  </div>
                  <nav>
                    <ul className="pagination pagination-sm mb-0">
                      <li className={`page-item ${pagination.page === 1 ? 'disabled' : ''}`}>
                        <button
                          className="page-link"
                          onClick={() => fetchAttendanceRecords(pagination.page - 1)}
                        >
                          <i className="bi bi-chevron-left"></i>
                        </button>
                      </li>
                      {[...Array(Math.min(totalPages, 5))].map((_, index) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = index + 1;
                        } else if (pagination.page <= 3) {
                          pageNum = index + 1;
                        } else if (pagination.page >= totalPages - 2) {
                          pageNum = totalPages - 4 + index;
                        } else {
                          pageNum = pagination.page - 2 + index;
                        }

                        return (
                          <li
                            key={pageNum}
                            className={`page-item ${pagination.page === pageNum ? 'active' : ''}`}
                          >
                            <button
                              className="page-link"
                              onClick={() => fetchAttendanceRecords(pageNum)}
                            >
                              {pageNum}
                            </button>
                          </li>
                        );
                      })}
                      <li className={`page-item ${pagination.page === totalPages ? 'disabled' : ''}`}>
                        <button
                          className="page-link"
                          onClick={() => fetchAttendanceRecords(pagination.page + 1)}
                        >
                          <i className="bi bi-chevron-right"></i>
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Summary Statistics */}
      {records.length > 0 && !loading && (
        <div className="row mt-3">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body p-3">
                <h6 className="card-title mb-2 text-body">Period Summary</h6>
                <div className="row text-center">
                  <div className="col-md-3 mb-2">
                    <div className="summary-item">
                      <div className="summary-value text-primary" style={{fontSize: '1.1rem'}}>
                        {records.filter(r => r.status === 'present').length}
                      </div>
                      <div className="summary-label text-xs text-muted">Days Present</div>
                    </div>
                  </div>
                  <div className="col-md-3 mb-2">
                    <div className="summary-item">
                      <div className="summary-value text-success" style={{fontSize: '1.1rem'}}>
                        {records.reduce((sum, record) => sum + (record.totalHours || 0), 0).toFixed(1)}h
                      </div>
                      <div className="summary-label text-xs text-muted">Total Hours</div>
                    </div>
                  </div>
                  <div className="col-md-3 mb-2">
                    <div className="summary-item">
                      <div className="summary-value text-warning" style={{fontSize: '1.1rem'}}>
                        {records.filter(r => r.status === 'late').length}
                      </div>
                      <div className="summary-label text-xs text-muted">Late Days</div>
                    </div>
                  </div>
                  <div className="col-md-3 mb-2">
                    <div className="summary-item">
                      <div className="summary-value text-info" style={{fontSize: '1.1rem'}}>
                        {(records.reduce((sum, record) => sum + (record.totalHours || 0), 0) / records.length).toFixed(1)}h
                      </div>
                      <div className="summary-label text-xs text-muted">Average Daily</div>
                    </div>
                  </div>
                </div>

                {/* Additional Metrics */}
                <div className="row text-center mt-2 pt-2 border-top">
                  <div className="col-md-2 mb-1">
                    <div className="metric-item">
                      <div className="metric-value text-body text-xs">
                        {records.filter(r => r.status === 'absent').length}
                      </div>
                      <div className="metric-label text-xs text-muted">Absent</div>
                    </div>
                  </div>
                  <div className="col-md-2 mb-1">
                    <div className="metric-item">
                      <div className="metric-value text-body text-xs">
                        {records.filter(r => r.location === 'Remote').length}
                      </div>
                      <div className="metric-label text-xs text-muted">Remote</div>
                    </div>
                  </div>
                  <div className="col-md-2 mb-1">
                    <div className="metric-item">
                      <div className="metric-value text-body text-xs">
                        {Math.max(...records.map(r => r.totalHours || 0)).toFixed(1)}h
                      </div>
                      <div className="metric-label text-xs text-muted">Max Hours</div>
                    </div>
                  </div>
                  <div className="col-md-2 mb-1">
                    <div className="metric-item">
                      <div className="metric-value text-body text-xs">
                        {Math.min(...records.filter(r => r.totalHours).map(r => r.totalHours || 0)).toFixed(1)}h
                      </div>
                      <div className="metric-label text-xs text-muted">Min Hours</div>
                    </div>
                  </div>
                  <div className="col-md-2 mb-1">
                    <div className="metric-item">
                      <div className="metric-value text-body text-xs">
                        {records.filter(r => (r.totalHours || 0) >= 8).length}
                      </div>
                      <div className="metric-label text-xs text-muted">Full Days</div>
                    </div>
                  </div>
                  <div className="col-md-2 mb-1">
                    <div className="metric-item">
                      <div className="metric-value text-body text-xs">
                        {Math.round((records.filter(r => r.status === 'present').length / records.length) * 100)}%
                      </div>
                      <div className="metric-label text-xs text-muted">Attendance Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
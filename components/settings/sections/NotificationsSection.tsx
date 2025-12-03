'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '../../../lib/api-client';
import { NotificationPreferences } from '../../../types/Settings';



export default function NotificationsSection() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    email: {
      ticketAssigned: true,
      ticketUpdated: true,
      leaveApproved: true,
      mention: true,
      dailyDigest: false,
      weeklyReport: true,
    },
    push: {
      ticketAssigned: true,
      ticketUpdated: false,
      mention: true,
      urgent: true,
    },
    inApp: {
      allNotifications: true,
      mentionsOnly: false,
      taskReminders: true,
    },
    frequency: 'immediate',
    quietHours: {
      enabled: false,
      start: '22:00',
      end: '08:00',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
  });

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/settings/notifications');
      setPreferences(response.data as any);
    } catch (error) {
      console.error('Failed to fetch notification settings:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await apiClient.post('/settings/notifications', preferences);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Notification settings saved successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to save notification settings:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to save notification settings' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = (category: keyof NotificationPreferences, key: string) => {
    if (category === 'frequency' || category === 'quietHours') return;
    
    setPreferences(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: !prev[category][key as keyof typeof prev[typeof category]]
      }
    }));
  };

  const handleFrequencyChange = (value: 'immediate' | 'hourly' | 'daily') => {
    setPreferences(prev => ({ ...prev, frequency: value }));
  };

  const handleQuietHoursToggle = () => {
    setPreferences(prev => ({
      ...prev,
      quietHours: { ...prev.quietHours, enabled: !prev.quietHours.enabled }
    }));
  };

  if (loading) {
    return (
      <div className="settings-section">
        <div className="section-header py-3">
          <div className="d-flex align-items-center">
            <div className="section-icon">
              <i className="bi bi-bell"></i>
            </div>
            <div>
              <h3 className="section-title fs-6">Notifications</h3>
              <p className="section-subtitle text-xs">Manage how you receive notifications</p>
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
      <div className="section-header">
        <div className="d-flex align-items-center">
          <div className="section-icon">
            <i className="bi bi-bell"></i>
          </div>
          <div>
            <h3 className="section-title fs-6">Notifications</h3>
            <p className="section-subtitle text-xs">Manage how you receive notifications</p>
          </div>
        </div>
      </div>

      <div className="section-content">
        {/* Email Notifications */}
        <div className="mb-4">
          <h5 className="mb-3 fs-6">
            <i className="bi bi-envelope me-2"></i>
            Email Notifications
          </h5>
          <div className="row">
            {Object.entries(preferences.email).map(([key, value]) => (
              <div key={key} className="col-md-6 mb-2">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={value}
                    onChange={() => handleToggle('email', key)}
                    id={`email-${key}`}
                  />
                  <label className="form-check-label  text-xs text-muted2 text-uppercase" htmlFor={`email-${key}`}>
                    {formatLabel(key)}
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Push Notifications */}
        <div className="mb-4">
          <h5 className="mb-3 fs-6">
            <i className="bi bi-phone me-2"></i>
            Push Notifications
          </h5>
          <div className="row">
            {Object.entries(preferences.push).map(([key, value]) => (
              <div key={key} className="col-md-6 mb-2">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={value}
                    onChange={() => handleToggle('push', key)}
                    id={`push-${key}`}
                  />
                  <label className="form-check-label  text-xs text-muted2 text-uppercase" htmlFor={`push-${key}`}>
                    {formatLabel(key)}
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* In-App Notifications */}
        <div className="mb-4">
          <h5 className="mb-3 fs-6">
            <i className="bi bi-app-indicator me-2"></i>
            In-App Notifications
          </h5>
          <div className="row">
            {Object.entries(preferences.inApp).map(([key, value]) => (
              <div key={key} className="col-md-6 mb-2">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="checkbox"
                    checked={value}
                    onChange={() => handleToggle('inApp', key)}
                    id={`inapp-${key}`}
                  />
                  <label className="form-check-label  text-xs text-muted2 text-uppercase" htmlFor={`inapp-${key}`}>
                    {formatLabel(key)}
                  </label>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Notification Frequency */}
        <div className="mb-4">
          <h5 className="mb-3 fs-6">Notification Frequency</h5>
          <div className="btn-group" role="group">
            {['immediate', 'hourly', 'daily'].map((freq) => (
              <button
                key={freq}
                type="button"
                className={`btn btn-outline-primary btn-sm ${preferences.frequency === freq ? 'active' : ''}`}
                onClick={() => handleFrequencyChange(freq as any)}
              >
                {formatLabel(freq)}
              </button>
            ))}
          </div>
          <small className="text-muted d-block mt-2">
            {preferences.frequency === 'immediate' && 'Receive notifications as they happen'}
            {preferences.frequency === 'hourly' && 'Receive notifications in hourly digest'}
            {preferences.frequency === 'daily' && 'Receive notifications in daily digest'}
          </small>
        </div>

        {/* Quiet Hours */}
        <div className="mb-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0 fs-6">Quiet Hours</h5>
            <div className="form-check form-switch">
              <input
                className="form-check-input form-check-input-sm"
                type="checkbox"
                role="switch"
                checked={preferences.quietHours.enabled}
                onChange={handleQuietHoursToggle}
                style={{ transform: 'scale(1.2)' }}
              />
            </div>
          </div>
          
          {preferences.quietHours.enabled && (
            <div className="row">
              <div className="col-md-6 mb-3">
                <label className="form-label  text-xs text-muted2 text-uppercase">Start Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={preferences.quietHours.start}
                  onChange={(e) => setPreferences(prev => ({
                    ...prev,
                    quietHours: { ...prev.quietHours, start: e.target.value }
                  }))}
                />
              </div>
              <div className="col-md-6 mb-3">
                <label className="form-label  text-xs text-muted2 text-uppercase">End Time</label>
                <input
                  type="time"
                  className="form-control"
                  value={preferences.quietHours.end}
                  onChange={(e) => setPreferences(prev => ({
                    ...prev,
                    quietHours: { ...prev.quietHours, end: e.target.value }
                  }))}
                />
              </div>
              <div className="col-12">
                <label className="form-label mb-2  text-xs text-muted2 text-uppercase">Days</label>
                <div className="d-flex flex-wrap gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <button
                      key={day}
                      type="button"
                      className={`btn btn-sm ${preferences.quietHours.days.includes(day) ? 'btn-primary' : 'btn-outline-primary'}`}
                      onClick={() => {
                        const newDays = preferences.quietHours.days.includes(day)
                          ? preferences.quietHours.days.filter(d => d !== day)
                          : [...preferences.quietHours.days, day];
                        setPreferences(prev => ({
                          ...prev,
                          quietHours: { ...prev.quietHours, days: newDays }
                        }));
                      }}
                    >
                      {day}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
          <small className="text-muted  text-xs ">
            During quiet hours, you will only receive urgent notifications
          </small>
        </div>

        {/* Save Button */}
        <div className="d-flex justify-content-end">
          <button 
            onClick={handleSave}
            className="btn btn-primary btn-sm"
            disabled={saving}
          >
            {saving ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                Saving...
              </>
            ) : (
              'Save Notification Settings'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

function formatLabel(key: string): string {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .replace(/_/g, ' ');
}
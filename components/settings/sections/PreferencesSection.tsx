'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '../../../lib/api-client';
import { UserPreferences } from '../../../types/Settings';



const availableLanguages = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ja', name: 'Japanese' },
];

const availableTimezones = [
  'UTC',
  'America/New_York',
  'America/Los_Angeles',
  'Europe/London',
  'Europe/Paris',
  'Asia/Tokyo',
  'Asia/Dubai',
  'Australia/Sydney',
];

const availableWidgets = [
  { id: 'stats', label: 'Quick Stats' },
  { id: 'recent', label: 'Recent Activity' },
  { id: 'tickets', label: 'Recent Tickets' },
  { id: 'calendar', label: 'Calendar' },
  { id: 'team', label: 'Team Overview' },
  { id: 'projects', label: 'Active Projects' },
];

export default function PreferencesSection() {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [preferences, setPreferences] = useState<UserPreferences>({
    theme: 'system',
    language: 'en',
    timezone: 'UTC',
    dateFormat: 'MM/DD/YYYY',
    timeFormat: '12h',
    weekStart: 'monday',
    defaultView: 'list',
    autoSave: true,
    notificationsSound: true,
    compactMode: false,
    dashboardWidgets: ['stats', 'recent', 'tickets'],
  });

  useEffect(() => {
    fetchPreferences();
  }, []);

  const fetchPreferences = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/settings/preferences');
      setPreferences(response.data as any);
    } catch (error) {
      console.error('Failed to fetch preferences:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await apiClient.post('/settings/preferences', preferences);
      
      // Apply theme immediately
      if (preferences.theme !== 'system') {
        document.documentElement.setAttribute('data-theme', preferences.theme);
      } else {
        document.documentElement.removeAttribute('data-theme');
      }

      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Preferences saved successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to save preferences:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to save preferences' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = (key: keyof UserPreferences) => {
    if (key === 'dashboardWidgets') return;
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleWidgetToggle = (widgetId: string) => {
    setPreferences(prev => {
      const newWidgets = prev.dashboardWidgets.includes(widgetId)
        ? prev.dashboardWidgets.filter(id => id !== widgetId)
        : [...prev.dashboardWidgets, widgetId];
      return { ...prev, dashboardWidgets: newWidgets };
    });
  };

  if (loading) {
    return (
      <div className="settings-section">
        <div className="section-header py-3">
          <div className="d-flex align-items-center">
            <div className="section-icon">
              <i className="bi bi-gear"></i>
            </div>
            <div>
              <h3 className="section-title fs-6">Preferences</h3>
              <p className="section-subtitle text-xs">Customize your workspace</p>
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
            <i className="bi bi-gear"></i>
          </div>
          <div>
            <h3 className="section-title fs-6">Preferences</h3>
            <p className="section-subtitle text-xs">Customize your workspace</p>
          </div>
        </div>
      </div>

      <div className="section-content">
        {/* Appearance */}
        <div className="mb-4">
          <h5 className="mb-3 fs-6">Appearance</h5>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label  text-xs text-muted2 text-uppercase">Theme</label>
              <select
                className="form-select"
                value={preferences.theme}
                onChange={(e) => setPreferences(prev => ({ ...prev, theme: e.target.value as any }))}
              >
                <option value="system">System Default</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label  text-xs text-muted2 text-uppercase">Language</label>
              <select
                className="form-select"
                value={preferences.language}
                onChange={(e) => setPreferences(prev => ({ ...prev, language: e.target.value }))}
              >
                {availableLanguages.map(lang => (
                  <option key={lang.code} value={lang.code}>{lang.name}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label  text-xs text-muted2 text-uppercase">Timezone</label>
              <select
                className="form-select"
                value={preferences.timezone}
                onChange={(e) => setPreferences(prev => ({ ...prev, timezone: e.target.value }))}
              >
                {availableTimezones.map(tz => (
                  <option key={tz} value={tz}>{tz}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Date & Time */}
        <div className="mb-4">
          <h5 className="mb-3 fs-6">Date & Time</h5>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label  text-xs text-muted2 text-uppercase">Date Format</label>
              <select
                className="form-select"
                value={preferences.dateFormat}
                onChange={(e) => setPreferences(prev => ({ ...prev, dateFormat: e.target.value }))}
              >
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </select>
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label  text-xs text-muted2 text-uppercase">Time Format</label>
              <div className="btn-group w-100" role="group">
                <button
                  type="button"
                  className={`btn btn-sm ${preferences.timeFormat === '12h' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setPreferences(prev => ({ ...prev, timeFormat: '12h' }))}
                >
                  12-hour
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${preferences.timeFormat === '24h' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setPreferences(prev => ({ ...prev, timeFormat: '24h' }))}
                >
                  24-hour
                </button>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label  text-xs text-muted2 text-uppercase">Week Starts On</label>
              <div className="btn-group w-100" role="group">
                <button
                  type="button"
                  className={`btn btn-sm ${preferences.weekStart === 'monday' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setPreferences(prev => ({ ...prev, weekStart: 'monday' }))}
                >
                  Monday
                </button>
                <button
                  type="button"
                  className={`btn btn-sm ${preferences.weekStart === 'sunday' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setPreferences(prev => ({ ...prev, weekStart: 'sunday' }))}
                >
                  Sunday
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interface */}
        <div className="mb-4">
          <h5 className="mb-3 fs-6">Interface</h5>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label  text-xs text-muted2 text-uppercase">Default View</label>
              <select
                className="form-select"
                value={preferences.defaultView}
                onChange={(e) => setPreferences(prev => ({ ...prev, defaultView: e.target.value as any }))}
              >
                <option value="list">List View</option>
                <option value="grid">Grid View</option>
                <option value="calendar">Calendar View</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label  text-xs text-muted2 text-uppercase">Dashboard Widgets</label>
              <div className="border rounded p-2">
                {availableWidgets.map(widget => (
                  <div key={widget.id} className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      checked={preferences.dashboardWidgets.includes(widget.id)}
                      onChange={() => handleWidgetToggle(widget.id)}
                      id={`widget-${widget.id}`}
                    />
                    <label className="form-check-label" htmlFor={`widget-${widget.id}`}>
                      {widget.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Behavior */}
        <div className="mb-4">
          <h5 className="mb-3 fs-6">Behavior</h5>
          <div className="row">
            <div className="col-md-6 mb-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={preferences.autoSave}
                  onChange={() => handleToggle('autoSave')}
                  id="autoSave"
                />
                <label className="form-check-label " htmlFor="autoSave">
                  Auto-save changes
                  <small className="text-muted d-block">Automatically save form changes</small>
                </label>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={preferences.notificationsSound}
                  onChange={() => handleToggle('notificationsSound')}
                  id="notificationsSound"
                />
                <label className="form-check-label" htmlFor="notificationsSound">
                  Notification sounds
                  <small className="text-muted d-block">Play sound for new notifications</small>
                </label>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                  checked={preferences.compactMode}
                  onChange={() => handleToggle('compactMode')}
                  id="compactMode"
                />
                <label className="form-check-label" htmlFor="compactMode">
                  Compact mode
                  <small className="text-muted d-block">Reduce spacing for more content</small>
                </label>
              </div>
            </div>
          </div>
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
              'Save Preferences'
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
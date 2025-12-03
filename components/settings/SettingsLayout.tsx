'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '../../lib/api-client';
import SettingsNav from './SettingsNav';
import { useResetConfirmation } from '../../lib/hooks/useConfirmation';

interface SettingsLayoutProps {
  children: React.ReactNode;
}

export default function SettingsLayout({ children }: SettingsLayoutProps) {
  const router = useRouter();
  const [saveLoading, setSaveLoading] = useState(false);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { confirmWithReset, ResetConfirmationDialog } = useResetConfirmation();
  // Check screen size for mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 992);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Save all settings to backend
  const handleSaveAll = async () => {
    setSaveLoading(true);
    try {
      // Collect all form data from the page
      const forms = document.querySelectorAll('form');
      const formData = new FormData();

      forms.forEach((form) => {
        const formElements = form.elements as any;
        for (let i = 0; i < formElements.length; i++) {
          const element = formElements[i];
          if (element.name) {
            if (element.type === 'checkbox' || element.type === 'radio') {
              if (element.checked) {
                formData.append(element.name, element.value);
              }
            } else {
              formData.append(element.name, element.value);
            }
          }
        }
      });

      // Send to API
      await apiClient.post('/settings/save-all', Object.fromEntries(formData));
      
      setHasUnsavedChanges(false);
      
      // Show success message
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Settings saved successfully' 
        }
      });
      window.dispatchEvent(event);
      
    } catch (error) {
      console.error('Failed to save settings:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to save settings' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setSaveLoading(false);
    }
  };

  // Reset all changes
  const handleReset = async() => {
    const confirmed = await confirmWithReset();
    if (confirmed) {
      console.log('Deleting task:');
      // API call to delete task
      window.location.reload();
    }
  };

  // Track form changes
  useEffect(() => {
    const trackChanges = () => {
      if (!hasUnsavedChanges) {
        setHasUnsavedChanges(true);
      }
    };

    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      input.addEventListener('change', trackChanges);
    });

    return () => {
      inputs.forEach(input => {
        input.removeEventListener('change', trackChanges);
      });
    };
  }, [hasUnsavedChanges]);

  return (
    <div className="settings-container">
      {/* Settings Navigation - Fixed/Static */}
      <div className="settings-nav-wrapper">
        <SettingsNav />
      </div>
      
      {/* Settings Content - Scrollable */}
      <div className="settings-content-wrapper">
        <div className="settings-content">
          {/* Settings Header */}
          <div className="settings-header d-flex justify-content-between align-items-center mb-4">
            <div>
              <h1 className="h4 text-dark mb-0">Settings</h1>
              <p className="text-muted text-xs mb-0">Manage your account and organization preferences</p>
            </div>
            <div className="d-flex gap-2">
              {hasUnsavedChanges && (
                <span className="badge bg-warning text-dark align-self-center me-2">
                  <i className="bi bi-exclamation-circle me-1"></i>
                  Unsaved Changes
                </span>
              )}
              <button 
                onClick={handleReset}
                className="btn btn-outline-secondary btn-sm"
                disabled={saveLoading}
              >
                <i className="bi bi-arrow-counterclockwise me-2"></i>
                Reset
              </button>
              <button 
                onClick={handleSaveAll}
                className="btn btn-primary btn-sm"
                disabled={saveLoading}
              >
                {saveLoading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <i className="bi bi-check-circle me-2"></i>
                    Save All Changes
                  </>
                )}
              </button>
            </div>
          </div>
          
          <ResetConfirmationDialog/>
          {/* Main Content */}
          {children}
        </div>
      </div>
    </div>
  );
}
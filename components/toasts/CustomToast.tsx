'use client';

import { useEffect, useRef, useState } from 'react';

interface ToastProps {
  title: string;
  message: string;
  date?: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  autoHide?: boolean;
  delay?: number;
  onClose?: () => void;
}

export default function CustomToast({ 
  title, 
  message, 
  date, 
  type = 'info',
  autoHide = true,
  delay = 5000,
  onClose 
}: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isHiding, setIsHiding] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout>(null);
  const progressRef = useRef<NodeJS.Timeout>(null);

  useEffect(() => {
    // Show toast with slight delay for animation
    const showTimer = setTimeout(() => {
      setIsVisible(true);
    }, 50);

    // Auto hide if enabled
    if (autoHide) {
      timeoutRef.current = setTimeout(() => {
        handleClose();
      }, delay);
    }

    return () => {
      clearTimeout(showTimer);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (progressRef.current) {
        clearTimeout(progressRef.current);
      }
    };
  }, [autoHide, delay]);

  const handleClose = () => {
    if (isHiding) return;
    
    setIsHiding(true);
    
    // Wait for animation to complete before calling onClose
    setTimeout(() => {
      setIsVisible(false);
      onClose?.();
    }, 300);
  };

  const handleMouseEnter = () => {
    // Pause auto-hide when hovering
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  const handleMouseLeave = () => {
    // Resume auto-hide when not hovering
    if (autoHide && !isHiding) {
      timeoutRef.current = setTimeout(() => {
        handleClose();
      }, delay);
    }
  };

  const getTimeAgo = (time?: string) => {
    if (!time) return 'just now';
    
    try {
      const current = new Date(time);
      const today = new Date();
      const diffMs = today.getTime() - current.getTime();
      const diffSeconds = Math.round(diffMs / 1000);
      const diffMinutes = Math.round(diffSeconds / 60);
      const diffHours = Math.round(diffMinutes / 60);
      const diffDays = Math.round(diffHours / 24);
      const diffWeeks = Math.round(diffDays / 7);
      const diffMonths = Math.round(diffDays / 30);
      const diffYears = Math.round(diffDays / 365);

      const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });

      if (Math.abs(diffYears) > 0) {
        return rtf.format(-diffYears, 'year');
      } else if (Math.abs(diffMonths) > 0) {
        return rtf.format(-diffMonths, 'month');
      } else if (Math.abs(diffWeeks) > 0) {
        return rtf.format(-diffWeeks, 'week');
      } else if (Math.abs(diffDays) > 0) {
        return rtf.format(-diffDays, 'day');
      } else if (Math.abs(diffHours) > 0) {
        return rtf.format(-diffHours, 'hour');
      } else if (Math.abs(diffMinutes) > 0) {
        return rtf.format(-diffMinutes, 'minute');
      } else if (Math.abs(diffSeconds) > 30) {
        return rtf.format(-diffSeconds, 'second');
      } else {
        return 'just now';
      }
    } catch (error) {
      return 'just now';
    }
  };

  const getToastIcon = () => {
    const icons = {
      success: 'bi-check-circle-fill text-success',
      error: 'bi-exclamation-circle-fill text-danger',
      warning: 'bi-exclamation-triangle-fill text-warning',
      info: 'bi-info-circle-fill text-primary'
    };
    return icons[type] || 'bi-info-circle-fill text-primary';
  };

  const getToastBorderClass = () => {
    const classes = {
      success: 'border-success',
      error: 'border-danger',
      warning: 'border-warning',
      info: 'border-primary'
    };
    return classes[type] || 'border-primary';
  };

  const getProgressBarClass = () => {
    const classes = {
      success: 'bg-success',
      error: 'bg-danger',
      warning: 'bg-warning',
      info: 'bg-primary'
    };
    return classes[type] || 'bg-primary';
  };

  if (!isVisible) return null;

  return (
    <div 
      className={`custom-toast ${getToastBorderClass()} ${isHiding ? 'toast-hiding' : 'toast-showing'}`}
      role="alert" 
      aria-live="assertive" 
      aria-atomic="true"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="toast-content">
        <div className="toast-header">
          <div className="d-flex align-items-center">
            <div className="brand-logo me-2">
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M13 3a1 1 0 00-1 1v6a1 1 0 01-1 1H5a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1h-6a1 1 0 01-1-1V5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1V5a1 1 0 00-1-1h-6a1 1 0 01-1-1V3z"/>
              </svg>
            </div>
            <strong className="me-auto text-body">{title || 'NexusCore Platform'}</strong>
          </div>
          <div className='d-flex align-items-center'>
            <small className="text-muted2 text-xs">{getTimeAgo(date)}</small>
            <button 
              type="button" 
              className="btn-close" 
              onClick={handleClose}
              aria-label="Close"
            >
              <span aria-hidden="true">&times;</span>
            </button>
          </div>

        </div>
        <div className="toast-body">
          <div className="d-flex align-items-start">
            <div className="flex-grow-1 d-flex ">
              <p>{message}</p>
              <i className={`bi ${getToastIcon()} me-2 fs-7 align-text-end`}></i>
            </div>
          </div>
        </div>
        
        {/* Auto-hide progress bar */}
        {autoHide && !isHiding && (
          <div 
            className={`toast-progress ${getProgressBarClass()}`}
            style={{ 
              animationDuration: `${delay}ms`,
              animationPlayState: timeoutRef.current ? 'running' : 'paused'
            }}
          />
        )}
      </div>
    </div>
  );
}
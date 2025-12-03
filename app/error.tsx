'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  const getErrorConfig = (error: Error) => {
    if (error.message.includes('403') || error.message.includes('Forbidden')) {
      return {
        status: '403',
        title: 'Access Denied',
        subtitle: 'Permission required',
        description: 'You do not have permission to access this resource. Please contact your administrator if you believe this is an error.',
        icon: 'bi-shield-exclamation',
        iconClass: 'icon-403'
      };
    }

    return {
      status: 'Error',
      title: 'Application Error',
      subtitle: 'Something went wrong',
      description: 'An unexpected error occurred. Please try again or contact support if the problem persists.',
      icon: 'bi-exclamation-triangle',
      iconClass: 'icon-500'
    };
  };

  const errorConfig = getErrorConfig(error);

  return (
    <div className="error-container">
      {/* Background Elements */}
      <div className="error-background">
        <div className="error-shape shape-1 floating-error delay-1">
          <i className="bi bi-shield-exclamation"></i>
        </div>
        <div className="error-shape shape-2 floating-error delay-2">
          <i className="bi bi-lock"></i>
        </div>
        <div className="error-shape shape-3 floating-error delay-3">
          <i className="bi bi-person-x"></i>
        </div>
      </div>

      <div className="error-card">
        {/* Status Code */}
        {errorConfig.status !== 'Error' && (
          <div className="status-code">{errorConfig.status}</div>
        )}

        {/* Brand */}
        <div className="error-brand">
          <div className="brand-logo">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 3a1 1 0 00-1 1v6a1 1 0 01-1 1H5a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1h-6a1 1 0 01-1-1V5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1V5a1 1 0 00-1-1h-6a1 1 0 01-1-1V3z"/>
            </svg>
          </div>
          <div className="brand-name">NexusCore</div>
        </div>

        {/* Error Icon */}
        <div className={`error-icon ${errorConfig.iconClass} floating-error`}>
          <i className={`bi ${errorConfig.icon}`}></i>
        </div>

        {/* Error Content */}
        <h1 className="error-title">{errorConfig.title}</h1>
        <h2 className="error-subtitle">{errorConfig.subtitle}</h2>
        <p className="error-description">
          {errorConfig.description}
        </p>

        {/* Error Details */}
        <details className="mt-3 mb-3">
          <summary className="cursor-pointer text-muted small">
            <i className="bi bi-code-slash me-1"></i>
            Error Details
          </summary>
          <div className="mt-2 p-3 bg-light rounded small font-monospace">
            {error.message || 'An unexpected error occurred'}
          </div>
        </details>

        {/* Action Buttons */}
        <div className="error-actions">
          <button 
            onClick={reset}
            className="btn btn-primary"
          >
            <i className="bi bi-arrow-clockwise"></i>
            Try Again
          </button>
          <Link href="/dashboard" className="btn btn-outline-primary">
            <i className="bi bi-house"></i>
            Dashboard
          </Link>
          {errorConfig.status === '403' && (
            <Link href="/settings" className="btn btn-outline-warning">
              <i className="bi bi-shield-check"></i>
              Request Access
            </Link>
          )}
        </div>

        {/* Additional Information */}
        <div className="mt-4 pt-3 border-top">
          <div className="row text-center">
            <div className="col-12">
              <p className="text-muted small mb-2">
                Need immediate assistance?
              </p>
              <div className="d-flex justify-content-center gap-3 flex-wrap">
                <Link href="/tickets/new" className="text-decoration-none small">
                  <i className="bi bi-plus-circle me-1"></i>
                  Create Support Ticket
                </Link>
                <a href="mailto:admin@nexuscore.com" className="text-decoration-none small">
                  <i className="bi bi-envelope me-1"></i>
                  Email Admin
                </a>
                <Link href="/docs/troubleshooting" className="text-decoration-none small">
                  <i className="bi bi-book me-1"></i>
                  Documentation
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global error:', error);
  }, [error]);

  return (
    <html>
      <body className="error-container">
        {/* Background Elements */}
        <div className="error-background">
          <div className="error-shape shape-1 floating-error delay-1">
            <i className="bi bi-bug"></i>
          </div>
          <div className="error-shape shape-2 floating-error delay-2">
            <i className="bi bi-exclamation-triangle"></i>
          </div>
          <div className="error-shape shape-3 floating-error delay-3">
            <i className="bi bi-lightning-charge"></i>
          </div>
        </div>

        <div className="error-card">
          {/* Status Code */}
          <div className="status-code">500</div>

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
          <div className="error-icon icon-500 floating-error">
            <i className="bi bi-exclamation-octagon"></i>
          </div>

          {/* Error Content */}
          <h1 className="error-title">System Error</h1>
          <h2 className="error-subtitle">Something went wrong</h2>
          <p className="error-description">
            We apologize for the inconvenience. Our team has been notified and is working to resolve the issue. 
            Please try again in a few moments.
          </p>

          {/* Error Details (Collapsible) */}
          <details className="mt-3 mb-3">
            <summary className="cursor-pointer text-muted small">
              <i className="bi bi-info-circle me-1"></i>
              Technical Details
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
              Go Home
            </Link>
            <Link href="/tickets" className="btn btn-outline-secondary">
              <i className="bi bi-headset"></i>
              Contact Support
            </Link>
          </div>

          {/* Support Information */}
          <div className="mt-4 pt-3 border-top">
            <div className="row text-center">
              <div className="col-12">
                <p className="text-muted small mb-2">
                  If the problem persists, please contact our support team
                </p>
                <div className="d-flex justify-content-center gap-3">
                  <a href="mailto:support@nexuscore.com" className="text-decoration-none small">
                    <i className="bi bi-envelope me-1"></i>
                    support@nexuscore.com
                  </a>
                  <a href="tel:+1-555-HELP" className="text-decoration-none small">
                    <i className="bi bi-telephone me-1"></i>
                    +1 (555) HELP
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
  );
}
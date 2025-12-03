'use client';

import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Page Not Found - NexusCore',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <div className="error-container">
      {/* Background Elements */}
      <div className="error-background">
        <div className="error-shape shape-1 floating-error delay-1">
          <i className="bi bi-search"></i>
        </div>
        <div className="error-shape shape-2 floating-error delay-2">
          <i className="bi bi-question-circle"></i>
        </div>
        <div className="error-shape shape-3 floating-error delay-3">
          <i className="bi bi-compass"></i>
        </div>
        <div className="error-shape shape-4 floating-error delay-1">
          <i className="bi bi-map"></i>
        </div>
      </div>

      <div className="error-card">
        {/* Status Code */}
        <div className="status-code">404</div>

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
        <div className="error-icon icon-404 floating-error">
          <i className="bi bi-compass"></i>
        </div>

        {/* Error Content */}
        <h1 className="error-title">Page Not Found</h1>
        <h2 className="error-subtitle">Lost in the digital space?</h2>
        <p className="error-description">
          The page you're looking for seems to have wandered off into the unknown. 
          Don't worry, even the best explorers get lost sometimes.
        </p>

        {/* Search Box */}
        <div className="error-search">
          <div className="input-group">
            <input 
              type="text" 
              className="form-control" 
              placeholder="Search NexusCore..."
              aria-label="Search"
            />
            <button className="btn" type="button">
              <i className="bi bi-search"></i>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="error-actions">
          <Link href="/dashboard" className="btn btn-primary">
            <i className="bi bi-house"></i>
            Back to Dashboard
          </Link>
          <Link href="/tickets" className="btn btn-outline-primary">
            <i className="bi bi-life-preserver"></i>
            Get Help
          </Link>
          <button 
            onClick={() => window.history.back()} 
            className="btn btn-outline-secondary"
          >
            <i className="bi bi-arrow-left"></i>
            Go Back
          </button>
        </div>

        {/* Additional Help */}
        <div className="mt-4 pt-3 border-top">
          <p className="text-muted small mb-2">Quick Links</p>
          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link href="/tickets" className="text-decoration-none small">
              <i className="bi bi-ticket me-1"></i>
              Support Tickets
            </Link>
            <Link href="/team" className="text-decoration-none small">
              <i className="bi bi-people me-1"></i>
              Team Directory
            </Link>
            <Link href="/projects" className="text-decoration-none small">
              <i className="bi bi-folder me-1"></i>
              Projects
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
import { SignUp } from '@clerk/nextjs';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign Up - NexusCore',
  description: 'Create your NexusCore organization account',
};

export default function SignUpPage() {
  return (
    <div className="auth-container">
      {/* Floating background shapes */}
      <div className="floating-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      
      <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center py-4">
        <div className="row justify-content-center w-100">
          <div className="col-12 col-sm-10 col-md-8 col-lg-6 col-xl-5">
            <div className="auth-card p-4 p-md-5">
              {/* Brand Section */}
              <div className="auth-brand">
                <div className="brand-logo">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 3a1 1 0 00-1 1v6a1 1 0 01-1 1H5a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1h-6a1 1 0 01-1-1V5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1V5a1 1 0 00-1-1h-6a1 1 0 01-1-1V3z"/>
                  </svg>
                </div>
                <h1 className="brand-name">Join NexusCore</h1>
                <p className="brand-tagline">
                  Start building your organization's digital workspace
                </p>
              </div>

              {/* Features List */}
              <div className="row text-center mb-4">
                <div className="col-4">
                  <div className="feature-item">
                    <div className="feature-icon mb-2">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                      </svg>
                    </div>
                    <small className="feature-text">Secure</small>
                  </div>
                </div>
                <div className="col-4">
                  <div className="feature-item">
                    <div className="feature-icon mb-2">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                        <circle cx="9" cy="7" r="4"/>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                      </svg>
                    </div>
                    <small className="feature-text">Collaborative</small>
                  </div>
                </div>
                <div className="col-4">
                  <div className="feature-item">
                    <div className="feature-icon mb-2">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                        <polyline points="7.5 4.21 12 6.81 16.5 4.21"/>
                        <polyline points="7.5 19.79 7.5 14.6 3 12"/>
                        <polyline points="21 12 16.5 14.6 16.5 19.79"/>
                        <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
                        <line x1="12" y1="22.08" x2="12" y2="12"/>
                      </svg>
                    </div>
                    <small className="feature-text">Scalable</small>
                  </div>
                </div>
              </div>

              {/* Clerk SignUp Component */}
              <SignUp 
                routing="path"
                path="/sign-up"
                signInUrl="/sign-in"
                redirectUrl="/dashboard"
                appearance={{
                  elements: {
                    rootBox: "cl-rootBox w-100",
                    card: "cl-card w-100 shadow-0 sign-up-card",
                    header: "text-center mb-4",
                    headerTitle: "cl-headerTitle",
                    headerSubtitle: "cl-headerSubtitle mb-0",
                    socialButtonsBlockButton: "cl-socialButtonsBlockButton",
                    formFieldInput: "cl-formFieldInput",
                    formButtonPrimary: "cl-formButtonPrimary w-100",
                    footerActionLink: "cl-footerActionLink",
                    dividerLine: "cl-dividerLine",
                    dividerText: "cl-dividerText",
                    formFieldLabel: "cl-formFieldLabel",
                    identityPreviewEditButton: "cl-identityPreviewEditButton",
                    formResendCodeLink: "cl-formResendCodeLink",
                    formFieldSuccessText: "cl-formFieldSuccessText",
                    formFieldErrorText: "cl-formFieldErrorText",
                    alert: "cl-alert"
                  }
                }}
              />

              {/* Trust Indicators */}
              <div className="trust-indicators">
                <div className="row text-center">
                  <div className="col-4">
                    <div className="trust-item">
                      <div className="trust-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                        </svg>
                      </div>
                      <div className="trust-text">Secure</div>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="trust-item">
                      <div className="trust-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/>
                          <line x1="7" y1="7" x2="7.01" y2="7"/>
                        </svg>
                      </div>
                      <div className="trust-text">Reliable</div>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="trust-item">
                      <div className="trust-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
                        </svg>
                      </div>
                      <div className="trust-text">24/7 Support</div>
                    </div>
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
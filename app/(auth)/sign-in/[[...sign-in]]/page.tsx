import { SignIn } from '@clerk/nextjs';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sign In - NexusCore',
  description: 'Sign in to your NexusCore account',
};

export default function SignInPage() {
  return (
    <div className="auth-container">
      {/* Floating background shapes */}
      <div className="floating-shapes">
        <div className="shape"></div>
        <div className="shape"></div>
        <div className="shape"></div>
      </div>
      
      <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
        <div className="row justify-content-center w-100">
          <div className="col-12 col-sm-10 col-md-8 col-lg-5 col-xl-4">
            <div className="auth-card p-4 p-md-5">
              {/* Brand Section */}
              <div className="auth-brand">
                <div className="brand-logo">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 3a1 1 0 00-1 1v6a1 1 0 01-1 1H5a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1h-6a1 1 0 01-1-1V5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1V5a1 1 0 00-1-1h-6a1 1 0 01-1-1V3z"/>
                  </svg>
                </div>
                <h1 className="brand-name">NexusCore</h1>
                <p className="brand-tagline">Welcome back to your workspace</p>
              </div>

              {/* Clerk SignIn Component */}
              <SignIn 
                routing="path"
                path="/sign-in"
                signUpUrl="/sign-up"
                redirectUrl="/dashboard"
                appearance={{
                  elements: {
                    rootBox: "cl-rootBox",
                    card: "cl-card",
                    header: "text-center mb-4",
                    headerTitle: "cl-headerTitle",
                    headerSubtitle: "cl-headerSubtitle",
                    socialButtonsBlockButton: "cl-socialButtonsBlockButton",
                    formFieldInput: "cl-formFieldInput",
                    formButtonPrimary: "cl-formButtonPrimary",
                    footerActionLink: "cl-footerActionLink",
                    dividerLine: "cl-dividerLine",
                    dividerText: "text-muted small",
                    formFieldLabel: "font-semibold",
                    identityPreviewEditButton: "btn btn-outline-secondary btn-sm",
                    formResendCodeLink: "cl-footerActionLink"
                  }
                }}
              />

              {/* Additional Features */}
              <div className="mt-4 pt-4 border-top text-center">
                <small className="text-muted">
                  Secure authentication powered by{' '}
                  <span className="fw-semibold" style={{ color: '#6366f1' }}>
                    Clerk
                  </span>
                </small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
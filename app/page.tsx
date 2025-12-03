import { currentUser } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export default async function HomePage() {
  const user = await currentUser();

  if (user) {
    redirect('/dashboard');
  }

  return (
    <div className="landing-page">
      {/* Header/Navigation */}
      <nav className="landing-nav">
        <div className="container">
          <div className="nav-content">
            <div className="brand">
              <div className="brand-logo">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 3a1 1 0 00-1 1v6a1 1 0 01-1 1H5a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1h-6a1 1 0 01-1-1V5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1V5a1 1 0 00-1-1h-6a1 1 0 01-1-1V3z"/>
                </svg>
              </div>
              <span className="brand-name">NexusCore</span>
            </div>
            <div className="nav-actions">
              <Link href="/sign-in" className="btn btn-outline-light btn-sm">
                Sign In
              </Link>
              <Link href="/sign-up" className="btn btn-light btn-sm ms-2">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center min-vh-100">
            <div className="col-lg-6">
              <div className="hero-content">
                <div className="badge-wrapper mb-4">
                  <span className="badge bg-primary-soft text-primary">
                    <i className="bi bi-stars me-2"></i>
                    Enterprise Ready
                  </span>
                </div>
                <h1 className="hero-title">
                  Streamline Your Organization with 
                  <span className="text-gradient"> Intelligent Management</span>
                </h1>
                <p className="hero-description">
                  NexusCore brings together all your organizational needs in one unified platform. 
                  From HR operations to IT support, project management to AI-powered insights - 
                  we've got you covered.
                </p>
                <div className="hero-actions">
                  <Link href="/sign-up" className="btn btn-primary btn-lg">
                    <i className="bi bi-rocket-takeoff me-2"></i>
                    Start Free Trial
                  </Link>
                  <Link href="#features" className="btn btn-outline-light btn-lg ms-3">
                    <i className="bi bi-play-circle me-2"></i>
                    Watch Demo
                  </Link>
                </div>
                <div className="hero-stats">
                  <div className="stat-item">
                    <div className="stat-number">500+</div>
                    <div className="stat-label">Companies</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">50K+</div>
                    <div className="stat-label">Users</div>
                  </div>
                  <div className="stat-item">
                    <div className="stat-number">99.9%</div>
                    <div className="stat-label">Uptime</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-visual">
                <div className="floating-cards">
                  <div className="card card-1 floating">
                    <div className="card-header">
                      <i className="bi bi-graph-up text-success"></i>
                      <span>Analytics Dashboard</span>
                    </div>
                    <div className="card-content">
                      <div className="chart-placeholder"></div>
                    </div>
                  </div>
                  <div className="card card-2 floating delay-1">
                    <div className="card-header">
                      <i className="bi bi-people text-primary"></i>
                      <span>Team Management</span>
                    </div>
                    <div className="card-content">
                      <div className="avatar-stack">
                        <div className="avatar"></div>
                        <div className="avatar"></div>
                        <div className="avatar"></div>
                        <div className="avatar-more">+5</div>
                      </div>
                    </div>
                  </div>
                  <div className="card card-3 floating delay-2">
                    <div className="card-header">
                      <i className="bi bi-robot text-warning"></i>
                      <span>AI Assistant</span>
                    </div>
                    <div className="card-content">
                      <div className="ai-chat">
                        <div className="message">How can I help your team today?</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="container">
          <div className="section-header text-center mb-5">
            <h2 className="section-title">Everything Your Organization Needs</h2>
            <p className="section-subtitle">
              Powerful features designed to streamline your operations and boost productivity
            </p>
          </div>
          <div className="row g-4">
            <div className="col-md-6 col-lg-4">
              <div className="feature-card">
                <div className="feature-icon bg-primary-soft">
                  <i className="bi bi-ticket-detailed text-primary"></i>
                </div>
                <h4>Smart Ticketing</h4>
                <p>AI-powered ticket routing and automated responses for faster resolution times.</p>
                <ul className="feature-list">
                  <li><i className="bi bi-check text-success"></i> Automated categorization</li>
                  <li><i className="bi bi-check text-success"></i> SLA tracking</li>
                  <li><i className="bi bi-check text-success"></i> Priority management</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="feature-card">
                <div className="feature-icon bg-success-soft">
                  <i className="bi bi-people-fill text-success"></i>
                </div>
                <h4>Team Collaboration</h4>
                <p>Role-based access control and seamless team coordination across departments.</p>
                <ul className="feature-list">
                  <li><i className="bi bi-check text-success"></i> Department management</li>
                  <li><i className="bi bi-check text-success"></i> Real-time notifications</li>
                  <li><i className="bi bi-check text-success"></i> Approval workflows</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="feature-card">
                <div className="feature-icon bg-warning-soft">
                  <i className="bi bi-robot text-warning"></i>
                </div>
                <h4>AI Assistant</h4>
                <p>Intelligent automation and insights to help your team work smarter, not harder.</p>
                <ul className="feature-list">
                  <li><i className="bi bi-check text-success"></i> Smart suggestions</li>
                  <li><i className="bi bi-check text-success"></i> Automated reporting</li>
                  <li><i className="bi bi-check text-success"></i> Predictive analytics</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="feature-card">
                <div className="feature-icon bg-info-soft">
                  <i className="bi bi-phone text-info"></i>
                </div>
                <h4>Mobile App</h4>
                <p>Full-featured mobile experience for on-the-go access to all platform features.</p>
                <ul className="feature-list">
                  <li><i className="bi bi-check text-success"></i> iOS & Android</li>
                  <li><i className="bi bi-check text-success"></i> Push notifications</li>
                  <li><i className="bi bi-check text-success"></i> Offline support</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="feature-card">
                <div className="feature-icon bg-purple-soft">
                  <i className="bi bi-graph-up-arrow text-purple"></i>
                </div>
                <h4>Advanced Analytics</h4>
                <p>Comprehensive reporting and insights to drive data-informed decisions.</p>
                <ul className="feature-list">
                  <li><i className="bi bi-check text-success"></i> Custom dashboards</li>
                  <li><i className="bi bi-check text-success"></i> Real-time metrics</li>
                  <li><i className="bi bi-check text-success"></i> Export capabilities</li>
                </ul>
              </div>
            </div>
            <div className="col-md-6 col-lg-4">
              <div className="feature-card">
                <div className="feature-icon bg-danger-soft">
                  <i className="bi bi-shield-check text-danger"></i>
                </div>
                <h4>Enterprise Security</h4>
                <p>Bank-grade security with compliance certifications and data protection.</p>
                <ul className="feature-list">
                  <li><i className="bi bi-check text-success"></i> SOC 2 Certified</li>
                  <li><i className="bi bi-check text-success"></i> End-to-end encryption</li>
                  <li><i className="bi bi-check text-success"></i> Audit logs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="row align-items-center">
              <div className="col-lg-8">
                <h3 className="cta-title">Ready to Transform Your Organization?</h3>
                <p className="cta-description">
                  Join thousands of companies that use NexusCore to streamline their operations 
                  and boost team productivity.
                </p>
              </div>
              <div className="col-lg-4 text-lg-end">
                <div className="cta-actions">
                  <Link href="/sign-up" className="btn btn-light btn-lg">
                    <i className="bi bi-rocket-takeoff me-2"></i>
                    Start Free Trial
                  </Link>
                  <div className="cta-note">
                    <small>No credit card required • 14-day free trial</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 mb-4">
              <div className="footer-brand">
                <div className="brand-logo">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13 3a1 1 0 00-1 1v6a1 1 0 01-1 1H5a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1h-6a1 1 0 01-1-1V5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1V5a1 1 0 00-1-1h-6a1 1 0 01-1-1V3z"/>
                  </svg>
                </div>
                <span className="brand-name">NexusCore</span>
              </div>
              <p className="footer-description">
                The all-in-one platform for modern organization management, 
                powered by AI and built for teams of all sizes.
              </p>
            </div>
            <div className="col-lg-2 col-md-4 mb-4">
              <h6>Product</h6>
              <ul className="footer-links">
                <li><a href="#features">Features</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#integrations">Integrations</a></li>
                <li><a href="#updates">Updates</a></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-4 mb-4">
              <h6>Resources</h6>
              <ul className="footer-links">
                <li><a href="#documentation">Documentation</a></li>
                <li><a href="#guides">Guides</a></li>
                <li><a href="#support">Support</a></li>
                <li><a href="#api">API</a></li>
              </ul>
            </div>
            <div className="col-lg-2 col-md-4 mb-4">
              <h6>Company</h6>
              <ul className="footer-links">
                <li><a href="#about">About</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#contact">Contact</a></li>
                <li><a href="#blog">Blog</a></li>
              </ul>
            </div>
            <div className="col-lg-2 mb-4">
              <h6>Legal</h6>
              <ul className="footer-links">
                <li><a href="#privacy">Privacy</a></li>
                <li><a href="#terms">Terms</a></li>
                <li><a href="#security">Security</a></li>
                <li><a href="#compliance">Compliance</a></li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <div className="row align-items-center">
              <div className="col-md-6">
                <p className="mb-0">&copy; 2024 NexusCore. All rights reserved.</p>
              </div>
              <div className="col-md-6 text-md-end">
                <div className="social-links">
                  <a href="#" aria-label="Twitter"><i className="bi bi-twitter"></i></a>
                  <a href="#" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
                  <a href="#" aria-label="GitHub"><i className="bi bi-github"></i></a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
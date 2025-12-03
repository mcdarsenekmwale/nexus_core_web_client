'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const settingsSections = [
  { id: 'profile', label: 'Profile', icon: 'person', href: '/settings' },
  { id: 'security', label: 'Security', icon: 'shield-lock', href: '/settings/security' },
  { id: 'notifications', label: 'Notifications', icon: 'bell', href: '/settings/notifications' },
  { id: 'preferences', label: 'Preferences', icon: 'gear', href: '/settings/preferences' },
  { id: 'department', label: 'Department', icon: 'people', href: '/settings/departments' },
  { id: 'billing', label: 'Billing', icon: 'credit-card', href: '/settings/billing' },
  { id: 'integrations', label: 'Integrations', icon: 'puzzle', href: '/settings/integrations' },
  { id: 'api', label: 'API', icon: 'key', href: '/settings/api' },
  { id: 'audit', label: 'Audit Log', icon: 'clipboard-data', href: '/settings/audit' },
];

export default function SettingsNav() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState('profile');
  const [isMobile, setIsMobile] = useState(false);
  const [navOpen, setNavOpen] = useState(false);


  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 992);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Determine active section from pathname
  useEffect(() => {
    const currentSection = settingsSections.find(section => 
      pathname === section.href || pathname.startsWith(section.href + '/')
    );
    
    if (currentSection) {
      setActiveSection(currentSection.id);
    }
  }, [pathname]);

  return (
    <>
      {/* Mobile Toggle Button */}
      {isMobile && (
        <button 
          className="settings-nav-toggle btn btn-outline-secondary mb-3"
          onClick={() => setNavOpen(!navOpen)}
        >
          <i className={`bi bi-${navOpen ? 'x' : 'list'} me-2`}></i>
          Settings Menu
        </button>
      )}

      {/* Navigation Panel */}
      <div className={`settings-nav ${navOpen || !isMobile ? 'nav-open' : 'nav-closed'}`}>
        <div className="nav-header">
          <h6 className="mb-0">Settings</h6>
          {isMobile && (
            <button 
              className="nav-close"
              onClick={() => setNavOpen(false)}
            >
              <i className="bi bi-x"></i>
            </button>
          )}
        </div>
        
        <nav className="nav-sections">
          {settingsSections.map((section) => {
            const isActive =  window.location.pathname.toString() == section.href;
        
            return (
              <Link
                key={section.id}
                href={section.href}
                className={`nav-item fs-7 ${isActive ? 'active' : ''}`}
                onClick={() => {
                  setActiveSection(section.id);
                  if (isMobile) setNavOpen(false);  
                }}
              >
                <i className={`bi bi-${section.icon} me-2`}></i>
                <span>{section.label}</span>
                {section.id === 'notifications' && (
                  <span className="badge bg-primary ms-auto">3</span>
                )}
                {section.id === 'billing' && (
                  <span className="badge bg-success ms-auto">Active</span>
                )}
              </Link>
            );
          })}
        </nav>
        
        {/* Quick Links */}
        <div className="nav-footer">
          <div className="text-xs text-muted mb-2">Quick Links</div>
          <Link 
            href="/docs/settings" 
            className="nav-link small"
            onClick={() => isMobile && setNavOpen(false)}
          >
            <i className="bi bi-book me-2"></i>
            Documentation
          </Link>
          <Link 
            href="/support" 
            className="nav-link small"
            onClick={() => isMobile && setNavOpen(false)}
          >
            <i className="bi bi-question-circle me-2"></i>
            Help & Support
          </Link>
          <Link 
            href="/status" 
            className="nav-link small"
            onClick={() => isMobile && setNavOpen(false)}
          >
            <i className="bi bi-heart-pulse me-2"></i>
            System Status
          </Link>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isMobile && navOpen && (
        <div 
          className="settings-nav-overlay"
          onClick={() => setNavOpen(false)}
        />
      )}
    </>
  );
}


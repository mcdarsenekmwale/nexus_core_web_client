'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  isOpen: boolean;
}

const navigation = [
  {
    section: 'Main',
    items: [
      { 
        name: 'Dashboard', 
        href: '/dashboard', 
        icon: 'bi-speedometer2', 
        badge: null 
      },
      { 
        name: 'Calendar', 
        href: '/calendar', 
        icon: 'bi-calendar-date', 
        badge: null 
      },
      { 
        name: 'Analytics', 
        href: '/analytics', 
        icon: 'bi-graph-up', 
        badge: 'New' 
      },
    ]
  },
  {
    section: 'Work',
    items: [
      { 
        name: 'Tickets', 
        href: '/tickets', 
        icon: 'bi-ticket-perforated', 
        badge: 5 
      },
      { 
        name: 'Projects', 
        href: '/projects', 
        icon: 'bi-folder', 
        badge: null 
      },
      { 
        name: 'Tasks', 
        href: '/tasks', 
        icon: 'bi-check-square', 
        badge: 12 
      },
    ]
  },
  {
    section: 'HR',
    items: [
      { 
        name: 'Department', 
        href: '/departments', 
        icon: 'bi-people', 
        badge: null 
      },
      { 
        name: 'Leave', 
        href: '/leave', 
        icon: 'bi-airplane', 
        badge: 3 
      },
      { 
        name: 'Attendance', 
        href: '/attendance', 
        icon: 'bi-clock', 
        badge: null 
      },
    ]
  },
  {
    section: 'Assets',
    items: [
      { 
        name: 'Inventory', 
        href: '/assets', 
        icon: 'bi-laptop', 
        badge: null 
      },
      { 
        name: 'Requests', 
        href: '/requests', 
        icon: 'bi-box-seam', 
        badge: 2 
      },
    ]
  },
  {
    section: 'Settings',
    items: [
      { 
        name: 'Profile', 
        href: '/profile', 
        icon: 'bi-person', 
        badge: null 
      },
      { 
        name: 'Settings', 
        href: '/settings', 
        icon: 'bi-gear', 
        badge: null 
      },
    ]
  }
];

export default function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      {/* Brand */}
      <div className="sidebar-brand d-flex align-items-center">
        <div className={`brand-logo ${ isOpen ? 'expanded-brand-logo':''}`}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 3a1 1 0 00-1 1v6a1 1 0 01-1 1H5a1 1 0 00-1 1v6a1 1 0 001 1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1v-6a1 1 0 00-1-1h-6a1 1 0 01-1-1V5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 001 1h6a1 1 0 001-1V5a1 1 0 00-1-1h-6a1 1 0 01-1-1V3z"/>
          </svg>
        </div>
        {!isOpen && <h1 className="brand-name">NexusCore</h1>}
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navigation.map((section) => (
          <div key={section.section} className="nav-section">
            <div className="section-title">{section.section}</div>
            <div className="nav-items">
              {section.items.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <div key={item.name} className="nav-item">
                    <Link 
                      href={item.href}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                    >
                      <i className={`nav-icon ${item.icon}`}></i>
                      {!isOpen && <>
                        <span className="nav-text">{item.name}</span>
                        {item.badge && (
                          <span className="badge">
                            {item.badge}
                          </span>
                        )}
                      </>}
                     
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </div>
  );
}
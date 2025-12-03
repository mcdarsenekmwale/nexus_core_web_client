'use client';

import { useState, useContext } from 'react';
import { UserButton, useUser } from '@clerk/nextjs';
import { ThemeContext } from '../../components/providers/ThemeProvider';

interface TopNavProps {
  onMenuToggle: () => void;
}

// Fallback theme values
const defaultTheme = {
  theme: 'system' as const,
  setTheme: () => {},
  resolvedTheme: 'light' as const
};

export default function TopNav({ onMenuToggle }: TopNavProps) {
  const { user } = useUser();
  const themeContext = useContext(ThemeContext);
  const { theme, setTheme, resolvedTheme } = themeContext || defaultTheme;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
    }
  };

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'system') => {
    if (setTheme) {
      setTheme(newTheme);
    } else {
      // Fallback: manually set the theme attribute
      const root = document.documentElement;
      if (newTheme === 'system') {
        const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
        root.setAttribute('data-theme', systemTheme);
        localStorage.removeItem('nexuscore-theme');
      } else {
        root.setAttribute('data-theme', newTheme);
        localStorage.setItem('nexuscore-theme', newTheme);
      }
    }
    setShowThemeMenu(false);
  };

  return (
    <nav className="top-nav d-flex justify-content-between align-items-center">
      {/* Left Section - Menu & Brand */}
      <div className="nav-left d-flex align-items-center">
        <div 
          className="nav-toggle me-3"
          onClick={onMenuToggle}
          role="button"
          tabIndex={0}
        >
          <i className="bi-list fs-4"></i>
        </div>
        <div className="brand-section">
          <h1 className="h4 mb-0">Dashboard</h1>
          <p className="text-muted small mb-0">
            Welcome back, {user?.firstName} <i className="bi-emoji-smile"></i>
          </p>
        </div>
      </div>

      {/* Center Section - Search */}
      <div className="nav-center flex-grow-1 mx-4">
        <div className="search-container d-none d-md-block">
          <form onSubmit={handleSearch} className="w-100">
            <div className="search-input-wrapper">
              <i className="bi-search search-icon"></i>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search tickets, projects, team members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="search-actions">
                <button 
                  type="button" 
                  className="search-filter-btn"
                  title="Filter results"
                >
                  <i className="bi-funnel"></i>
                </button>
                <div className="search-shortcut-hint">
                  <kbd>⌘</kbd>
                  <kbd>K</kbd>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Right Section - User Menu */}
      <div className="nav-right">
        <ul className="user-menu d-flex align-items-center list-unstyled mb-0">
          {/* Mobile Search Toggle */}
          <li className="d-md-none">
            <div 
              className="mobile-search-btn"
              onClick={() => setShowMobileSearch(!showMobileSearch)}
              role="button"
              tabIndex={0}
            >
              <i className="bi-search"></i>
            </div>
          </li>

          {/* Chat Icon */}
          <li className="position-relative">
            <div 
              className="nav-icon chat-icon"
              role="button"
              tabIndex={0}
            >
              <i className="bi-chat-dots"></i>
              <span className="notification-dot chat-dot"></span>
            </div>
          </li>

          {/* Theme Toggle */}
          <li className="position-relative">
            <div 
              className="nav-icon theme-toggle"
              role="button"
              tabIndex={0}
              onClick={() => setShowThemeMenu(!showThemeMenu)}
            >
              <i className={resolvedTheme === 'dark' ? 'bi-sun' : 'bi-moon'}></i>
            </div>

            {/* Theme Dropdown Menu */}
            {showThemeMenu && (
              <>
                <div 
                  className="theme-menu-backdrop"
                  onClick={() => setShowThemeMenu(false)}
                />
                <ul className="theme-dropdown-menu">
                  <li>
                    <div 
                      className="theme-option"
                      onClick={() => handleThemeChange('light')}
                      role="button"
                      tabIndex={0}
                    >
                      <i className="bi-sun"></i>
                      <span>Light</span>
                      {theme === 'light' && <i className="bi-check theme-check"></i>}
                    </div>
                  </li>
                  <li>
                    <div 
                      className="theme-option"
                      onClick={() => handleThemeChange('dark')}
                      role="button"
                      tabIndex={0}
                    >
                      <i className="bi-moon"></i>
                      <span>Dark</span>
                      {theme === 'dark' && <i className="bi-check theme-check"></i>}
                    </div>
                  </li>
                  <li className="dropdown-divider"></li>
                  <li>
                    <div 
                      className="theme-option"
                      onClick={() => handleThemeChange('system')}
                      role="button"
                      tabIndex={0}
                    >
                      <i className="bi-circle-half"></i>
                      <span>System</span>
                      {theme === 'system' && <i className="bi-check theme-check"></i>}
                    </div>
                  </li>
                </ul>
              </>
            )}
          </li>

          {/* Notifications */}
          <li className="position-relative">
            <div 
              className="nav-icon notification-bell"
              role="button"
              tabIndex={0}
            >
              <i className="bi-bell"></i>
              <span className="notification-dot"></span>
            </div>
          </li>

          {/* User Profile */}
          <li>
            <UserButton 
              appearance={{
                elements: {
                  userButtonAvatarBox: "w-10 h-10",
                }
              }}
            />
          </li>
        </ul>
      </div>

      {/* Mobile Search Overlay */}
      {showMobileSearch && (
        <div className="mobile-search-overlay">
          <div className="mobile-search-container">
            <div className="search-input-wrapper">
              <i className="bi-search search-icon"></i>
              <input 
                type="text" 
                className="search-input" 
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <div 
                className="search-close-btn"
                onClick={() => setShowMobileSearch(false)}
                role="button"
                tabIndex={0}
              >
                <i className="bi-x"></i>
              </div>
            </div>
          </div>
          <div 
            className="mobile-search-backdrop"
            onClick={() => setShowMobileSearch(false)}
          />
        </div>
      )}
    </nav>
  );
}
'use client';

import { useState } from 'react';
import Sidebar from '../..//components/layout/Sidebar';
import TopNav from '../../components/layout/TopNav';

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="main-layout">
      {/* Sidebar Overlay */}
      <div 
        className={`sidebar-overlay ${sidebarOpen ? 'active' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />
      
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} />
      
      {/* Main Content */}
      <div className={`main-content ${sidebarOpen? 'main-content-open': ''}`}>
        <TopNav onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        <div className="content-area">
          {children}
        </div>
      </div>
    </div>
  );
}
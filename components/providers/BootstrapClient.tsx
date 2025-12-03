'use client';

import { useEffect } from 'react';

export default function BootstrapClient() {
  useEffect(() => {
    // Dynamically import Bootstrap JavaScript
    const loadBootstrap = async () => {
      try {
        // Import Bootstrap JavaScript
        await import('bootstrap/dist/js/bootstrap.bundle.min.js');
        console.log('✅ Bootstrap JavaScript loaded successfully');
        
        // Dispatch event to let other components know Bootstrap is ready
        window.dispatchEvent(new Event('bootstrap:loaded'));
      } catch (error) {
        console.error('❌ Failed to load Bootstrap JavaScript:', error);
      }
    };

    loadBootstrap();
  }, []);

  return null;
}
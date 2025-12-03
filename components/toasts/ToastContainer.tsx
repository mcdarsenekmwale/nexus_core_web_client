'use client';

import { useState, createContext, useContext, ReactNode } from 'react';
import CustomToast from './CustomToast';

interface ToastData {
  id: string;
  title: string;
  message: string;
  type?: 'success' | 'error' | 'warning' | 'info';
  date?: string;
  autoHide?: boolean;
  delay?: number;
}

interface ToastContextType {
  showToast: (toast: Omit<ToastData, 'id'>) => void;
  removeToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export function useToast() {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}

interface ToastProviderProps {
  children: ReactNode;
  position?: 'top-end' | 'top-start' | 'bottom-end' | 'bottom-start';
}

export function ToastProvider({ children, position = 'top-end' }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const showToast = (toast: Omit<ToastData, 'id'>) => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { ...toast, id }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const getPositionStyle = () => {
    const styles: React.CSSProperties = {
      zIndex: 9999,
      pointerEvents: 'none' // Allow clicks through container but not toasts
    };

    switch (position) {
      case 'top-end':
        styles.top = '20px';
        styles.right = '20px';
        break;
      case 'top-start':
        styles.top = '20px';
        styles.left = '20px';
        break;
      case 'bottom-end':
        styles.bottom = '20px';
        styles.right = '20px';
        break;
      case 'bottom-start':
        styles.bottom = '20px';
        styles.left = '20px';
        break;
    }

    return styles;
  };

  return (
    <ToastContext.Provider value={{ showToast, removeToast }}>
      {children}
      
      {/* Toast Container */}
      {toasts.length > 0 && (
        <div 
          className="toast-container position-fixed"
          style={getPositionStyle()}
          aria-live="polite"
          aria-atomic="true"
        >
          {toasts.map((toast) => (
            <div key={toast.id} style={{ pointerEvents: 'auto' }}>
              <CustomToast
                title={toast.title}
                message={toast.message}
                type={toast.type}
                date={toast.date}
                autoHide={toast.autoHide}
                delay={toast.delay}
                onClose={() => removeToast(toast.id)}
              />
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
}
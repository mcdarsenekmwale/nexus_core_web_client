import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '../components/providers/ThemeProvider';
import '../styles/scss/globals.scss';
import { ToastProvider } from '../components/toasts/ToastContainer';
import BootstrapClient from '../components/providers/BootstrapClient';

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap', 
});

export const metadata: Metadata = {
  title: {
    default: 'NexusCore - Organization Management Platform',
    template: '%s - NexusCore'
  },
  description: 'Unified platform for organizational management, collaboration, and productivity.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="nexus-core-app">
        
        <ThemeProvider>
          <ClerkProvider
            publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
            appearance={{
              baseTheme: undefined,
              elements: {
                rootBox: "w-full",
                card: "bg-white dark:bg-gray-800",
                headerTitle: "text-gray-900 dark:text-white",
                headerSubtitle: "text-gray-600 dark:text-gray-300",
                socialButtonsBlockButton: "border border-gray-300 hover:bg-gray-50",
                formButtonPrimary: "bg-blue-600 hover:bg-blue-700",
                formFieldInput: "border border-gray-300 focus:border-blue-500",
                footerActionLink: "text-blue-600 hover:text-blue-700"
              },
              variables: {
                colorPrimary: '#6366f1',
                colorText: '#1e293b',
                colorTextSecondary: '#64748b',
                colorBackground: '#ffffff',
                colorInputBackground: '#ffffff',
                colorInputText: '#1e293b',
              },
            }}
          >
            <ToastProvider>
              {children}
            {/* Add BootstrapClient at the end of body */}
            <BootstrapClient />
            </ToastProvider>
          </ClerkProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
export interface Integration {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: 'communication' | 'productivity' | 'development' | 'analytics';
    status: 'connected' | 'disconnected' | 'pending';
    lastSynced: string | null;
    config: Record<string, any>;
  }
  
export interface AvailableIntegration {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: 'communication' | 'productivity' | 'development' | 'analytics';
    isInstalled: boolean;
  }
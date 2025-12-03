export interface NotificationPreferences {
    email: {
      ticketAssigned: boolean;
      ticketUpdated: boolean;
      leaveApproved: boolean;
      mention: boolean;
      dailyDigest: boolean;
      weeklyReport: boolean;
    };
    push: {
      ticketAssigned: boolean;
      ticketUpdated: boolean;
      mention: boolean;
      urgent: boolean;
    };
    inApp: {
      allNotifications: boolean;
      mentionsOnly: boolean;
      taskReminders: boolean;
    };
    frequency: 'immediate' | 'hourly' | 'daily';
    quietHours: {
      enabled: boolean;
      start: string;
      end: string;
      days: string[];
    };
  }


  export interface UserPreferences {
    theme: 'light' | 'dark' | 'system';
    language: string;
    timezone: string;
    dateFormat: string;
    timeFormat: '12h' | '24h';
    weekStart: 'monday' | 'sunday';
    defaultView: 'list' | 'grid' | 'calendar';
    autoSave: boolean;
    notificationsSound: boolean;
    compactMode: boolean;
    dashboardWidgets: string[];
  }

  export interface DepartmentMember {
    id: string;
    name: string;
    email: string;
    role: string;
    department: string;
    status: 'active' | 'inactive' | 'pending';
    lastActive: string;
  }
  
export  interface DepartmentSettings {
    name: string;
    description: string;
    timezone: string;
    workingHours: {
      start: string;
      end: string;
      days: string[];
    };
    defaultRole: string;
    requireApproval: boolean;
    allowSelfRegistration: boolean;
    maxMembers: number;
  }

  export interface ApiKey {
    id: string;
    name: string;
    key: string;
    createdAt: string;
    lastUsed: string | null;
    permissions: string[];
    status: 'active' | 'revoked' | 'expired';
  }
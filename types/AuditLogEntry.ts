export interface AuditLogEntry {
    id: string;
    sessionId?:string;
    correlationId?:string;
    timestamp: string;
    user: {
      id: string;
      name: string;
      email: string;
      role?:string;
    };

    severity?: 'low' |'medium'| 'high';
    action: string;
    resourceType: string;
    resourceId: string;
    resourceName: string;
    location?:string;
    ipAddress: string;
    userAgent: string;
    details: Record<string, any>;
  }
  
 export const actionTypes = [
    'user.login',
    'user.logout',
    'user.create',
    'user.update',
    'user.delete',
    'ticket.create',
    'ticket.update',
    'ticket.delete',
    'settings.update',
    'api.key.create',
    'api.key.revoke',
    'integration.install',
    'integration.uninstall',
  ];
  
 export const resourceTypes = [
    'user',
    'ticket',
    'settings',
    'api_key',
    'integration',
    'team',
    'project',
  ];
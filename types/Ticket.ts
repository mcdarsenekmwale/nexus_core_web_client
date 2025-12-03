
export interface Ticket {
    id: string;
    title: string;
    description: string;
    category: string;
    priority: 'low' | 'medium' | 'high' | 'critical';
    status: 'open' | 'in_progress' | 'resolved' | 'closed';
    createdBy: string;
    assignedTo?: string;
    assignedDepartment: string;
    slaStatus: string;
    createdAt: string;
    updatedAt: string;
    isActive: boolean;
  }
  

 export interface TicketComment {
    id: string;
    user: string;
    content: string;
    timestamp: string;
    isInternal: boolean;
  }
  
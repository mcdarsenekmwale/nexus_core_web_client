  // Type definitions for API responses
export interface DashboardStats {
    pendingTickets: number;
    teamMembers: number;
    activeProjects: number;
    upcomingLeaves: number;
  }
  
  
 export interface TeamActivity {
    id: string;
    type: string;
    user: string;
    description: string;
    timestamp: string;
    metadata: any;
  }
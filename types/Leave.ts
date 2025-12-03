export interface LeaveBalance {
    annual: number;
    sick: number;
    personal: number;
  }


  export interface LeaveRequest {
    id: string;
    userId: string;
    leaveType: LeaveType;
    startDate: any; // ISO date string
    endDate: any; // ISO date string
    totalDays: number;
    status: 'pending' | 'approved' | 'rejected' | 'cancelled';
    reason: string;
    approverId?: string;
    approvedAt?: Date;
    rejectionReason?: string;
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean
  }
  
  export type LeaveType = 
    | 'annual' 
    | 'sick' 
    | 'personal' 
    | 'maternity' 
    | 'paternity' 
    | 'unpaid';
  
  export interface Holiday {
    id: string;
    name: string;
    date: string; // ISO date string
    type: 'public' | 'company' | 'optional';
    description?: string;
    recurring: boolean;
  }
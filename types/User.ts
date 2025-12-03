export interface User {
    id: string;
    clerkId?: string;
    email: string;
    firstName: string;
    lastName: string;
    role: UserRole;
    departmentId: string;
    managerId?: string;

    isActive?: boolean;
    avatar?: string;
    performanceScore?: number;
    attendanceRate?: number;
  
    joinDate?:Date;
    lastActive?:Date;
    status?: UserStatus;
    jobTitle?: string;
    phone?:string;
    totalTasks?: number;


    completedTasks?: number;
    skills?: string[];
    projects?: string[];
    createdAt?: Date;
    updatedAt?: Date;
}


export interface UserCreateRequest {
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  department: string;
  jobTitle?: string;
  phone?: string;
  status?: UserStatus;
  joinDate?: string;
  skills?: string[];
}

export interface UserUpdateRequest {
  firstName?: string;
  lastName?: string;
  role?: UserRole;
  status?: UserStatus;
  department?: string;
  jobTitle?: string;
  phone?: string;
  skills?: string[];
  performanceScore?: number;
  attendanceRate?: number;
}

export interface UserPerformanceMetrics {
  userId: string;
  period: string;
  totalTasks: number;
  completedTasks: number;
  completionRate: number;
  avgCompletionTime: number;
  attendanceRate: number;
  qualityScore: number;
  overallScore: number;
}

export interface UserActivity {
  id: string;
  userId: string;
  type: 'login' | 'logout' | 'task_create' | 'task_update' | 'file_upload' | 'comment';
  description: string;
  ipAddress?: string;
  userAgent?: string;
  createdAt: Date;
}

  export type UserStatus = 
  'active'
  | 'inactive'
  | 'on-leave'
  | 'pending';
  
  export type UserRole = 
    | 'super_admin' 
    | 'it_admin' 
    | 'hr_admin' 
    | 'admin'
    | 'department_head' 
    | 'manager' 
    | 'team_lead'
    | 'contractor'
    | 'employee';
export type ProjectStatus = 'planning' | 'in-progress' | 'on-hold' | 'completed' | 'cancelled';
export type ProjectPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface TeamMember {
  id: string;
  name: string;
  role?: string;
  avatar?: string;
  userId?: string;
  departmentId?: string;
  position?: string;
  startDate?: Date;
  endDate?: Date;
  isTeamLead?: boolean;
  reportsTo?: string;
 
  teamMemberId?: string;
  email?: string;
   
  departmentName?: string;
  status?: 'active' | 'inactive' | 'on_leave';
  joinDate?: string;
  lastActive?: Date;
  isActive?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface TaskStats {
  total: number;
  completed: number;
  inProgress: number;
  todo: number;
}

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  startDate?: Date;
  endDate?: Date;
  managerId: string;
  managerName: string;
  teamMembers: TeamMember[];
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
  tags?: string[];
  budget?: number;
  spent?: number;
  progress: number;
  taskStats?: TaskStats;
}

export interface ProjectCreateRequest {
  name: string;
  description?: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  startDate?: string;
  endDate?: string;
  managerId: string;
  teamMembers?: TeamMember[];
  tags?: string[];
  budget?: number;
}

export interface ProjectUpdateRequest {
  name?: string;
  description?: string;
  status?: ProjectStatus;
  priority?: ProjectPriority;
  startDate?: string;
  endDate?: string;
  managerId?: string;
  teamMembers?: TeamMember[];
  tags?: string[];
  budget?: number;
  spent?: number;
  progress?: number;
}
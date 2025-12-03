export type TaskStatus = 'todo' | 'in-progress' | 'review' | 'completed';
export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date;
  assigneeId: string;
  assigneeName: string;
  projectId?: string;
  projectName?: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
  tags?: string[];
  estimatedHours?: number;
  actualHours?: number;
  progress?: number;
}

export interface TaskCreateRequest {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string;
  assigneeId: string;
  projectId?: string;
  tags?: string[];
  estimatedHours?: number;
}

export interface TaskUpdateRequest {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: string;
  assigneeId?: string;
  projectId?: string;
  tags?: string[];
  estimatedHours?: number;
  actualHours?: number;
  progress?: number;
}
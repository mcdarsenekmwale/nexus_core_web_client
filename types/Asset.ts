export type AssetCondition = 'excellent' | 'good' | 'fair' | 'poor' | 'broken';

export type AssetCategory = 
  | 'laptop' 
  | 'monitor' 
  | 'phone' 
  | 'tablet' 
  | 'accessory'
  | 'desktop'
  | 'printer'
  | 'server'
  | 'network'
  | 'software'
   | 'mobile' | 'monitor' | 'furniture' | 'other';;

export type AssetStatus = 
  | 'available' 
  | 'assigned' 
  | 'maintenance' 
  | 'retired'
  | 'reserved' 
  | 'available' | 'lost';

export interface Asset {
  id: string;
  name: string;
  category: AssetCategory;
  model: string;
  serialNumber: string;
  brand: string;
  status: AssetStatus;
  condition: AssetCondition;
  purchaseDate: Date;
  purchasePrice: number;
  currentValue: number;
  assignedTo?: string;
  assignedToName?: string;
  assignedDate?: Date;
  location: string;
  department: string;
  warrantyExpiry?: Date;
  lastMaintenance?: Date;
  nextMaintenance?: Date;
  specifications?: Record<string, any>;
  notes?: string;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
  tags?: string[];

  warrantyEnd: Date;
  cost?: number;
}

export interface AssetRequest {
  id: string;
  requestNumber: string;
  userId: string;
  assetType: AssetCategory;
  quantity: number;
  reason: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  neededBy?: Date;
  additionalNotes?: string;
  status: RequestStatus;
  currentApprover?: string;
  approvalHistory?: ApprovalHistory[];
  department: string;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
  createdBy?: string;
  updatedBy?: string;
  departmentId?: string;
  modelPreference?: string;
  specifications?: string;
  submittedAt?: string;

}

export interface ApprovalHistory {
  action: RequestStatus;
  approverId: string;
  comments?: string;
  timestamp: Date;
}



export type RequestStatus = 
  | 'pending' 
  | 'under_review' 
  | 'approved' 
  | 'rejected' 
  | 'fulfilled'
  | 'cancelled';

export interface AssetCreateRequest {
  name: string;
  category: AssetCategory;
  model: string;
  serialNumber: string;
  brand: string;
  status: AssetStatus;
  condition: AssetCondition;
  purchaseDate: string;
  purchasePrice: number;
  location: string;
  department: string;
  warrantyExpiry?: string;
  assignedTo?: string;
  specifications?: Record<string, any>;
  notes?: string;
  tags?: string[];
}

export interface AssetUpdateRequest {
  name?: string;
  category?: AssetCategory;
  model?: string;
  serialNumber?: string;
  brand?: string;
  status?: AssetStatus;
  condition?: AssetCondition;
  purchaseDate?: string;
  purchasePrice?: number;
  currentValue?: number;
  location?: string;
  department?: string;
  warrantyExpiry?: string;
  assignedTo?: string;
  assignedDate?: string;
  lastMaintenance?: string;
  nextMaintenance?: string;
  specifications?: Record<string, any>;
  notes?: string;
  tags?: string[];
}

export interface MaintenanceRecord {
  id: string;
  assetId: string;
  assetName: string;
  type: 'routine' | 'repair' | 'upgrade' | 'inspection';
  description: string;
  cost: number;
  performedBy: string;
  performedByName: string;
  performedDate: Date;
  nextMaintenance?: Date;
  notes?: string;
  createdById: string;
  createdAt: Date;
}
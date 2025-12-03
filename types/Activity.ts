
export interface User {
  name: string;
  role: string;
  avatar: string;
}

export interface ActivityMetadata {
  ticketId?: string;
  assetId?: string;
  projectId?: string;
  title?: string;
  assetType?: string;
  startDate?: string;
  endDate?: string;
  projectName?: string;
}

export interface Activity {
  id: string;
  type: 'ticket_created' | 'leave_requested' | 'asset_assigned' | 'project_updated' | 'user_joined';
  user: User;
  description: string;
  timestamp: Date;
  metadata?: ActivityMetadata;
}

export interface TeamActivityProps {
  activities?: Activity[];
}

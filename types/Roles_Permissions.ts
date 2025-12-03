export interface Role {
    id: string;
    name: string;
    description: string;
    permissions: string[];
    memberCount: number;
    isCustom: boolean;
  }
  
export  interface Permission {
    id: string;
    name: string;
    category: string;
    description: string;
  }

  export interface Department {
    id: string;
    name: string;
    description?: string;
    headId: string;
    createdAt: Date;
    updatedAt: Date;


    //
    memberCount?:number;
    
    activeMembers?:number;
  }
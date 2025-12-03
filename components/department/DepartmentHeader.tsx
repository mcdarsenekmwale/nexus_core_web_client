interface DepartmentHeaderProps {
    stats: {
      totalMembers: number;
      activeToday: number;
      onLeave: number;
      departments: number;
    };
    onAddDepartment: () => void;
    onAddMember: () => void;
    onSettings: () => void;
  }
  
  export default function DepartmentHeader({ stats, onAddDepartment, onAddMember, onSettings }: DepartmentHeaderProps) {
    return (
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1 className="h4 text-body mb-2">Department Management</h1>
              <p className="text-muted2 mb-0 text-xs">
                Manage your organization's teams, members, and departments
              </p>
            </div>
            <div className="d-flex gap-2">
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={onSettings}
              >
                <i className="bi bi-gear me-2"></i>
                Settings
              </button>
              <button 
                className="btn btn-outline-primary btn-sm"
                onClick={onAddMember}
              >
                <i className="bi bi-person-add me-2"></i>
                Add Member
              </button>
              <button 
                className="btn btn-primary btn-sm"
                onClick={onAddDepartment}
              >
                <i className="bi bi-plus-circle me-2"></i>
                New Department
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
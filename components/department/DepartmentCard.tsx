import { Department } from '../../types/Department';
import Link from 'next/link';

interface DepartmentCardProps {
  department: Department;
  onSettings: (department: Department) => void;
}

export default function DepartmentCard({ department, onSettings }: DepartmentCardProps) {
  const attendanceRate = department.memberCount > 0 
    ? Math.round((Number(department.activeMembers || 0) / Number(department.memberCount || Infinity)) * 100)
    : 0;

  const memberCount = !isNaN(department.memberCount)? department.memberCount : 0;
  const activeMembers = !isNaN(department.activeMembers)? department.memberCount : 0;

  return (
    <div className="modern-card card border-2 shadow-sm cursor-pointer">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <div>
            <h5 className="card-title mb-1 fs-6">{department.name}</h5>
            <p className="text-muted text-xs mb-2">{department.description}</p>
          </div>
          <div className=" dropdown">
            <button 
              className="btn btn-sm btn-outline-secondary border-0"
              type="button"
              data-bs-toggle="dropdown"
            >
              <i className="bi bi-three-dots"></i>
            </button>
            <ul className="dropdown-menu custom-dropdown-menu dropdown-menu-end">
              <li>
                <button className="dropdown-item" onClick={() => onSettings(department)}>
                  <i className="bi bi-gear me-2"></i>
                  Settings
                </button>
              </li>
              <li>
                <Link href={`/team/${department.id}`} className="dropdown-item">
                  <i className="bi bi-eye me-2"></i>
                  View Details
                </Link>
              </li>
              <li><hr className="dropdown-divider" /></li>
              <li>
                <button className="dropdown-item text-danger">
                  <i className="bi bi-trash me-2"></i>
                  Delete Team
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="row text-center">
          <div className="col-4">
            <div className="h6 mb-1">{Number(memberCount|| 0)}</div>
            <small className="text-muted text-xs ">Members</small>
          </div>
          <div className="col-4">
            <div className="h6 mb-1">{Number(activeMembers || 0)}</div>
            <small className="text-muted text-xs ">Active</small>
          </div>
          <div className="col-4">
            <div className="h6 mb-1">{attendanceRate}%</div>
            <small className="text-xs text-muted">Attendance</small>
          </div>
        </div>

        <div className="progress mt-2" style={{ height: '6px' }}>
          <div 
            className="progress-bar bg-success" 
            style={{ width: `${attendanceRate}%` }}
          ></div>
        </div>

        <div className="d-flex justify-content-between mt-3">
          <Link 
            href={`/team/${department.id}`}
            className="btn btn-sm btn-outline-primary"
          >
            View Team
          </Link>
          <span className="text-muted text-xs ">
            Updated {new Date(department.updatedAt).toLocaleDateString()}
          </span>
        </div>

      </div>
    </div>
  );
}
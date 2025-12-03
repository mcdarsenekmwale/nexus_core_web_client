'use client';
  

const LeaveRequestCard = ({ request, getStatusBadge, getLeaveTypeColor }: any) => (
  <div className="leave-request-card p-3 rounded">
    <div className="d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center gap-3">
        <span className={`badge bg-${getLeaveTypeColor(request.leaveType)}-subtle text-${getLeaveTypeColor(request.leaveType)}`}>
          {request.leaveType.charAt(0).toUpperCase() + request.leaveType.slice(1)}
        </span>
        <div>
          <div className="fw-semibold text-body">
            {new Date(request.startDate).toLocaleDateString()} - {new Date(request.endDate).toLocaleDateString()}
          </div>
          <div className="text-muted small">
            {request.totalDays} days • {request.reason}
          </div>
        </div>
      </div>
      <div className="d-flex align-items-center gap-3">
        {getStatusBadge(request.status)}
        <div className="text-muted small">
          {new Date(request.createdAt).toLocaleDateString()}
        </div>
      </div>
    </div>
  </div>
);
  

export default LeaveRequestCard;
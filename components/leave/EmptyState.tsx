 'use client';
 

// Sub-components



const EmptyState = ({ onApplyLeave }: { onApplyLeave: () => void }) => (
  <div className="text-center py-5">
    <div className="text-muted mb-3" style={{fontSize: '3rem'}}>📭</div>
    <h5 className="text-body mb-2">No Leave Requests</h5>
    <p className="text-muted mb-3">You haven't applied for any leave yet.</p>
    <button
      onClick={onApplyLeave}
      className="btn btn-primary"
    >
      Apply for Leave
    </button>
  </div>
);

  export default EmptyState;
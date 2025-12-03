'use client';

interface RequestFiltersProps {
  filter: string;
  setFilter: any;
  onRefresh: () => void;
}

export default function RequestFilters({ filter, setFilter, onRefresh }: RequestFiltersProps) {
  const filters = [
    { value: 'all', label: 'All', icon: 'bi-grid', color: 'secondary' },
    { value: 'pending', label: 'Pending', icon: 'bi-clock', color: 'warning' },
    { value: 'under_review', label: 'Review', icon: 'bi-eye', color: 'info' },
    { value: 'approved', label: 'Approved', icon: 'bi-check-circle', color: 'success' },
    { value: 'rejected', label: 'Rejected', icon: 'bi-x-circle', color: 'danger' },
    { value: 'fulfilled', label: 'Fulfilled', icon: 'bi-box-check', color: 'primary' }
  ];

  return (
    <div className="row mb-4">
      <div className="col-12">
        <div className="modern-card">
          <div className="card-body py-3">
            <div className="d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center gap-2">
                <span className="text-muted text-sm me-3">Filter by:</span>
                <div className="d-flex flex-wrap gap-2">
                  {filters.map((f) => (
                    <button
                      key={f.value}
                      className={`btn btn-sm d-flex align-items-center ${filter === f.value ? `btn-${f.color}` : 'btn-outline-secondary'}`}
                      onClick={() => setFilter(f.value)}
                    >
                      <i className={`${f.icon} me-2`}></i>
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="d-flex gap-2">
                <button 
                  className="btn btn-outline-secondary btn-sm d-flex align-items-center"
                  onClick={onRefresh}
                >
                  <i className="bi bi-arrow-clockwise me-2"></i>
                  Refresh
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
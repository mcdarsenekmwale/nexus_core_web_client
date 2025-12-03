'use client';
  
const BalanceCard = ({ title, days, color, used }: { title: string; days: number; color: string; used: number }) => {
  const percentage = Math.min((used / days) * 100, 100);
  
  return (
    <div className="card balance-card hover-lift">
      <div className="card-body">
        <div className="d-flex justify-content-between align-items-start mb-3">
          <h6 className="card-title text-muted mb-0">{title}</h6>
          <span className="h5 mb-0 text-body fw-bold">{days}</span>
        </div>
        <div className="progress mb-2" style={{height: '4px'}}>
          <div 
            className={`progress-bar bg-${color}`}
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
        <div className="d-flex justify-content-between text-xs">
          <small className="text-muted">Used: {used} days</small>
          <small className="text-muted">Left: {days - used} days</small>
        </div>
      </div>
    </div>
  );
};
  
export default BalanceCard;
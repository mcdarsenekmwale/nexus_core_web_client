'use client';

import { Holiday } from "../../types/Leave";


const HolidayItem = ({ holiday }: { holiday: Holiday }) => (
  <div className="holiday-item p-3 rounded">
    <div className="d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center gap-3">
        <div className="text-center">
          <div className="h5 mb-0 text-primary fw-bold">
            {new Date(holiday.date).getDate()}
          </div>
          <div className="small text-muted text-uppercase">
            {new Date(holiday.date).toLocaleDateString('en-US', { month: 'short' })}
          </div>
        </div>
        <div>
          <div className="fw-semibold text-body">{holiday.name}</div>
          <div className="text-muted small">{holiday.description}</div>
        </div>
      </div>
      <span className={`badge bg-${holiday.type === 'public' ? 'info' : 'secondary'}-subtle text-${holiday.type === 'public' ? 'info' : 'secondary'}`}>
        {holiday.type}
      </span>
    </div>
  </div>
);

export default HolidayItem;
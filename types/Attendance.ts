export interface AttendanceRecord {
    id: string;
    userId: string;
    date: string; // ISO date string
    clockIn: string; // ISO timestamp
    clockOut?: string; // ISO timestamp
    breakStart?: string; // ISO timestamp
    breakEnd?: string; // ISO timestamp
    totalHours: number;
    status: 'present' | 'absent' | 'late' | 'half-day' | 'holiday';
    notes?: string;
    location?: string;
    ipAddress?: string;
    createdAt: Date;
    updatedAt: Date;

    isActive: boolean;
  }
  
  
  export interface AttendanceSummary {
    userId: string;
    period: 'week' | 'month' | 'year';
    totalWorkedHours: number;
    averageHoursPerDay: number;
    daysPresent: number;
    daysAbsent: number;
    daysLate: number;
    leaveDaysTaken: number;
    leaveDaysRemaining: number;
    overtimeHours: number;
  }
  
  export interface WorkSchedule {
    userId: string;
    workingDays: number[]; // 0-6 (Sunday-Saturday)
    dailyHours: number;
    startTime: string; // "09:00"
    endTime: string; // "17:00"
    breakDuration: number; // minutes
    timezone: string;
  }
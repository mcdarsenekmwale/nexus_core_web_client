'use client';

import { Task } from '../../types/Task';

interface TasksStatsProps {
  tasks: Task[];
}

export default function TasksStats({ tasks }: TasksStatsProps) {
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.status === 'completed').length,
    inProgress: tasks.filter(t => t.status === 'in-progress').length,
    todo: tasks.filter(t => t.status === 'todo').length,
    overdue: tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'completed').length,
    highPriority: tasks.filter(t => t.priority === 'high' || t.priority === 'urgent').length
  };

  const completionRate = stats.total > 0 ? (stats.completed / stats.total) * 100 : 0;

  const statCards = [
    {
      title: 'Total Tasks',
      value: stats.total,
      color: 'primary',
      icon: 'bi-check-square'
    },
    {
      title: 'Completed',
      value: stats.completed,
      color: 'success',
      icon: 'bi-check-circle'
    },
    {
      title: 'In Progress',
      value: stats.inProgress,
      color: 'info',
      icon: 'bi-arrow-clockwise'
    },
    {
      title: 'To Do',
      value: stats.todo,
      color: 'secondary',
      icon: 'bi-circle'
    },
    {
      title: 'Overdue',
      value: stats.overdue,
      color: 'danger',
      icon: 'bi-exclamation-triangle'
    },
    {
      title: 'High Priority',
      value: stats.highPriority,
      color: 'warning',
      icon: 'bi-flag'
    }
  ];

  return (
    <div className="tasks-stats mb-3">
      <div className="row g-2">
        {statCards.map((card, index) => (
          <div key={index} className="col-xl-2 col-md-4 col-sm-6">
            <div className="card stat-card h-100 hover-lift">
              <div className="card-body p-3">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div className={`stat-icon bg-${card.color}-subtle p-2`} style={{borderRadius: '6px'}}>
                    <i className={`${card.icon} text-${card.color}`}></i>
                  </div>
                  <div className="text-end">
                    <div className="h4 mb-0 text-body">{card.value}</div>
                    <div className="text-xs text-muted">{card.title}</div>
                  </div>
                </div>
                
                {card.title === 'Total Tasks' && stats.total > 0 && (
                  <div className="progress mt-2" style={{ height: '3px' }}>
                    <div 
                      className="progress-bar bg-success"
                      style={{ width: `${completionRate}%` }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress Summary */}
      {stats.total > 0 && (
        <div className="row mt-2">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body p-3">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h6 className="card-title mb-2 text-body">Overall Progress</h6>
                    <div className="progress" style={{ height: '8px' }}>
                      <div 
                        className="progress-bar bg-success" 
                        style={{ width: `${completionRate}%` }}
                        title={`${completionRate.toFixed(1)}% Complete`}
                      ></div>
                    </div>
                  </div>
                  <div className="col-md-4 text-end">
                    <div className="h4 mb-0 text-body">{completionRate.toFixed(1)}%</div>
                    <div className="text-xs text-muted">Completion Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
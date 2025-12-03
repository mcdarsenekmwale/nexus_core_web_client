'use client';

import { Project } from '../../types/Project';

interface ProjectsStatsProps {
  projects: Project[];
}

export default function ProjectsStats({ projects }: ProjectsStatsProps) {
  const stats = {
    total: projects.length,
    completed: projects.filter(p => p.status === 'completed').length,
    inProgress: projects.filter(p => p.status === 'in-progress').length,
    planning: projects.filter(p => p.status === 'planning').length,
    onHold: projects.filter(p => p.status === 'on-hold').length,
    overdue: projects.filter(p => p.endDate && new Date(p.endDate) < new Date() && p.status !== 'completed').length
  };

  const totalBudget = projects.reduce((sum, project) => sum + (project.budget || 0), 0);
  const totalSpent = projects.reduce((sum, project) => sum + (project.spent || 0), 0);
  const budgetUtilization = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  const totalTasks = projects.reduce((sum, project) => sum + (project.taskStats?.total || 0), 0);
  const completedTasks = projects.reduce((sum, project) => sum + (project.taskStats?.completed || 0), 0);
  const overallProgress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const statCards = [
    {
      title: 'Total Projects',
      value: stats.total,
      color: 'primary',
      icon: 'bi-folder'
    },
    {
      title: 'In Progress',
      value: stats.inProgress,
      color: 'info',
      icon: 'bi-arrow-clockwise'
    },
    {
      title: 'Completed',
      value: stats.completed,
      color: 'success',
      icon: 'bi-check-circle'
    },
    {
      title: 'On Hold',
      value: stats.onHold,
      color: 'warning',
      icon: 'bi-pause-circle'
    },
    {
      title: 'Overdue',
      value: stats.overdue,
      color: 'danger',
      icon: 'bi-exclamation-triangle'
    },
    {
      title: 'Planning',
      value: stats.planning,
      color: 'secondary',
      icon: 'bi-clipboard'
    }
  ];

  return (
    <div className="projects-stats mb-3">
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
                
                {card.title === 'Total Projects' && stats.total > 0 && (
                  <div className="progress mt-2" style={{ height: '3px' }}>
                    <div 
                      className="progress-bar bg-success"
                      style={{ width: `${overallProgress}%` }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Progress and Budget Summary */}
      {projects.length > 0 && (
        <div className="row mt-2">
          <div className="col-md-6">
            <div className="modern-card">
              <div className="card-body p-3">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h6 className="card-title mb-2 text-body">Overall Progress</h6>
                    <div className="progress" style={{ height: '8px' }}>
                      <div 
                        className="progress-bar bg-success" 
                        style={{ width: `${overallProgress}%` }}
                        title={`${overallProgress.toFixed(1)}% Complete`}
                      ></div>
                    </div>
                    <div className="d-flex justify-content-between mt-1">
                      <small className="text-muted text-xs">{completedTasks} of {totalTasks} tasks</small>
                      <small className="text-muted text-xs">{overallProgress.toFixed(1)}%</small>
                    </div>
                  </div>
                  <div className="col-md-4 text-end">
                    <div className="h4 mb-0 text-body">{overallProgress.toFixed(1)}%</div>
                    <div className="text-xs text-muted">Completion Rate</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="modern-card">
              <div className="card-body p-3">
                <div className="row align-items-center">
                  <div className="col-md-8">
                    <h6 className="card-title mb-2 text-body">Budget Utilization</h6>
                    <div className="progress" style={{ height: '8px' }}>
                      <div 
                        className="progress-bar bg-primary" 
                        style={{ width: `${budgetUtilization}%` }}
                        title={`${budgetUtilization.toFixed(1)}% Utilized`}
                      ></div>
                    </div>
                    <div className="d-flex justify-content-between mt-1">
                      <small className="text-muted text-xs">${totalSpent.toLocaleString()} of ${totalBudget.toLocaleString()}</small>
                      <small className="text-muted text-xs">{budgetUtilization.toFixed(1)}%</small>
                    </div>
                  </div>
                  <div className="col-md-4 text-end">
                    <div className="h4 mb-0 text-body">${totalSpent.toLocaleString()}</div>
                    <div className="text-xs text-muted">Total Spent</div>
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
'use client';

import { Project } from '../../types/Project';

export default function ProjectAnalytics({ project }: { project: Project }) {
  // Mock analytics data - in real app, this would come from API
  const analyticsData = {
    completionTrend: [20, 35, 45, 60, 75, 80, 85, 88, 90, 92, 94, 95, 96, 97, 98, 99, 100].slice(0, project.progress / 5),
    taskDistribution: {
      completed: project.taskStats?.completed || 0,
      inProgress: project.taskStats?.inProgress || 0,
      todo: project.taskStats?.todo || 0,
      overdue: Math.floor((project.taskStats?.todo || 0) * 0.2) // Mock overdue calculation
    },
    teamPerformance: [
      { name: 'You', completed: 12, total: 15, efficiency: 95 },
      { name: 'Sarah Chen', completed: 8, total: 10, efficiency: 92 },
      { name: 'Mike Rodriguez', completed: 6, total: 8, efficiency: 88 },
      { name: 'Alex Kim', completed: 4, total: 6, efficiency: 85 }
    ],
    budgetUsage: {
      allocated: project.budget || 50000,
      spent: project.spent || 28500,
      remaining: (project.budget || 50000) - (project.spent || 28500),
      utilization: project.budget ? ((project.spent || 0) / project.budget) * 100 : 57
    },
    timelineAdherence: 85, // Percentage
    riskLevel: 'Low' as 'Low' | 'Medium' | 'High'
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'success';
      case 'Medium': return 'warning';
      case 'High': return 'danger';
      default: return 'secondary';
    }
  };

  return (
    <div className="project-analytics">
      {/* Header */}
      <div className="row mb-3">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body py-3">
              <h5 className="card-title mb-0 text-body">Project Analytics</h5>
              <p className="text-muted mb-0 text-xs">Comprehensive insights and performance metrics</p>
            </div>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="row mb-3">
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-body mb-1">{project.progress}%</div>
              <div className="text-muted text-xs">Overall Progress</div>
              <div className="progress mt-2" style={{ height: '4px' }}>
                <div 
                  className="progress-bar bg-success"
                  style={{ width: `${project.progress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-primary mb-1">
                {analyticsData.taskDistribution.completed}
              </div>
              <div className="text-muted text-xs">Tasks Completed</div>
            </div>
          </div>
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-warning mb-1">
                {analyticsData.taskDistribution.overdue}
              </div>
              <div className="text-muted text-xs">Overdue Tasks</div>
            </div>
          </div>
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-info mb-1">{analyticsData.timelineAdherence}%</div>
              <div className="text-muted text-xs">Timeline Adherence</div>
            </div>
          </div>
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-success mb-1">
                {formatCurrency(analyticsData.budgetUsage.remaining)}
              </div>
              <div className="text-muted text-xs">Budget Remaining</div>
            </div>
          </div>
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className={`h4 text-${getRiskColor(analyticsData.riskLevel)} mb-1`}>
                {analyticsData.riskLevel}
              </div>
              <div className="text-muted text-xs">Risk Level</div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Analytics */}
      <div className="row mb-3">
        <div className="col-md-8">
          <div className="modern-card">
            <div className="card-body p-3">
              <h6 className="card-title mb-3 text-body">Progress Trend</h6>
              <div className="progress-bars">
                {analyticsData.completionTrend.map((progress, index) => (
                  <div key={index} className="d-flex align-items-center mb-2">
                    <div className="text-muted text-xs me-3" style={{ width: '40px' }}>
                      Week {index + 1}
                    </div>
                    <div className="flex-grow-1">
                      <div className="progress" style={{ height: '8px' }}>
                        <div 
                          className="progress-bar bg-success"
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-muted text-xs ms-3" style={{ width: '35px' }}>
                      {progress}%
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="modern-card h-100">
            <div className="card-body p-3">
              <h6 className="card-title mb-3 text-body">Task Distribution</h6>
              <div className="task-distribution">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="text-body text-xs">Completed</span>
                  <div className="d-flex align-items-center gap-2">
                    <div className="progress" style={{ width: '80px', height: '6px' }}>
                      <div 
                        className="progress-bar bg-success"
                        style={{ width: `${(analyticsData.taskDistribution.completed / (project.taskStats?.total || 1)) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-muted text-xs">{analyticsData.taskDistribution.completed}</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="text-body text-xs">In Progress</span>
                  <div className="d-flex align-items-center gap-2">
                    <div className="progress" style={{ width: '80px', height: '6px' }}>
                      <div 
                        className="progress-bar bg-primary"
                        style={{ width: `${(analyticsData.taskDistribution.inProgress / (project.taskStats?.total || 1)) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-muted text-xs">{analyticsData.taskDistribution.inProgress}</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <span className="text-body text-xs">To Do</span>
                  <div className="d-flex align-items-center gap-2">
                    <div className="progress" style={{ width: '80px', height: '6px' }}>
                      <div 
                        className="progress-bar bg-secondary"
                        style={{ width: `${(analyticsData.taskDistribution.todo / (project.taskStats?.total || 1)) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-muted text-xs">{analyticsData.taskDistribution.todo}</span>
                  </div>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <span className="text-body text-xs">Overdue</span>
                  <div className="d-flex align-items-center gap-2">
                    <div className="progress" style={{ width: '80px', height: '6px' }}>
                      <div 
                        className="progress-bar bg-danger"
                        style={{ width: `${(analyticsData.taskDistribution.overdue / (project.taskStats?.total || 1)) * 100}%` }}
                      ></div>
                    </div>
                    <span className="text-muted text-xs">{analyticsData.taskDistribution.overdue}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Budget and Team Performance */}
      <div className="row">
        <div className="col-md-6">
          <div className="modern-card">
            <div className="card-body p-3">
              <h6 className="card-title mb-3 text-body">Budget Utilization</h6>
              <div className="budget-analytics">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <div>
                    <div className="h4 text-body">{analyticsData.budgetUsage.utilization.toFixed(1)}%</div>
                    <div className="text-muted text-xs">Utilization Rate</div>
                  </div>
                  <div className="text-end">
                    <div className="text-body text-sm">{formatCurrency(analyticsData.budgetUsage.spent)}</div>
                    <div className="text-muted text-xs">of {formatCurrency(analyticsData.budgetUsage.allocated)}</div>
                  </div>
                </div>
                <div className="progress mb-2" style={{ height: '12px' }}>
                  <div 
                    className={`progress-bar bg-${analyticsData.budgetUsage.utilization > 90 ? 'danger' : analyticsData.budgetUsage.utilization > 75 ? 'warning' : 'success'}`}
                    style={{ width: `${analyticsData.budgetUsage.utilization}%` }}
                  ></div>
                </div>
                <div className="d-flex justify-content-between text-xs">
                  <span className="text-muted">Spent: {formatCurrency(analyticsData.budgetUsage.spent)}</span>
                  <span className="text-muted">Remaining: {formatCurrency(analyticsData.budgetUsage.remaining)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="modern-card">
            <div className="card-body p-3">
              <h6 className="card-title mb-3 text-body">Team Performance</h6>
              <div className="team-performance">
                {analyticsData.teamPerformance.map((member, index) => (
                  <div key={index} className="d-flex justify-content-between align-items-center mb-2">
                    <div className="d-flex align-items-center">
                      <div className="avatar-sm rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <span className="text-body text-xs">{member.name}</span>
                    </div>
                    <div className="d-flex align-items-center gap-3">
                      <div className="text-end">
                        <div className="text-body text-xs">{member.completed}/{member.total}</div>
                        <div className="text-muted text-xs">tasks</div>
                      </div>
                      <div className={`badge bg-${member.efficiency >= 90 ? 'success' : member.efficiency >= 80 ? 'warning' : 'danger'}-subtle text-${member.efficiency >= 90 ? 'success' : member.efficiency >= 80 ? 'warning' : 'danger'} text-xs`}>
                        {member.efficiency}%
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Risk Assessment */}
      <div className="row mt-3">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body p-3">
              <h6 className="card-title mb-3 text-body">Risk Assessment</h6>
              <div className="row">
                <div className="col-md-3">
                  <div className="text-center">
                    <div className={`risk-level bg-${getRiskColor(analyticsData.riskLevel)}-subtle text-${getRiskColor(analyticsData.riskLevel)} rounded p-3 mb-2`}>
                      <div className="h3 mb-1">{analyticsData.riskLevel}</div>
                      <div className="text-xs">Overall Risk</div>
                    </div>
                  </div>
                </div>
                <div className="col-md-9">
                  <div className="risk-factors">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="text-body text-xs">Budget Risk</span>
                      <div className="d-flex align-items-center gap-2">
                        <div className="progress" style={{ width: '100px', height: '6px' }}>
                          <div 
                            className="progress-bar bg-warning"
                            style={{ width: '25%' }}
                          ></div>
                        </div>
                        <span className="text-muted text-xs">Low</span>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="text-body text-xs">Timeline Risk</span>
                      <div className="d-flex align-items-center gap-2">
                        <div className="progress" style={{ width: '100px', height: '6px' }}>
                          <div 
                            className="progress-bar bg-success"
                            style={{ width: '15%' }}
                          ></div>
                        </div>
                        <span className="text-muted text-xs">Low</span>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="text-body text-xs">Resource Risk</span>
                      <div className="d-flex align-items-center gap-2">
                        <div className="progress" style={{ width: '100px', height: '6px' }}>
                          <div 
                            className="progress-bar bg-primary"
                            style={{ width: '30%' }}
                          ></div>
                        </div>
                        <span className="text-muted text-xs">Medium</span>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <span className="text-body text-xs">Technical Risk</span>
                      <div className="d-flex align-items-center gap-2">
                        <div className="progress" style={{ width: '100px', height: '6px' }}>
                          <div 
                            className="progress-bar bg-success"
                            style={{ width: '10%' }}
                          ></div>
                        </div>
                        <span className="text-muted text-xs">Low</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
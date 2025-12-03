'use client';

import { Asset } from '../../types/Asset';

interface AssetsStatsProps {
  assets: Asset[];
}

export default function AssetsStats({ assets }: AssetsStatsProps) {
  const stats = {
    total: assets.length,
    available: assets.filter(a => a.status === 'available').length,
    assigned: assets.filter(a => a.status === 'assigned').length,
    maintenance: assets.filter(a => a.status === 'maintenance').length,
    totalValue: assets.reduce((sum, asset) => sum + asset.currentValue, 0),
    maintenanceDue: assets.filter(a => 
      a.nextMaintenance && new Date(a.nextMaintenance) <= new Date()
    ).length,
    warrantyExpiring: assets.filter(a => 
      a.warrantyExpiry && 
      new Date(a.warrantyExpiry) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
    ).length
  };

  const statCards = [
    {
      title: 'Total Assets',
      value: stats.total,
      color: 'primary',
      icon: 'bi-laptop',
      trend: `${stats.assigned} assigned`
    },
    {
      title: 'Total Value',
      value: `$${stats.totalValue.toLocaleString()}`,
      color: 'success',
      icon: 'bi-currency-dollar',
      trend: 'Company assets'
    },
    {
      title: 'Available',
      value: stats.available,
      color: 'info',
      icon: 'bi-check-circle',
      trend: `${Math.round((stats.available / stats.total) * 100)}% available`
    },
    {
      title: 'Under Maintenance',
      value: stats.maintenance,
      color: 'warning',
      icon: 'bi-tools',
      trend: `${stats.maintenanceDue} due`
    },
    {
      title: 'Warranty Expiring',
      value: stats.warrantyExpiring,
      color: 'danger',
      icon: 'bi-exclamation-triangle',
      trend: 'Next 30 days'
    },
    {
      title: 'Assigned',
      value: stats.assigned,
      color: 'purple',
      icon: 'bi-person-check',
      trend: `${Math.round((stats.assigned / stats.total) * 100)}% utilization`
    }
  ];

  // Category distribution
  const categoryDistribution = assets.reduce((acc, asset) => {
    acc[asset.category] = (acc[asset.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="assets-stats mb-3">
      <div className="row g-2">
        {statCards.map((card, index) => (
          <div key={index} className="col-xl-2 col-md-4 col-sm-6">
            <div className="card stat-card h-100 hover-lift px-4">
              <div className="card-body p-3 px-0">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div className={`stat-icon bg-${card.color}-subtle p-2`} style={{borderRadius: '6px'}}>
                    <i className={`${card.icon} text-${card.color}`}></i>
                  </div>
                  {card.trend && (
                    <span className={`badge bg-${card.color}-subtle text-${card.color} small`}>
                      {card.trend}
                    </span>
                  )}
                </div>
                
                <div className="stat-content">
                  <h4 className="stat-value text-body mb-1" style={{fontSize: '1.25rem'}}>{card.value}</h4>
                  <div className="stat-title text-muted text-xs mb-2">{card.title}</div>
                </div>

                {card.title === 'Total Assets' && stats.total > 0 && (
                  <div className="progress mt-2" style={{ height: '3px' }}>
                    <div 
                      className="progress-bar bg-success"
                      style={{ width: `${(stats.assigned / stats.total) * 100}%` }}
                    ></div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Category Distribution */}
      {stats.total > 0 && (
        <div className="row mt-2">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body p-3">
                <h6 className="card-title mb-2 text-body">Asset Distribution by Category</h6>
                <div className="row">
                  {Object.entries(categoryDistribution).map(([category, count]) => (
                    <div key={category} className="col-md-2 col-sm-4 mb-2">
                      <div className="text-center">
                        <div className="h5 mb-1 text-body">{count}</div>
                        <div className="text-xs text-muted text-capitalize">{category}</div>
                        <div className="progress mt-1" style={{height: '4px'}}>
                          <div 
                            className="progress-bar bg-primary"
                            style={{ width: `${(count / stats.total) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
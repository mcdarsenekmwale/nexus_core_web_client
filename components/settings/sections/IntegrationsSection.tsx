'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '../../../lib/api-client';
import { AvailableIntegration, Integration } from '../../../types/Integration';
import { useCustomConfirmation } from '../../../lib/hooks/useConfirmation';



const availableIntegrations: AvailableIntegration[] = [
  {
    id: 'slack',
    name: 'Slack',
    description: 'Send notifications and manage tickets from Slack',
    icon: 'bi-slack',
    category: 'communication',
    isInstalled: true,
  },
  {
    id: 'github',
    name: 'GitHub',
    description: 'Link code repositories and track deployments',
    icon: 'bi-github',
    category: 'development',
    isInstalled: true,
  },
  {
    id: 'jira',
    name: 'Jira',
    description: 'Sync tickets and projects with Jira',
    icon: 'bi-jira',
    category: 'productivity',
    isInstalled: false,
  },
  {
    id: 'google-calendar',
    name: 'Google Calendar',
    description: 'Sync events and schedules',
    icon: 'bi-calendar',
    category: 'productivity',
    isInstalled: true,
  },
  {
    id: 'zapier',
    name: 'Zapier',
    description: 'Connect with 3000+ apps via automation',
    icon: 'bi-lightning',
    category: 'productivity',
    isInstalled: false,
  },
  {
    id: 'salesforce',
    name: 'Salesforce',
    description: 'Sync customer data and leads',
    icon: 'bi-cloud',
    category: 'analytics',
    isInstalled: false,
  },
  {
    id: 'notion',
    name: 'Notion',
    description: 'Sync documentation and wikis',
    icon: 'bi-notion',
    category: 'productivity',
    isInstalled: false,
  },
  {
    id: 'figma',
    name: 'Figma',
    description: 'Link design files and feedback',
    icon: 'bi-palette',
    category: 'development',
    isInstalled: true,
  },
];

const categoryLabels = {
  communication: 'Communication',
  productivity: 'Productivity',
  development: 'Development',
  analytics: 'Analytics',
};

export default function IntegrationsSection() {
  const [loading, setLoading] = useState(false);
  const [activeIntegrations, setActiveIntegrations] = useState<Integration[]>([
    {
      id: 'slack',
      name: 'Slack',
      description: 'Send notifications and manage tickets from Slack',
      icon: 'bi-slack',
      category: 'communication',
      status: 'connected',
      lastSynced: '2024-11-15T10:30:00Z',
      config: { channel: '#general', notifications: true },
    },
    {
      id: 'github',
      name: 'GitHub',
      description: 'Link code repositories and track deployments',
      icon: 'bi-github',
      category: 'development',
      status: 'connected',
      lastSynced: '2024-11-14T14:20:00Z',
      config: { repos: ['nexus-core/web', 'nexus-core/api'] },
    },
  ]);
  const [available, setAvailable] = useState<AvailableIntegration[]>(availableIntegrations);
  const [installing, setInstalling] = useState<string | null>(null);
  const [configuring, setConfiguring] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const {confirmCustom, CustomConfirmationDialog} = useCustomConfirmation();

  useEffect(() => {
    fetchIntegrations();
  }, []);

  const fetchIntegrations = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get('/settings/integrations');
      const data = response.data as any;
      setActiveIntegrations(data.active);
      setAvailable(data.available);
    } catch (error) {
      console.error('Failed to fetch integrations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInstall = async (integrationId: string) => {
    setInstalling(integrationId);
    try {
      await apiClient.post(`/settings/integrations/${integrationId}/install`);
      
      // Update available list
      setAvailable(prev =>
        prev.map(int =>
          int.id === integrationId ? { ...int, isInstalled: true } : int
        )
      );
      
      // Add to active integrations
      const integration = available.find(int => int.id === integrationId);
      if (integration) {
        setActiveIntegrations(prev => [
          ...prev,
          {
            id: integration.id,
            name: integration.name,
            description: integration.description,
            icon: integration.icon,
            category: integration.category,
            status: 'pending',
            lastSynced: null,
            config: {},
          },
        ]);
      }
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Integration installed successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to install integration:', error);
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'error', 
          message: 'Failed to install integration' 
        }
      });
      window.dispatchEvent(event);
    } finally {
      setInstalling(null);
    }
  };

  const handleUninstall = async (integrationId: string) => {
    const confirm = await confirmCustom('', 'Are you sure you want to uninstall this integration?', )
    if (!confirm) return;
    try {
      await apiClient.post(`/settings/integrations/${integrationId}/uninstall`);
      
      // Update lists
      setActiveIntegrations(prev => prev.filter(int => int.id !== integrationId));
      setAvailable(prev =>
        prev.map(int =>
          int.id === integrationId ? { ...int, isInstalled: false } : int
        )
      );
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Integration uninstalled successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to uninstall integration:', error);
    }
  };

  const handleConfigure = async (integrationId: string) => {
    setConfiguring(integrationId);
    // In real implementation, this would open a configuration modal
    setTimeout(() => setConfiguring(null), 1000);
  };

  const handleSync = async (integrationId: string) => {
    try {
      await apiClient.post(`/settings/integrations/${integrationId}/sync`);
      
      setActiveIntegrations(prev =>
        prev.map(int =>
          int.id === integrationId
            ? { ...int, lastSynced: new Date().toISOString() }
            : int
        )
      );
      
      const event = new CustomEvent('show-toast', {
        detail: { 
          type: 'success', 
          message: 'Integration synced successfully' 
        }
      });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to sync integration:', error);
    }
  };

  const filteredIntegrations = activeCategory === 'all'
    ? activeIntegrations
    : activeIntegrations.filter(int => int.category === activeCategory);

  const filteredAvailable = activeCategory === 'all'
    ? available
    : available.filter(int => int.category === activeCategory);

  if (loading) {
    return (
      <div className="settings-section">
        <div className="section-header py-3">
          <div className="d-flex align-items-center">
            <div className="section-icon">
              <i className="bi bi-puzzle"></i>
            </div>
            <div>
              <h3 className="section-title fs-6">Integrations</h3>
              <p className="section-subtitle text-xs">Connect with your favorite tools</p>
            </div>
          </div>
        </div>
        <div className="section-content text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="settings-section">
      <div className="section-header py-3">
        <div className="d-flex align-items-center">
          <div className="section-icon">
            <i className="bi bi-puzzle"></i>
          </div>
          <div>
            <h3 className="section-title fs-6">Integrations</h3>
            <p className="section-subtitle text-xs">Connect with your favorite tools</p>
          </div>
        </div>
      </div>

      <div className="section-content">
        {/* Category Filter */}
        <div className="mb-4">
          <div className="d-flex flex-wrap gap-2">
            <button
              className={`btn btn-sm ${activeCategory === 'all' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => setActiveCategory('all')}
            >
              All
            </button>
            {Object.entries(categoryLabels).map(([key, label]) => (
              <button
                key={key}
                className={`btn btn-sm ${activeCategory === key ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setActiveCategory(key)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Integrations */}
        <div className="mb-5">
          <h5 className="mb-3 fs-6">Active Integrations ({filteredIntegrations.length})</h5>
          {filteredIntegrations.length === 0 ? (
            <div className="text-center py-4">
              <i className="bi bi-plug text-muted fs-1 mb-3 d-block"></i>
              <p className="text-muted mb-0 text-sm">No active integrations in this category</p>
            </div>
          ) : (
            <div className="row">
              {filteredIntegrations.map((integration) => (
                <div key={integration.id} className="col-md-6 mb-3">
                  <div className="card border">
                    <div className="card-body">
                      <div className="d-flex align-items-start mb-3">
                        <div className="integration-icon me-3">
                          <i className={`bi ${integration.icon} fs-4`}></i>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start">
                            <div>
                              <h6 className="mb-1 fs-6">{integration.name}</h6>
                              <p className="text-muted text-xs mb-2">{integration.description}</p>
                            </div>
                            <span className={`badge ${getIntegrationStatusBadge(integration.status)} rounded-1`}>
                              {integration.status}
                            </span>
                          </div>
                          {integration.lastSynced && (
                            <div className="text-muted text-sm">
                              Last synced: {new Date(integration.lastSynced).toLocaleString()}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="d-flex gap-2">
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleConfigure(integration.id)}
                          disabled={configuring === integration.id}
                        >
                          {configuring === integration.id ? (
                            <span className="spinner-border spinner-border-sm" role="status"></span>
                          ) : (
                            'Configure'
                          )}
                        </button>
                        <button
                          className="btn btn-sm btn-outline-secondary"
                          onClick={() => handleSync(integration.id)}
                        >
                          <i className="bi bi-arrow-repeat me-1"></i>
                          Sync
                        </button>
                        <button
                          className="btn btn-sm btn-outline-danger ms-auto"
                          onClick={() => handleUninstall(integration.id)}
                        >
                          <i className="bi bi-trash me-1"></i>
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

          <CustomConfirmationDialog/>

        {/* Available Integrations */}
        <div>
          <h5 className="mb-3 fs-6">Available Integrations</h5>
          <div className="row">
            {filteredAvailable.map((integration) => (
              <div key={integration.id} className="col-md-4 mb-3">
                <div className="card border h-100">
                  <div className="card-body d-flex flex-column">
                    <div className="d-flex align-items-start mb-3">
                      <div className="integration-icon me-3">
                        <i className={`bi ${integration.icon} fs-4`}></i>
                      </div>
                      <div>
                        <h6 className="mb-1 fs-6">{integration.name}</h6>
                        <p className="text-muted text-xs mb-0">{integration.description}</p>
                      </div>
                    </div>
                    <div className="mt-auto">
                      {integration.isInstalled ? (
                        <span className="badge bg-success rounded-1">Installed</span>
                      ) : (
                        <button
                          className="btn btn-primary btn-sm w-100"
                          onClick={() => handleInstall(integration.id)}
                          disabled={installing === integration.id}
                        >
                          {installing === integration.id ? (
                            <>
                              <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                              Installing...
                            </>
                          ) : (
                            'Install'
                          )}
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* API Documentation */}
        <div className="mt-5 pt-4 border-top">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6 className="mb-1 fs-6">Build Custom Integration</h6>
              <p className="text-muted text-xs mb-0">
                Use our API to build custom integrations for your needs
              </p>
            </div>
            <div>
              <a href="/docs/api" className="btn btn-outline-primary me-2 btn-sm">
                API Documentation
              </a>
              <a href="/docs/webhooks" className="btn btn-outline-secondary btn-sm">
                Webhooks Guide
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function getIntegrationStatusBadge(status: string) {
  switch (status) {
    case 'connected': return 'bg-success';
    case 'disconnected': return 'bg-danger';
    case 'pending': return 'bg-warning text-dark';
    default: return 'bg-secondary';
  }
}
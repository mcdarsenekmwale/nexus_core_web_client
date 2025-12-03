'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import AssetsHeader from '../../../components/assets/AssetsHeader';
import AssetsStats from '../../../components/assets/AssetsStats';
import AssetsGrid from '../../../components/assets/AssetsGrid';
import AssetsTable from '../../../components/assets/AssetsTable';
import AssetFormModal from '../../../components/assets/AssetFormModal';
import MaintenanceModal from '../../../components/assets/MaintenanceModal';
import { Asset } from '../../../types/Asset';

export default function AssetInventoryPage() {
  const { user } = useUser();
  const [activeView, setActiveView] = useState<'grid' | 'table'>('grid');
  const [assets, setAssets] = useState<Asset[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAssetForm, setShowAssetForm] = useState(false);
  const [showMaintenanceModal, setShowMaintenanceModal] = useState(false);
  const [editingAsset, setEditingAsset] = useState<Asset | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [filters, setFilters] = useState({
    status: '',
    category: '',
    department: '',
    location: '',
    search: ''
  });

  /**
   * Fetch assets from API
   */
  const fetchAssets = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const queryParams = new URLSearchParams({
        userId: user.id,
        ...filters
      });

      const response = await fetch(`/api/assets?${queryParams}`);
      
      if (response.ok) {
        const data = await response.json();
        setAssets(data.assets || []);
      } else {
        throw new Error('Failed to fetch assets');
      }
    } catch (error) {
      console.error('Error fetching assets:', error);
      // Fallback mock data
      setAssets(getMockAssets(user.id));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get mock assets for demo
   */
  const getMockAssets = (userId: string): Asset[] => [
    {
      id: '1',
      name: 'MacBook Pro 16"',
      category: 'laptop',
      model: 'MacBook Pro 16" M1 Max',
      serialNumber: 'C02XYZ123456',
      brand: 'Apple',
      status: 'assigned',
      condition: 'excellent',
      purchaseDate: new Date('2023-01-15'),
      purchasePrice: 3499,
      currentValue: 2800,
      assignedTo: user?.id,
      assignedToName: 'You',
      assignedDate: new Date('2023-01-20'),
      location: 'New York Office',
      department: 'Engineering',
      warrantyExpiry: new Date('2025-01-15'),
      lastMaintenance: new Date('2024-01-10'),
      nextMaintenance: new Date('2024-07-10'),
      specifications: {
        processor: 'M1 Max',
        memory: '32GB',
        storage: '1TB SSD',
        display: '16.2" Liquid Retina XDR'
      },
      notes: 'Primary development machine',
      createdById: userId,
      createdAt: new Date('2023-01-15'),
      updatedAt: new Date('2024-01-10'),
      tags: ['development', 'primary'],
      warrantyEnd: new Date('2028-09-01')
    },
    {
      id: '2',
      name: 'Dell UltraSharp Monitor',
      category: 'monitor',
      model: 'U2720Q',
      serialNumber: 'CN-0XYZ123-12345-ABC',
      brand: 'Dell',
      status: 'available',
      condition: 'good',
      purchaseDate: new Date('2023-03-20'),
      purchasePrice: 699,
      currentValue: 550,
      location: 'New York Office',
      department: 'IT',
      warrantyExpiry: new Date('2025-03-20'),
      createdById: userId,
      createdAt: new Date('2023-03-20'),
      updatedAt: new Date('2023-03-20'),
      tags: ['4k', 'usb-c'],
      warrantyEnd: new Date('2028-09-01')
    },
    {
      id: '3',
      name: 'iPhone 15 Pro',
      category: 'mobile',
      model: 'iPhone 15 Pro',
      serialNumber: 'XYZ123456789',
      brand: 'Apple',
      status: 'assigned',
      condition: 'excellent',
      purchaseDate: new Date('2023-10-15'),
      purchasePrice: 1199,
      currentValue: 950,
      assignedTo: user?.id,
      assignedToName: 'You',
      assignedDate: new Date('2023-10-20'),
      location: 'New York Office',
      department: 'Engineering',
      warrantyExpiry: new Date('2024-10-15'),
      specifications: {
        storage: '256GB',
        color: 'Natural Titanium',
        connectivity: '5G'
      },
      createdById: userId,
      createdAt: new Date('2023-10-15'),
      updatedAt: new Date('2023-10-20'),
      tags: ['mobile', 'company-phone'],
      warrantyEnd: new Date('2028-09-01')
    },
    {
      id: '4',
      name: 'Ergonomic Chair',
      category: 'furniture',
      model: 'ErgoChair Pro',
      serialNumber: 'ECP-2023-789',
      brand: 'Autonomous',
      status: 'assigned',
      condition: 'good',
      purchaseDate: new Date('2023-02-10'),
      purchasePrice: 499,
      currentValue: 350,
      assignedTo: user?.id,
      assignedToName: 'You',
      assignedDate: new Date('2023-02-15'),
      location: 'New York Office',
      department: 'Engineering',
      createdById: userId,
      createdAt: new Date('2023-02-10'),
      updatedAt: new Date('2023-02-15'),
      tags: ['ergonomic', 'chair'],
      warrantyEnd: new Date('2028-09-01')
    },
    {
      id: '5',
      name: 'ThinkPad X1 Carbon',
      category: 'laptop',
      model: 'X1 Carbon Gen 10',
      serialNumber: 'TP-X1C-123456',
      brand: 'Lenovo',
      status: 'maintenance',
      condition: 'fair',
      purchaseDate: new Date('2022-08-15'),
      purchasePrice: 1899,
      currentValue: 1200,
      location: 'IT Department',
      department: 'IT',
      warrantyExpiry: new Date('2024-08-15'),
      lastMaintenance: new Date('2024-01-05'),
      nextMaintenance: new Date('2024-01-20'),
      notes: 'Screen replacement in progress',
      createdById: userId,
      createdAt: new Date('2022-08-15'),
      updatedAt: new Date('2024-01-05'),
      tags: ['windows', 'business'],
      warrantyEnd: new Date('2028-09-01')
    },
    {
      id: '6',
      name: 'iPad Pro 12.9"',
      category: 'tablet',
      model: 'iPad Pro 12.9" M2',
      serialNumber: 'F2XYZ123456',
      brand: 'Apple',
      status: 'available',
      condition: 'excellent',
      purchaseDate: new Date('2023-11-01'),
      purchasePrice: 1299,
      currentValue: 1100,
      location: 'New York Office',
      department: 'Design',
      warrantyExpiry: new Date('2024-11-01'),
      specifications: {
        storage: '256GB',
        connectivity: 'WiFi + Cellular',
        accessories: ['Apple Pencil', 'Magic Keyboard']
      },
      createdById: userId,
      createdAt: new Date('2023-11-01'),
      updatedAt: new Date('2023-11-01'),
      tags: ['design', 'tablet'],
      warrantyEnd: new Date('2028-09-01')
    }
  ];

  useEffect(() => {
    if (user?.id) {
      fetchAssets();
    }
  }, [user?.id, filters]);

  /**
   * Handle asset creation
   */
  const handleCreateAsset = async (assetData: any) => {
    try {
      const response = await fetch('/api/assets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...assetData,
          createdById: user?.id
        })
      });

      if (response.ok) {
        const newAsset = await response.json();
        setAssets(prev => [newAsset, ...prev]);
        setShowAssetForm(false);
        return true;
      } else {
        throw new Error('Failed to create asset');
      }
    } catch (error) {
      console.error('Error creating asset:', error);
      return false;
    }
  };

  /**
   * Handle asset update
   */
  const handleUpdateAsset = async (assetId: string, updates: any) => {
    try {
      const response = await fetch(`/api/assets/${assetId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        const updatedAsset = await response.json();
        setAssets(prev => prev.map(asset => 
          asset.id === assetId ? updatedAsset : asset
        ));
        setEditingAsset(null);
        setShowAssetForm(false);
        return true;
      } else {
        throw new Error('Failed to update asset');
      }
    } catch (error) {
      console.error('Error updating asset:', error);
      return false;
    }
  };

  /**
   * Handle asset deletion
   */
  const handleDeleteAsset = async (assetId: string) => {
    if (!confirm('Are you sure you want to delete this asset?')) return false;

    try {
      const response = await fetch(`/api/assets/${assetId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setAssets(prev => prev.filter(asset => asset.id !== assetId));
        return true;
      } else {
        throw new Error('Failed to delete asset');
      }
    } catch (error) {
      console.error('Error deleting asset:', error);
      return false;
    }
  };

  /**
   * Handle maintenance record creation
   */
  const handleCreateMaintenance = async (maintenanceData: any) => {
    try {
      const response = await fetch('/api/assets/maintenance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...maintenanceData,
          createdById: user?.id
        })
      });

      if (response.ok) {
        const newMaintenance = await response.json();
        
        // Update asset's maintenance dates
        if (selectedAsset) {
          await handleUpdateAsset(selectedAsset.id, {
            lastMaintenance: maintenanceData.performedDate,
            nextMaintenance: maintenanceData.nextMaintenance,
            condition: maintenanceData.condition || selectedAsset.condition
          });
        }
        
        setShowMaintenanceModal(false);
        setSelectedAsset(null);
        return true;
      } else {
        throw new Error('Failed to create maintenance record');
      }
    } catch (error) {
      console.error('Error creating maintenance record:', error);
      return false;
    }
  };

  /**
   * Handle asset assignment
   */
  const handleAssignAsset = async (assetId: string, assigneeId: string) => {
    await handleUpdateAsset(assetId, {
      assignedTo: assigneeId,
      assignedToName: 'You', // In real app, fetch from user service
      assignedDate: new Date().toISOString(),
      status: 'assigned'
    });
  };

  /**
   * Handle asset return
   */
  const handleReturnAsset = async (assetId: string) => {
    await handleUpdateAsset(assetId, {
      assignedTo: null,
      assignedToName: null,
      assignedDate: null,
      status: 'available'
    });
  };

  /**
   * Open asset form for editing
   */
  const handleEditAsset = (asset: Asset) => {
    setEditingAsset(asset);
    setShowAssetForm(true);
  };

  /**
   * Open maintenance modal
   */
  const handleMaintenance = (asset: Asset) => {
    setSelectedAsset(asset);
    setShowMaintenanceModal(true);
  };

  /**
   * Close modals
   */
  const handleCloseModals = () => {
    setShowAssetForm(false);
    setShowMaintenanceModal(false);
    setEditingAsset(null);
    setSelectedAsset(null);
  };

  if (loading && assets.length === 0) {
    return (
      <div className="nexus-core-app">
        <div className="min-h-screen bg-light">
          <div className="container-fluid py-3">
            <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
              <div className="text-center">
                <div className="spinner-border text-primary mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <div className="text-muted">Loading assets...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="nexus-core-app">
      <div className="min-h-screen bg-light">
        <div className="container-fluid py-3">
          {/* Page Header */}
          <AssetsHeader 
            assetCount={assets.length}
            totalValue={assets.reduce((sum, asset) => sum + asset.currentValue, 0)}
            activeView={activeView}
            onViewChange={setActiveView}
            onFilterChange={setFilters}
            onAddAsset={() => setShowAssetForm(true)}
          />

          {/* Assets Stats */}
          <AssetsStats assets={assets} />

          {/* Assets View */}
          {activeView === 'grid' ? (
            <AssetsGrid 
              assets={assets}
              onEditAsset={handleEditAsset}
              onDeleteAsset={handleDeleteAsset}
              onMaintenance={handleMaintenance}
              onAssignAsset={handleAssignAsset}
              onReturnAsset={handleReturnAsset}
            />
          ) : (
            <AssetsTable 
              assets={assets}
              onEditAsset={handleEditAsset}
              onDeleteAsset={handleDeleteAsset}
              onMaintenance={handleMaintenance}
              onAssignAsset={handleAssignAsset}
              onReturnAsset={handleReturnAsset}
            />
          )}

          {/* Asset Form Modal */}
          <AssetFormModal 
            show={showAssetForm}
            asset={editingAsset}
            onSubmit={editingAsset ? 
              (data) => handleUpdateAsset(editingAsset.id, data) : 
              handleCreateAsset
            }
            onClose={handleCloseModals}
          />

          {/* Maintenance Modal */}
          <MaintenanceModal 
            show={showMaintenanceModal}
            asset={selectedAsset}
            onSubmit={handleCreateMaintenance}
            onClose={handleCloseModals}
          />
        </div>
      </div>
    </div>
  );
}
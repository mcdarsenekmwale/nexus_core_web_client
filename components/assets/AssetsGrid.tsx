'use client';

import { Asset } from '../../types/Asset';
import AssetCard from './AssetCard';

interface AssetsGridProps {
  assets: Asset[];
  onEditAsset: (asset: Asset) => void;
  onDeleteAsset: (assetId: string) => void;
  onMaintenance: (asset: Asset) => void;
  onAssignAsset: (assetId: string, assigneeId: string) => void;
  onReturnAsset: (assetId: string) => void;
}

export default function AssetsGrid({ 
  assets, 
  onEditAsset, 
  onDeleteAsset, 
  onMaintenance,
  onAssignAsset,
  onReturnAsset
}: AssetsGridProps) {
  if (assets.length === 0) {
    return (
      <div className="assets-grid">
        <div className="modern-card">
          <div className="card-body text-center py-5">
            <i className="bi bi-inbox text-muted mb-3" style={{fontSize: '3rem'}}></i>
            <h5 className="text-body">No Assets Found</h5>
            <p className="text-muted text-xs mb-0">No assets match your current filters.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="assets-grid">
      <div className="row g-3">
        {assets.map((asset) => (
          <div key={asset.id} className="col-xl-4 col-lg-6 col-md-6">
            <AssetCard
              asset={asset}
              onEdit={onEditAsset}
              onDelete={onDeleteAsset}
              onMaintenance={onMaintenance}
              onAssign={onAssignAsset}
              onReturn={onReturnAsset}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
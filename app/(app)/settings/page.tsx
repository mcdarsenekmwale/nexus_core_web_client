import ProfileSection from "../../../components/settings/sections/ProfileSection";


export default function SettingsPage() {
  return (
    <div className="row">
      {/* Main Content Column - Scrollable */}
      <div className="col-xl-8">
        <div className="mb-4">
          <h1 className="h4 text-body mb-1">Settings</h1>
          <p className="text-muted text-xs">Manage your account and organization preferences</p>
        </div>

        <div className="settings-sections">
          <ProfileSection />
       
        </div>
      </div>

      {/* Sidebar Column - Static */}
      <div className="col-xl-4">
        <div className="sticky-element">
          {/* Quick Stats */}
          <div className="modern-card">
            <div className="card-header">
              <h6 className="mb-0">Settings Overview</h6>
            </div>
            <div className="card-body">
              <div className="mb-3">
                <div className="text-sm text-muted mb-1">Last Updated</div>
                <div className="fw-semibold">{new Date().toLocaleDateString()}</div>
              </div>
              <div className="mb-3">
                <div className="text-sm text-muted mb-1">Active Sessions</div>
                <div className="fw-semibold">3 devices</div>
              </div>
              <div>
                <div className="text-sm text-muted mb-1">Storage Used</div>
                <div className="fw-semibold">2.4 GB / 10 GB</div>
                <div className="progress mt-1" style={{ height: '4px' }}>
                  <div className="progress-bar" style={{ width: '24%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
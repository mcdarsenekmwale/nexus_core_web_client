'use client';

// Sub-components for better organization
const LoadingSkeleton = () => (
  <div className="container-fluid py-4">
    <div className="placeholder-glow">
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex justify-content-between">
            <div>
              <span className="placeholder col-3" style={{height: '28px'}}></span>
              <span className="placeholder col-5" style={{height: '20px'}}></span>
            </div>
            <span className="placeholder col-2" style={{height: '38px'}}></span>
          </div>
        </div>
      </div>
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="d-flex flex-column gap-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="card">
                <div className="card-body">
                  <div className="d-flex justify-content-between mb-3">
                    <span className="placeholder col-4" style={{height: '20px'}}></span>
                    <span className="placeholder col-2" style={{height: '24px'}}></span>
                  </div>
                  <div className="progress mb-2">
                    <div className="progress-bar placeholder" style={{width: '40%'}}></div>
                  </div>
                  <div className="d-flex justify-content-between">
                    <span className="placeholder col-3" style={{height: '16px'}}></span>
                    <span className="placeholder col-3" style={{height: '16px'}}></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-8">
          <div className="d-flex flex-column gap-4">
            <div className="card">
              <div className="card-header">
                <span className="placeholder col-3" style={{height: '24px'}}></span>
              </div>
              <div className="card-body">
                {[1, 2, 3].map(i => (
                  <div key={i} className="placeholder-glow mb-3">
                    <div className="d-flex justify-content-between">
                      <span className="placeholder col-2" style={{height: '20px'}}></span>
                      <span className="placeholder col-3" style={{height: '20px'}}></span>
                      <span className="placeholder col-1" style={{height: '20px'}}></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="card">
              <div className="card-header">
                <span className="placeholder col-3" style={{height: '24px'}}></span>
              </div>
              <div className="card-body">
                {[1, 2, 3].map(i => (
                  <div key={i} className="placeholder-glow mb-3">
                    <div className="d-flex justify-content-between">
                      <span className="placeholder col-4" style={{height: '20px'}}></span>
                      <span className="placeholder col-2" style={{height: '20px'}}></span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
  
export default LoadingSkeleton;
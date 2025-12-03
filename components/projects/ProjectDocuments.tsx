'use client';

import { useState } from 'react';
import { Project } from '../../types/Project';

interface ProjectDocument {
  id: string;
  name: string;
  type: 'document' | 'spreadsheet' | 'presentation' | 'image' | 'pdf' | 'other';
  size: string;
  uploadedBy: string;
  uploadedAt: Date;
  version: number;
  downloadUrl?: string;
}

export default function ProjectDocuments({ project }: { project: Project }) {
  const [documents, setDocuments] = useState<ProjectDocument[]>([
    {
      id: '1',
      name: 'Project Requirements Document',
      type: 'document',
      size: '2.4 MB',
      uploadedBy: 'You',
      uploadedAt: new Date('2024-01-15'),
      version: 2
    },
    {
      id: '2',
      name: 'Design Mockups',
      type: 'image',
      size: '5.7 MB',
      uploadedBy: 'Sarah Chen',
      uploadedAt: new Date('2024-01-20'),
      version: 1
    },
    {
      id: '3',
      name: 'Technical Architecture',
      type: 'pdf',
      size: '1.2 MB',
      uploadedBy: 'Mike Rodriguez',
      uploadedAt: new Date('2024-01-25'),
      version: 1
    },
    {
      id: '4',
      name: 'Project Timeline',
      type: 'spreadsheet',
      size: '0.8 MB',
      uploadedBy: 'You',
      uploadedAt: new Date('2024-01-18'),
      version: 3
    },
    {
      id: '5',
      name: 'Budget Analysis',
      type: 'spreadsheet',
      size: '1.1 MB',
      uploadedBy: 'You',
      uploadedAt: new Date('2024-01-22'),
      version: 2
    }
  ]);

  const [showUpload, setShowUpload] = useState(false);
  const [uploading, setUploading] = useState(false);

  const getFileTypeIcon = (type: ProjectDocument['type']) => {
    const icons = {
      document: 'bi-file-earmark-text',
      spreadsheet: 'bi-file-earmark-spreadsheet',
      presentation: 'bi-file-earmark-slides',
      image: 'bi-file-earmark-image',
      pdf: 'bi-file-earmark-pdf',
      other: 'bi-file-earmark'
    };
    return icons[type];
  };

  const getFileTypeColor = (type: ProjectDocument['type']) => {
    const colors = {
      document: 'primary',
      spreadsheet: 'success',
      presentation: 'warning',
      image: 'info',
      pdf: 'danger',
      other: 'secondary'
    };
    return colors[type];
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    
    // Simulate file upload
    setTimeout(() => {
      const newDocument: ProjectDocument = {
        id: Date.now().toString(),
        name: file.name,
        type: getFileTypeFromExtension(file.name),
        size: formatFileSize(file.size),
        uploadedBy: 'You',
        uploadedAt: new Date(),
        version: 1
      };

      setDocuments(prev => [newDocument, ...prev]);
      setUploading(false);
      setShowUpload(false);
      
      // Reset file input
      event.target.value = '';
    }, 1500);
  };

  const getFileTypeFromExtension = (filename: string): ProjectDocument['type'] => {
    const ext = filename.split('.').pop()?.toLowerCase();
    if (['doc', 'docx', 'txt'].includes(ext || '')) return 'document';
    if (['xls', 'xlsx', 'csv'].includes(ext || '')) return 'spreadsheet';
    if (['ppt', 'pptx'].includes(ext || '')) return 'presentation';
    if (['jpg', 'jpeg', 'png', 'gif', 'svg'].includes(ext || '')) return 'image';
    if (['pdf'].includes(ext || '')) return 'pdf';
    return 'other';
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handleDownload = (document: ProjectDocument) => {
    // Simulate download
    console.log('Downloading:', document.name);
  };

  const handleDelete = (documentId: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== documentId));
  };

  const documentStats = {
    total: documents.length,
    totalSize: documents.reduce((sum, doc) => {
      const size = parseFloat(doc.size);
      return sum + (doc.size.includes('MB') ? size * 1024 * 1024 : size * 1024);
    }, 0),
    byType: documents.reduce((acc, doc) => {
      acc[doc.type] = (acc[doc.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>)
  };

  return (
    <div className="project-documents">
      {/* Header */}
      <div className="row mb-3">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body py-3">
              <div className="row align-items-center">
                <div className="col-md-6">
                  <h5 className="card-title mb-0 text-body">Project Documents</h5>
                  <p className="text-muted mb-0 text-xs">Manage project files and documentation</p>
                </div>
                <div className="col-md-6 text-end">
                  <div className="d-flex gap-2 justify-content-end">
                    <input
                      type="file"
                      id="file-upload"
                      className="d-none"
                      onChange={handleFileUpload}
                      disabled={uploading}
                    />
                    <label
                      htmlFor="file-upload"
                      className="btn btn-primary btn-sm"
                    >
                      {uploading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-1" role="status"></span>
                          Uploading...
                        </>
                      ) : (
                        <>
                          <i className="bi bi-cloud-upload me-1"></i>
                          Upload File
                        </>
                      )}
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Document Stats */}
      <div className="row mb-3">
        <div className="col-xl-3 col-md-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-body mb-1">{documentStats.total}</div>
              <div className="text-muted text-xs">Total Files</div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-primary mb-1">
                {formatFileSize(documentStats.totalSize)}
              </div>
              <div className="text-muted text-xs">Total Size</div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-success mb-1">
                {documentStats.byType['document'] || 0}
              </div>
              <div className="text-muted text-xs">Documents</div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-info mb-1">
                {documentStats.byType['image'] || 0}
              </div>
              <div className="text-muted text-xs">Images</div>
            </div>
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="row">
        {documents.length === 0 ? (
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body text-center py-5">
                <i className="bi bi-folder text-muted mb-3" style={{fontSize: '2rem'}}></i>
                <h6 className="text-body mb-2">No Documents</h6>
                <p className="text-muted text-xs mb-3">Upload files to get started</p>
                <input
                  type="file"
                  id="file-upload-empty"
                  className="d-none"
                  onChange={handleFileUpload}
                />
                <label
                  htmlFor="file-upload-empty"
                  className="btn btn-primary btn-sm"
                >
                  <i className="bi bi-cloud-upload me-1"></i>
                  Upload First File
                </label>
              </div>
            </div>
          </div>
        ) : (
          documents.map((document: any) => (
            <div key={document.id} className="col-xl-4 col-lg-6 mb-3">
              <div className="modern-card h-100">
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="d-flex align-items-center">
                      <div className={`file-icon bg-${getFileTypeColor(document.type)}-subtle text-${getFileTypeColor(document.type)} rounded p-2 me-3`}>
                        <i className={`bi ${getFileTypeIcon(document.type)}`}></i>
                      </div>
                      <div>
                        <h6 className="text-body mb-1 text-sm">{document.name}</h6>
                        <span className={`badge bg-${getFileTypeColor(document.type)}-subtle text-${getFileTypeColor(document.type)} text-xs`}>
                          {document.type}
                        </span>
                      </div>
                    </div>
                    <div className="dropdown">
                      <button
                        className="btn btn-sm btn-link text-muted p-0"
                        type="button"
                        data-bs-toggle="dropdown"
                      >
                        <i className="bi bi-three-dots-vertical"></i>
                      </button>
                      <ul className="dropdown-menu dropdown-menu-end">
                        <li>
                          <button 
                            className="dropdown-item text-xs"
                            onClick={() => handleDownload(document)}
                          >
                            <i className="bi bi-download me-2"></i>
                            Download
                          </button>
                        </li>
                        <li>
                          <button className="dropdown-item text-xs">
                            <i className="bi bi-share me-2"></i>
                            Share
                          </button>
                        </li>
                        <li>
                          <button className="dropdown-item text-xs">
                            <i className="bi bi-tag me-2"></i>
                            Rename
                          </button>
                        </li>
                        <li><hr className="dropdown-divider" /></li>
                        <li>
                          <button 
                            className="dropdown-item text-xs text-danger"
                            onClick={() => handleDelete(document.id)}
                          >
                            <i className="bi bi-trash me-2"></i>
                            Delete
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="mb-3">
                    <p className="text-muted text-xs mb-2">
                      {document.description || 'No description available'}
                    </p>
                  </div>

                  <div className="d-flex justify-content-between align-items-center text-xs">
                    <div>
                      <span className="text-muted">Size: </span>
                      <span className="text-body">{document.size}</span>
                    </div>
                    <div>
                      <span className="text-muted">v{document.version}</span>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mt-2 pt-2 border-top">
                    <span className="text-muted text-xs">
                      <i className="bi bi-person me-1"></i>
                      {document.uploadedBy}
                    </span>
                    <span className="text-muted text-xs">
                      {document.uploadedAt.toLocaleDateString()}
                    </span>
                  </div>

                  <div className="d-flex gap-2 mt-3">
                    <button
                      className="btn btn-outline-primary btn-sm flex-fill text-xs"
                      onClick={() => handleDownload(document)}
                    >
                      <i className="bi bi-download me-1"></i>
                      Download
                    </button>
                    <button
                      className="btn btn-outline-secondary btn-sm text-xs"
                      title="Preview"
                    >
                      <i className="bi bi-eye"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Recent Activity */}
      {documents.length > 0 && (
        <div className="row mt-3">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body p-3">
                <h6 className="card-title mb-3 text-body">Recent Activity</h6>
                <div className="activity-timeline">
                  {documents.slice(0, 5).map((document, index) => (
                    <div key={document.id} className={`activity-item d-flex align-items-center ${index < 4 ? 'mb-3' : ''}`}>
                      <div className={`activity-icon bg-${getFileTypeColor(document.type)}-subtle text-${getFileTypeColor(document.type)} rounded p-2 me-3`}>
                        <i className={`bi ${getFileTypeIcon(document.type)}`}></i>
                      </div>
                      <div className="flex-grow-1">
                        <div className="text-body text-sm">{document.uploadedBy} uploaded {document.name}</div>
                        <div className="text-muted text-xs">
                          {document.uploadedAt.toLocaleDateString()} • {document.size} • v{document.version}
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
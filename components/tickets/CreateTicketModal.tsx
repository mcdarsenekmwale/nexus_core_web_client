import { useState } from 'react';
import { useUser } from '@clerk/nextjs';

interface CreateTicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (ticketData: any) => Promise<void>;
  loading: boolean;
}

export default function CreateTicketModal({
  isOpen,
  onClose,
  onSubmit,
  loading
}: CreateTicketModalProps) {
  const { user } = useUser();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'technical',
    priority: 'medium',
    assignedDepartment: 'dept-it'
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const categories = [
    { value: 'technical', label: 'Technical', icon: '🔧' },
    { value: 'hr', label: 'HR', icon: '👥' },
    { value: 'facilities', label: 'Facilities', icon: '🏢' },
    { value: 'finance', label: 'Finance', icon: '💰' }
  ];

  const priorities = [
    { value: 'low', label: 'Low', color: 'success' },
    { value: 'medium', label: 'Medium', color: 'warning' },
    { value: 'high', label: 'High', color: 'danger' },
    { value: 'critical', label: 'Critical', color: 'danger' }
  ];

  const departments = [
    { value: 'dept-it', label: 'IT Department' },
    { value: 'dept-hr', label: 'Human Resources' },
    { value: 'dept-facilities', label: 'Facilities Management' },
    { value: 'dept-finance', label: 'Finance Department' }
  ];

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    } else if (formData.title.length > 255) {
      newErrors.title = 'Title must be less than 255 characters';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (formData.description.length > 5000) {
      newErrors.description = 'Description must be less than 5000 characters';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      await onSubmit({
        ...formData,
        createdBy: user?.id
      });
      
      // Reset form on successful submission
      setFormData({
        title: '',
        description: '',
        category: 'technical',
        priority: 'medium',
        assignedDepartment: 'it'
      });
      setErrors({});
    } catch (error) {
      // Error handling is done in the parent component
    }
  };

  const handleClose = () => {
    setFormData({
      title: '',
      description: '',
      category: 'technical',
      priority: 'medium',
      assignedDepartment: 'it'
    });
    setErrors({});
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog modal-lg modal-dialog-centered my-3">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">
              <i className="bi bi-receipt text-primary me-2"></i>
              Create New Ticket
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={handleClose}
              disabled={loading}
            ></button>
          </div>
          
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row g-4">
                {/* Ticket Title */}
                <div className="col-12">
                  <label htmlFor="title" className="form-label text-muted text-xs text-uppercase fw-lightbold">
                    Ticket Title <span className="text-danger">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-control rounded-1 text-sm ${errors.title ? 'is-invalid' : ''}`}
                    id="title"
                    placeholder="Brief description of the issue..."
                    value={formData.title}
                    onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                    disabled={loading}
                  />
                  {errors.title && (
                    <div className="invalid-feedback">{errors.title}</div>
                  )}
                </div>

                {/* Category Selection */}
                <div className="col-12 col-md-6">
                  <label className="form-label text-muted text-xs text-uppercase fw-lightbold">
                    Category <span className="text-danger">*</span>
                  </label>
                  <div className="row g-2">
                    {categories.map((category) => (
                      <div key={category.value} className="col-6">
                        <input
                          type="radio"
                          className="btn-check rounded-1 text-sm btn btn-sm"
                          name="category"
                          id={`category-${category.value}`}
                          value={category.value}
                          checked={formData.category === category.value}
                          onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                          disabled={loading}
                        />
                        <label
                          className={`btn btn-outline-primary w-100 ${formData.category === category.value ? 'active' : ''}`}
                          htmlFor={`category-${category.value}`}
                        >
                          <span className="me-2">{category.icon}</span>
                          {category.label}
                        </label>
                      </div>
                    ))}
                  </div>
                  {errors.category && (
                    <div className="text-danger small mt-1">{errors.category}</div>
                  )}
                </div>

                {/* Priority Selection */}
                <div className="col-12 col-md-6">
                  <label className="form-label text-muted text-xs text-uppercase fw-lightbold">Priority</label>
                  <select
                    className="form-select  rounded-1 text-sm "
                    value={formData.priority}
                    onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value }))}
                    disabled={loading}
                  >
                    {priorities.map((priority) => (
                      <option key={priority.value} value={priority.value}>
                        {priority.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Department Assignment */}
                <div className="col-12">
                  <label htmlFor="department " className='form-label text-muted text-xs text-uppercase fw-lightbold'>
                    Assign to Department
                  </label>
                  <select
                    className="form-select rounded-1 text-sm "
                    id="department"
                    value={formData.assignedDepartment}
                    onChange={(e) => setFormData(prev => ({ ...prev, assignedDepartment: e.target.value }))}
                    disabled={loading}
                  >
                    {departments.map((dept) => (
                      <option key={dept.value} value={dept.value}>
                        {dept.label}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Description */}
                <div className="col-12">
                  <label htmlFor="description" className="form-label text-muted text-xs text-uppercase fw-lightbold">
                    Description <span className="text-danger">*</span>
                  </label>
                  <textarea
                    className={`form-control rounded-1 text-sm  ${errors.description ? 'is-invalid' : ''}`}
                    id="description"
                    rows={5}
                    placeholder="Please provide detailed information about the issue..."
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    disabled={loading}
                  />
                  {errors.description && (
                    <div className="invalid-feedback">{errors.description}</div>
                  )}
                  <div className="form-text">
                    Be specific about the problem, steps to reproduce, and any error messages.
                  </div>
                </div>

                {/* File Attachment (Optional) */}
                <div className="col-12">
                  <label htmlFor="attachment" className="form-label text-muted text-xs text-uppercase fw-lightbold">
                    Attachments (Optional)
                  </label>
                  <input
                    type="file"
                    className="form-control"
                    id="attachment"
                    multiple
                    disabled={loading}
                  />
                  <div className="form-text">
                    You can attach screenshots, documents, or log files. Max file size: 10MB
                  </div>
                </div>
              </div>
            </div>
            
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={handleClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary btn-sm rounded-1"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Creating...
                  </>
                ) : (
                  <>
                    <i className="bi bi-plus-circle me-2"></i>
                    Create Ticket
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
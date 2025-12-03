import { useState, useEffect } from 'react';
import { Form, Button, Alert } from 'react-bootstrap';
import { Department } from '../../../types/Department';

interface GeneralSettingsProps {
  department: Department | null;
  onSave: (settings: any) => Promise<void>;
}

export default function GeneralSettings({ department, onSave }: GeneralSettingsProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    headId: '',
    isActive: true,
    email: '',
    phone: '',
    location: ''
  });
  const [loading, setLoading] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Initialize form with department data
  useEffect(() => {
    if (department) {
      setFormData({
        name: department.name || '',
        description: department.description || '',
        headId: department.headId || '',
        isActive: true,
        email: '',
        phone: '',
        location: ''
      });
    }
  }, [department]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSaveStatus('idle');

    try {
      await onSave({
        ...formData,
        departmentId: department?.id
      });
      setSaveStatus('success');
      
      // Clear success message after 3 seconds
      setTimeout(() => setSaveStatus('idle'), 3000);
    } catch (error) {
      setSaveStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  if (!department) {
    return (
      <div className="text-center py-4">
        <div className="text-muted">
          <i className="bi bi-building fs-1"></i>
          <p className="mt-2">Select a team to manage settings</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h5 className="mb-1">General Settings</h5>
          <p className="text-muted mb-0">Manage basic team information and configuration</p>
        </div>
      </div>

      {saveStatus === 'success' && (
        <Alert variant="success" className="d-flex align-items-center">
          <i className="bi bi-check-circle-fill me-2"></i>
          Settings saved successfully
        </Alert>
      )}

      {saveStatus === 'error' && (
        <Alert variant="danger" className="d-flex align-items-center">
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          Failed to save settings
        </Alert>
      )}

      <Form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-12">
            <Form.Label className="fw-semibold">Team Name</Form.Label>
            <Form.Control
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="Enter team name"
              required
            />
          </div>

          <div className="col-12">
            <Form.Label className="fw-semibold">Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={formData.description}
              onChange={(e) => handleChange('description', e.target.value)}
              placeholder="Describe the team's purpose and responsibilities"
            />
          </div>

          <div className="col-12">
            <Form.Label className="fw-semibold">Team Lead</Form.Label>
            <Form.Select
              value={formData.headId}
              onChange={(e) => handleChange('headId', e.target.value)}
              required
            >
              <option value="">Select team lead</option>
              <option value="user-1">John Doe (Engineering Manager)</option>
              <option value="user-2">Jane Smith (Team Lead)</option>
              <option value="user-3">Mike Johnson (Senior Developer)</option>
            </Form.Select>
          </div>

          <div className="col-md-6">
            <Form.Label className="fw-semibold">Contact Email</Form.Label>
            <Form.Control
              type="email"
              value={formData.email}
              onChange={(e) => handleChange('email', e.target.value)}
              placeholder="team@company.com"
            />
          </div>

          <div className="col-md-6">
            <Form.Label className="fw-semibold">Phone Number</Form.Label>
            <Form.Control
              type="tel"
              value={formData.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              placeholder="+1 (555) 123-4567"
            />
          </div>

          <div className="col-12">
            <Form.Label className="fw-semibold">Location</Form.Label>
            <Form.Control
              type="text"
              value={formData.location}
              onChange={(e) => handleChange('location', e.target.value)}
              placeholder="Office location or remote"
            />
          </div>

          <div className="col-12">
            <Form.Check
              type="switch"
              id="team-active"
              label="Team is active"
              checked={formData.isActive}
              onChange={(e) => handleChange('isActive', e.target.checked)}
              className="mt-2"
            />
            <Form.Text className="text-muted">
              Inactive teams won't be available for new assignments
            </Form.Text>
          </div>
        </div>

        <div className="border-top pt-4 mt-4">
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h6 className="mb-1 text-danger">Danger Zone</h6>
              <p className="text-muted small mb-0">
                Permanently delete this team and all its data
              </p>
            </div>
            <Button variant="outline-danger" size="sm">
              <i className="bi bi-trash me-2"></i>
              Delete Team
            </Button>
          </div>
        </div>

        <div className="d-flex gap-2 justify-content-end mt-4">
          <Button variant="outline-secondary" size="sm">
            Reset Changes
          </Button>
          <Button 
            type="submit" 
            variant="primary" 
            size="sm"
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Saving...
              </>
            ) : (
              <>
                <i className="bi bi-check-circle me-2"></i>
                Save Changes
              </>
            )}
          </Button>
        </div>
      </Form>
    </div>
  );
}
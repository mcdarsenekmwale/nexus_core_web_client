import { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';

interface AddDepartmentModalProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (teamData: any) => void;
}

export default function AddDepartmentModal({ show, onHide, onSubmit }: AddDepartmentModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    headId: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onSubmit(formData);
      setFormData({ name: '', description: '', headId: '' });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Modal show={show} onHide={onHide} centered className='rounded-1'>
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title>Create New Department</Modal.Title>
      </Modal.Header>
      
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <div className="row g-3">
            <div className="col-12">
              <Form.Label>Department Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter team name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                required
              />
            </div>
            
            <div className="col-12">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Describe the team's purpose"
                value={formData.description}
                onChange={(e) => handleChange('description', e.target.value)}
              />
            </div>
            
            <div className="col-12">
              <Form.Label>Department Lead</Form.Label>
              <Form.Select
                value={formData.headId}
                onChange={(e) => handleChange('headId', e.target.value)}
                required
              >
                <option value="">Select team lead</option>
                <option value="user-1">John Doe (Manager)</option>
                <option value="user-2">Jane Smith (Department Lead)</option>
              </Form.Select>
            </div>
          </div>
        </Modal.Body>
        
        <Modal.Footer className="border-0">
          <Button variant="outline-secondary" onClick={onHide}>
            Cancel
          </Button>
          <Button 
            type="submit" 
            variant="primary" 
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2" />
                Creating...
              </>
            ) : (
              <>
                <i className="bi bi-plus-circle me-2"></i>
                Create Department
              </>
            )}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
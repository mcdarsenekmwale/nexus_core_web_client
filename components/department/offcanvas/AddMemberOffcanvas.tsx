import { useState } from 'react';
import { Offcanvas, Button, Form } from 'react-bootstrap';
import { Department } from '../../../types/Department';

interface AddMemberOffcanvasProps {
  show: boolean;
  onHide: () => void;
  onSubmit: (memberData: any) => void;
  departments: Department[];
}

export default function AddMemberOffcanvas({ 
  show, 
  onHide, 
  onSubmit, 
  departments 
}: AddMemberOffcanvasProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    departmentId: '',
    role: 'employee',
    position: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onSubmit(formData);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        departmentId: '',
        role: 'employee',
        position: ''
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Offcanvas show={show} onHide={onHide} placement="end">
      <Offcanvas.Header closeButton className="border-0">
        <Offcanvas.Title>Add Team Member</Offcanvas.Title>
      </Offcanvas.Header>
      
      <Offcanvas.Body>
        <Form onSubmit={handleSubmit}>
          <div className="row g-3 text-xs text-uppercase text-muted2 fw-lightbold">
            <div className="col-12 ">
              <Form.Label>First Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter first name"
                value={formData.firstName}
                onChange={(e) => handleChange('firstName', e.target.value)}
                required
              />
            </div>
            
            <div className="col-12">
              <Form.Label>Last Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter last name"
                value={formData.lastName}
                onChange={(e) => handleChange('lastName', e.target.value)}
                required
              />
            </div>
            
            <div className="col-12">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                placeholder="Enter email address"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
              />
            </div>
            
            <div className="col-12">
              <Form.Label>Department</Form.Label>
              <Form.Select
                value={formData.departmentId}
                onChange={(e) => handleChange('departmentId', e.target.value)}
                required
              >
                <option value="">Select department</option>
                {departments.map(dept => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </Form.Select>
            </div>
            
            <div className="col-12">
              <Form.Label>Role</Form.Label>
              <Form.Select
                value={formData.role}
                onChange={(e) => handleChange('role', e.target.value)}
                required
              >
                <option value="employee">Employee</option>
                <option value="manager">Manager</option>
                <option value="team_lead">Team Lead</option>
                <option value="admin">Admin</option>
              </Form.Select>
            </div>
            
            <div className="col-12">
              <Form.Label>Position</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter job position"
                value={formData.position}
                onChange={(e) => handleChange('position', e.target.value)}
                required
              />
            </div>
          </div>
          
          <div className="mt-4">
            <Button 
              type="submit" 
              variant="primary" 
              className="w-100"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" />
                  Adding Member...
                </>
              ) : (
                <>
                  <i className="bi bi-person-add me-2"></i>
                  Add Team Member
                </>
              )}
            </Button>
          </div>
        </Form>
      </Offcanvas.Body>
    </Offcanvas>
  );
}
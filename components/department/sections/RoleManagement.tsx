import { useState, useEffect } from 'react';
import { Card, Form, Button, Table, Badge, Modal } from 'react-bootstrap';
import { Department } from '../../../types/Department';
import { Permission, Role } from '../../../types/Roles_Permissions';

interface RoleManagementProps{
    department: Department
}


export default function RoleManagement({ department }: RoleManagementProps) {
  const [roles, setRoles] = useState<Role[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [editingRole, setEditingRole] = useState<Role | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRolesAndPermissions();
  }, [department]);

  const fetchRolesAndPermissions = async () => {
    setLoading(true);
    try {
      // Simulate API calls
      setTimeout(() => {
        setPermissions([
          { id: 'read_team', name: 'Read Team Data', category: 'team', description: 'View team information and members' },
          { id: 'write_team', name: 'Edit Team Data', category: 'team', description: 'Modify team information' },
          { id: 'manage_members', name: 'Manage Members', category: 'team', description: 'Add/remove team members' },
          { id: 'manage_roles', name: 'Manage Roles', category: 'team', description: 'Create and modify roles' },
          { id: 'create_tickets', name: 'Create Tickets', category: 'tickets', description: 'Submit new support tickets' },
          { id: 'assign_tickets', name: 'Assign Tickets', category: 'tickets', description: 'Assign tickets to team members' },
          { id: 'resolve_tickets', name: 'Resolve Tickets', category: 'tickets', description: 'Mark tickets as resolved' },
          { id: 'view_analytics', name: 'View Analytics', category: 'analytics', description: 'Access team performance data' },
          { id: 'export_data', name: 'Export Data', category: 'analytics', description: 'Export team reports and data' }
        ]);

        setRoles([
          {
            id: 'manager',
            name: 'Manager',
            description: 'Full access to all team functions and settings',
            permissions: ['read_team', 'write_team', 'manage_members', 'manage_roles', 'create_tickets', 'assign_tickets', 'resolve_tickets', 'view_analytics', 'export_data'],
            memberCount: 2,
            isCustom: false
          },
          {
            id: 'team_lead',
            name: 'Team Lead',
            description: 'Can manage team members and workflows',
            permissions: ['read_team', 'write_team', 'manage_members', 'create_tickets', 'assign_tickets', 'resolve_tickets', 'view_analytics'],
            memberCount: 3,
            isCustom: false
          },
          {
            id: 'senior_member',
            name: 'Senior Member',
            description: 'Advanced permissions for experienced team members',
            permissions: ['read_team', 'create_tickets', 'assign_tickets', 'resolve_tickets', 'view_analytics'],
            memberCount: 5,
            isCustom: true
          },
          {
            id: 'member',
            name: 'Team Member',
            description: 'Standard permissions for regular team members',
            permissions: ['read_team', 'create_tickets', 'resolve_tickets'],
            memberCount: 15,
            isCustom: false
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Failed to fetch roles:', error);
      setLoading(false);
    }
  };

  const handleSaveRole = async (roleData: any) => {
    try {
      if (editingRole) {
        // Update existing role
        await fetch('/api/team/roles', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(roleData)
        });
        
        setRoles(prev => prev.map(role =>
          role.id === editingRole.id ? { ...role, ...roleData } : role
        ));
      } else {
        // Create new role
        const response = await fetch('/api/team/roles', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(roleData)
        });
        
        const newRole = await response.json();
        setRoles(prev => [...prev, newRole]);
      }
      
      setShowCreateModal(false);
      setEditingRole(null);
    } catch (error) {
      console.error('Failed to save role:', error);
    }
  };

  const handleDeleteRole = async (roleId: string) => {
    if (!confirm('Are you sure you want to delete this role? This action cannot be undone.')) return;
    
    try {
      await fetch(`/api/team/roles/${roleId}`, {
        method: 'DELETE'
      });
      
      setRoles(prev => prev.filter(role => role.id !== roleId));
    } catch (error) {
      console.error('Failed to delete role:', error);
    }
  };

  const getPermissionsByCategory = () => {
    const categories: { [key: string]: Permission[] } = {};
    
    permissions.forEach(permission => {
      if (!categories[permission.category]) {
        categories[permission.category] = [];
      }
      categories[permission.category].push(permission);
    });
    
    return categories;
  };

  if (!department) {
    return (
      <div className="text-center py-4">
        <div className="text-muted">
          <i className="bi bi-shield-check fs-1"></i>
          <p className="mt-2">Select a team to manage roles</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h5 className="mb-1">Role Management</h5>
          <p className="text-muted mb-0">
            Define and manage team roles and permissions
          </p>
        </div>
        <Button 
          variant="primary" 
          size="sm"
          onClick={() => setShowCreateModal(true)}
        >
          <i className="bi bi-plus-circle me-2"></i>
          Create Role
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <div className="text-muted mt-2">Loading roles...</div>
        </div>
      ) : (
        <>
          {/* Roles Grid */}
          <div className="row g-3 mb-4">
            {roles.map((role) => (
              <div key={role.id} className="col-lg-6">
                <Card className="h-100">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-3">
                      <div>
                        <h6 className="card-title mb-1">{role.name}</h6>
                        <p className="text-muted small mb-2">{role.description}</p>
                      </div>
                      <div className="d-flex gap-1">
                        {role.isCustom && (
                          <Badge bg="warning" className="me-1">Custom</Badge>
                        )}
                        <Badge bg="light" text="dark">
                          {role.memberCount} members
                        </Badge>
                      </div>
                    </div>

                    <div className="mb-3">
                      <small className="text-muted d-block mb-1">Key Permissions:</small>
                      <div className="d-flex flex-wrap gap-1">
                        {role.permissions.slice(0, 3).map(permId => {
                          const perm = permissions.find(p => p.id === permId);
                          return perm ? (
                            <Badge key={perm.id} bg="outline-primary" className="border">
                              {perm.name}
                            </Badge>
                          ) : null;
                        })}
                        {role.permissions.length > 3 && (
                          <Badge bg="light" text="dark">
                            +{role.permissions.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="d-flex gap-2">
                      <Button
                        variant="outline-primary"
                        size="sm"
                        onClick={() => setEditingRole(role)}
                      >
                        <i className="bi bi-pencil me-1"></i>
                        Edit
                      </Button>
                      {role.isCustom && (
                        <Button
                          variant="outline-danger"
                          size="sm"
                          onClick={() => handleDeleteRole(role.id)}
                        >
                          <i className="bi bi-trash me-1"></i>
                          Delete
                        </Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>

          {/* Permissions Overview */}
          <Card>
            <Card.Header>
              <h6 className="mb-0">Available Permissions</h6>
            </Card.Header>
            <Card.Body>
              {Object.entries(getPermissionsByCategory()).map(([category, categoryPermissions]) => (
                <div key={category} className="mb-4">
                  <h6 className="text-capitalize mb-3">{category} Permissions</h6>
                  <div className="row g-2">
                    {categoryPermissions.map(permission => (
                      <div key={permission.id} className="col-md-6">
                        <div className="d-flex align-items-center p-2 border rounded">
                          <Form.Check
                            type="checkbox"
                            id={`perm-${permission.id}`}
                            className="me-2"
                          />
                          <div>
                            <div className="fw-semibold small">{permission.name}</div>
                            <div className="text-muted extra-small">{permission.description}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </Card.Body>
          </Card>
        </>
      )}

      {/* Create/Edit Role Modal */}
      <RoleModal
        show={showCreateModal || !!editingRole}
        onHide={() => {
          setShowCreateModal(false);
          setEditingRole(null);
        }}
        onSave={handleSaveRole}
        role={editingRole}
        permissions={permissions}
      />
    </div>
  );
}

// Role Modal Component
interface RoleModalProps {
  show: boolean;
  onHide: () => void;
  onSave: (roleData: any) => void;
  role?: Role | null;
  permissions: Permission[];
}

function RoleModal({ show, onHide, onSave, role, permissions }: RoleModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: [] as string[]
  });

  useEffect(() => {
    if (role) {
      setFormData({
        name: role.name,
        description: role.description,
        permissions: role.permissions
      });
    } else {
      setFormData({
        name: '',
        description: '',
        permissions: []
      });
    }
  }, [role]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      id: role?.id
    });
  };

  const handlePermissionChange = (permissionId: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      permissions: checked
        ? [...prev.permissions, permissionId]
        : prev.permissions.filter(id => id !== permissionId)
    }));
  };

  const getPermissionsByCategory = () => {
    const categories: { [key: string]: Permission[] } = {};
    
    permissions.forEach(permission => {
      if (!categories[permission.category]) {
        categories[permission.category] = [];
      }
      categories[permission.category].push(permission);
    });
    
    return categories;
  };

  return (
    <Modal show={show} onHide={onHide} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          {role ? 'Edit Role' : 'Create New Role'}
        </Modal.Title>
      </Modal.Header>
      
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          <div className="row g-3">
            <div className="col-12">
              <Form.Label>Role Name</Form.Label>
              <Form.Control
                type="text"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Enter role name"
                required
              />
            </div>
            
            <div className="col-12">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe this role's purpose"
              />
            </div>
            
            <div className="col-12">
              <Form.Label>Permissions</Form.Label>
              <div className="border rounded p-3" style={{ maxHeight: '300px', overflowY: 'auto' }}>
                {Object.entries(getPermissionsByCategory()).map(([category, categoryPermissions]) => (
                  <div key={category} className="mb-3">
                    <h6 className="text-capitalize mb-2">{category} Permissions</h6>
                    {categoryPermissions.map(permission => (
                      <Form.Check
                        key={permission.id}
                        type="checkbox"
                        id={`modal-perm-${permission.id}`}
                        label={
                          <div>
                            <div className="fw-semibold">{permission.name}</div>
                            <div className="text-muted small">{permission.description}</div>
                          </div>
                        }
                        checked={formData.permissions.includes(permission.id)}
                        onChange={(e) => handlePermissionChange(permission.id, e.target.checked)}
                        className="mb-2"
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal.Body>
        
        <Modal.Footer>
          <Button variant="outline-secondary" onClick={onHide}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {role ? 'Update Role' : 'Create Role'}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
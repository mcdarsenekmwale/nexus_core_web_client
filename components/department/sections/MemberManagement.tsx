import { useState, useEffect } from 'react';
import { Form, Button, Table, Badge, Dropdown } from 'react-bootstrap';
import { Department } from '../../../types/Department';
import { User } from '../../../types/User';

interface MemberManagementProps {
  department: Department | null;
}

interface TeamMember extends User {
  position: string;
  joinDate: string;
  status: 'active' | 'inactive' | 'on_leave';
  lastActive?: string;
}

export default function MemberManagement({ department }: MemberManagementProps) {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  useEffect(() => {
    fetchMembers();
  }, [department]);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      // Simulate API call
      setTimeout(() => {
        setMembers([
          {
            id: '1',
            email: 'john.doe@company.com',
            firstName: 'John',
            lastName: 'Doe',
            role: 'manager',
            departmentId: department?.id || '',
            managerId: '',
            position: 'Engineering Manager',
            joinDate: '2023-01-15',
            status: 'active',
            lastActive: new Date().toISOString(),
            createdAt: new Date('2023-01-15'),
            updatedAt: new Date()
          },
          {
            id: '2',
            email: 'jane.smith@company.com',
            firstName: 'Jane',
            lastName: 'Smith',
            role: 'team_lead',
            departmentId: department?.id || '',
            managerId: '1',
            position: 'Senior Frontend Developer',
            joinDate: '2023-03-20',
            status: 'active',
            lastActive: new Date().toISOString(),
            createdAt: new Date('2023-03-20'),
            updatedAt: new Date()
          },
          {
            id: '3',
            email: 'mike.johnson@company.com',
            firstName: 'Mike',
            lastName: 'Johnson',
            role: 'employee',
            departmentId: department?.id || '',
            managerId: '1',
            position: 'Backend Developer',
            joinDate: '2023-06-10',
            status: 'on_leave',
            lastActive: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
            createdAt: new Date('2023-06-10'),
            updatedAt: new Date()
          }
        ]);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Failed to fetch members:', error);
      setLoading(false);
    }
  };

  const filteredMembers = members.filter(member => {
    const matchesSearch = 
      member.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.position.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === 'all' || member.role === roleFilter;
    
    return matchesSearch && matchesRole;
  });

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'active': return 'success';
      case 'inactive': return 'secondary';
      case 'on_leave': return 'warning';
      default: return 'secondary';
    }
  };

  const getRoleBadge = (role: string) => {
    const roleConfig = {
      manager: { label: 'Manager', variant: 'primary' },
      team_lead: { label: 'Team Lead', variant: 'info' },
      employee: { label: 'Employee', variant: 'secondary' },
      admin: { label: 'Admin', variant: 'danger' }
    };
    
    const config = roleConfig[role as keyof typeof roleConfig] || { label: role, variant: 'secondary' };
    return <Badge bg={config.variant}>{config.label}</Badge>;
  };

  const handleRoleChange = async (memberId: string, newRole: string) => {
    try {
      // Update role via API
      await fetch('/api/team/members/role', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ memberId, role: newRole })
      });
      
      // Update local state
      setMembers(prev => prev.map((member: any) =>
        member.id === memberId ? { ...member, role: newRole } : member
      ));
    } catch (error) {
      console.error('Failed to update role:', error);
    }
  };

  const handleRemoveMember = async (memberId: string) => {
    if (!confirm('Are you sure you want to remove this member from the team?')) return;
    
    try {
      await fetch(`/api/team/members/${memberId}`, {
        method: 'DELETE'
      });
      
      setMembers(prev => prev.filter(member => member.id !== memberId));
    } catch (error) {
      console.error('Failed to remove member:', error);
    }
  };

  if (!department) {
    return (
      <div className="text-center py-4">
        <div className="text-muted">
          <i className="bi bi-people fs-1"></i>
          <p className="mt-2">Select a team to manage members</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h5 className="mb-1">Member Management</h5>
          <p className="text-muted mb-0">
            Manage team members and their roles ({members.length} members)
          </p>
        </div>
        <Button variant="primary" size="sm">
          <i className="bi bi-person-add me-2"></i>
          Add Member
        </Button>
      </div>

      {/* Filters */}
      <div className="row g-3 mb-4">
        <div className="col-md-8">
          <Form.Control
            type="text"
            placeholder="Search members by name, email, or position..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <Form.Select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="all">All Roles</option>
            <option value="manager">Manager</option>
            <option value="team_lead">Team Lead</option>
            <option value="employee">Employee</option>
          </Form.Select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-4">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <div className="text-muted mt-2">Loading members...</div>
        </div>
      ) : (
        <>
          {/* Members Table */}
          <div className="table-responsive">
            <Table hover>
              <thead>
                <tr>
                  <th>Member</th>
                  <th>Position</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Join Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <tr key={member.id}>
                    <td>
                      <div className="d-flex align-items-center">
                        <div className="avatar-sm bg-primary rounded-circle d-flex align-items-center justify-content-center me-3">
                          <span className="text-white fw-bold">
                            {member.firstName[0]}{member.lastName[0]}
                          </span>
                        </div>
                        <div>
                          <div className="fw-semibold">
                            {member.firstName} {member.lastName}
                          </div>
                          <small className="text-muted">{member.email}</small>
                        </div>
                      </div>
                    </td>
                    <td>{member.position}</td>
                    <td>
                      <Dropdown>
                        <Dropdown.Toggle 
                          variant="outline-secondary" 
                          size="sm"
                          className="border-0 p-0"
                        >
                          {getRoleBadge(member.role)}
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item onClick={() => handleRoleChange(member.id, 'manager')}>
                            Manager
                          </Dropdown.Item>
                          <Dropdown.Item onClick={() => handleRoleChange(member.id, 'team_lead')}>
                            Team Lead
                          </Dropdown.Item>
                          <Dropdown.Item onClick={() => handleRoleChange(member.id, 'employee')}>
                            Employee
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                    <td>
                      <Badge bg={getStatusVariant(member.status)}>
                        {member.status.replace('_', ' ')}
                      </Badge>
                    </td>
                    <td>
                      <small>
                        {new Date(member.joinDate).toLocaleDateString()}
                      </small>
                    </td>
                    <td>
                      <Dropdown>
                        <Dropdown.Toggle 
                          variant="outline-secondary" 
                          size="sm"
                          className="border-0"
                        >
                          <i className="bi bi-three-dots"></i>
                        </Dropdown.Toggle>
                        <Dropdown.Menu>
                          <Dropdown.Item>
                            <i className="bi bi-eye me-2"></i>
                            View Profile
                          </Dropdown.Item>
                          <Dropdown.Item>
                            <i className="bi bi-pencil me-2"></i>
                            Edit Details
                          </Dropdown.Item>
                          <Dropdown.Divider />
                          <Dropdown.Item 
                            className="text-danger"
                            onClick={() => handleRemoveMember(member.id)}
                          >
                            <i className="bi bi-person-dash me-2"></i>
                            Remove from Team
                          </Dropdown.Item>
                        </Dropdown.Menu>
                      </Dropdown>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </div>

          {filteredMembers.length === 0 && (
            <div className="text-center py-5">
              <div className="text-muted">
                <i className="bi bi-search fs-1"></i>
                <p className="mt-2">No members found matching your criteria</p>
              </div>
            </div>
          )}

          {/* Bulk Actions */}
          <div className="d-flex justify-content-between align-items-center mt-4 pt-3 border-top">
            <div className="text-muted small">
              Showing {filteredMembers.length} of {members.length} members
            </div>
            <div className="d-flex gap-2">
              <Button variant="outline-primary" size="sm">
                <i className="bi bi-download me-2"></i>
                Export List
              </Button>
              <Button variant="outline-secondary" size="sm">
                <i className="bi bi-envelope me-2"></i>
                Email All
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
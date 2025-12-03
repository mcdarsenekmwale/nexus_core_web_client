'use client';

import { useState } from 'react';
import { Project, TeamMember } from '../../types/Project';

interface ProjectTeamProps {
  project: Project;
  onAddMember: (member: TeamMember) => void;
  onRemoveMember: (memberId: string) => void;
  editing?: boolean;
}

export default function ProjectTeam({ project, onAddMember, onRemoveMember, editing = false }: ProjectTeamProps) {
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState({
    name: '',
    role: 'Team Member',
    email: ''
  });

  const availableRoles = [
    'Project Manager',
    'Team Lead',
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'UI/UX Designer',
    'QA Engineer',
    'DevOps Engineer',
    'Product Owner',
    'Scrum Master',
    'Business Analyst',
    'Data Analyst',
    'Marketing Specialist',
    'Content Writer',
    'Other'
  ];

  const handleAddMember = () => {
    if (!newMember.name.trim()) return;

    const member: TeamMember = {
      id: Date.now().toString(),
      name: newMember.name.trim(),
      role: newMember.role,
      email: newMember.email.trim() || undefined
    };

    onAddMember(member);
    setNewMember({ name: '', role: 'Team Member', email: '' });
    setShowAddMember(false);
  };

  const getRoleColor = (role: string) => {
    const roleColors: { [key: string]: string } = {
      'Project Manager': 'primary',
      'Team Lead': 'info',
      'Frontend Developer': 'success',
      'Backend Developer': 'warning',
      'Full Stack Developer': 'danger',
      'UI/UX Designer': 'purple',
      'QA Engineer': 'secondary'
    };
    return roleColors[role] || 'light';
  };

  const calculateWorkload = (member: TeamMember) => {
    // Mock workload calculation - in real app, this would come from API
    const workloads: { [key: string]: number } = {
      'Project Manager': 5,
      'Team Lead': 8,
      'Frontend Developer': 6,
      'Backend Developer': 7,
      'Full Stack Developer': 9,
      'UI/UX Designer': 4,
      'QA Engineer': 5,
      'DevOps Engineer': 6,
      'Product Owner': 3,
      'Scrum Master': 4,
      'Business Analyst': 5,
      'Data Analyst': 6,
      'Marketing Specialist': 4,
      'Content Writer': 3,
      'Team Member': 5,
      'Other': 5
    };
    return workloads[member.role] || 5;
  };

  return (
    <div className="project-team">
      {/* Header */}
      <div className="row mb-3">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body py-3">
              <div className="row align-items-center">
                <div className="col-md-6">
                  <h5 className="card-title mb-0 text-body">Team Members</h5>
                  <p className="text-muted mb-0 text-xs">Manage project team and assignments</p>
                </div>
                <div className="col-md-6 text-end">
                  {editing && (
                    <button
                      className="btn btn-primary btn-sm"
                      onClick={() => setShowAddMember(true)}
                    >
                      <i className="bi bi-plus-circle me-1"></i>
                      Add Member
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Member Modal */}
      {showAddMember && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
          <div className="modal-dialog modal-sm">
            <div className="modal-content">
              <div className="modal-header">
                <h6 className="modal-title text-body">Add Team Member</h6>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowAddMember(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label text-xs text-muted">Name *</label>
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    value={newMember.name}
                    onChange={(e) => setNewMember(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter member name"
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label text-xs text-muted">Role</label>
                  <select
                    className="form-select form-select-sm"
                    value={newMember.role}
                    onChange={(e) => setNewMember(prev => ({ ...prev, role: e.target.value }))}
                  >
                    {availableRoles.map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))}
                  </select>
                </div>
                <div className="mb-3">
                  <label className="form-label text-xs text-muted">Email</label>
                  <input
                    type="email"
                    className="form-control form-control-sm"
                    value={newMember.email}
                    onChange={(e) => setNewMember(prev => ({ ...prev, email: e.target.value }))}
                    placeholder="Enter email address"
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setShowAddMember(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleAddMember}
                  disabled={!newMember.name.trim()}
                >
                  Add Member
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Team Stats */}
      <div className="row mb-3">
        <div className="col-xl-3 col-md-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-body mb-1">{project.teamMembers.length}</div>
              <div className="text-muted text-xs">Total Members</div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-primary mb-1">
                {project.teamMembers.filter(m => m.role.includes('Developer')).length}
              </div>
              <div className="text-muted text-xs">Developers</div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-info mb-1">
                {project.teamMembers.filter(m => m.role.includes('Design')).length}
              </div>
              <div className="text-muted text-xs">Designers</div>
            </div>
          </div>
        </div>
        <div className="col-xl-3 col-md-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-success mb-1">
                {Math.round(project.teamMembers.reduce((sum, member) => sum + calculateWorkload(member), 0) / project.teamMembers.length) || 0}/10
              </div>
              <div className="text-muted text-xs">Avg Workload</div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Members Grid */}
      <div className="row">
        {project.teamMembers.length === 0 ? (
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body text-center py-5">
                <i className="bi bi-people text-muted mb-3" style={{fontSize: '2rem'}}></i>
                <h6 className="text-body mb-2">No Team Members</h6>
                <p className="text-muted text-xs mb-3">Add team members to get started</p>
                {editing && (
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => setShowAddMember(true)}
                  >
                    <i className="bi bi-plus-circle me-1"></i>
                    Add First Member
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          project.teamMembers.map((member) => (
            <div key={member.id} className="col-xl-4 col-lg-6 mb-3">
              <div className="modern-card h-100">
                <div className="card-body p-3">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div className="d-flex align-items-center">
                      <div className="avatar-lg rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3">
                        {member.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h6 className="text-body mb-1">{member.name}</h6>
                        <span className={`badge bg-${getRoleColor(member.role)}-subtle text-${getRoleColor(member.role)} text-xs`}>
                          {member.role}
                        </span>
                      </div>
                    </div>
                    {editing && (
                      <button
                        className="btn btn-sm btn-link text-danger p-0"
                        onClick={() => onRemoveMember(member.id)}
                        title="Remove member"
                      >
                        <i className="bi bi-x-circle"></i>
                      </button>
                    )}
                  </div>

                  {member.email && (
                    <div className="mb-2">
                      <i className="bi bi-envelope text-muted me-2"></i>
                      <span className="text-muted text-xs">{member.email}</span>
                    </div>
                  )}

                  <div className="mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-1">
                      <span className="text-muted text-xs">Workload</span>
                      <span className="text-body text-xs">{calculateWorkload(member)}/10</span>
                    </div>
                    <div className="progress" style={{ height: '4px' }}>
                      <div 
                        className={`progress-bar bg-${calculateWorkload(member) > 8 ? 'danger' : calculateWorkload(member) > 6 ? 'warning' : 'success'}`}
                        style={{ width: `${calculateWorkload(member) * 10}%` }}
                      ></div>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between text-xs">
                    <span className="text-muted">Tasks Assigned</span>
                    <span className="text-body fw-semibold">
                      {Math.floor(Math.random() * 12) + 3}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Role Distribution */}
      {project.teamMembers.length > 0 && (
        <div className="row mt-3">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body p-3">
                <h6 className="card-title mb-3 text-body">Role Distribution</h6>
                <div className="row">
                  {Array.from(new Set(project.teamMembers.map(m => m.role))).map(role => {
                    const count = project.teamMembers.filter(m => m.role === role).length;
                    const percentage = (count / project.teamMembers.length) * 100;
                    
                    return (
                      <div key={role} className="col-md-6 mb-2">
                        <div className="d-flex justify-content-between align-items-center">
                          <span className="text-body text-xs">{role}</span>
                          <div className="d-flex align-items-center gap-2">
                            <div className="progress flex-grow-1" style={{ width: '100px', height: '6px' }}>
                              <div 
                                className={`progress-bar bg-${getRoleColor(role)}`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-muted text-xs">{count}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
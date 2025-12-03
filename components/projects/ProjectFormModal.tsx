'use client';

import { useState, useEffect } from 'react';
import { Project, ProjectStatus, ProjectPriority, TeamMember } from '../../types/Project';

interface ProjectFormModalProps {
  show: boolean;
  project?: Project | null;
  onSubmit: (data: any) => Promise<boolean>;
  onClose: () => void;
}

export default function ProjectFormModal({ show, project, onSubmit, onClose }: ProjectFormModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    status: 'planning' as ProjectStatus,
    priority: 'medium' as ProjectPriority,
    startDate: '',
    endDate: '',
    managerId: '',
    budget: '',
    tags: ''
  });
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(false);
  const [availableMembers, setAvailableMembers] = useState<TeamMember[]>([
    { id: '1', name: 'You', role: 'Project Manager' },
    { id: '2', name: 'Sarah Chen', role: 'Frontend Developer' },
    { id: '3', name: 'Mike Rodriguez', role: 'Backend Developer' },
    { id: '4', name: 'Alex Kim', role: 'Mobile Developer' },
    { id: '5', name: 'Jessica Wang', role: 'Marketing Specialist' },
    { id: '6', name: 'David Smith', role: 'QA Engineer' }
  ]);

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name,
        description: project.description || '',
        status: project.status,
        priority: project.priority,
        startDate: project.startDate ? new Date(project.startDate).toISOString().split('T')[0] : '',
        endDate: project.endDate ? new Date(project.endDate).toISOString().split('T')[0] : '',
        managerId: project.managerId,
        budget: project.budget?.toString() || '',
        tags: project.tags?.join(', ') || ''
      });
      setTeamMembers(project.teamMembers || []);
    } else {
      setFormData({
        name: '',
        description: '',
        status: 'planning',
        priority: 'medium',
        startDate: '',
        endDate: '',
        managerId: '',
        budget: '',
        tags: ''
      });
      setTeamMembers([]);
    }
  }, [project]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const submitData = {
      ...formData,
      budget: formData.budget ? parseInt(formData.budget) : undefined,
      tags: formData.tags ? formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag) : [],
      teamMembers: teamMembers
    };

    const success = await onSubmit(submitData);
    setLoading(false);
    
    if (success) {
      onClose();
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleAddTeamMember = (memberId: string) => {
    const member = availableMembers.find(m => m.id === memberId);
    if (member && !teamMembers.some(m => m.id === memberId)) {
      setTeamMembers(prev => [...prev, member]);
    }
  };

  const handleRemoveTeamMember = (memberId: string) => {
    setTeamMembers(prev => prev.filter(member => member.id !== memberId));
  };

  const handleRoleChange = (memberId: string, newRole: string) => {
    setTeamMembers(prev => prev.map(member =>
      member.id === memberId ? { ...member, role: newRole } : member
    ));
  };

  if (!show) return null;

  return (
    <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title text-body">
              {project ? 'Edit Project' : 'Create New Project'}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              disabled={loading}
            ></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body">
              <div className="row g-3">
                {/* Basic Info */}
                <div className="col-12">
                  <label className="form-label text-body">Project Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    required
                    disabled={loading}
                    placeholder="Enter project name"
                  />
                </div>

                <div className="col-12">
                  <label className="form-label text-body">Description</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={formData.description}
                    onChange={(e) => handleChange('description', e.target.value)}
                    disabled={loading}
                    placeholder="Describe the project goals and objectives..."
                  />
                </div>

                {/* Status & Priority */}
                <div className="col-md-6">
                  <label className="form-label text-body">Status</label>
                  <select
                    className="form-select"
                    value={formData.status}
                    onChange={(e) => handleChange('status', e.target.value as ProjectStatus)}
                    disabled={loading}
                  >
                    <option value="planning">Planning</option>
                    <option value="in-progress">In Progress</option>
                    <option value="on-hold">On Hold</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Priority</label>
                  <select
                    className="form-select"
                    value={formData.priority}
                    onChange={(e) => handleChange('priority', e.target.value as ProjectPriority)}
                    disabled={loading}
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>

                {/* Dates */}
                <div className="col-md-6">
                  <label className="form-label text-body">Start Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.startDate}
                    onChange={(e) => handleChange('startDate', e.target.value)}
                    disabled={loading}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">End Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={formData.endDate}
                    onChange={(e) => handleChange('endDate', e.target.value)}
                    disabled={loading}
                  />
                </div>

                {/* Budget */}
                <div className="col-md-6">
                  <label className="form-label text-body">Budget ($)</label>
                  <input
                    type="number"
                    className="form-control"
                    value={formData.budget}
                    onChange={(e) => handleChange('budget', e.target.value)}
                    disabled={loading}
                    min="0"
                    step="1000"
                    placeholder="Enter project budget"
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label text-body">Project Manager</label>
                  <select
                    className="form-select"
                    value={formData.managerId}
                    onChange={(e) => handleChange('managerId', e.target.value)}
                    disabled={loading}
                    required
                  >
                    <option value="">Select Manager</option>
                    <option value="current">You (Current User)</option>
                    {availableMembers.map(member => (
                      <option key={member.id} value={member.id}>
                        {member.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Team Members */}
                <div className="col-12">
                  <label className="form-label text-body">Team Members</label>
                  <div className="border rounded p-3">
                    {/* Add Team Member */}
                    <div className="mb-3">
                      <div className="row g-2">
                        <div className="col-md-8">
                          <select
                            className="form-select form-select-sm"
                            onChange={(e) => handleAddTeamMember(e.target.value)}
                            disabled={loading}
                          >
                            <option value="">Add team member...</option>
                            {availableMembers
                              .filter(member => !teamMembers.some(m => m.id === member.id))
                              .map(member => (
                                <option key={member.id} value={member.id}>
                                  {member.name} - {member.role}
                                </option>
                              ))
                            }
                          </select>
                        </div>
                        <div className="col-md-4">
                          <button
                            type="button"
                            className="btn btn-outline-primary btn-sm w-100"
                            onClick={() => {
                              const select = document.querySelector('select[class*="form-select-sm"]') as HTMLSelectElement;
                              if (select && select.value) {
                                handleAddTeamMember(select.value);
                                select.value = '';
                              }
                            }}
                            disabled={loading}
                          >
                            <i className="bi bi-plus me-1"></i>
                            Add Member
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Team Members List */}
                    {teamMembers.length === 0 ? (
                      <div className="text-center py-3">
                        <i className="bi bi-people text-muted mb-2"></i>
                        <p className="text-muted text-xs mb-0">No team members added</p>
                      </div>
                    ) : (
                      <div className="team-members-list">
                        {teamMembers.map((member) => (
                          <div key={member.id} className="d-flex justify-content-between align-items-center p-2 border rounded mb-2">
                            <div className="d-flex align-items-center">
                              <div className="avatar-sm rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3">
                                {member.name.split(' ').map(n => n[0]).join('')}
                              </div>
                              <div>
                                <div className="text-body text-sm">{member.name}</div>
                                <select
                                  className="form-select form-select-sm border-0 p-0 text-xs"
                                  value={member.role}
                                  onChange={(e) => handleRoleChange(member.id, e.target.value)}
                                  disabled={loading}
                                  style={{ width: 'auto', background: 'transparent' }}
                                >
                                  <option value="Project Manager">Project Manager</option>
                                  <option value="Frontend Developer">Frontend Developer</option>
                                  <option value="Backend Developer">Backend Developer</option>
                                  <option value="Mobile Developer">Mobile Developer</option>
                                  <option value="Designer">Designer</option>
                                  <option value="QA Engineer">QA Engineer</option>
                                  <option value="Marketing Specialist">Marketing Specialist</option>
                                  <option value="Other">Other</option>
                                </select>
                              </div>
                            </div>
                            <button
                              type="button"
                              className="btn btn-sm btn-link text-danger"
                              onClick={() => handleRemoveTeamMember(member.id)}
                              disabled={loading}
                            >
                              <i className="bi bi-x"></i>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Tags */}
                <div className="col-12">
                  <label className="form-label text-body">Tags</label>
                  <input
                    type="text"
                    className="form-control"
                    value={formData.tags}
                    onChange={(e) => handleChange('tags', e.target.value)}
                    disabled={loading}
                    placeholder="Enter tags separated by commas"
                  />
                  <div className="form-text text-xs">
                    Separate tags with commas (e.g., website, mobile, marketing)
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onClose}
                disabled={loading}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    {project ? 'Updating...' : 'Creating...'}
                  </>
                ) : (
                  project ? 'Update Project' : 'Create Project'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
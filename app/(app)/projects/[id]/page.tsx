'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import ProjectOverview from '../../../../components/projects/ProjectOverview';
import ProjectTasks from '../../../../components/projects/ProjectTasks';
import ProjectTeam from '../../../../components/projects/ProjectTeam';
import ProjectTimeline from '../../../../components/projects/ProjectTimeline';
import ProjectDocuments from '../../../../components/projects/ProjectDocuments';
import ProjectAnalytics from '../../../../components/projects/ProjectAnalytics';
import { Project, ProjectStatus } from '../../../../types/Project';

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useUser();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'team' | 'timeline' | 'documents' | 'analytics'>('overview');
  const [editing, setEditing] = useState(false);

  /**
   * Fetch project details from API
   */
  const fetchProject = async () => {
    if (!id) return;

    try {
      setLoading(true);
      const response = await fetch(`/api/projects/${id}`);
      
      if (response.ok) {
        const data = await response.json();
        setProject(data.project);
      } else if (response.status === 404) {
        router.push('/projects');
      } else {
        throw new Error('Failed to fetch project');
      }
    } catch (error) {
      console.error('Error fetching project:', error);
      // Redirect to projects list if project not found
      router.push('/projects');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Update project status
   */
  const handleStatusChange = async (newStatus: ProjectStatus) => {
    if (!project) return;

    try {
      const response = await fetch(`/api/projects/${project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });

      if (response.ok) {
        const updatedProject = await response.json();
        setProject(updatedProject.project);
      } else {
        throw new Error('Failed to update project status');
      }
    } catch (error) {
      console.error('Error updating project status:', error);
    }
  };

  /**
   * Update project progress
   */
  const handleProgressUpdate = async (newProgress: number) => {
    if (!project) return;

    try {
      const response = await fetch(`/api/projects/${project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ progress: newProgress })
      });

      if (response.ok) {
        const updatedProject = await response.json();
        setProject(updatedProject.project);
      } else {
        throw new Error('Failed to update project progress');
      }
    } catch (error) {
      console.error('Error updating project progress:', error);
    }
  };

  /**
   * Add team member
   */
  const handleAddTeamMember = async (member: any) => {
    if (!project) return;

    const updatedMembers = [...project.teamMembers, member];
    
    try {
      const response = await fetch(`/api/projects/${project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teamMembers: updatedMembers })
      });

      if (response.ok) {
        const updatedProject = await response.json();
        setProject(updatedProject.project);
      } else {
        throw new Error('Failed to add team member');
      }
    } catch (error) {
      console.error('Error adding team member:', error);
    }
  };

  /**
   * Remove team member
   */
  const handleRemoveTeamMember = async (memberId: string) => {
    if (!project) return;

    const updatedMembers = project.teamMembers.filter(member => member.id !== memberId);
    
    try {
      const response = await fetch(`/api/projects/${project.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ teamMembers: updatedMembers })
      });

      if (response.ok) {
        const updatedProject = await response.json();
        setProject(updatedProject.project);
      } else {
        throw new Error('Failed to remove team member');
      }
    } catch (error) {
      console.error('Error removing team member:', error);
    }
  };

  /**
   * Delete project
   */
  const handleDeleteProject = async () => {
    if (!project) return;

    if (confirm('Are you sure you want to delete this project? This action cannot be undone.')) {
      try {
        const response = await fetch(`/api/projects/${project.id}`, {
          method: 'DELETE'
        });

        if (response.ok) {
          router.push('/projects');
        } else {
          throw new Error('Failed to delete project');
        }
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };

  useEffect(() => {
    if (id) {
      fetchProject();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="nexus-core-app">
        <div className="min-h-screen bg-light">
          <div className="container-fluid py-3">
            <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
              <div className="text-center">
                <div className="spinner-border text-primary mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <div className="text-muted">Loading project details...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="nexus-core-app">
        <div className="min-h-screen bg-light">
          <div className="container-fluid py-3">
            <div className="text-center py-5">
              <i className="bi bi-folder-x text-muted mb-3" style={{fontSize: '3rem'}}></i>
              <h3 className="text-body mb-2">Project Not Found</h3>
              <p className="text-muted mb-4">The project you're looking for doesn't exist or you don't have access to it.</p>
              <button 
                className="btn btn-primary"
                onClick={() => router.push('/projects')}
              >
                Back to Projects
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="nexus-core-app">
      <div className="min-h-screen ">
        <div className="container-fluid py-3">
          {/* Project Header */}
          <div className="row mb-3">
            <div className="col-12">
              <div className="modern-card">
                <div className="card-body py-3">
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      <div className="d-flex align-items-center">
                        <button 
                          className="btn btn-outline-secondary btn-sm me-3"
                          onClick={() => router.push('/projects')}
                        >
                          <i className="bi bi-arrow-left"></i>
                        </button>
                        <div>
                          <h1 className="h4 text-body mb-1">{project.name}</h1>
                          <p className="text-muted mb-0 text-xs">{project.description}</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-4">
                      <div className="d-flex justify-content-end gap-2">
                        <button
                          className="btn btn-outline-secondary btn-sm"
                          onClick={() => setEditing(!editing)}
                        >
                          <i className="bi bi-pencil me-1"></i>
                          {editing ? 'Cancel Edit' : 'Edit'}
                        </button>
                        <button
                          className="btn btn-outline-danger btn-sm"
                          onClick={handleDeleteProject}
                        >
                          <i className="bi bi-trash me-1"></i>
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="row mb-3">
            <div className="col-12">
              <div className="modern-card">
                <div className="card-body py-2">
                  <ul className="nav nav-pills">
                    <li className="nav-item">
                      <button
                        className={`nav-link ${activeTab === 'overview' ? 'active' : 'not-active'}`}
                        onClick={() => setActiveTab('overview')}
                      >
                        <i className="bi bi-house me-2"></i>
                        Overview
                      </button>
                    </li>
                    <li className="nav-item">
                      <button
                        className={`nav-link ${activeTab === 'tasks' ? 'active' : 'not-active'}`}
                        onClick={() => setActiveTab('tasks')}
                      >
                        <i className="bi bi-list-task me-2"></i>
                        Tasks
                        {project.taskStats && (
                          <span className="badge bg-primary ms-2">{project.taskStats.total}</span>
                        )}
                      </button>
                    </li>
                    <li className="nav-item">
                      <button
                        className={`nav-link ${activeTab === 'team' ? 'active' : 'not-active'}`}
                        onClick={() => setActiveTab('team')}
                      >
                        <i className="bi bi-people me-2"></i>
                        Team
                        <span className="badge bg-primary ms-2">{project.teamMembers.length}</span>
                      </button>
                    </li>
                    <li className="nav-item">
                      <button
                        className={`nav-link ${activeTab === 'timeline' ? 'active' : 'not-active'}`}
                        onClick={() => setActiveTab('timeline')}
                      >
                        <i className="bi bi-calendar me-2"></i>
                        Timeline
                      </button>
                    </li>
                    <li className="nav-item">
                      <button
                        className={`nav-link ${activeTab === 'documents' ? 'active' : 'not-active'}`}
                        onClick={() => setActiveTab('documents')}
                      >
                        <i className="bi bi-folder me-2"></i>
                        Documents
                      </button>
                    </li>
                    <li className="nav-item">
                      <button
                        className={`nav-link ${activeTab === 'analytics' ? 'active' : 'not-active'}`}
                        onClick={() => setActiveTab('analytics')}
                      >
                        <i className="bi bi-graph-up me-2"></i>
                        Analytics
                      </button>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="row">
            <div className="col-12">
              {activeTab === 'overview' && (
                <ProjectOverview 
                  project={project}
                  onStatusChange={handleStatusChange}
                  onProgressUpdate={handleProgressUpdate}
                  editing={editing}
                  onUpdate={fetchProject}
                />
              )}
              
              {activeTab === 'tasks' && (
                <ProjectTasks 
                  project={project}
                  onTaskUpdate={fetchProject}
                />
              )}
              
              {activeTab === 'team' && (
                <ProjectTeam 
                  project={project}
                  onAddMember={handleAddTeamMember}
                  onRemoveMember={handleRemoveTeamMember}
                  editing={editing}
                />
              )}
              
              {activeTab === 'timeline' && (
                <ProjectTimeline 
                  project={project}
                  onUpdate={fetchProject}
                />
              )}
              
              {activeTab === 'documents' && (
                <ProjectDocuments 
                  project={project}
                />
              )}
              
              {activeTab === 'analytics' && (
                <ProjectAnalytics 
                  project={project}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
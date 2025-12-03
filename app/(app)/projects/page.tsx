'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import ProjectsHeader from '../../../components/projects/ProjectsHeader';
import ProjectsStats from '../../../components/projects/ProjectsStats';
import ProjectsGrid from '../../../components/projects/ProjectsGrid';
import ProjectsList from '../../../components/projects/ProjectsList';
import ProjectFormModal from '../../../components/projects/ProjectFormModal';
import { Project, ProjectStatus } from '../../../types/Project';

export default function ProjectsPage() {
  const { user } = useUser();
  const [activeView, setActiveView] = useState<'grid' | 'list'>('grid');
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    manager: ''
  });

  /**
   * Fetch projects from API
   */
  const fetchProjects = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const queryParams = new URLSearchParams({
        userId: user.id,
        ...filters
      });

      const response = await fetch(`/api/projects?${queryParams}`);
      
      if (response.ok) {
        const data = await response.json();
        setProjects(data.projects || []);
      } else {
        throw new Error('Failed to fetch projects');
      }
    } catch (error) {
      console.error('Error fetching projects:', error);
      // Fallback mock data
      setProjects(getMockProjects(user.id));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get mock projects for demo
   */
  const getMockProjects = (userId: string): Project[] => [
    {
      id: '1',
      name: 'Website Redesign',
      description: 'Complete redesign of company website with modern UI/UX and improved performance',
      status: 'in-progress',
      priority: 'high',
      startDate: new Date('2024-01-15'),
      endDate: new Date('2024-03-30'),
      managerId: userId,
      managerName: 'You',
      teamMembers: [
        { id: '1', name: 'You', role: 'Project Manager' },
        { id: '2', name: 'Sarah Chen', role: 'Frontend Developer' },
        { id: '3', name: 'Mike Rodriguez', role: 'Backend Developer' }
      ],
      createdById: userId,
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-28'),
      tags: ['website', 'design', 'development'],
      budget: 50000,
      spent: 28500,
      progress: 65,
      taskStats: {
        total: 24,
        completed: 15,
        inProgress: 6,
        todo: 3
      }
    },
    {
      id: '2',
      name: 'Mobile App Development',
      description: 'Build cross-platform mobile application for iOS and Android',
      status: 'planning',
      priority: 'high',
      startDate: new Date('2024-02-01'),
      endDate: new Date('2024-06-15'),
      managerId: userId,
      managerName: 'You',
      teamMembers: [
        { id: '1', name: 'You', role: 'Project Manager' },
        { id: '4', name: 'Alex Kim', role: 'Mobile Developer' }
      ],
      createdById: userId,
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-25'),
      tags: ['mobile', 'react-native', 'app'],
      budget: 75000,
      spent: 5000,
      progress: 15,
      taskStats: {
        total: 18,
        completed: 3,
        inProgress: 2,
        todo: 13
      }
    },
    {
      id: '3',
      name: 'Database Optimization',
      description: 'Optimize database performance and implement caching strategies',
      status: 'completed',
      priority: 'medium',
      startDate: new Date('2023-12-01'),
      endDate: new Date('2024-01-20'),
      managerId: userId,
      managerName: 'You',
      teamMembers: [
        { id: '1', name: 'You', role: 'Project Manager' },
        { id: '3', name: 'Mike Rodriguez', role: 'Database Admin' }
      ],
      createdById: userId,
      createdAt: new Date('2023-11-25'),
      updatedAt: new Date('2024-01-20'),
      tags: ['database', 'performance', 'optimization'],
      budget: 25000,
      spent: 22000,
      progress: 100,
      taskStats: {
        total: 12,
        completed: 12,
        inProgress: 0,
        todo: 0
      }
    },
    {
      id: '4',
      name: 'Marketing Campaign Q1',
      description: 'Quarterly marketing campaign with social media and email marketing',
      status: 'on-hold',
      priority: 'medium',
      startDate: new Date('2024-01-01'),
      endDate: new Date('2024-03-31'),
      managerId: userId,
      managerName: 'You',
      teamMembers: [
        { id: '1', name: 'You', role: 'Project Manager' },
        { id: '5', name: 'Jessica Wang', role: 'Marketing Specialist' }
      ],
      createdById: userId,
      createdAt: new Date('2023-12-15'),
      updatedAt: new Date('2024-01-22'),
      tags: ['marketing', 'campaign', 'social-media'],
      budget: 30000,
      spent: 12000,
      progress: 40,
      taskStats: {
        total: 8,
        completed: 3,
        inProgress: 2,
        todo: 3
      }
    },
    {
      id: '5',
      name: 'Customer Portal Upgrade',
      description: 'Enhance customer portal with new features and improved UX',
      status: 'in-progress',
      priority: 'low',
      startDate: new Date('2024-02-15'),
      endDate: new Date('2024-04-30'),
      managerId: userId,
      managerName: 'You',
      teamMembers: [
        { id: '1', name: 'You', role: 'Project Manager' },
        { id: '2', name: 'Sarah Chen', role: 'Frontend Developer' }
      ],
      createdById: userId,
      createdAt: new Date('2024-01-18'),
      updatedAt: new Date('2024-01-26'),
      tags: ['portal', 'customer', 'upgrade'],
      budget: 35000,
      spent: 8500,
      progress: 25,
      taskStats: {
        total: 14,
        completed: 3,
        inProgress: 4,
        todo: 7
      }
    }
  ];

  useEffect(() => {
    if (user?.id) {
      fetchProjects();
    }
  }, [user?.id, filters]);

  /**
   * Handle project creation
   */
  const handleCreateProject = async (projectData: any) => {
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...projectData,
          createdById: user?.id
        })
      });

      if (response.ok) {
        const newProject = await response.json();
        setProjects(prev => [newProject.project, ...prev]);
        setShowProjectForm(false);
        return true;
      } else {
        throw new Error('Failed to create project');
      }
    } catch (error) {
      console.error('Error creating project:', error);
      return false;
    }
  };

  /**
   * Handle project update
   */
  const handleUpdateProject = async (projectId: string, updates: any) => {
    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        const updatedProject = await response.json();
        setProjects(prev => prev.map(project => 
          project.id === projectId ? updatedProject.project : project
        ));
        setEditingProject(null);
        setShowProjectForm(false);
        return true;
      } else {
        throw new Error('Failed to update project');
      }
    } catch (error) {
      console.error('Error updating project:', error);
      return false;
    }
  };

  /**
   * Handle project deletion
   */
  const handleDeleteProject = async (projectId: string) => {
    try {
      const response = await fetch(`/api/projects/${projectId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setProjects(prev => prev.filter(project => project.id !== projectId));
        return true;
      } else {
        throw new Error('Failed to delete project');
      }
    } catch (error) {
      console.error('Error deleting project:', error);
      return false;
    }
  };

  /**
   * Handle status change
   */
  const handleStatusChange = async (projectId: string, newStatus: ProjectStatus) => {
    await handleUpdateProject(projectId, { status: newStatus });
  };

  /**
   * Open project form for editing
   */
  const handleEditProject = (project: Project) => {
    setEditingProject(project);
    setShowProjectForm(true);
  };

  /**
   * Close project form
   */
  const handleCloseForm = () => {
    setShowProjectForm(false);
    setEditingProject(null);
  };

  if (loading && projects.length === 0) {
    return (
      <div className="nexus-core-app">
        <div className="min-h-screen ">
          <div className="container-fluid py-3">
            <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
              <div className="text-center">
                <div className="spinner-border text-primary mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <div className="text-muted">Loading projects...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="nexus-core-app">
      <div className="min-h-screen bg-light">
        <div className="container-fluid py-3">
          {/* Page Header */}
          <ProjectsHeader 
            projectCount={projects.length}
            activeView={activeView}
            onViewChange={setActiveView}
            onFilterChange={setFilters}
            onCreateProject={() => setShowProjectForm(true)}
          />

          {/* Projects Stats */}
          <ProjectsStats projects={projects} />

          {/* Projects View */}
          {activeView === 'grid' ? (
            <ProjectsGrid 
              projects={projects}
              onStatusChange={handleStatusChange}
              onEditProject={handleEditProject}
              onDeleteProject={handleDeleteProject}
            />
          ) : (
            <ProjectsList 
              projects={projects}
              onStatusChange={handleStatusChange}
              onEditProject={handleEditProject}
              onDeleteProject={handleDeleteProject}
            />
          )}

          {/* Project Form Modal */}
          <ProjectFormModal 
            show={showProjectForm}
            project={editingProject}
            onSubmit={editingProject ? 
              (data) => handleUpdateProject(editingProject.id, data) : 
              handleCreateProject
            }
            onClose={handleCloseForm}
          />
        </div>
      </div>
    </div>
  );
}
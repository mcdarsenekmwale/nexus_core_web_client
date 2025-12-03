'use client';

import { Project, ProjectStatus } from '../../types/Project';
import ProjectCard from './ProjectCard';

interface ProjectsGridProps {
  projects: Project[];
  onStatusChange: (projectId: string, newStatus: ProjectStatus) => void;
  onEditProject: (project: Project) => void;
  onDeleteProject: (projectId: string) => void;
}

export default function ProjectsGrid({ 
  projects, 
  onStatusChange, 
  onEditProject, 
  onDeleteProject 
}: ProjectsGridProps) {
  return (
    <div className="projects-grid">
      <div className="row g-3">
        {projects.length === 0 ? (
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body text-center py-5">
                <i className="bi bi-folder-x text-muted mb-3" style={{fontSize: '3rem'}}></i>
                <h5 className="text-body mb-2">No Projects Found</h5>
                <p className="text-muted text-xs mb-3">Create your first project to get started</p>
                <button className="btn btn-primary btn-sm">
                  Create Project
                </button>
              </div>
            </div>
          </div>
        ) : (
          projects.map((project) => (
            <div key={project.id} className="col-xl-4 col-lg-6">
              <ProjectCard
                project={project}
                onStatusChange={onStatusChange}
                onEdit={onEditProject}
                onDelete={onDeleteProject}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
'use client';

import { useState } from 'react';
import { Project } from '../../types/Project';

interface ProjectTasksProps {
  project: Project;
  onTaskUpdate: () => void;
}

export default function ProjectTasks({ project, onTaskUpdate }: ProjectTasksProps) {
  const [tasks, setTasks] = useState([
    {
      id: '1',
      title: 'Design Homepage Layout',
      status: 'completed',
      priority: 'high',
      assignee: 'Sarah Chen',
      dueDate: new Date('2024-02-10'),
      progress: 100
    },
    {
      id: '2',
      title: 'Implement User Authentication',
      status: 'in-progress',
      priority: 'high',
      assignee: 'Mike Rodriguez',
      dueDate: new Date('2024-02-20'),
      progress: 75
    },
    {
      id: '3',
      title: 'Create Database Schema',
      status: 'in-progress',
      priority: 'medium',
      assignee: 'Mike Rodriguez',
      dueDate: new Date('2024-02-15'),
      progress: 90
    },
    {
      id: '4',
      title: 'Mobile App UI Design',
      status: 'todo',
      priority: 'medium',
      assignee: 'Sarah Chen',
      dueDate: new Date('2024-03-01'),
      progress: 0
    },
    {
      id: '5',
      title: 'API Documentation',
      status: 'todo',
      priority: 'low',
      assignee: 'Alex Kim',
      dueDate: new Date('2024-03-10'),
      progress: 0
    }
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo': return 'secondary';
      case 'in-progress': return 'primary';
      case 'completed': return 'success';
      default: return 'secondary';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'danger';
      case 'medium': return 'warning';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  return (
    <div className="project-tasks">
      <div className="modern-card">
        <div className="card-header">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="card-title mb-0 text-body">Project Tasks</h5>
            <button className="btn btn-primary btn-sm">
              <i className="bi bi-plus me-1"></i>
              Add Task
            </button>
          </div>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="bg-table-header">
                <tr>
                  <th className="py-2 ps-3">Task</th>
                  <th className="py-2 text-center">Status</th>
                  <th className="py-2 text-center">Priority</th>
                  <th className="py-2 text-center">Assignee</th>
                  <th className="py-2 text-center">Progress</th>
                  <th className="py-2">Due Date</th>
                  <th className="py-2 text-center pe-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id} className="border-bottom">
                    <td className="py-2 ps-3">
                      <div className="text-body text-sm">{task.title}</div>
                    </td>
                    <td className="py-2 text-center">
                      <span className={`badge bg-${getStatusColor(task.status)}-subtle text-${getStatusColor(task.status)} text-xs`}>
                        {task.status.replace('-', ' ')}
                      </span>
                    </td>
                    <td className="py-2 text-center">
                      <span className={`badge bg-${getPriorityColor(task.priority)}-subtle text-${getPriorityColor(task.priority)} text-xs`}>
                        {task.priority}
                      </span>
                    </td>
                    <td className="py-2 text-center">
                      <span className="text-body text-xs">{task.assignee}</span>
                    </td>
                    <td className="py-2 text-center">
                      <div className="d-flex flex-column align-items-center">
                        <div className="progress mb-1" style={{width: '60px', height: '4px'}}>
                          <div 
                            className={`progress-bar bg-${task.progress === 100 ? 'success' : 'primary'}`}
                            style={{ width: `${task.progress}%` }}
                          ></div>
                        </div>
                        <span className="text-muted text-xs">{task.progress}%</span>
                      </div>
                    </td>
                    <td className="py-2">
                      <span className="text-body text-xs">
                        {task.dueDate.toLocaleDateString()}
                      </span>
                    </td>
                    <td className="py-2 pe-3 text-center">
                      <div className="dropdown">
                        <button
                          className="btn btn-sm btn-link text-muted p-0"
                          type="button"
                          data-bs-toggle="dropdown"
                        >
                          <i className="bi bi-three-dots-vertical"></i>
                        </button>
                        <ul className="dropdown-menu dropdown-menu-end">
                          <li>
                            <button className="dropdown-item text-xs">
                              <i className="bi bi-pencil me-2"></i>
                              Edit
                            </button>
                          </li>
                          <li>
                            <button className="dropdown-item text-xs">
                              <i className="bi bi-eye me-2"></i>
                              View
                            </button>
                          </li>
                          <li><hr className="dropdown-divider" /></li>
                          <li>
                            <button className="dropdown-item text-xs text-danger">
                              <i className="bi bi-trash me-2"></i>
                              Delete
                            </button>
                          </li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
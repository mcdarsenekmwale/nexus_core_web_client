'use client';

import { useState, useEffect } from 'react';
import { useUser } from '@clerk/nextjs';
import TasksHeader from '../../../components/tasks/TasksHeader';
import TasksStats from '../../../components/tasks/TasksStats';
import TasksBoard from '../../../components/tasks/TasksBoard';
import TasksList from '../../../components/tasks/TasksList';
import TaskFormModal from '../../../components/tasks/TaskFormModal';
import { Task, TaskStatus, TaskPriority } from '../../../types/Task';

export default function TasksPage() {
  const { user } = useUser();
  const [activeView, setActiveView] = useState<'board' | 'list'>('board');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    assignee: '',
    project: ''
  });

  /**
   * Fetch tasks from API
   */
  const fetchTasks = async () => {
    if (!user?.id) return;

    try {
      setLoading(true);
      const queryParams = new URLSearchParams({
        userId: user.id,
        ...filters
      });

      const response = await fetch(`/api/tasks?${queryParams}`);
      
      if (response.ok) {
        const data = await response.json();
        setTasks(data.tasks || []);
      } else {
        throw new Error('Failed to fetch tasks');
      }
    } catch (error) {
      console.error('Error fetching tasks:', error);
      // Fallback mock data
      setTasks(getMockTasks(user.id));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Get mock tasks for demo
   */
  const getMockTasks = (userId: string): Task[] => [
    {
      id: '1',
      title: 'Design Homepage Layout',
      description: 'Create modern responsive design for homepage with new components',
      status: 'in-progress',
      priority: 'high',
      dueDate: new Date('2024-02-15'),
      assigneeId: userId,
      assigneeName: 'You',
      projectId: '1',
      projectName: 'Website Redesign',
      createdById: userId,
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-25'),
      tags: ['design', 'frontend'],
      estimatedHours: 8,
      actualHours: 4,
      progress: 50
    },
    {
      id: '2',
      title: 'API Integration',
      description: 'Integrate user authentication API with frontend',
      status: 'todo',
      priority: 'high',
      dueDate: new Date('2024-02-20'),
      assigneeId: userId,
      assigneeName: 'You',
      projectId: '2',
      projectName: 'Mobile App',
      createdById: userId,
      createdAt: new Date('2024-01-22'),
      updatedAt: new Date('2024-01-22'),
      tags: ['backend', 'api'],
      estimatedHours: 12,
      actualHours: 0,
      progress: 0
    },
    {
      id: '3',
      title: 'Database Optimization',
      description: 'Optimize database queries and add indexing',
      status: 'completed',
      priority: 'medium',
      dueDate: new Date('2024-02-10'),
      assigneeId: userId,
      assigneeName: 'You',
      projectId: '3',
      projectName: 'Performance',
      createdById: userId,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-28'),
      tags: ['database', 'backend'],
      estimatedHours: 6,
      actualHours: 5,
      progress: 100
    },
    {
      id: '4',
      title: 'User Testing',
      description: 'Conduct user testing sessions and gather feedback',
      status: 'in-progress',
      priority: 'medium',
      dueDate: new Date('2024-02-25'),
      assigneeId: userId,
      assigneeName: 'You',
      projectId: '1',
      projectName: 'Website Redesign',
      createdById: userId,
      createdAt: new Date('2024-01-18'),
      updatedAt: new Date('2024-01-26'),
      tags: ['testing', 'ux'],
      estimatedHours: 16,
      actualHours: 8,
      progress: 50
    },
    {
      id: '5',
      title: 'Documentation Update',
      description: 'Update API documentation with new endpoints',
      status: 'todo',
      priority: 'low',
      dueDate: new Date('2024-03-01'),
      assigneeId: userId,
      assigneeName: 'You',
      projectId: '2',
      projectName: 'Mobile App',
      createdById: userId,
      createdAt: new Date('2024-01-24'),
      updatedAt: new Date('2024-01-24'),
      tags: ['documentation'],
      estimatedHours: 4,
      actualHours: 0,
      progress: 0
    }
  ];

  useEffect(() => {
    if (user?.id) {
      fetchTasks();
    }
  }, [user?.id, filters]);

  /**
   * Handle task creation
   */
  const handleCreateTask = async (taskData: any) => {
    try {
      const response = await fetch('/api/tasks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...taskData,
          createdById: user?.id
        })
      });

      if (response.ok) {
        const newTask = await response.json();
        setTasks(prev => [newTask, ...prev]);
        setShowTaskForm(false);
        return true;
      } else {
        throw new Error('Failed to create task');
      }
    } catch (error) {
      console.error('Error creating task:', error);
      return false;
    }
  };

  /**
   * Handle task update
   */
  const handleUpdateTask = async (taskId: string, updates: any) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });

      if (response.ok) {
        const updatedTask = await response.json();
        setTasks(prev => prev.map(task => 
          task.id === taskId ? updatedTask : task
        ));
        setEditingTask(null);
        setShowTaskForm(false);
        return true;
      } else {
        throw new Error('Failed to update task');
      }
    } catch (error) {
      console.error('Error updating task:', error);
      return false;
    }
  };

  /**
   * Handle task deletion
   */
  const handleDeleteTask = async (taskId: string) => {
    try {
      const response = await fetch(`/api/tasks/${taskId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        setTasks(prev => prev.filter(task => task.id !== taskId));
        return true;
      } else {
        throw new Error('Failed to delete task');
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      return false;
    }
  };

  /**
   * Handle status change
   */
  const handleStatusChange = async (taskId: string, newStatus: TaskStatus) => {
    await handleUpdateTask(taskId, { status: newStatus });
  };

  /**
   * Open task form for editing
   */
  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setShowTaskForm(true);
  };

  /**
   * Close task form
   */
  const handleCloseForm = () => {
    setShowTaskForm(false);
    setEditingTask(null);
  };

  if (loading && tasks.length === 0) {
    return (
      <div className="nexus-core-app">
        <div className="min-h-screen bg-light">
          <div className="container-fluid py-3">
            <div className="d-flex justify-content-center align-items-center" style={{ height: '400px' }}>
              <div className="text-center">
                <div className="spinner-border text-primary mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <div className="text-muted">Loading tasks...</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="tasks-management">
      <div className="min-h-screen bg-light">
        <div className="container-fluid py-3">
          {/* Page Header */}
          <TasksHeader 
            taskCount={tasks.length}
            activeView={activeView}
            onViewChange={setActiveView}
            onFilterChange={setFilters}
            onCreateTask={() => setShowTaskForm(true)}
          />

          {/* Tasks Stats */}
          <TasksStats tasks={tasks} />

          {/* Tasks View */}
          {activeView === 'board' ? (
            <TasksBoard 
              tasks={tasks}
              onStatusChange={handleStatusChange}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
            />
          ) : (
            <TasksList 
              tasks={tasks}
              onStatusChange={handleStatusChange}
              onEditTask={handleEditTask}
              onDeleteTask={handleDeleteTask}
            />
          )}

          {/* Task Form Modal */}
          <TaskFormModal 
            show={showTaskForm}
            task={editingTask}
            onSubmit={editingTask ? 
              (data) => handleUpdateTask(editingTask.id, data) : 
              handleCreateTask
            }
            onClose={handleCloseForm}
          />
        </div>
      </div>
    </div>
  );
}
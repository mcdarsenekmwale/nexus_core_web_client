'use client';

import { Task, TaskStatus } from '../../types/Task';
import TaskCard from './TaskCard';

interface TasksBoardProps {
  tasks: Task[];
  onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
}

const statusColumns = [
  { key: 'todo', title: 'To Do', icon: 'bi-circle', color: 'secondary' },
  { key: 'in-progress', title: 'In Progress', icon: 'bi-arrow-clockwise', color: 'primary' },
  { key: 'review', title: 'Review', icon: 'bi-eye', color: 'warning' },
  { key: 'completed', title: 'Completed', icon: 'bi-check-circle', color: 'success' }
] as const;

export default function TasksBoard({ 
  tasks, 
  onStatusChange, 
  onEditTask, 
  onDeleteTask 
}: TasksBoardProps) {
  const getTasksByStatus = (status: TaskStatus) => {
    return tasks.filter(task => task.status === status);
  };

  const handleDragOver = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, newStatus: TaskStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onStatusChange(taskId, newStatus);
    }
  };

  return (
    <div className="tasks-board">
      <div className="row g-3">
        {statusColumns.map((column) => {
          const columnTasks = getTasksByStatus(column.key as TaskStatus);
          
          return (
            <div key={column.key} className="col-xl-3 col-md-6">
              <div 
                className="modern-card h-100"
                onDragOver={(e) => handleDragOver(e, column.key as TaskStatus)}
                onDrop={(e) => handleDrop(e, column.key as TaskStatus)}
              >
                <div className="card-header">
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <i className={`${column.icon} text-${column.color} me-2`}></i>
                      <h6 className="card-title mb-0 text-body">{column.title}</h6>
                    </div>
                    <span className={`badge bg-${column.color}-subtle text-${column.color}`}>
                      {columnTasks.length}
                    </span>
                  </div>
                </div>
                <div className="card-body px-1">
                  <div className="tasks-column">
                    {columnTasks.length === 0 ? (
                      <div className="text-center py-4">
                        <i className="bi bi-inbox text-muted mb-2" style={{fontSize: '1.5rem'}}></i>
                        <p className="text-muted text-xs mb-0">No tasks</p>
                      </div>
                    ) : (
                      <div className="d-flex flex-column gap-2">
                        {columnTasks.map((task) => (
                          <TaskCard
                            key={task.id}
                            task={task}
                            onEdit={onEditTask}
                            onDelete={onDeleteTask}
                            draggable
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
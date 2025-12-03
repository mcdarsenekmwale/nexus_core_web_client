'use client';

import { useState } from 'react';
import { Project } from '../../types/Project';

interface ProjectTimelineProps {
  project: Project;
  onUpdate: () => void;
}

interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  type: 'milestone' | 'deadline' | 'meeting' | 'delivery' | 'review';
  date: Date;
  completed: boolean;
  assignedTo?: string;
}

export default function ProjectTimeline({ project, onUpdate }: ProjectTimelineProps) {
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    type: 'milestone' as TimelineEvent['type'],
    date: '',
    assignedTo: ''
  });

  // Mock timeline events - in real app, this would come from API
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([
    {
      id: '1',
      title: 'Project Kickoff',
      description: 'Initial project kickoff meeting with stakeholders',
      type: 'meeting',
      date: new Date('2024-01-15'),
      completed: true,
      assignedTo: 'You'
    },
    {
      id: '2',
      title: 'Design Phase Completion',
      description: 'Complete all design mockups and get approval',
      type: 'milestone',
      date: new Date('2024-02-01'),
      completed: true,
      assignedTo: 'Sarah Chen'
    },
    {
      id: '3',
      title: 'Frontend Development',
      description: 'Complete frontend development for main features',
      type: 'milestone',
      date: new Date('2024-02-28'),
      completed: false,
      assignedTo: 'Sarah Chen'
    },
    {
      id: '4',
      title: 'Backend API Completion',
      description: 'Finish all backend APIs and documentation',
      type: 'milestone',
      date: new Date('2024-03-15'),
      completed: false,
      assignedTo: 'Mike Rodriguez'
    },
    {
      id: '5',
      title: 'Testing Phase',
      description: 'Complete QA testing and bug fixes',
      type: 'review',
      date: new Date('2024-03-25'),
      completed: false,
      assignedTo: 'David Smith'
    },
    {
      id: '6',
      title: 'Project Launch',
      description: 'Official project launch and deployment',
      type: 'delivery',
      date: new Date('2024-03-30'),
      completed: false,
      assignedTo: 'You'
    }
  ]);

  const handleAddEvent = () => {
    if (!newEvent.title.trim() || !newEvent.date) return;

    const event: TimelineEvent = {
      id: Date.now().toString(),
      title: newEvent.title.trim(),
      description: newEvent.description.trim(),
      type: newEvent.type,
      date: new Date(newEvent.date),
      completed: false,
      assignedTo: newEvent.assignedTo || undefined
    };

    setTimelineEvents(prev => [...prev, event].sort((a, b) => a.date.getTime() - b.date.getTime()));
    setNewEvent({ title: '', description: '', type: 'milestone', date: '', assignedTo: '' });
    setShowAddEvent(false);
  };

  const handleToggleComplete = (eventId: string) => {
    setTimelineEvents(prev => prev.map(event =>
      event.id === eventId ? { ...event, completed: !event.completed } : event
    ));
  };

  const handleDeleteEvent = (eventId: string) => {
    setTimelineEvents(prev => prev.filter(event => event.id !== eventId));
  };

  const getEventTypeColor = (type: TimelineEvent['type']) => {
    const colors = {
      milestone: 'primary',
      deadline: 'danger',
      meeting: 'info',
      delivery: 'success',
      review: 'warning'
    };
    return colors[type];
  };

  const getEventTypeIcon = (type: TimelineEvent['type']) => {
    const icons = {
      milestone: 'bi-flag',
      deadline: 'bi-clock',
      meeting: 'bi-people',
      delivery: 'bi-rocket',
      review: 'bi-eye'
    };
    return icons[type];
  };

  const isOverdue = (event: TimelineEvent) => {
    return !event.completed && event.date < new Date();
  };

  const upcomingEvents = timelineEvents.filter(event => !event.completed && event.date >= new Date());
  const pastEvents = timelineEvents.filter(event => event.completed || event.date < new Date());

  return (
    <div className="project-timeline">
      {/* Header */}
      <div className="row mb-3">
        <div className="col-12">
          <div className="modern-card">
            <div className="card-body py-3">
              <div className="row align-items-center">
                <div className="col-md-6">
                  <h5 className="card-title mb-0 text-body">Project Timeline</h5>
                  <p className="text-muted mb-0 text-xs">Track milestones, deadlines, and key events</p>
                </div>
                <div className="col-md-6 text-end">
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => setShowAddEvent(true)}
                  >
                    <i className="bi bi-plus-circle me-1"></i>
                    Add Event
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Event Modal */}
      {showAddEvent && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex={-1}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h6 className="modal-title text-body">Add Timeline Event</h6>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowAddEvent(false)}
                ></button>
              </div>
              <div className="modal-body">
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label text-xs text-muted">Event Title *</label>
                    <input
                      type="text"
                      className="form-control form-control-sm"
                      value={newEvent.title}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, title: e.target.value }))}
                      placeholder="Enter event title"
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label text-xs text-muted">Description</label>
                    <textarea
                      className="form-control form-control-sm"
                      rows={2}
                      value={newEvent.description}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, description: e.target.value }))}
                      placeholder="Enter event description"
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-xs text-muted">Event Type</label>
                    <select
                      className="form-select form-select-sm"
                      value={newEvent.type}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, type: e.target.value as TimelineEvent['type'] }))}
                    >
                      <option value="milestone">Milestone</option>
                      <option value="deadline">Deadline</option>
                      <option value="meeting">Meeting</option>
                      <option value="delivery">Delivery</option>
                      <option value="review">Review</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-xs text-muted">Date *</label>
                    <input
                      type="date"
                      className="form-control form-control-sm"
                      value={newEvent.date}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, date: e.target.value }))}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label text-xs text-muted">Assigned To</label>
                    <select
                      className="form-select form-select-sm"
                      value={newEvent.assignedTo}
                      onChange={(e) => setNewEvent(prev => ({ ...prev, assignedTo: e.target.value }))}
                    >
                      <option value="">Select assignee</option>
                      {project.teamMembers.map(member => (
                        <option key={member.id} value={member.name}>{member.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setShowAddEvent(false)}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={handleAddEvent}
                  disabled={!newEvent.title.trim() || !newEvent.date}
                >
                  Add Event
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Timeline Stats */}
      <div className="row mb-3">
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-body mb-1">{timelineEvents.length}</div>
              <div className="text-muted text-xs">Total Events</div>
            </div>
          </div>
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-primary mb-1">{upcomingEvents.length}</div>
              <div className="text-muted text-xs">Upcoming</div>
            </div>
          </div>
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-success mb-1">
                {timelineEvents.filter(e => e.completed).length}
              </div>
              <div className="text-muted text-xs">Completed</div>
            </div>
          </div>
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-warning mb-1">
                {timelineEvents.filter(e => !e.completed && e.date < new Date()).length}
              </div>
              <div className="text-muted text-xs">Overdue</div>
            </div>
          </div>
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-info mb-1">
                {timelineEvents.filter(e => e.type === 'milestone').length}
              </div>
              <div className="text-muted text-xs">Milestones</div>
            </div>
          </div>
        </div>
        <div className="col-xl-2 col-md-4 col-sm-6">
          <div className="modern-card">
            <div className="card-body p-3 text-center">
              <div className="h4 text-danger mb-1">
                {timelineEvents.filter(e => e.type === 'deadline').length}
              </div>
              <div className="text-muted text-xs">Deadlines</div>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      {upcomingEvents.length > 0 && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-header">
                <h6 className="card-title mb-0 text-body">
                  <i className="bi bi-clock me-2"></i>
                  Upcoming Events ({upcomingEvents.length})
                </h6>
              </div>
              <div className="card-body p-0">
                <div className="timeline-events">
                  {upcomingEvents.map((event, index) => (
                    <div key={event.id} className={`timeline-event p-3 ${index < upcomingEvents.length - 1 ? 'border-bottom' : ''}`}>
                      <div className="d-flex align-items-start">
                        <div className={`event-icon bg-${getEventTypeColor(event.type)}-subtle text-${getEventTypeColor(event.type)} rounded p-2 me-3`}>
                          <i className={`bi ${getEventTypeIcon(event.type)}`}></i>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start mb-1">
                            <h6 className="text-body mb-0 text-sm">{event.title}</h6>
                            <div className="d-flex align-items-center gap-2">
                              <span className="text-muted text-xs">
                                {event.date.toLocaleDateString()}
                              </span>
                              <div className="form-check form-switch">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  checked={event.completed}
                                  onChange={() => handleToggleComplete(event.id)}
                                />
                              </div>
                              <button
                                className="btn btn-sm btn-link text-danger p-0"
                                onClick={() => handleDeleteEvent(event.id)}
                              >
                                <i className="bi bi-trash"></i>
                              </button>
                            </div>
                          </div>
                          <p className="text-muted text-xs mb-2">{event.description}</p>
                          <div className="d-flex align-items-center gap-3">
                            {event.assignedTo && (
                              <span className="text-muted text-xs">
                                <i className="bi bi-person me-1"></i>
                                {event.assignedTo}
                              </span>
                            )}
                            <span className={`badge bg-${getEventTypeColor(event.type)}-subtle text-${getEventTypeColor(event.type)} text-xs`}>
                              {event.type}
                            </span>
                            {isOverdue(event) && (
                              <span className="badge bg-danger-subtle text-danger text-xs">
                                <i className="bi bi-exclamation-triangle me-1"></i>
                                Overdue
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Past Events */}
      {pastEvents.length > 0 && (
        <div className="row">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-header">
                <h6 className="card-title mb-0 text-body">
                  <i className="bi bi-check-circle me-2"></i>
                  Past Events ({pastEvents.length})
                </h6>
              </div>
              <div className="card-body p-0">
                <div className="timeline-events">
                  {pastEvents.map((event, index) => (
                    <div key={event.id} className={`timeline-event p-3 ${index < pastEvents.length - 1 ? 'border-bottom' : ''}`}>
                      <div className="d-flex align-items-start">
                        <div className={`event-icon bg-${event.completed ? 'success-subtle text-success' : 'secondary-subtle text-secondary'} rounded p-2 me-3`}>
                          <i className={`bi ${event.completed ? 'bi-check-circle' : getEventTypeIcon(event.type)}`}></i>
                        </div>
                        <div className="flex-grow-1">
                          <div className="d-flex justify-content-between align-items-start mb-1">
                            <h6 className="text-body mb-0 text-sm">{event.title}</h6>
                            <div className="d-flex align-items-center gap-2">
                              <span className="text-muted text-xs">
                                {event.date.toLocaleDateString()}
                              </span>
                              <div className="form-check form-switch">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  checked={event.completed}
                                  onChange={() => handleToggleComplete(event.id)}
                                />
                              </div>
                              <button
                                className="btn btn-sm btn-link text-danger p-0"
                                onClick={() => handleDeleteEvent(event.id)}
                              >
                                <i className="bi bi-trash"></i>
                              </button>
                            </div>
                          </div>
                          <p className="text-muted text-xs mb-2">{event.description}</p>
                          <div className="d-flex align-items-center gap-3">
                            {event.assignedTo && (
                              <span className="text-muted text-xs">
                                <i className="bi bi-person me-1"></i>
                                {event.assignedTo}
                              </span>
                            )}
                            <span className={`badge bg-${event.completed ? 'success-subtle text-success' : getEventTypeColor(event.type) + '-subtle text-' + getEventTypeColor(event.type)} text-xs`}>
                              {event.completed ? 'Completed' : event.type}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {timelineEvents.length === 0 && (
        <div className="row">
          <div className="col-12">
            <div className="modern-card">
              <div className="card-body text-center py-5">
                <i className="bi bi-calendar text-muted mb-3" style={{fontSize: '2rem'}}></i>
                <h6 className="text-body mb-2">No Timeline Events</h6>
                <p className="text-muted text-xs mb-3">Add events to track your project timeline</p>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setShowAddEvent(true)}
                >
                  <i className="bi bi-plus-circle me-1"></i>
                  Add First Event
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
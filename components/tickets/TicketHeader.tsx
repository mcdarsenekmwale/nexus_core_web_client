'use client';

import { useState } from "react";
import { Ticket } from "../../types/Ticket";
import { useAssign } from "../../lib/hooks/useAssign";

interface TicketHeaderProps {
  ticket: Ticket;
  onStatusChange: (status: Ticket['status']) => void;
  onRefresh: () => void;
  loading: boolean;
}

export default function TicketHeader({ ticket, onStatusChange, onRefresh, loading }: TicketHeaderProps) {
  
    //variables
 const {setShowAssignModal} = useAssign({onRefresh: onRefresh});

    //Methods
 const getPriorityBadgeClass = (priority: string) => {
    const classes = {
      low: 'badge-success',
      medium: 'badge-warning',
      high: 'badge-error',
      critical: 'badge-error'
    };
    return classes[priority as keyof typeof classes] || 'badge-secondary';
  };

  const getStatusBadgeClass = (status: string) => {
    const classes = {
      open: 'badge-primary',
      in_progress: 'badge-warning',
      resolved: 'badge-success',
      closed: 'badge-secondary'
    };
    return classes[status as keyof typeof classes] || 'badge-secondary';
  };

  const statusOptions: { value: Ticket['status']; label: string; icon: string }[] = [
    { value: 'open', label: 'Open', icon: 'bi-circle' },
    { value: 'in_progress', label: 'In Progress', icon: 'bi-arrow-clockwise' },
    { value: 'resolved', label: 'Resolved', icon: 'bi-check-circle' },
    { value: 'closed', label: 'Closed', icon: 'bi-x-circle' }
  ];

  return (
    <div className="card-header">
      <div className="d-flex justify-content-between align-items-start mb-3">
        <div className="flex-grow-1">
          <div className="d-flex align-items-center mb-4">
            <h3 className="h5 text-body mb-0 me-3">{ticket.title}</h3>
          </div>
          
          <div className="d-flex flex-wrap gap-2 align-items-center">
            <span className={`badge ${getPriorityBadgeClass(ticket.priority)}`}>
              <i className="bi bi-flag me-1"></i>
              {ticket.priority}
            </span>
            
            <span className={`badge ${getStatusBadgeClass(ticket.status)}`}>
              {ticket.status.replace('_', ' ')}
            </span>
            
            <span className="badge badge-secondary">
              <i className="bi bi-tag me-1"></i>
              {ticket.category}
            </span>
            
            <span className="badge badge-secondary">
              <i className="bi bi-clock me-1"></i>
              Created {new Date(ticket.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
        
        
        <div className="d-flex gap-1">
        <button 
              onClick={onRefresh}
              disabled={loading}
              className="btn btn-outline-secondary btn-sm "
            >
              <i className={`${loading ? 'spinner-border spinner-border-sm' : 'bi bi-arrow-clockwise '}`}></i>
            </button>
            <div className="dropdown">
            <button 
                className="btn btn-outline-primary  dropdown-toggle btn-sm "
                type="button"
                data-bs-toggle="dropdown"
                role="button" 
                aria-expanded="false"
                disabled={loading}
            >
                <i className="bi bi-gear me-2"></i>
                Actions
            </button>
            <ul className={`dropdown-menu custom-dropdown-menu dropdown-start-end`} >
                <li>
                <button className="dropdown-item">
                    <i className="bi bi-pencil me-2"></i>
                    Edit Ticket
                </button>
                </li>
                <li>
                <button className="dropdown-item"
                    onClick={() => setShowAssignModal(true)} >
                    <i className="bi bi-person me-2"></i>
                    Assign to Me
                </button>
                </li>
                <li><hr className="dropdown-divider" /></li>
                <li>
                <button className="dropdown-item text-danger">
                    <i className="bi bi-archive me-2"></i>
                    Archive Ticket
                </button>
                </li>
            </ul>
            </div>
        </div>
      </div>

      {/* Status Quick Actions */}
      <div className="d-flex gap-2 flex-wrap">
        {statusOptions.map((option) => (
          <button
            key={option.value}
            onClick={() => onStatusChange(option.value)}
            disabled={loading || ticket.status === option.value}
            className={`btn btn-sm ${
              ticket.status === option.value 
                ? 'btn-primary ' 
                : 'btn-outline-primary'
            }`}
          >
            <i className={`${option.icon} me-1`}></i>
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
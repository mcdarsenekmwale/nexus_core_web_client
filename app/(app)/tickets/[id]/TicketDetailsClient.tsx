'use client';

import { useState } from 'react';
import { apiClient } from '../../../../lib/api-client';
import TicketHeader from '../../../../components/tickets/TicketHeader';
import TicketDetails from '../../../../components/tickets/TicketDetails';
import TicketComments from '../../../../components/tickets/TicketComments';
import TicketSidebar from '../../../../components/tickets/TicketSidebar';
import TicketActivity from '../../../../components/tickets/TicketActivity';
import { Ticket } from '../../../../types/Ticket';
import { useToast } from '../../../../components/toasts/ToastContainer';
import AssignTicketModal from '../../../../components/tickets/AssignTicketModal';
import { useAssign } from '../../../../lib/hooks/useAssign';

interface TicketDetailsClientProps {
  initialTicket: Ticket;
}


export default function TicketDetailsClient({ initialTicket }: TicketDetailsClientProps) {
  const [ticket, setTicket] = useState<Ticket>(initialTicket);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'comments' | 'activity'>('details');

  const { showToast } = useToast();
  const refreshTicket = async () => {
    try {
      setLoading(true);
      const response = await apiClient.getTicket(ticket.id);
      setTicket(response.data);
    } catch (error) {
      console.error('Failed to refresh ticket:', error);
    } finally {
      setLoading(false);
    }
  };

  const {currentAssignee, setShowAssignModal, 
    showAssignModal, handleAssign
  } = useAssign({onRefresh: refreshTicket});

  const updateTicketStatus = async (newStatus: Ticket['status']) => {
    try {
      setLoading(true);
      const response = await apiClient.updateTicket(ticket.id, {
        status: newStatus
      });
      setTicket(response.data);
      showToast({
        title: 'Ticket Updated',
        message: `The ticket status has been updated to ${response.data['status']} .`,
        type: 'info',
        date: new Date().toISOString(),
        delay: 3000 // 3 seconds
      });
    } catch (error) {
      showToast({
        title: 'Error',
        message: 'Failed to update ticket status. Please try again.',
        type: 'error',
        date: new Date().toISOString(),
        delay: 5000
      });
    } finally {
      setLoading(false);
    }
  };

  const openModal = ()=>{
    setShowAssignModal(true);
  }

  return (
    <div className="container-fluid ticket-details">
      <div className="row">
        {/* Main Content */}
        <div className="col-lg-9">
          <div className="modern-card">
            <TicketHeader 
              ticket={ticket} 
              onStatusChange={updateTicketStatus}
              onRefresh={refreshTicket}
              loading={loading}
            />

            {/* Navigation Tabs */}
            <div className="card-header border-bottom-0">
              <nav className="nav nav-pills nav-justified">
                <button
                  className={`nav-link ${activeTab === 'details' ? 'active' : 'not-active'}`}
                  onClick={() => setActiveTab('details')}
                >
                  <i className="bi bi-info-circle me-2"></i>
                  Details
                </button>
                <button
                  className={`nav-link ${activeTab === 'comments' ? 'active' : 'not-active'}`}
                  onClick={() => setActiveTab('comments')}
                >
                  <i className="bi bi-chat-dots me-2"></i>
                  Comments
                </button>
                <button
                  className={`nav-link ${activeTab === 'activity' ? 'active' : 'not-active'}`}
                  onClick={() => setActiveTab('activity')}
                >
                  <i className="bi bi-clock-history me-2"></i>
                  Activity
                </button>
              </nav>
            </div>

            {/* Tab Content */}
            <div className="card-body">
              {activeTab === 'details' && <TicketDetails ticket={ticket} />}
              {activeTab === 'comments' && <TicketComments ticketId={ticket.id} />}
              {activeTab === 'activity' && <TicketActivity ticketId={ticket.id} />}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-lg-3">
          <TicketSidebar ticket={ticket} onAssign={openModal} />
        </div>
      </div>

            {/* Assign Ticket Modal */}
      <AssignTicketModal
        isOpen={showAssignModal}
        onClose={() => setShowAssignModal(false)}
        onAssign={handleAssign}
        ticketId={ticket.id}
        currentAssignee={currentAssignee}
        currentDepartment={ticket.assignedDepartment}
      />
    </div>
  );
}
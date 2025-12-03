'use client';

import { useState, useEffect, Suspense } from 'react';
import { Ticket } from '@nexuscore/shared-types';

import TicketsHeader from '../../../components/tickets/TicketsHeader';
import TicketsFilter from '../../../components/tickets/TicketsFilter';
import TicketsTable from '../../../components/tickets/TicketsTable';
import TicketStats from '../../../components/tickets/TicketStats';
import CreateTicketModal from '../../../components/tickets/CreateTicketModal';
import { apiClient } from '../../../lib/api-client';
import LoadingSpinner from '../../../components/layout/LoadingSpinner';
import { useSearchParams } from 'next/navigation';
import { useToast } from '../../../components/toasts/ToastContainer';
import { useUser } from '@clerk/nextjs';

// Define the search params interface
interface SearchParams {
  status?: string;
  category?: string;
  priority?: string;
  assignedTo?: string;
  date?: string;
  department?: string;
  page?: string;
  [key: string]: string | undefined;
}

/**
 * TicketsPageContent - Main component that uses URL search params via useSearchParams hook
 * This is a Client Component that safely accesses URL parameters
 */
function TicketsPageContent() {
  const searchParams = useSearchParams();
  const { showToast } = useToast();
  const {user} =useUser();
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0
  });

  // Safely extract search params with null checks
  const statusParam = searchParams?.get('status') || '';
  const categoryParam = searchParams?.get('category') || '';
  const priorityParam = searchParams?.get('priority') || '';
  const assignedToParam = searchParams?.get('assignedTo') || '';
  const dateParam = searchParams?.get('date') || '';
  const departmentParam = searchParams?.get('department') || '';
  const pageParam = searchParams?.get('page') || '1';

  // Filters state with safe searchParams access
  const [filters, setFilters] = useState({
    status: statusParam,
    category: categoryParam,
    priority: priorityParam,
    assignedTo: assignedToParam,
    date: dateParam,
    department: departmentParam,
    search: '',
  });

  /**
   * Fetch tickets from API with current filters and pagination
   * Includes error handling and fallback data
   */
  const fetchTickets = async () => {
    try {
      setLoading(true);
      setError(null);

      // Build query parameters safely
      const queryParams: Record<string, string | number> = {
        page: pagination.page,
        limit: pagination.limit,
      };

      // Only add filters if they have values
      if (filters.status) queryParams.status = filters.status;
      if (filters.category) queryParams.category = filters.category;
      if (filters.priority) queryParams.priority = filters.priority;
      if (filters.assignedTo) queryParams.assignedTo = filters.assignedTo;
      if (filters.assignedTo == 'my-tickets') queryParams.assignedTo = user?.id;
      if (filters.department) queryParams.assignedDepartment = filters.department;
      

      console.log(queryParams);
      
      const response = await apiClient.getTickets(queryParams);

      // Validate response data structure
      if (!response || typeof response !== 'object') {
        throw new Error('Invalid response format from server');
      }

      setTickets(Array.isArray(response.data) ? response.data : []);
      setPagination(prev => ({
        ...prev,
        ...(response.pagination || {})
      }));

    } catch (err) {
      console.error('❌ Failed to fetch tickets:', err);
      setError(
        err instanceof Error 
          ? `Failed to load tickets: ${err.message}`
          : 'Failed to load tickets. Please try again.'
      );
      
      // Fallback to mock data for better UX
      setTickets(getFallbackTickets());
      setPagination(prev => ({ ...prev, total: 8, totalPages: 1 }));
    } finally {
      setLoading(false);
    }
  };

  /**
   * Handle creating a new ticket
   * Includes validation and error handling
   */
  const handleCreateTicket = async (ticketData: any) => {
    try {
      setSubmitting(true);
      // Validate ticket data before submission
      if (!ticketData.title?.trim()) {
        throw new Error('Ticket title is required');
      }
      if (!ticketData.description?.trim()) {
        throw new Error('Ticket description is required');
      }

      await apiClient.createTicket(ticketData);
      await fetchTickets(); // Refresh the list
      setIsCreateModalOpen(false);
      
      //show a toast notification here
      showToast({
        title: 'New Ticket',
        message: 'Ticket has been created successfully!',
        type: 'success',
        date: new Date().toISOString(),
        delay: 4000 // 3 seconds
      });
      
    } catch (err) {
      showToast({
        title: 'Error',
        message: 'Failed to create ticket. Please try again.',
        type: 'error',
        date: new Date().toISOString(),
        autoHide: true // Manual close required
      });
      throw new Error(
        err instanceof Error 
          ? err.message 
          : 'Failed to create ticket. Please try again.'
      );
    }
    finally{
      setSubmitting(false);
    }
  };

  /**
   * Handle filter changes with validation
   */
  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    // Validate filter values before updating
    const validatedFilters: Partial<typeof filters> = {};
    
    if (newFilters.status !== undefined) {
      validatedFilters.status = typeof newFilters.status === 'string' ? newFilters.status : '';
    }
    
    if (newFilters.category !== undefined) {
      validatedFilters.category = typeof newFilters.category === 'string' ? newFilters.category : '';
    }
    
    if (newFilters.priority !== undefined) {
      validatedFilters.priority = typeof newFilters.priority === 'string' ? newFilters.priority : '';
    }

    if (newFilters.date !== undefined) {
      validatedFilters.date = typeof newFilters.date === 'string' ? newFilters.date : '';
    }

    if (newFilters.assignedTo !== undefined) {
      validatedFilters.assignedTo = typeof newFilters.assignedTo === 'string' ? newFilters.assignedTo : '';
    }

    if (newFilters.department !== undefined) {
      validatedFilters.department = typeof newFilters.department === 'string' ? newFilters.department : '';
    }
    
    if (newFilters.search !== undefined) {
      validatedFilters.search = typeof newFilters.search === 'string' ? newFilters.search : '';
    }

    setFilters(prev => ({ ...prev, ...validatedFilters }));
    setPagination(prev => ({ ...prev, page: 1 })); // Reset to first page on filter change
  };

  /**
   * Handle pagination changes with bounds checking
   */
  const handlePageChange = (newPage: number) => {
    // Validate page number
    if (newPage < 1) {
      console.warn('Page number cannot be less than 1');
      return;
    }
    
    if (pagination.totalPages > 0 && newPage > pagination.totalPages) {
      console.warn('Page number cannot exceed total pages');
      return;
    }

    setPagination(prev => ({ ...prev, page: newPage }));
  };

  /**
   * Clear all filters and reset to default state
   */
  const handleClearFilters = () => {
    setFilters({
      status: '',
      category: '',
      priority: '',
      assignedTo: '',
      date: '',
      department: '',
      search: '',
    });
    setPagination(prev => ({ ...prev, page: 1 }));
  };

  // Fetch tickets when filters or pagination changes
  useEffect(() => {
    fetchTickets();
  }, [filters, pagination.page]);

  // Sync URL searchParams with component state on initial load
  useEffect(() => {
    // Update filters from URL params on component mount
    const initialFilters = {
      status: statusParam,
      category: categoryParam,
      priority: priorityParam,
      assignedTo: assignedToParam,
      date: dateParam,
      department: departmentParam,
      search: '',
    };
    
    setFilters(initialFilters);
    
    // Set initial page from URL if provided
    if (pageParam) {
      const page = parseInt(pageParam);
      if (!isNaN(page) && page > 0) {
        setPagination(prev => ({ ...prev, page }));
      }
    }
  }, [statusParam, categoryParam, priorityParam, assignedToParam, dateParam, departmentParam, pageParam]);

  /**
   * Render error state when tickets fail to load and no data is available
   */
  if (error && tickets.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md mx-auto p-6">
          <div className="text-danger mb-4">
            <i className="bi bi-exclamation-triangle text-4xl"></i>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Unable to Load Tickets
          </h3>
          <p className="text-gray-600 mb-4">
            {error}
          </p>
          <div className="flex gap-3 justify-center">
            <button 
              onClick={fetchTickets}
              className="btn btn-primary"
              disabled={loading}
            >
              <i className="bi bi-arrow-clockwise me-2"></i>
              {loading ? 'Loading...' : 'Try Again'}
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="btn btn-outline-secondary"
            >
              <i className="bi bi-arrow-repeat me-2"></i>
              Refresh Page
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 tickets-page">
      {/* Header Section */}
      <TicketsHeader 
        ticketCount={pagination.total}
        onCreateTicket={() => setIsCreateModalOpen(true)}
      />

      <div className="container-fluid py-4">
        <div className="row">
          {/* Main Content */}
          <div className="col-12 col-xl-9">
            <div className="row">
              {/* Statistics Cards */}
              <div className="col-12 mb-6">
                <TicketStats 
                  totalTickets={pagination.total}
                />
              </div>

              {/* Filters */}
              <div className="col-12 mb-6">
                <TicketsFilter
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                />
              </div>

              {/* Tickets Table */}
              <div className="col-12">
                <TicketsTable
                  tickets={tickets}
                  loading={loading}
                  pagination={pagination}
                  onPageChange={handlePageChange}
                  onRefresh={fetchTickets}
                  error={error}
                />
              </div>
            </div>
          </div>

          {/* Sidebar - Quick Actions & Info */}
          <div className="col-12 col-xl-3">
            <div className="sticky-top" style={{ top: '100px' }}>
              <QuickActionsSidebar 
                onCreateTicket={() => setIsCreateModalOpen(true)}
                loading={loading}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Create Ticket Modal */}
      <CreateTicketModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateTicket}
        loading={isSubmitting}
      />
    </div>
  );
}

/**
 * QuickActionsSidebar - Reusable sidebar component
 */
function QuickActionsSidebar({ 
  onCreateTicket, 
  loading 
}: { 
  onCreateTicket: () => void;
  loading: boolean;
}) {
  return (
    <>
      <div className="modern-card">
        <div className="card-header">
          <h5 className="card-title mb-0">
            <i className="bi bi-lightning-charge text-warning me-2"></i>
            Quick Actions
          </h5>
        </div>
        <div className="card-body">
          <div className="d-grid gap-2">
            <button 
              className="btn btn-primary btn-sm"
              onClick={onCreateTicket}
              disabled={loading}
            >
              <i className="bi bi-plus-circle me-2"></i>
              {loading ? 'Creating...' : 'New Ticket'}
            </button>
            <button 
              className="btn btn-outline-secondary btn-sm"
              disabled={loading}
            >
              <i className="bi bi-download me-2"></i>
              Export Tickets
            </button>
            <button 
              className="btn btn-outline-secondary btn-sm"
              disabled={loading}
            >
              <i className="bi bi-funnel me-2"></i>
              Save Filter
            </button>
          </div>
        </div>
      </div>

      {/* Support Info */}
      <div className="modern-card mt-4">
        <div className="card-header">
          <h5 className="card-title mb-0">
            <i className="bi bi-headset text-primary me-2"></i>
            Support Info
          </h5>
        </div>
        <div className="card-body">
          <div className="space-y-3">
            <div className="d-flex align-items-center">
              <i className="bi bi-clock-history text-muted me-2"></i>
              <small className="text-muted2">Avg. Response: 2.5 hours</small>
            </div>
            <div className="d-flex align-items-center">
              <i className="bi bi-check-circle text-success me-2"></i>
              <small className="text-muted2">85% Resolution Rate</small>
            </div>
            <div className="d-flex align-items-center">
              <i className="bi bi-people text-info me-2"></i>
              <small className="text-muted2">12 Agents Online</small>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

/**
 * Fallback tickets data for when API is unavailable
 */
function getFallbackTickets(): Ticket[] {
  return [
    {
      id: '1',
      title: 'Login issue with new update',
      description: 'Users unable to login after the latest system update',
      category: 'technical',
      priority: 'high',
      status: 'open',
      createdBy: 'user-123',
      assignedTo: 'tech-support-1',
      assignedDepartment: 'dept-it',
      slaStatus: 'within_sla',
      createdAt: new Date(Date.now() - 1000 * 60 * 30),
      updatedAt: new Date(),
      isActive: true
    },
    {
      id: '2',
      title: 'Monitor replacement request',
      description: 'Need a new monitor for workstation setup',
      category: 'facilities',
      priority: 'medium',
      status: 'in_progress',
      createdBy: 'user-456',
      assignedTo: 'facilities-1',
      assignedDepartment: 'dept-facilities',
      slaStatus: 'within_sla',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
      updatedAt: new Date(),
      isActive: true
    },
    {
      id: '3',
      title: 'Payroll query - overtime hours',
      description: 'Clarification needed for overtime hour calculation',
      category: 'finance',
      priority: 'medium',
      status: 'open',
      createdBy: 'user-789',
      assignedTo: 'finance-1',
      assignedDepartment: 'dept-finance',
      slaStatus: 'within_sla',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5),
      updatedAt: new Date(),
      isActive: true
    },
    
        {
          id: '4',
          title: 'Login issue with new update',
          description: 'Users unable to login after the latest system update. Error message shows "Invalid credentials" even with correct password.',
          category: 'technical',
          priority: 'high',
          status: 'open',
          createdBy: 'user-123',
          assignedTo: 'tech-support-1',
          assignedDepartment: 'dept-it',
          slaStatus: 'within_sla',
          createdAt: new Date('2024-01-15T10:30:00Z'),
          updatedAt: new Date('2024-01-15T10:30:00Z'),
          isActive: true
        },
        {
          id: '5',
          title: 'Monitor replacement request',
          description: 'Need a new monitor for workstation setup. Current monitor has flickering issues.',
          category: 'facilities',
          priority: 'medium',
          status: 'in_progress',
          createdBy: 'user-456',
          assignedTo: 'facilities-1',
          assignedDepartment: 'dept-facilities',
          slaStatus: 'within_sla',
          createdAt: new Date('2024-01-14T14:20:00Z'),
          updatedAt: new Date('2024-01-15T09:15:00Z'),
          isActive: true
        },
        {
          id: '6',
          title: 'Payroll query - overtime hours',
          description: 'Clarification needed for overtime hour calculation in last payroll cycle.',
          category: 'finance',
          priority: 'medium',
          status: 'open',
          createdBy: 'user-789',
          assignedTo: undefined,
          assignedDepartment: 'dept-finance',
          slaStatus: 'within_sla',
          createdAt: new Date('2024-01-15T08:45:00Z'),
          updatedAt: new Date('2024-01-15T08:45:00Z'),
          isActive: true
        },
    {
      id: '7',
      title: 'Login issue with new update',
      description: 'Users unable to login after the latest system update',
      category: 'technical',
      priority: 'high',
      status: 'open',
      createdBy: 'user-123',
      assignedTo: 'tech-support-1',
      assignedDepartment: 'dept-it',
      slaStatus: 'within_sla',
      createdAt: new Date(Date.now() - 1000 * 60 * 30),
      updatedAt: new Date(),
      isActive: true
    },
    {
      id: '8',
      title: 'Monitor replacement request',
      description: 'Need a new monitor for workstation setup',
      category: 'facilities',
      priority: 'medium',
      status: 'in_progress',
      createdBy: 'user-456',
      assignedTo: 'facilities-1',
      assignedDepartment: 'dept-facilities',
      slaStatus: 'within_sla',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2),
      updatedAt: new Date(),
      isActive: true
    }
  ];
}

/**
 * Loading state for Suspense fallback
 */
function TicketsLoadingState() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <LoadingSpinner size="lg" />
        <p className="text-gray-600 mt-4">Loading tickets...</p>
      </div>
    </div>
  );
}

/**
 * Main Tickets Page Component with Suspense Boundary
 * This handles the searchParams properly using useSearchParams hook
 */
export default function TicketsPage() {
  return (
    <Suspense fallback={<TicketsLoadingState />}>
      <TicketsPageContent />
    </Suspense>
  );
}
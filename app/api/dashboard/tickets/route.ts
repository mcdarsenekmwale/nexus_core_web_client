import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';
import { validateDashboardAccess } from '../../../../lib/auth/middleware';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';

/**
 * GET /api/dashboard/tickets
 * Get recent tickets for dashboard display
 * Optimized for dashboard with limited fields and caching
 */
export async function GET(request: NextRequest) {
  return withErrorHandler(async () => {
    // Validate user access
    const authError = await validateDashboardAccess(request);
    if (authError) {
      return authError;
    }

    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '5');
    const timeframe = searchParams.get('timeframe') || 'today';
    const userId = searchParams.get('userId'); // For user-specific tickets
    const priority = searchParams.get('priority'); // Filter by priority

    try {
      // Build query parameters for ticket service
      const queryParams = new URLSearchParams({
        limit: limit.toString(),
        timeframe,
        ...(priority && { priority }),
        ...(userId && { assignedTo: userId })
      });

      const response = await fetch(`/api/${BASE_URL}/dashboard/tickets?${queryParams}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 30, // Revalidate every 30 seconds for recent tickets
          tags: ['dashboard', 'tickets'] 
        }
      });

      let ticketsData;

      if (response.ok) {
        const data = await response.json();
        console.info(data)
        ticketsData = Array.isArray(data) ? data : data.tickets || getFallbackTickets(limit, timeframe);
      } else {
        // Use fallback data if API is unavailable
        console.warn('Dashboard tickets API unavailable, using fallback data');
        ticketsData = getFallbackTickets(limit, timeframe);
      }

      // Transform and enhance ticket data for dashboard display
      const enhancedTickets = ticketsData.map((ticket: any) => ({
        id: ticket.id,
        title: ticket.title,
        description: ticket.description,
        category: ticket.category,
        priority: ticket.priority,
        status: ticket.status,
        createdBy: ticket.createdBy,
        assignedTo: ticket.assignedTo,
        assignedDepartment: ticket.assignedDepartment,
        slaStatus: ticket.slaStatus,
        createdAt: ticket.createdAt,
        updatedAt: ticket.updatedAt,
        isActive: ticket.isActive,
        // Enhanced fields for dashboard
        urgency: calculateUrgency(ticket.priority, ticket.createdAt),
        timeOpen: calculateTimeOpen(ticket.createdAt),
        assigneeName: getAssigneeName(ticket.assignedTo), // Would come from user service
        categoryIcon: getCategoryIcon(ticket.category)
      }));

      return NextResponse.json({
        success: true,
        data: enhancedTickets,
        metadata: {
          total: enhancedTickets.length,
          limit,
          timeframe,
          hasMore: enhancedTickets.length >= limit,
          ...(!response.ok && { source: 'fallback' })
        }
      });

    } catch (error) {
      console.error('Dashboard tickets fetch error:', error);
      
      return NextResponse.json({
        success: true,
        data: getFallbackTickets(limit, timeframe),
        message: 'Using fallback tickets data',
        warning: 'Tickets service temporarily unavailable'
      });
    }
  });
}

/**
 * Calculate ticket urgency based on priority and creation time
 */
function calculateUrgency(priority: string, createdAt: string): 'low' | 'medium' | 'high' | 'critical' {
  const now = new Date();
  const created = new Date(createdAt);
  const hoursOpen = (now.getTime() - created.getTime()) / (1000 * 60 * 60);

  const urgencyMap: Record<string, number> = {
    low: 24,    // Low priority tickets become urgent after 24 hours
    medium: 12,  // Medium after 12 hours
    high: 6,     // High after 6 hours
    critical: 2  // Critical after 2 hours
  };

  const threshold = urgencyMap[priority] || 24;
  
  if (hoursOpen > threshold * 2) return 'critical';
  if (hoursOpen > threshold) return 'high';
  if (hoursOpen > threshold / 2) return 'medium';
  return 'low';
}

/**
 * Calculate how long a ticket has been open
 */
function calculateTimeOpen(createdAt: string): string {
  const now = new Date();
  const created = new Date(createdAt);
  const diffMs = now.getTime() - created.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffHours / 24);

  if (diffDays > 0) {
    return `${diffDays} day${diffDays > 1 ? 's' : ''}`;
  } else if (diffHours > 0) {
    return `${diffHours} hour${diffHours > 1 ? 's' : ''}`;
  } else {
    return 'Less than 1 hour';
  }
}

/**
 * Get assignee name (mock - would call user service in real app)
 */
function getAssigneeName(assigneeId?: string): string {
  if (!assigneeId) return 'Unassigned';
  
  const assigneeMap: Record<string, string> = {
    'tech-support-1': 'Sarah Chen',
    'facilities-1': 'Mike Rodriguez',
    'hr-support-1': 'Jessica Williams',
    'finance-1': 'David Kim'
  };
  
  return assigneeMap[assigneeId] || 'Team Member';
}

/**
 * Get category icon for UI display
 */
function getCategoryIcon(category: string): string {
  const iconMap: Record<string, string> = {
    technical: '🔧',
    hr: '👥',
    facilities: '🏢',
    finance: '💰'
  };
  
  return iconMap[category] || '📋';
}

/**
 * Fallback tickets data
 */
function getFallbackTickets(limit: number, timeframe: string) {
  const baseTickets = [
    {
      id: '1',
      title: 'Login issue with new update',
      description: 'Users unable to login after the latest system update',
      category: 'technical',
      priority: 'high',
      status: 'open',
      createdBy: 'user-123',
      assignedTo: 'tech-support-1',
      assignedDepartment: 'it',
      slaStatus: 'within_sla',
      createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
      updatedAt: new Date().toISOString(),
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
      assignedDepartment: 'facilities',
      slaStatus: 'within_sla',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
      updatedAt: new Date().toISOString(),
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
      assignedDepartment: 'finance',
      slaStatus: 'within_sla',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
      updatedAt: new Date().toISOString(),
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
          assignedDepartment: 'it',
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
          assignedDepartment: 'facilities',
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
          assignedDepartment: 'finance',
          slaStatus: 'within_sla',
          createdAt: new Date('2024-01-15T08:45:00Z'),
          updatedAt: new Date('2024-01-15T08:45:00Z'),
          isActive: true
        }
      
  ];

  return baseTickets.slice(0, limit);
}
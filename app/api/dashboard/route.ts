import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandler } from '../../../lib/error-handler';
import { validateDashboardAccess } from '../../../lib/auth/middleware';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3000/api';

/**
 * GET /api/dashboard
 * Get comprehensive dashboard data including stats, tickets, and activity
 * This aggregates data from multiple services for the dashboard view
 */
export async function GET(request: NextRequest) {
  return withErrorHandler(async () => {
    // Validate user access to dashboard
    const authError = await validateDashboardAccess(request);
    if (authError) {
      return authError;
    }

    const { searchParams } = new URL(request.url);
    const timeframe = searchParams.get('timeframe') || 'today';
    const userId = searchParams.get('userId'); // For personalized dashboard

    try {
      // Fetch all dashboard data in parallel for better performance
      const [statsResponse, ticketsResponse, activityResponse] = await Promise.allSettled([
        // Dashboard statistics
        fetch(`${BASE_URL}/dashboard/stats?timeframe=${timeframe}${userId ? `&userId=${userId}` : ''}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'API-Key': process.env.DATA_API_KEY || '',
          },
        }),
        
        // Recent tickets
        fetch(`${BASE_URL}/dashboard/tickets?limit=5&timeframe=${timeframe}${userId ? `&userId=${userId}` : ''}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'API-Key': process.env.DATA_API_KEY || '',
          },
        }),
        
        // Team activity
        fetch(`${BASE_URL}/dashboard/activity?limit=10&timeframe=${timeframe}`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'API-Key': process.env.DATA_API_KEY || '',
          },
        })
      ]);

      // Process statistics response
      let statsData = getDefaultStats();
      if (statsResponse.status === 'fulfilled' && statsResponse.value.ok) {
        statsData = await statsResponse.value.json();
      } else {
        console.warn('Failed to fetch dashboard stats, using default data');
      }

      // Process tickets response
      let ticketsData = { tickets: [] };
      if (ticketsResponse.status === 'fulfilled' && ticketsResponse.value.ok) {
        ticketsData = await ticketsResponse.value.json();
      } else {
        console.warn('Failed to fetch recent tickets, using default data');
      }

      // Process activity response
      let activityData = { activities: [] };
      if (activityResponse.status === 'fulfilled' && activityResponse.value.ok) {
        activityData = await activityResponse.value.json();
      } else {
        console.warn('Failed to fetch team activity, using default data');
      }

      const dashboardData = {
        stats: statsData,
        recentTickets: ticketsData.tickets || ticketsData,
        teamActivity: activityData.activities || activityData,
        timeframe,
        lastUpdated: new Date().toISOString(),
        dataSources: {
          stats: statsResponse.status === 'fulfilled' && statsResponse.value.ok,
          tickets: ticketsResponse.status === 'fulfilled' && ticketsResponse.value.ok,
          activity: activityResponse.status === 'fulfilled' && activityResponse.value.ok,
        }
      };

      return NextResponse.json({
        success: true,
        data: dashboardData,
        message: 'Dashboard data fetched successfully'
      });

    } catch (error) {
      console.error('Dashboard data aggregation error:', error);
      
      // Return fallback data if aggregation fails
      return NextResponse.json({
        success: true,
        data: getFallbackDashboardData(timeframe),
        message: 'Using fallback dashboard data',
        warning: 'Some services may be temporarily unavailable'
      });
    }
  });
}

/**
 * Default statistics when services are unavailable
 */
function getDefaultStats() {
  return {
    pendingTickets: 0,
    teamMembers: 0,
    activeProjects: 0,
    upcomingLeaves: 0,
    highPriorityTickets: 0,
    resolvedThisWeek: 0,
    averageResponseTime: '0h',
    customerSatisfaction: 0
  };
}

/**
 * Comprehensive fallback data for dashboard
 */
function getFallbackDashboardData(timeframe: string) {
  const baseDate = new Date();
  
  return {
    stats: {
      pendingTickets: 12,
      teamMembers: 47,
      activeProjects: 8,
      upcomingLeaves: 5,
      highPriorityTickets: 3,
      resolvedThisWeek: 18,
      averageResponseTime: '2.5h',
      customerSatisfaction: 4.2
    },
    recentTickets: [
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
        createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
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
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
        updatedAt: new Date().toISOString(),
        isActive: true
      }
    ],
    teamActivity: [
      {
        id: '1',
        type: 'ticket_created',
        user:{ 
          name:'John Doe',
          avatar: '/avatars/john.jpg'
        },
        description: 'created a new support ticket',
        timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(), // 15 minutes ago
        metadata: { ticketId: '123', ticketTitle: 'Login issue' }
      },
      {
        id: '2',
        type: 'leave_requested',
        user: {
          name:'Jane Smith',
          avatar: '/avatars/jane.jpg'
        },
        description: 'requested vacation time',
        timestamp: new Date(Date.now() - 1000 * 60 * 60).toISOString(), // 1 hour ago
        metadata: { leaveId: '456', duration: '5 days' }
      },
      {
        id: '3',
        type: 'asset_assigned',
        user: {
          name: 'Mike Johnson',
          avatar: '/avatars/mike.jpg'
        },
        description: 'was assigned a new laptop',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3 hours ago
        metadata: { assetId: '789', assetName: 'MacBook Pro' }
      }
    ],
    timeframe,
    lastUpdated: new Date().toISOString(),
    dataSources: {
      stats: false,
      tickets: false,
      activity: false
    }
  };
}
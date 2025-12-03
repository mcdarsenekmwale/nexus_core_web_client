import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';
import { validateDashboardAccess } from '../../../../lib/auth/middleware';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';

/**
 * GET /api/dashboard/activity
 * Get team activity feed for dashboard
 * Shows recent actions across the platform
 */
export async function GET(request: NextRequest) {
  return withErrorHandler(async () => {
    // Validate user access
    const authError = await validateDashboardAccess(request);
    if (authError) {
      return authError;
    }

    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const limit = parseInt(searchParams.get('limit') || '10');
    const timeframe = searchParams.get('timeframe') || 'today';
    const department = searchParams.get('department'); // Filter by department

    try {
      // Build query parameters for activity service
      const queryParams = new URLSearchParams({
        limit: limit.toString(),
        timeframe,
        userId,
        ...(department && { department })
      });

      const response = await fetch(`/api/${BASE_URL}/dashboard/activity?${queryParams}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 15, // Revalidate every 15 seconds for real-time activity
          tags: ['dashboard', 'activity', `user-${userId}`] 
        }
      });

      let activityData;

      if (response.ok) {
        const data = await response.json();
        activityData = Array.isArray(data) ? data : data.activities || data;
      } else {
        // Use fallback data if API is unavailable
        console.warn('Dashboard activity API unavailable, using fallback data');
        activityData = getFallbackActivity(5, timeframe);
      }

      // Transform and enhance activity data
      const enhancedActivity = activityData.map((activity: any) => ({
        id: activity.id,
        type: activity.type,
        user:{
            name: activity.user,
            role: 'user',
            avatar: activity.userAvatar || getDefaultAvatar(activity.user)
        },
        description: activity.description,
        timestamp:  new Date(activity.timestamp),
        metadata: activity.metadata,
        // Enhanced fields
        relativeTime: getRelativeTime(activity.timestamp),
        actionIcon: getActionIcon(activity.type),
        priority: getActivityPriority(activity.type),
        department: activity.metadata?.department || getDepartmentFromUser(activity.user)
      }));

      // Sort by timestamp (most recent first)
      enhancedActivity.sort((a: any, b: any) => 
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      );

      return NextResponse.json({
        success: true,
        data: enhancedActivity,
        metadata: {
          total: enhancedActivity.length,
          limit,
          timeframe,
          departments: [...new Set(enhancedActivity.map((a: any) => a.department))],
          ...(!response.ok && { source: 'fallback' })
        }
      });

    } catch (error) {
      console.error('Dashboard activity fetch error:', error);
      console.log(error);
      return NextResponse.json({
        success: true,
        data: getFallbackActivity(5, timeframe),
        message: 'Using fallback activity data',
        warning: 'Activity service temporarily unavailable'
      });
    }
  });
}

/**
 * Get relative time string (e.g., "2 hours ago")
 */
function getRelativeTime(timestamp: string): string {
  const now = new Date();
  const time = new Date(timestamp);
  const diffMs = now.getTime() - time.getTime();
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return time.toLocaleDateString();
}

/**
 * Get icon for activity type
 */
function getActionIcon(activityType: string): string {
  const iconMap: Record<string, string> = {
    ticket_created: '🎫',
    ticket_updated: '✏️',
    ticket_resolved: '✅',
    leave_requested: '🏖️',
    leave_approved: '👍',
    asset_assigned: '💻',
    project_created: '📁',
    comment_added: '💬',
    user_joined: '👋',
    milestone_reached: '🎯'
  };
  
  return iconMap[activityType] || '📝';
}

/**
 * Get priority for activity item (for styling)
 */
function getActivityPriority(activityType: string): 'low' | 'medium' | 'high' {
  const priorityMap: Record<string, 'low' | 'medium' | 'high'> = {
    ticket_created: 'high',
    ticket_resolved: 'medium',
    leave_approved: 'medium',
    asset_assigned: 'medium',
    milestone_reached: 'high',
    user_joined: 'low'
  };
  
  return priorityMap[activityType] || 'low';
}

/**
 * Get default avatar URL
 */
function getDefaultAvatar(username: string): string {
  const colors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7'];
  const color = colors[username.length % colors.length];
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=${color.slice(1)}&color=fff`;
}

/**
 * Mock department assignment
 */
function getDepartmentFromUser(username: string): string {
  const departmentMap: Record<string, string> = {
    'John Doe': 'Engineering',
    'Jane Smith': 'HR',
    'Mike Johnson': 'IT',
    'Sarah Chen': 'Support',
    'David Kim': 'Finance'
  };
  
  return departmentMap[username] || 'General';
}

/**
 * Fallback activity data
 */
function getFallbackActivity(limit: number, timeframe: string) {
  const baseTime = new Date();
  
  return [
    {
      id: '1',
      type: 'ticket_created',
      user: {
        name: 'Sarah Chen',
        role: 'Software Engineer',
        avatar: 'SC'
      },
      description: 'created a new support ticket',
      timestamp: new Date(Date.now() - 1000 * 60 * 5), // 5 minutes ago
      metadata: {
        ticketId: 'TKT-001',
        title: 'Server deployment issue'
      }
    },
    {
      id: '2',
      type: 'leave_requested',
      user: {
        name: 'Mike Rodriguez',
        role: 'Product Manager',
        avatar: 'MR'
      },
      description: 'requested time off',
      timestamp: new Date(Date.now() - 1000 * 60 * 15), // 15 minutes ago
      metadata: {
        startDate: '2024-01-15',
        endDate: '2024-01-19'
      }
    },
    {
      id: '3',
      type: 'asset_assigned',
      user: {
        name: 'IT Department',
        role: 'System Admin',
        avatar: 'IT'
      },
      description: 'assigned new equipment',
      timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
      metadata: {
        assetId: 'AST-456',
        assetType: 'MacBook Pro'
      }
    },
    {
      id: '4',
      type: 'project_updated',
      user: {
        name: 'Alex Thompson',
        role: 'Team Lead',
        avatar: 'AT'
      },
      description: 'updated project deliverables',
      timestamp: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
      metadata: {
        projectId: 'PRJ-789',
        projectName: 'Q1 Launch'
      }
    },
    {
      id: '5',
      type: 'user_joined',
      user: {
        name: 'Jessica Wang',
        role: 'UX Designer',
        avatar: 'JW'
      },
      description: 'joined the design team',
      timestamp: new Date(Date.now() - 1000 * 60 * 120), // 2 hours ago
    },
    {
      id: '7',
      type: 'ticket_created',
      user: {name:'John Doe', role:'user'},
      description: 'created a new support ticket',
      timestamp: new Date(baseTime.getTime() - 1000 * 60 * 15).toISOString(),
      metadata: { 
        ticketId: '123', 
        ticketTitle: 'Login issue with new update',
        department: 'Engineering'
      }
    },
    {
      id: '8',
      type: 'leave_requested',
      user: {name:'Jane Smith', role:'user'},
      description: 'requested vacation time',
      timestamp: new Date(baseTime.getTime() - 1000 * 60 * 60).toISOString(),
      metadata: { 
        leaveId: '456', 
        duration: '5 days',
        department: 'HR'
      }
    },
    {
      id: '9',
      type: 'asset_assigned',
      user: {name:'Mike Johnson', role:'user'},
      description: 'was assigned a new laptop',
      timestamp: new Date(baseTime.getTime() - 1000 * 60 * 60 * 3).toISOString(),
      metadata: { 
        assetId: '789', 
        assetName: 'MacBook Pro',
        department: 'IT'
      }
    },
    {
      id: '10',
      type: 'ticket_resolved',
      user:{name: 'Sarah Chen', role:'user'},
      description: 'resolved a high priority ticket',
      timestamp: new Date(baseTime.getTime() - 1000 * 60 * 60 * 5).toISOString(),
      metadata: { 
        ticketId: '101', 
        ticketTitle: 'Server downtime issue',
        department: 'Support'
      }
    }
  ].slice(0, limit);
}
export const dynamic = 'force-dynamic'
import { withErrorHandler } from '../../../../../lib/error-handler';
import { NextRequest, NextResponse } from 'next/server';
import { useAuth } from '@clerk/nextjs';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'user-service';

/**
 * GET /api/v1/users/[id]/activity
 * Get user activity log
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { userId, orgId } = useAuth();
    
    if (!userId) {
      return NextResponse.json({ error: 'UnuseAuthorized' }, { status: 401 });
    }

    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    try {

      const type = searchParams.get('type'); // Filter by activity type
      const startDate = searchParams.get('startDate');
      const endDate = searchParams.get('endDate');

      const queryParams = new URLSearchParams();
      queryParams.append('page', page.toString());
      queryParams.append('limit', limit.toString());
      if (type) queryParams.append('type', type);
      if (startDate) queryParams.append('startDate', startDate);
      if (endDate) queryParams.append('endDate', endDate);

      const res = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/users/${params.id}/activity?${queryParams}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
          'X-User-ID': userId,
          'X-Org-ID': orgId || '',
        },
      });

      if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();

      return NextResponse.json({
        success: true,
        data: {
          activities: data.activities || [],
          pagination: {
            page: data.page || page,
            limit: data.limit || limit,
            total: data.total || 0,
            totalPages: data.totalPages || 1
          }
        },
        timestamp: new Date().toISOString()
      });

    } catch (error: any) {
      console.error(`Error fetching user activity for ${params.id}:`, error);
      
      if (process.env.NODE_ENV === 'development') {
        // Mock activity for development
        const mockActivities = [
          {
            id: '1',
            type: 'task_create',
            description: 'Created new task: API Integration',
            details: { taskId: 'task_123', projectId: 'project_456' },
            ipAddress: '192.168.1.100',
            userAgent: 'Chrome/120.0.0.0',
            createdAt: new Date('2024-01-28T14:30:00Z').toISOString()
          },
          {
            id: '2',
            type: 'task_update',
            description: 'Updated task: Design Homepage Layout',
            details: { taskId: 'task_456', changes: ['status', 'progress'] },
            ipAddress: '192.168.1.100',
            userAgent: 'Chrome/120.0.0.0',
            createdAt: new Date('2024-01-28T10:15:00Z').toISOString()
          },
          {
            id: '3',
            type: 'login',
            description: 'Logged in from Chrome on Windows',
            details: { location: 'New York, US', device: 'Desktop' },
            ipAddress: '192.168.1.100',
            userAgent: 'Chrome/120.0.0.0',
            createdAt: new Date('2024-01-28T09:00:00Z').toISOString()
          }
        ];

        return NextResponse.json({
          success: true,
          data: {
            activities: mockActivities.slice(0, limit),
            pagination: {
              page,
              limit,
              total: mockActivities.length,
              totalPages: Math.ceil(mockActivities.length / limit)
            }
          },
          timestamp: new Date().toISOString()
        });
      }

      throw error;
    }
  });
}
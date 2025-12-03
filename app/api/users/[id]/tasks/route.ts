export const dynamic = 'force-dynamic'
import { withErrorHandler } from '../../../../../lib/error-handler';
import { NextRequest, NextResponse } from 'next/server';
import { useAuth } from '@clerk/nextjs';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service';

/**
 * GET /api/v1/users/[id]/tasks
 * Get tasks assigned to a user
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

      const status = searchParams.get('status');
      const priority = searchParams.get('priority');
      const projectId = searchParams.get('projectId');
      const overdueOnly = searchParams.get('overdueOnly') === 'true';

      const queryParams = new URLSearchParams();
      queryParams.append('page', page.toString());
      queryParams.append('limit', limit.toString());
      queryParams.append('assigneeId', params.id);
      if (status) queryParams.append('status', status);
      if (priority) queryParams.append('priority', priority);
      if (projectId) queryParams.append('projectId', projectId);
      if (overdueOnly) queryParams.append('overdueOnly', 'true');

      const res = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tasks?${queryParams}`, {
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
          tasks: data.tasks || [],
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
      console.error(`Error fetching tasks for user ${params.id}:`, error);
      
      if (process.env.NODE_ENV === 'development') {
        // Mock tasks for development
        const mockTasks = [
          {
            id: '1',
            title: 'API Integration',
            description: 'Integrate user useAuthentication API with frontend',
            status: 'in-progress',
            priority: 'high',
            dueDate: new Date('2024-02-20').toISOString(),
            assigneeId: params.id,
            assigneeName: 'User Name',
            projectId: '2',
            projectName: 'Mobile App',
            estimatedHours: 12,
            actualHours: 6,
            progress: 60,
            createdAt: new Date('2024-01-22').toISOString(),
            updatedAt: new Date('2024-01-28').toISOString()
          },
          {
            id: '2',
            title: 'Database Optimization',
            description: 'Optimize database queries and add indexing',
            status: 'completed',
            priority: 'medium',
            dueDate: new Date('2024-02-10').toISOString(),
            assigneeId: params.id,
            assigneeName: 'User Name',
            projectId: '3',
            projectName: 'Performance',
            estimatedHours: 6,
            actualHours: 5,
            progress: 100,
            createdAt: new Date('2024-01-15').toISOString(),
            updatedAt: new Date('2024-01-28').toISOString()
          }
        ];

        return NextResponse.json({
          success: true,
          data: {
            tasks: mockTasks.slice(0, limit),
            pagination: {
              page,
              limit,
              total: mockTasks.length,
              totalPages: Math.ceil(mockTasks.length / limit)
            }
          },
          timestamp: new Date().toISOString()
        });
      }

      throw error;
    }
  });
}
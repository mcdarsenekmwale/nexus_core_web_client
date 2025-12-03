export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'task-service';

/**
 * GET /api/tasks/analytics
 * Fetches task analytics and statistics
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const projectId = searchParams.get('projectId');
    const timeframe = searchParams.get('timeframe') || 'month'; // week, month, quarter, year

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Build query parameters
    const queryParams = new URLSearchParams({
      userId,
      timeframe,
      ...(projectId && { projectId })
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/tasks/analytics?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 300, // Revalidate every 5 minutes
          tags: ['task-analytics', `user-${userId}`] 
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch task analytics: ${response.statusText}`);
    }

    const analytics = await response.json();

    return NextResponse.json({
      success: true,
      analytics,
      meta: {
        userId,
        timeframe,
        projectId: projectId || 'all',
        timestamp: new Date().toISOString()
      }
    });
  });
}
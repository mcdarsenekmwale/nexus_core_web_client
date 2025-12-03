export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3000';
const SERVICE_NAME = 'user-service';

/**
 * GET /api/team/stats
 * Fetches team statistics and overview data
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || 'today'; // today, week, month

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/team/stats?period=${period}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 60, // Revalidate every 60 seconds
          tags: ['team-stats', 'analytics'] 
        }
      }
    );

    if (!response.ok) {
      // Fallback to mock data if service is unavailable
      console.warn('Team stats service unavailable, returning mock data');
      const mockStats = {
        totalMembers: 47,
        activeToday: 42,
        onLeave: 5,
        departments: 6,
        attendanceRate: 89,
        newMembersThisWeek: 3,
        pendingRequests: 8,
        analytics: {
          weeklyGrowth: 2.5,
          monthlyGrowth: 12.8,
          activeRate: 89.4
        }
      };

      return NextResponse.json({
        success: true,
        ...mockStats,
        meta: {
          period,
          timestamp: new Date().toISOString(),
          source: 'mock-data'
        }
      });
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        period,
        timestamp: new Date().toISOString(),
        source: 'live-data'
      }
    });
  });
}
export const dynamic = 'force-dynamic'
import { withErrorHandler } from '../../../../../lib/error-handler';
import { NextRequest, NextResponse } from 'next/server';
import { useAuth } from '@clerk/nextjs';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'user-service';

/**
 * GET /api/v1/users/[id]/metrics
 * Get user performance metrics
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { userId, orgId } = useAuth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const searchParams = request.nextUrl.searchParams;
    try {

      const period = searchParams.get('period') || 'month'; // week, month, quarter, year
      const res = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/users/${params.id}/metrics?period=${period}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
          'X-User-ID': userId,
          'X-Org-ID': orgId || '',
        },
      });

      if (!res.ok) {
        if (res.status === 404) {
          return NextResponse.json({ error: 'User metrics not found' }, { status: 404 });
        }
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();

      return NextResponse.json({
        success: true,
        data: {
          metrics: data.metrics,
          period: period,
          generatedAt: data.generatedAt || new Date().toISOString()
        },
        timestamp: new Date().toISOString()
      });

    } catch (error: any) {
      console.error(`Error fetching user metrics for ${params.id}:`, error);
      
      if (process.env.NODE_ENV === 'development') {
        // Mock metrics for development
        const mockMetrics = {
          overallScore: 85,
          completionRate: 90,
          attendanceRate: 95,
          avgTaskTime: 2.5,
          qualityScore: 88,
          peerRating: 4.2,
          tasksCompleted: 38,
          tasksInProgress: 4,
          tasksOverdue: 2,
          totalHours: 156.5,
          productivityScore: 87,
          efficiencyScore: 89,
          trend: 'up',
          trendPercentage: 5.2
        };

        return NextResponse.json({
          success: true,
          data: {
            metrics: mockMetrics,
            period: searchParams.get('period') || 'month',
            generatedAt: new Date().toISOString()
          },
          timestamp: new Date().toISOString()
        });
      }

      throw error;
    }
  });
}
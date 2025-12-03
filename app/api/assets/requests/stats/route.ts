export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'asset-service';

/**
 * GET /api/assets/requests/stats
 * Fetches statistics for asset requests
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');
    const timeframe = searchParams.get('timeframe') || 'month';

    // Build query parameters
    const queryParams = new URLSearchParams({
      timeframe,
      ...(userId && { userId }),
      ...(status && { status })
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/requests/stats?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
          'X-Request-ID': crypto.randomUUID()
        },
        next: { 
          revalidate: 300, // Revalidate every 5 minutes
          tags: ['request-stats', `user-${userId || 'all'}`] 
        }
      }
    );

    if (!response.ok) {
      // Return mock data if API fails (for development)
      return NextResponse.json({
        success: true,
        stats: getMockStats(),
        meta: {
          userId,
          status,
          timeframe,
          timestamp: new Date().toISOString(),
          note: 'Using mock data - API unavailable'
        }
      });
    }

    const res = await response.json();

    return NextResponse.json({
      success: true,
      stats: res?.data,
      meta: {
        userId,
        status,
        timeframe,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * Mock stats data for development
 */
function getMockStats() {
  const now = new Date();
  const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
  
  return {
    total: 128,
    pending: 24,
    approved: 86,
    rejected: 12,
    fulfilled: 64,
    under_review: 8,
    cancelled: 6,
    avgResponseTime: 2.4, // hours
    completionRate: 75, // percentage
    trends: {
      total: { 
        value: 128, 
        change: '+12%',
        previousPeriod: 114 
      },
      pending: { 
        value: 24, 
        change: '-3%',
        previousPeriod: 27 
      },
      approved: { 
        value: 86, 
        change: '+18%',
        previousPeriod: 73 
      },
      responseTime: { 
        value: 2.4, 
        change: '-0.8h',
        previousPeriod: 3.2 
      }
    },
    breakdown: {
      byUrgency: {
        low: 32,
        medium: 64,
        high: 24,
        critical: 8
      },
      byAssetType: {
        laptop: 48,
        desktop: 24,
        monitor: 16,
        phone: 12,
        other: 28
      },
      byDepartment: {
        engineering: 42,
        sales: 28,
        marketing: 24,
        hr: 18,
        finance: 16
      }
    },
    timeSeries: {
      daily: [
        { date: '2024-01-01', requests: 4, approvals: 3 },
        { date: '2024-01-02', requests: 6, approvals: 5 },
        { date: '2024-01-03', requests: 5, approvals: 4 },
        { date: '2024-01-04', requests: 7, approvals: 6 },
        { date: '2024-01-05', requests: 8, approvals: 7 }
      ],
      monthly: [
        { month: 'Dec', requests: 114, approvals: 85 },
        { month: 'Jan', requests: 128, approvals: 86 }
      ]
    }
  };
}


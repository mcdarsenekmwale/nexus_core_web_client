import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service/v1/';

/**
 * GET /api/attendance/summary
 * Fetches attendance summary for a specific period
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const period = searchParams.get('period') || 'month';

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    if (!['week', 'month', 'year'].includes(period)) {
      return NextResponse.json(
        { success: false, error: 'Invalid period. Must be: week, month, or year' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/attendance/summary?userId=${userId}&period=${period}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 60, // Revalidate every 60 seconds
          tags: ['attendance-summary', `user-${userId}`] 
        }
      }
    );

    console.log(response);
    

    if (!response.ok) {
      console.error(response);
      
      throw new Error(`Failed to fetch attendance summary: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        period,
        userId,
        timestamp: new Date().toISOString()
      }
    });
  });
}


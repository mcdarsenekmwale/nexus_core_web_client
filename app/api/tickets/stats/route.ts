import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'ticket-service';

/**
 * GET /api/tickets/stats
 * Get ticket statistics and analytics
 */
export async function GET(request: NextRequest) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    
    // Optional timeframe for statistics
    const timeframe = searchParams.get('timeframe') || '30d'; // 7d, 30d, 90d, 1y

    const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tickets/stats/overview?timeframe=${timeframe}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      },
      next: { 
        revalidate: 300, // Revalidate every 5 minutes for stats
        tags: ['tickets', 'stats'] 
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch ticket statistics: ${response.statusText}`);
    }

    const xres = await response.json();

    return NextResponse.json({
      success: true,
      data: {
        overview: xres.data,
        timeframe,
        generatedAt: new Date().toISOString()
      }
    });
  });
}
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service/v1/';

/**
 * GET /api/holidays
 * Fetches company holidays for a specific year
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const year = searchParams.get('year');

    const queryParams = year ? `?year=${year}` : '';

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/attendance/holidays${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 86400, // Revalidate daily (holidays rarely change)
          tags: ['holidays', year ? `year-${year}` : 'current-year'] 
        }
      }
    );

    if (!response.ok) {
      // Fallback to static holidays if API fails
      const currentYear = year ? parseInt(year) : new Date().getFullYear();
      const staticHolidays = [
        {
          id: '1',
          name: 'New Year',
          date: `${currentYear}-01-01`,
          type: 'public',
          description: 'New Year Holiday',
          recurring: true
        },
        {
          id: '2',
          name: 'Christmas',
          date: `${currentYear}-12-25`,
          type: 'public',
          description: 'Christmas Holiday',
          recurring: true
        }
      ];

      return NextResponse.json({
        success: true,
        data: staticHolidays,
        meta: {
          source: 'static-fallback',
          year: currentYear,
          timestamp: new Date().toISOString()
        }
      });
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
      meta: {
        year: year || new Date().getFullYear(),
        timestamp: new Date().toISOString()
      }
    });
  });
}
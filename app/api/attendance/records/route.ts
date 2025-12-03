import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service/v1/';

/**
 * GET /api/attendance
 * Fetches user's attendance records with optional filtering
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const startDate = searchParams.get('startDate');
    const endDate = searchParams.get('endDate');
    const isActive = searchParams.get('isActive');
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '30';

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Build query parameters
    const queryParams = new URLSearchParams({
      userId,
      isActive,
      page,
      limit,
      ...(startDate && { startDate }),
      ...(endDate && { endDate })
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/attendance/records?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 30, // Revalidate every 30 seconds
          tags: ['attendance', `user-${userId}`] 
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch attendance records: ${response.statusText}`);
    }

    const data = await response.json();

    console.log(data);
    

    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        page: parseInt(page),
        limit: parseInt(limit),
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * POST /api/attendance
 * Handles clock-in operations
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();
    const { userId, location, ipAddress, notes } = body;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/attendance/clock-in`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({
          userId,
          location: location || null,
          ipAddress: ipAddress || null,
          notes: notes || null
        })
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.error || `Failed to clock in: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
      message: 'Successfully clocked in'
    }, { status: 201 });
  });
}
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service/v1/';

/**
 * GET /api/leave
 * Fetches leave requests with optional filtering
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '10';

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Build query parameters
    const queryParams = new URLSearchParams({
      userId,
      page,
      limit,
      ...(status && { status })
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}leave/user/${userId}?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 60, // Revalidate every 60 seconds
          tags: ['leave-requests', `user-${userId}`] 
        }
      }
    );

    if (!response.ok) {
      console.log(response.url);
      
      throw new Error(`Failed to fetch leave requests: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        page: parseInt(page),
        limit: parseInt(limit),
        userId,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * POST /api/leave
 * Creates a new leave request
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();
    const { userId, type, startDate, endDate, reason } = body;

    // Validate required fields
    if (!userId || !type || !startDate || !endDate || !reason) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'All fields are required: userId, type, startDate, endDate, reason' 
        },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/leave/apply`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({
          userId,
          type,
          startDate,
          endDate,
          reason
        })
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.error || `Failed to create leave request: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      message: 'Leave request submitted successfully'
    }, { status: 201 });
  });
}
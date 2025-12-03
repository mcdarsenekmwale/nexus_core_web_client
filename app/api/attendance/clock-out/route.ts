import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service/v1/';

/**
 * POST /api/attendance/clock-out
 * Handles clock-out operations for the current user
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();
    const { userId, notes } = body;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/attendance/clock-out`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({
          userId,
          notes: notes || null
        })
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.error || `Failed to clock out: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
      message: 'Successfully clocked out'
    });
  });
}
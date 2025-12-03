import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service/v1/';

/**
 * POST /api/attendance/break
 * Handles break operations (start/end)
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();
    const { userId, action } = body;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    if (!['start', 'end'].includes(action)) {
      return NextResponse.json(
        { success: false, error: 'Invalid action. Must be: start or end' },
        { status: 400 }
      );
    }

    const endpoint = action === 'start' ? 'break/start' : 'break/end';

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/attendance/${endpoint}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({ userId })
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.error || `Failed to ${action} break: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
      message: `Break ${action}ed successfully`
    });
  });
}
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service/v1/';

/**
 * GET /api/leave/balance
 * Fetches leave balance for a user
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/leave/users/${userId}/balance`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 3600, // Revalidate every hour (balance doesn't change frequently)
          tags: ['leave-balance', `user-${userId}`] 
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch leave balance: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        userId,
        timestamp: new Date().toISOString()
      }
    });
  });
}
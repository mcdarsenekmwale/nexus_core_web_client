export const dynamic = 'force-dynamic';
import { NextResponse, NextRequest } from 'next/server';
import { withErrorHandler, forwardToService, getUserIdFromRequest } from '../../../../lib/error-handler';

const SERVICE_NAME = 'notification-service';

/**
 * GET /api/settings/notifications
 * Fetches user notification preferences
 */
export async function GET(request: NextRequest) {
  return withErrorHandler(async () => {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/users/${userId}/notifications`,
      request,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        next: { 
          revalidate: 30, // Revalidate every 30 seconds
          tags: ['notifications', `user-${userId}`]
        }
      }
    );

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
      meta: {
        service: SERVICE_NAME,
        version: 'v1',
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * POST /api/settings/notifications
 * Updates user notification preferences
 */
export async function POST(request: NextRequest) {
  return withErrorHandler(async () => {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    
    // Validate notification preferences
    const errors: string[] = [];
    
    if (body.email && typeof body.email !== 'object') {
      errors.push('Email preferences must be an object');
    }
    
    if (body.push && typeof body.push !== 'object') {
      errors.push('Push preferences must be an object');
    }
    
    if (body.inApp && typeof body.inApp !== 'object') {
      errors.push('In-app preferences must be an object');
    }
    
    if (body.frequency && !['immediate', 'hourly', 'daily'].includes(body.frequency)) {
      errors.push('Frequency must be one of: immediate, hourly, daily');
    }
    
    if (body.quietHours && typeof body.quietHours !== 'object') {
      errors.push('Quiet hours must be an object');
    }
    
    if (errors.length > 0) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Validation failed',
          details: errors 
        },
        { status: 422 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/users/${userId}/notifications`,
      request,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        body: JSON.stringify(body)
      }
    );

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
      meta: {
        service: SERVICE_NAME,
        version: 'v1',
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * DELETE /api/settings/notifications/all
 * Clears all user notifications
 */
export async function DELETE(request: NextRequest) {
  return withErrorHandler(async () => {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/users/${userId}/notifications/all`,
      request,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        }
      }
    );

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
      meta: {
        service: SERVICE_NAME,
        version: 'v1',
        timestamp: new Date().toISOString()
      }
    });
  });
}
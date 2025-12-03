export const dynamic = 'force-dynamic';
import { NextResponse, NextRequest } from 'next/server';
import { withErrorHandler, forwardToService, getUserIdFromRequest } from '../../../../lib/error-handler';

const SERVICE_NAME = 'user-service';

/**
 * GET /api/settings/preferences
 * Fetches user preferences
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
      `/v1/users/${userId}/preferences`,
      request,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        next: { 
          tags: ['preferences', `user-${userId}`]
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
 * POST /api/settings/preferences
 * Updates user preferences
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
    
    // Validate preferences
    const errors: string[] = [];
    
    if (body.theme && !['light', 'dark', 'system'].includes(body.theme)) {
      errors.push('Theme must be one of: light, dark, system');
    }
    
    if (body.timeFormat && !['12h', '24h'].includes(body.timeFormat)) {
      errors.push('Time format must be one of: 12h, 24h');
    }
    
    if (body.weekStart && !['monday', 'sunday'].includes(body.weekStart)) {
      errors.push('Week start must be one of: monday, sunday');
    }
    
    if (body.defaultView && !['list', 'grid', 'calendar'].includes(body.defaultView)) {
      errors.push('Default view must be one of: list, grid, calendar');
    }
    
    if (body.dashboardWidgets && !Array.isArray(body.dashboardWidgets)) {
      errors.push('Dashboard widgets must be an array');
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
      `/v1/users/${userId}/preferences`,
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
 * POST /api/settings/preferences/reset
 * Resets user preferences to defaults
 */
export async function PUT(request: NextRequest) {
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
      `/v1/users/${userId}/preferences/reset`,
      request,
      {
        method: 'POST',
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
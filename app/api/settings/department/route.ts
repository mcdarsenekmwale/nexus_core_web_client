export const dynamic = 'force-dynamic';
import { NextResponse, NextRequest } from 'next/server';
import { withErrorHandler, forwardToService, getUserIdFromRequest } from '../../../../lib/error-handler';

const SERVICE_NAME = 'organizations-service';

/**
 * GET /api/settings/team
 * Fetches team settings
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

    // Get organization ID from headers or user context
    const orgId = request.headers.get('x-organization-id') || 'default';

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/organizations/${orgId}/settings`,
      request,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        next: { 
          revalidate: 60,
          tags: ['team-settings', `org-${orgId}`]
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
 * POST /api/settings/team
 * Updates team settings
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

    const orgId = request.headers.get('x-organization-id') || 'default';
    const body = await request.json();
    
    // Validate team settings
    const errors: string[] = [];
    
    if (body.name && body.name.length > 100) {
      errors.push('Team name must be less than 100 characters');
    }
    
    if (body.description && body.description.length > 500) {
      errors.push('Description must be less than 500 characters');
    }
    
    if (body.maxMembers && (body.maxMembers < 1 || body.maxMembers > 10000)) {
      errors.push('Max members must be between 1 and 10000');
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
      `/v1/organizations/${orgId}/settings`,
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

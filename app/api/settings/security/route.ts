export const dynamic = 'force-dynamic';
import { NextResponse, NextRequest } from 'next/server';
import { withErrorHandler, forwardToService, validatePasswordData, getUserIdFromRequest } from '../../../../lib/error-handler';

const SERVICE_NAME = 'auth-service';

/**
 * GET /api/settings/security
 * Fetches security settings and active sessions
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
      `/v1/users/${userId}/security`,
      request,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        next: { 
          tags: ['security', `user-${userId}`]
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
 * POST /api/settings/security/password
 * Changes user password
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
    
    // Validate password data
    const validation = validatePasswordData(body);
    if (!validation.isValid) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Validation failed',
          details: validation.errors 
        },
        { status: 422 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/users/${userId}/password`,
      request,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        body: JSON.stringify({
          currentPassword: body.currentPassword,
          newPassword: body.newPassword
        })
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
 * POST /api/settings/security/two-factor
 * Enables/disables two-factor authentication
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

    const body = await request.json();
    
    if (typeof body.enabled !== 'boolean') {
      return NextResponse.json(
        { success: false, error: 'Enabled status is required' },
        { status: 400 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/users/${userId}/two-factor`,
      request,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        body: JSON.stringify({ enabled: body.enabled })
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
 * DELETE /api/settings/security/sessions/[id]
 * Revokes a specific session
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const userId = await getUserIdFromRequest(request);
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Authentication required' },
        { status: 401 }
      );
    }

    const { id } = await params;
    
    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Session ID is required' },
        { status: 400 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/users/${userId}/sessions/${id}`,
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
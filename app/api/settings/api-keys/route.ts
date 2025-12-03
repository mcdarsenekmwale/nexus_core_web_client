export const dynamic = 'force-dynamic';
import { NextResponse, NextRequest } from 'next/server';
import { withErrorHandler, forwardToService, getUserIdFromRequest } from '../../../../lib/error-handler';

const SERVICE_NAME = 'auth-service';

/**
 * GET /api/settings/api-keys
 * Fetches user API keys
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
      `/v1/users/${userId}/api-keys`,
      request,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        next: { 
          tags: ['api-keys', `user-${userId}`]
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
 * POST /api/settings/api-keys/create
 * Creates a new API key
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
    
    if (!body.name) {
      return NextResponse.json(
        { success: false, error: 'API key name is required' },
        { status: 400 }
      );
    }

    if (!body.permissions || !Array.isArray(body.permissions)) {
      return NextResponse.json(
        { success: false, error: 'Permissions array is required' },
        { status: 400 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/users/${userId}/api-keys`,
      request,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        body: JSON.stringify({
          name: body.name,
          permissions: body.permissions,
          expiresIn: body.expiresIn || '90d' // Default 90 days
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
 * POST /api/settings/api-keys/[id]/revoke
 * Revokes an API key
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
        { success: false, error: 'API key ID is required' },
        { status: 400 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/users/${userId}/api-keys/${id}`,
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

/**
 * POST /api/settings/api-keys/[id]/regenerate
 * Regenerates an API key
 */
export async function PUT(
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
        { success: false, error: 'API key ID is required' },
        { status: 400 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/users/${userId}/api-keys/${id}/regenerate`,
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
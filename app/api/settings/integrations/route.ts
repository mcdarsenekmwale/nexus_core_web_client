export const dynamic = 'force-dynamic';
import { NextResponse, NextRequest } from 'next/server';
import { withErrorHandler, forwardToService, getUserIdFromRequest } from '../../../../lib/error-handler';

const SERVICE_NAME = 'integration-service';

/**
 * GET /api/settings/integrations
 * Fetches available and installed integrations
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

    const orgId = request.headers.get('x-organization-id') || 'default';

    // Fetch both available and installed integrations
    const [availableResponse, activeResponse] = await Promise.all([
      forwardToService(
        SERVICE_NAME,
        '/v1/integrations/available',
        request,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'X-Request-ID': crypto.randomUUID(),
          },
          next: { 
            revalidate: 300, // Revalidate every 5 minutes
            tags: ['integrations-available']
          }
        }
      ),
      forwardToService(
        SERVICE_NAME,
        `/organizations/${orgId}/integrations`,
        request,
        {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'X-Request-ID': crypto.randomUUID(),
          },
          next: { 
            tags: ['integrations-active', `org-${orgId}`]
          }
        }
      )
    ]);

    const available = await availableResponse.json();
    const active = await activeResponse.json();

    return NextResponse.json({
      success: true,
      data: {
        available,
        active
      },
      meta: {
        service: SERVICE_NAME,
        version: 'v1',
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * POST /api/settings/integrations/[id]/install
 * Installs an integration
 */
export async function POST(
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
        { success: false, error: 'Integration ID is required' },
        { status: 400 }
      );
    }

    const orgId = request.headers.get('x-organization-id') || 'default';
    const body = await request.json();

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/organizations/${orgId}/integrations/${id}/install`,
      request,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        body: JSON.stringify({
          ...body,
          installedBy: userId,
          installedAt: new Date().toISOString()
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
 * DELETE /api/settings/integrations/[id]
 * Uninstalls an integration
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
        { success: false, error: 'Integration ID is required' },
        { status: 400 }
      );
    }

    const orgId = request.headers.get('x-organization-id') || 'default';

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/organizations/${orgId}/integrations/${id}`,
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
export const dynamic = 'force-dynamic';
import { NextResponse, NextRequest } from 'next/server';
import { withErrorHandler, forwardToService, getUserIdFromRequest } from '../../../../lib/error-handler';

const SERVICE_NAME = 'organization-service';


/**
 * POST /api/settings/team/invite
 * Invites a new team member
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

    const orgId = request.headers.get('x-organization-id') || 'default';
    const body = await request.json();
    
    if (!body.email) {
      return NextResponse.json(
        { success: false, error: 'Email is required' },
        { status: 400 }
      );
    }

    if (!body.role) {
      return NextResponse.json(
        { success: false, error: 'Role is required' },
        { status: 400 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/organizations/${orgId}/invitations`,
      request,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        body: JSON.stringify({
          email: body.email,
          role: body.role,
          invitedBy: userId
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
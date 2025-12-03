export const dynamic = 'force-dynamic';
import { NextResponse, NextRequest } from 'next/server';
import { withErrorHandler, forwardToService, getUserIdFromRequest } from '../../../../lib/error-handler';

const SERVICE_NAME = 'organization-service';


/**
 * GET /api/settings/team/members
 * Fetches team members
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
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');
    const status = searchParams.get('status');
    const department = searchParams.get('department');
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '20';

    let url = `/v1/organizations/${orgId}/members?page=${page}&limit=${limit}`;
    if (role) url += `&role=${role}`;
    if (status) url += `&status=${status}`;
    if (department) url += `&department=${department}`;

    const response = await forwardToService(
      SERVICE_NAME,
      url,
      request,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        next: { 
          tags: ['team-members', `org-${orgId}`]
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
        timestamp: new Date().toISOString(),
        pagination: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: data.total || 0
        }
      }
    });
  });
}

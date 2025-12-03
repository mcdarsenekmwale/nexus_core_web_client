export const dynamic = 'force-dynamic';
import { NextResponse, NextRequest } from 'next/server';
import { withErrorHandler, forwardToService, getUserIdFromRequest } from '../../../../lib/error-handler';

const SERVICE_NAME = 'billing-service';

/**
 * GET /api/settings/billing
 * Fetches billing information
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

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/organizations/${orgId}/billing`,
      request,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        next: { 
          tags: ['billing', `org-${orgId}`]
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
 * POST /api/settings/billing/plan
 * Changes subscription plan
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
    
    if (!body.plan) {
      return NextResponse.json(
        { success: false, error: 'Plan is required' },
        { status: 400 }
      );
    }

    const response = await forwardToService(
      SERVICE_NAME,
      `/v1/organizations/${orgId}/subscription/plan`,
      request,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        body: JSON.stringify({
          plan: body.plan,
          userId: userId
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
 * GET /api/settings/billing/invoices
 * Fetches billing invoices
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
    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '10';

    const response = await forwardToService(
      SERVICE_NAME,
      `/organizations/${orgId}/invoices?page=${page}&limit=${limit}`,
      request,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-Request-ID': crypto.randomUUID(),
        },
        next: { 
          tags: ['invoices', `org-${orgId}`]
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
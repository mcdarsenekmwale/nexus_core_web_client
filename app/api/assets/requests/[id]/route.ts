export const dynamic = 'force-static';
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'asset-service';

/**
 * GET /api/assets/requests/[id]
 * Fetches a specific asset request by ID
 */
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { id } = await params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Request ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/requests/${id}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
          'X-Request-ID': crypto.randomUUID()
        },
        next: { 
          revalidate: 60, // Revalidate every 60 seconds
          tags: ['asset-request', `request-${id}`]
        }
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Asset request not found');
      }
      throw new Error(`Failed to fetch asset request: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        service: SERVICE_NAME,
        version: 'v1',
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * PATCH /api/assets/requests/[id]/status
 * Updates the status of an asset request (approve/reject)
 */
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { id } = params;
    const body = await request.json();

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Request ID is required' },
        { status: 400 }
      );
    }

    // Validate required fields
    if (!body.status || !body.approverId) {
      throw new Error('Status and approverId are required');
    }

    // Validate status
    const validStatuses = ['pending', 'under_review', 'approved', 'rejected', 'fulfilled', 'cancelled'];
    if (!validStatuses.includes(body.status)) {
      throw new Error(`Status must be one of: ${validStatuses.join(', ')}`);
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/requests/${id}/status`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
          'X-Request-ID': crypto.randomUUID()
        },
        body: JSON.stringify(body)
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Failed to update request status: ${errorData.error || response.statusText}`);
    }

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
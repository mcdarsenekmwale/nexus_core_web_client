import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service/v1/';

/**
 * GET /api/leave/[id]
 * Fetches a specific leave request by ID
 */
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Leave request ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/leave/${id}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 30, // Revalidate every 30 seconds
          tags: ['leave-request', `request-${id}`] 
        }
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { success: false, error: 'Leave request not found' },
          { status: 404 }
        );
      }
      throw new Error(`Failed to fetch leave request: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        requestId: id,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * PATCH /api/leave/[id]
 * Updates a leave request (status, cancellation, etc.)
 */
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { id } = params;
    const body = await request.json();
    const { action, approverId, comments, userId } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Leave request ID is required' },
        { status: 400 }
      );
    }

    let endpoint: string;
    let payload: any;

    if (action === 'cancel') {
      if (!userId) {
        return NextResponse.json(
          { success: false, error: 'User ID is required for cancellation' },
          { status: 400 }
        );
      }
      endpoint = `${id}/cancel`;
      payload = { userId };
    } else if (['approved', 'rejected'].includes(action)) {
      if (!approverId) {
        return NextResponse.json(
          { success: false, error: 'Approver ID is required for status update' },
          { status: 400 }
        );
      }
      endpoint = `${id}/status`;
      payload = { 
        status: action, 
        approverId, 
        comments: comments || null 
      };
    } else {
      return NextResponse.json(
        { success: false, error: 'Invalid action. Must be: cancel, approved, or rejected' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/leave/${endpoint}`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify(payload)
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.error || `Failed to update leave request: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
      message: `Leave request ${action} successfully`
    });
  });
}
import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'ticket-service';

// Correct interface for App Router route handlers
interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/tickets/[id]
 * Get a single ticket by ID
 */
export async function GET(request: NextRequest, context: RouteContext) {
  return withErrorHandler(async () => {
    // Await the params promise
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Ticket ID is required', params: context.params },
        { status: 400 }
      );
    }

    const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tickets/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      },
      next: { 
        revalidate: 30, // Revalidate every 30 seconds for single ticket
        tags: ['tickets', `ticket-${id}`] 
      }
    });

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { success: false, error: 'Ticket not found' },
          { status: 404 }
        );
      }
      throw new Error(`Failed to fetch ticket: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data
    });
  });
}

/**
 * PUT /api/tickets/[id]
 * Update a ticket
 */
export async function PUT(request: NextRequest, context: RouteContext) {
  return withErrorHandler(async () => {
    // Await the params promise
    const { id } = await context.params;
    const updates = await request.json();

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Ticket ID is required' },
        { status: 400 }
      );
    }    

    // Remove fields that shouldn't be updated
    const { id: _, createdAt, updatedAt, ...allowedUpdates } = updates;

    const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tickets/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      },
      body: JSON.stringify(allowedUpdates),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Failed to update ticket: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      message: 'Ticket updated successfully'
    });
  });
}

/**
 * PATCH /api/tickets/[id]/status
 * Update ticket status
 */
export async function PATCH(request: NextRequest, context: RouteContext) {
  return withErrorHandler(async () => {
    // Await the params promise
    const { id } = await context.params;
    const { status, comments, updatedBy } = await request.json();

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Ticket ID is required' },
        { status: 400 }
      );
    }

    if (!status) {
      return NextResponse.json(
        { success: false, error: 'Status is required' },
        { status: 400 }
      );
    }

    const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tickets/${id}/status`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      },
      body: JSON.stringify({ status, comments, updatedBy }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Failed to update ticket status: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      message: 'Ticket status updated successfully'
    });
  });
}

/**
 * DELETE /api/tickets/[id]
 * Delete a ticket (soft delete)
 */
export async function DELETE(request: NextRequest, context: RouteContext) {
  return withErrorHandler(async () => {
    // Await the params promise
    const { id } = await context.params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Ticket ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tickets/${id}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Failed to delete ticket: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      message: 'Ticket deleted successfully'
    });
  });
}
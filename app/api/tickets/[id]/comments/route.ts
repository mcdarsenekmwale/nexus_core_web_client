import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'ticket-service';

interface RouteParams {
  params: {
    id: string;
  };
}

/**
 * GET /api/tickets/[id]/comments
 * Get all comments for a ticket
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  return withErrorHandler(async () => {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Ticket ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tickets/${id}/comments`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      },
      next: { 
        revalidate: 10, // Comments update frequently
        tags: ['tickets', `ticket-${id}`, 'comments'] 
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch comments: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      ticketId: id
    });
  });
}

/**
 * POST /api/tickets/[id]/comments
 * Add a comment to a ticket
 */
export async function POST(request: NextRequest, { params }: RouteParams) {
  return withErrorHandler(async () => {
    const { id } = params;
    const commentData = await request.json();

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Ticket ID is required' },
        { status: 400 }
      );
    }

    if (!commentData.content || !commentData.authorId) {
      return NextResponse.json(
        { success: false, error: 'Comment content and author ID are required' },
        { status: 400 }
      );
    }

    const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tickets/${id}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      },
      body: JSON.stringify({
        ...commentData,
        ticketId: id
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Failed to add comment: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      message: 'Comment added successfully'
    }, { status: 201 });
  });
}
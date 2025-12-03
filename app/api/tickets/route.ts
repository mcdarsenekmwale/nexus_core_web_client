import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandler } from '../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'ticket-service';

/**
 * GET /api/tickets
 * Get all tickets with optional filtering and pagination
 */
export async function GET(request: NextRequest) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    
    // Extract query parameters
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '20';
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const priority = searchParams.get('priority');
    const assignedTo = searchParams.get('assignedTo');
    const createdBy = searchParams.get('createdBy');

    // Build query string
    const queryParams = new URLSearchParams({
      page,
      limit,
      ...(status && { status }),
      ...(category && { category }),
      ...(priority && { priority }),
      ...(assignedTo && { assignedTo }),
      ...(createdBy && { createdBy }),
    });

    console.log(queryParams);
    

    const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tickets?${queryParams}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      },
      // Next.js caching configuration
      next: { 
        revalidate: 60, // Revalidate every 60 seconds
        tags: ['tickets'] 
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch tickets: ${response.statusText}`);
    }

    const ticketResponse = await response.json();
    
    return NextResponse.json({
      success: true,
      data: ticketResponse.data || ticketResponse,
      pagination: ticketResponse.pagination || {
        page: parseInt(page),
        limit: parseInt(limit),
        total: ticketResponse.pagination.total || ticketResponse.data?.length || 0
      }
    });
  });
}

/**
 * POST /api/tickets
 * Create a new ticket
 */
export async function POST(request: NextRequest) {
  return withErrorHandler(async () => {
    const ticketData = await request.json();

    // Validate required fields
    if (!ticketData.title || !ticketData.description || !ticketData.category) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Missing required fields: title, description, category' 
        },
        { status: 400 }
      );
    }
 
    const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tickets`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      },
      body: JSON.stringify(ticketData),
    });
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Failed to create ticket: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data,
      message: 'Ticket created successfully'
    }, { status: 201 });
  });
}
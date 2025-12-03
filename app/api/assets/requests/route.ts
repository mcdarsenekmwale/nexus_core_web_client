export const dynamic = 'force-static';
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'asset-service';

/**
 * GET /api/assets/requests
 * Fetches asset requests with optional filtering
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    
    // Extract query parameters
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');
    const department = searchParams.get('department');
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '10';

    // Build query parameters for asset service
    const queryParams = new URLSearchParams({
      page,
      limit,
      ...(userId && { userId }),
      ...(status && { status }),
      ...(department && { department })
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/requests?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
          'X-Request-ID': crypto.randomUUID()
        },
        next: { 
          revalidate: 30, // Revalidate every 30 seconds
          tags: ['asset-requests', `page-${page}`]
        }
      }
    );

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(`Asset service error: ${response.status} - ${errorData.error || response.statusText}`);
    }

    const data = await response.json();
    
    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: data.total || 0,
        service: SERVICE_NAME,
        version: 'v1',
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * POST /api/assets/requests
 * Creates a new asset request
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['userId', 'assetType', 'quantity', 'reason'];
    const missingFields = requiredFields.filter(field => !body[field]);
    
    if (missingFields.length > 0) {
      throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }

    // Validate quantity
    if (body.quantity <= 0 || body.quantity > 100) {
      throw new Error('Quantity must be between 1 and 100');
    }

    // Validate urgency
    const validUrgency = ['low', 'medium', 'high', 'critical'];
    if (body.urgency && !validUrgency.includes(body.urgency)) {
      throw new Error(`Urgency must be one of: ${validUrgency.join(', ')}`);
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/requests`,
      {
        method: 'POST',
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
      throw new Error(`Failed to create asset request: ${errorData.error || response.statusText}`);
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
    }, { status: 201 });
  });
}
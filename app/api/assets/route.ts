export const dynamic = 'force-static';
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'asset-service';

/**
 * GET /api/assets
 * Fetches asset inventory with optional filtering
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    
    // Extract query parameters
    const category = searchParams.get('category');
    const status = searchParams.get('status');
    const department = searchParams.get('department');
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '20';

    // Build query parameters
    const queryParams = new URLSearchParams({
      page,
      limit,
      ...(category && { category }),
      ...(status && { status }),
      ...(department && { department })
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/assets?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
          'X-Request-ID': crypto.randomUUID()
        },
        next: { 
          revalidate: 60, // Revalidate every 60 seconds
          tags: ['asset-inventory', `page-${page}`]
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch assets: ${response.statusText}`);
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
 * POST /api/assets
 * Creates a new asset in inventory
 * Creates a new asset
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();
    
    const {
      name,
      category,
      model,
      serialNumber,
      brand,
      status = 'available',
      condition = 'good',
      purchaseDate,
      purchasePrice,
      location,
      department,
      warrantyExpiry,
      assignedTo,
      specifications = {},
      notes,
      tags = [],
      createdById
    } = body;

        // Validate required fields
    const requiredFields = ['name', 'category', 'status', 'department', 'purchaseDate'];
    const missingFields = requiredFields.filter(field => !body[field]);
        
    if (missingFields.length > 0) {
        throw new Error(`Missing required fields: ${missingFields.join(', ')}`);
    }
    
        // Validate category
    const validCategories = [
        'laptop', 'monitor', 'phone', 'tablet', 'accessory',
        'desktop', 'printer', 'server', 'network', 'software'
    ];
    if (!validCategories.includes(body.category)) {
          throw new Error(`Category must be one of: ${validCategories.join(', ')}`);
    }
    
        // Validate status
        const validStatuses = ['available', 'assigned', 'maintenance', 'retired', 'reserved'];
    if (!validStatuses.includes(body.status)) {
        throw new Error(`Status must be one of: ${validStatuses.join(', ')}`);
    }

    if (!serialNumber || !serialNumber.trim()) {
      return NextResponse.json(
        { success: false, error: 'Serial number is required' },
        { status: 400 }
      );
    }

    if (!createdById) {
      return NextResponse.json(
        { success: false, error: 'Creator ID is required' },
        { status: 400 }
      );
    }

    const assetData = {
      name: name.trim(),
      category,
      model: model?.trim(),
      serialNumber: serialNumber.trim(),
      brand: brand?.trim(),
      status,
      condition,
      purchaseDate,
      purchasePrice: parseFloat(purchasePrice),
      currentValue: parseFloat(purchasePrice), // Initial value same as purchase
      location: location?.trim(),
      department: department?.trim(),
      warrantyExpiry,
      assignedTo,
      specifications,
      notes: notes?.trim(),
      tags: Array.isArray(tags) ? tags : [],
      createdById,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/assets`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
          'X-Request-ID': crypto.randomUUID()
        },
        body: JSON.stringify(assetData)
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to create asset: ${response.statusText}`);
    }

    const newAsset = await response.json();

    return NextResponse.json({
      success: true,
      asset: newAsset,
      message: 'Asset created successfully',
      meta: {
        service: SERVICE_NAME,
        version: 'v1',
        timestamp: new Date().toISOString()
      }
    }, { status: 201 });
  });
}
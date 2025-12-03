export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'asset-service';

/**
 * GET /api/assets
 * Fetches assets with optional filtering
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');
    const category = searchParams.get('category');
    const department = searchParams.get('department');
    const location = searchParams.get('location');
    const search = searchParams.get('search');
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '20';
    
    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    // Build query parameters
    const queryParams = new URLSearchParams({
      userId,
      page,
      limit,
      ...(status && { status }),
      ...(category && { category }),
      ...(department && { department }),
      ...(location && { location }),
      ...(search && { search })
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/assets/user/${userId}?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 60,
          tags: ['assets', `user-${userId}`] 
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch assets: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      assets: data.assets || [],
      total: data.total || 0,
      meta: {
        page: parseInt(page),
        limit: parseInt(limit),
        userId,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * POST /api/assets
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

    // Validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Asset name is required' },
        { status: 400 }
      );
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
      message: 'Asset created successfully'
    }, { status: 201 });
  });
}
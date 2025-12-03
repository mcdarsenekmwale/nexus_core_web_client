export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'user-service';

/**
 * GET /api/team/departments
 * Fetches all departments with optional filtering
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '100';
    const includeMembers = searchParams.get('includeMembers') || 'false';

    // Build query parameters
    const queryParams = new URLSearchParams({
      page,
      limit,
      includeMembers
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/departments?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 30, // Revalidate every 30 seconds
          tags: ['departments', 'team-management'] 
        }
      }
    );

    if (!response.ok) {
      // Fallback to mock data if service is unavailable
      console.warn('Team service unavailable, returning mock data');
      const mockDepartments = [
        {
          id: '1',
          name: 'Engineering',
          description: 'Software development team',
          headId: 'user-1',
          memberCount: 15,
          activeMembers: 12,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: '2',
          name: 'Marketing',
          description: 'Digital marketing and campaigns',
          headId: 'user-2',
          memberCount: 8,
          activeMembers: 7,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        },
        {
          id: '3',
          name: 'Sales',
          description: 'Sales and business development',
          headId: 'user-3',
          memberCount: 12,
          activeMembers: 10,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      ];

      return NextResponse.json({
        success: true,
        departments: mockDepartments,
        meta: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: mockDepartments.length,
          timestamp: new Date().toISOString()
        }
      });
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        page: parseInt(page),
        limit: parseInt(limit),
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * POST /api/team/departments
 * Creates a new department/team
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.headId) {
      return NextResponse.json(
        { success: false, error: 'Name and headId are required fields' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/departments`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({
          name: body.name,
          description: body.description || '',
          headId: body.headId,
          email: body.email,
          phone: body.phone,
          location: body.location,
          isActive: body.isActive !== undefined ? body.isActive : true
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to create department: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      department: data,
      message: 'Department created successfully'
    }, { status: 201 });
  });
}
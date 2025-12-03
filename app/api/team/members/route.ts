export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'user-service';

/**
 * GET /api/team/members
 * Fetches team members with filtering and pagination
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const departmentId = searchParams.get('departmentId');
    const role = searchParams.get('role');
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '50';

    // Build query parameters
    const queryParams = new URLSearchParams({
      page,
      limit,
      ...(departmentId && { departmentId }),
      ...(role && { role }),
      ...(status && { status }),
      ...(search && { search })
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/users?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 30, // Revalidate every 30 seconds
          tags: ['team-members', `dept-${departmentId}`] 
        }
      }
    );

    if (!response.ok) {
      // Fallback to mock data if service is unavailable
      console.warn('User service unavailable, returning mock data');
      const mockMembers = [
        {
          id: '1',
          email: 'john.doe@company.com',
          firstName: 'John',
          lastName: 'Doe',
          role: 'manager',
          departmentId: departmentId || '1',
          managerId: '',
          position: 'Engineering Manager',
          joinDate: '2023-01-15',
          status: 'active',
          lastActive: new Date().toISOString(),
          createdAt: new Date('2023-01-15'),
          updatedAt: new Date()
        },
        {
          id: '2',
          email: 'jane.smith@company.com',
          firstName: 'Jane',
          lastName: 'Smith',
          role: 'team_lead',
          departmentId: departmentId || '1',
          managerId: '1',
          position: 'Senior Frontend Developer',
          joinDate: '2023-03-20',
          status: 'active',
          lastActive: new Date().toISOString(),
          createdAt: new Date('2023-03-20'),
          updatedAt: new Date()
        }
      ];

      return NextResponse.json({
        success: true,
        members: mockMembers,
        meta: {
          page: parseInt(page),
          limit: parseInt(limit),
          total: mockMembers.length,
          departmentId,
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
        departmentId,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * POST /api/team/members
 * Adds a new team member
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();

    // Validate required fields
    if (!body.firstName || !body.lastName || !body.email || !body.departmentId) {
      return NextResponse.json(
        { success: false, error: 'firstName, lastName, email, and departmentId are required fields' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/users`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({
          firstName: body.firstName,
          lastName: body.lastName,
          email: body.email,
          departmentId: body.departmentId,
          role: body.role || 'employee',
          position: body.position || '',
          managerId: body.managerId,
          joinDate: body.joinDate || new Date().toISOString().split('T')[0]
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to add team member: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      member: data,
      message: 'Team member added successfully'
    }, { status: 201 });
  });
}
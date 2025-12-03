export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3000';
const SERVICE_NAME = 'user-service';

/**
 * GET /api/team/roles
 * Fetches all roles and permissions
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const departmentId = searchParams.get('departmentId');

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/roles${departmentId ? `?departmentId=${departmentId}` : ''}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 3600, // Revalidate every hour
          tags: ['roles', 'permissions'] 
        }
      }
    );

    if (!response.ok) {
      // Fallback to mock roles and permissions
      const mockData = {
        roles: [
          {
            id: 'manager',
            name: 'Manager',
            description: 'Full access to all team functions and settings',
            permissions: ['read_team', 'write_team', 'manage_members', 'manage_roles'],
            memberCount: 2,
            isCustom: false
          },
          {
            id: 'team_lead',
            name: 'Team Lead',
            description: 'Can manage team members and workflows',
            permissions: ['read_team', 'write_team', 'manage_members'],
            memberCount: 3,
            isCustom: false
          },
          {
            id: 'member',
            name: 'Team Member',
            description: 'Standard permissions for regular team members',
            permissions: ['read_team'],
            memberCount: 15,
            isCustom: false
          }
        ],
        permissions: [
          { id: 'read_team', name: 'Read Team Data', category: 'team', description: 'View team information and members' },
          { id: 'write_team', name: 'Edit Team Data', category: 'team', description: 'Modify team information' },
          { id: 'manage_members', name: 'Manage Members', category: 'team', description: 'Add/remove team members' },
          { id: 'manage_roles', name: 'Manage Roles', category: 'team', description: 'Create and modify roles' }
        ]
      };

      return NextResponse.json({
        success: true,
        ...mockData,
        meta: {
          departmentId,
          timestamp: new Date().toISOString(),
          source: 'mock-data'
        }
      });
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        departmentId,
        timestamp: new Date().toISOString(),
        source: 'live-data'
      }
    });
  });
}

/**
 * POST /api/team/roles
 * Creates a new custom role
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();

    // Validate required fields
    if (!body.name || !body.permissions) {
      return NextResponse.json(
        { success: false, error: 'Name and permissions are required fields' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/roles`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({
          name: body.name,
          description: body.description || '',
          permissions: body.permissions,
          isCustom: true
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to create role: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      role: data,
      message: 'Role created successfully'
    }, { status: 201 });
  });
}

/**
 * PUT /api/team/roles
 * Updates an existing role
 */
export async function PUT(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();

    // Validate required fields
    if (!body.id) {
      return NextResponse.json(
        { success: false, error: 'Role ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/roles/${body.id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({
          name: body.name,
          description: body.description,
          permissions: body.permissions
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to update role: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      role: data,
      message: 'Role updated successfully'
    });
  });
}
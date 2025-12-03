export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'team-service';

/**
 * PUT /api/team/settings
 * Updates team/department settings
 */
export async function PUT(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();

    // Validate required fields
    if (!body.departmentId) {
      return NextResponse.json(
        { success: false, error: 'departmentId is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/departments/${body.departmentId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({
          name: body.name,
          description: body.description,
          headId: body.headId,
          email: body.email,
          phone: body.phone,
          location: body.location,
          isActive: body.isActive
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to update team settings: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      department: data,
      message: 'Team settings updated successfully'
    });
  });
}

/**
 * GET /api/team/settings
 * Gets team settings and configuration
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const departmentId = searchParams.get('departmentId');

    if (!departmentId) {
      return NextResponse.json(
        { success: false, error: 'departmentId is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/departments/${departmentId}/settings`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 60,
          tags: ['team-settings', `dept-${departmentId}`] 
        }
      }
    );

    if (!response.ok) {
      // Fallback to mock settings
      const mockSettings = {
        departmentId,
        notifications: {
          email: true,
          slack: false,
          push: true
        },
        approvals: {
          requireManagerApproval: true,
          autoApproveLeaves: false,
          approvalThreshold: 3
        },
        features: {
          timeTracking: true,
          projectManagement: true,
          performanceReviews: false
        }
      };

      return NextResponse.json({
        success: true,
        settings: mockSettings,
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
      settings: data,
      meta: {
        departmentId,
        timestamp: new Date().toISOString(),
        source: 'live-data'
      }
    });
  });
}
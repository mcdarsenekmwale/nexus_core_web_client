export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service';

/**
 * POST /api/projects/bulk/status
 * Updates status for multiple projects (bulk operation)
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();
    
    const { projectIds, status, userId } = body;

    // Validation
    if (!projectIds || !Array.isArray(projectIds) || projectIds.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Project IDs array is required' },
        { status: 400 }
      );
    }

    if (!status) {
      return NextResponse.json(
        { success: false, error: 'Status is required' },
        { status: 400 }
      );
    }

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    const validStatuses = ['planning', 'in-progress', 'on-hold', 'completed', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Invalid status value' },
        { status: 400 }
      );
    }

    const bulkUpdateData = {
      projectIds,
      status,
      updatedBy: userId,
      updatedAt: new Date().toISOString()
    };

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/projects/bulk/status`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify(bulkUpdateData)
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to update projects status: ${response.statusText}`);
    }

    const result = await response.json();

    return NextResponse.json({
      success: true,
      updatedCount: result.updatedCount,
      message: `Successfully updated ${result.updatedCount} projects`,
      meta: {
        projectIds,
        status,
        userId,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * DELETE /api/projects/bulk
 * Deletes multiple projects (bulk operation)
 */
export async function DELETE(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const projectIds = searchParams.get('projectIds');
    const userId = searchParams.get('userId');

    if (!projectIds) {
      return NextResponse.json(
        { success: false, error: 'Project IDs are required' },
        { status: 400 }
      );
    }

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    const projectIdArray = projectIds.split(',').filter(id => id.trim());

    if (projectIdArray.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No valid project IDs provided' },
        { status: 400 }
      );
    }

    const bulkDeleteData = {
      projectIds: projectIdArray,
      deletedBy: userId,
      deletedAt: new Date().toISOString()
    };

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/projects/bulk`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify(bulkDeleteData)
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to delete projects: ${response.statusText}`);
    }

    const result = await response.json();

    return NextResponse.json({
      success: true,
      deletedCount: result.deletedCount,
      message: `Successfully deleted ${result.deletedCount} projects`,
      meta: {
        projectIds: projectIdArray,
        userId,
        timestamp: new Date().toISOString()
      }
    });
  });
}
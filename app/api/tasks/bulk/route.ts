export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service';

/**
 * POST /api/tasks/bulk/status
 * Updates status for multiple tasks (bulk operation)
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();
    
    const { taskIds, status, userId } = body;

    // Validation
    if (!taskIds || !Array.isArray(taskIds) || taskIds.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Task IDs array is required' },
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

    const validStatuses = ['todo', 'in-progress', 'review', 'completed'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { success: false, error: 'Invalid status value' },
        { status: 400 }
      );
    }

    const bulkUpdateData = {
      taskIds,
      status,
      updatedBy: userId,
      updatedAt: new Date().toISOString()
    };

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/tasks/bulk/status`,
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
      throw new Error(`Failed to update tasks status: ${response.statusText}`);
    }

    const result = await response.json();

    return NextResponse.json({
      success: true,
      updatedCount: result.updatedCount,
      message: `Successfully updated ${result.updatedCount} tasks`,
      meta: {
        taskIds,
        status,
        userId,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * DELETE /api/tasks/bulk
 * Deletes multiple tasks (bulk operation)
 */
export async function DELETE(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const taskIds = searchParams.get('taskIds');
    const userId = searchParams.get('userId');

    if (!taskIds) {
      return NextResponse.json(
        { success: false, error: 'Task IDs are required' },
        { status: 400 }
      );
    }

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'User ID is required' },
        { status: 400 }
      );
    }

    const taskIdArray = taskIds.split(',').filter(id => id.trim());

    if (taskIdArray.length === 0) {
      return NextResponse.json(
        { success: false, error: 'No valid task IDs provided' },
        { status: 400 }
      );
    }

    const bulkDeleteData = {
      taskIds: taskIdArray,
      deletedBy: userId,
      deletedAt: new Date().toISOString()
    };

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/tasks/bulk`,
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
      throw new Error(`Failed to delete tasks: ${response.statusText}`);
    }

    const result = await response.json();

    return NextResponse.json({
      success: true,
      deletedCount: result.deletedCount,
      message: `Successfully deleted ${result.deletedCount} tasks`,
      meta: {
        taskIds: taskIdArray,
        userId,
        timestamp: new Date().toISOString()
      }
    });
  });
}
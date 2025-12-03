export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service';

/**
 * GET /api/tasks/[id]
 * Fetches a single task by ID
 */
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const taskId = params.id;

    if (!taskId) {
      return NextResponse.json(
        { success: false, error: 'Task ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/tasks/${taskId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 60, // Revalidate every 60 seconds
          tags: ['tasks', `task-${taskId}`] 
        }
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { success: false, error: 'Task not found' },
          { status: 404 }
        );
      }
      throw new Error(`Failed to fetch task: ${response.statusText}`);
    }

    const task = await response.json();

    return NextResponse.json({
      success: true,
      task,
      meta: {
        taskId,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * PUT /api/tasks/[id]
 * Updates an existing task
 */
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const taskId = params.id;
    const body = await request.json();
    
    const {
      title,
      description,
      status,
      priority,
      dueDate,
      assigneeId,
      projectId,
      tags,
      estimatedHours,
      actualHours,
      progress
    } = body;

    if (!taskId) {
      return NextResponse.json(
        { success: false, error: 'Task ID is required' },
        { status: 400 }
      );
    }

    // Build update data (only include provided fields)
    const updateData: any = {
      updatedAt: new Date().toISOString()
    };

    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description?.trim();
    if (status !== undefined) updateData.status = status;
    if (priority !== undefined) updateData.priority = priority;
    if (dueDate !== undefined) updateData.dueDate = dueDate;
    if (assigneeId !== undefined) updateData.assigneeId = assigneeId;
    if (projectId !== undefined) updateData.projectId = projectId;
    if (tags !== undefined) updateData.tags = Array.isArray(tags) ? tags : [];
    if (estimatedHours !== undefined) updateData.estimatedHours = estimatedHours ? parseInt(estimatedHours) : null;
    if (actualHours !== undefined) updateData.actualHours = actualHours ? parseInt(actualHours) : null;
    if (progress !== undefined) updateData.progress = progress ? parseInt(progress) : 0;

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/tasks/${taskId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify(updateData)
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { success: false, error: 'Task not found' },
          { status: 404 }
        );
      }
      throw new Error(`Failed to update task: ${response.statusText}`);
    }

    const updatedTask = await response.json();

    return NextResponse.json({
      success: true,
      task: updatedTask,
      message: 'Task updated successfully'
    });
  });
}

/**
 * DELETE /api/tasks/[id]
 * Deletes a task
 */
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const taskId = params.id;

    if (!taskId) {
      return NextResponse.json(
        { success: false, error: 'Task ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/tasks/${taskId}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        }
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { success: false, error: 'Task not found' },
          { status: 404 }
        );
      }
      throw new Error(`Failed to delete task: ${response.statusText}`);
    }

    return NextResponse.json({
      success: true,
      message: 'Task deleted successfully',
      meta: {
        taskId,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * PATCH /api/tasks/[id]/status
 * Updates only the task status (for drag & drop operations)
 */
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const taskId = params.id;
    const body = await request.json();
    
    const { status } = body;

    if (!taskId) {
      return NextResponse.json(
        { success: false, error: 'Task ID is required' },
        { status: 400 }
      );
    }

    if (!status) {
      return NextResponse.json(
        { success: false, error: 'Status is required' },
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

    const updateData = {
      status,
      updatedAt: new Date().toISOString()
    };

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/tasks/${taskId}/status`,
      {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify(updateData)
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { success: false, error: 'Task not found' },
          { status: 404 }
        );
      }
      throw new Error(`Failed to update task status: ${response.statusText}`);
    }

    const updatedTask = await response.json();

    return NextResponse.json({
      success: true,
      task: updatedTask,
      message: 'Task status updated successfully'
    });
  });
}
export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service';

/**
 * GET /api/tasks
 * Fetches tasks with optional filtering, sorting, and pagination
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');
    const projectId = searchParams.get('projectId');
    const assigneeId = searchParams.get('assigneeId');
    const search = searchParams.get('search');
    const page = searchParams.get('page') || '1';
    const limit = searchParams.get('limit') || '20';
    const sortBy = searchParams.get('sortBy') || 'createdAt';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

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
      sortBy,
      sortOrder,
      ...(status && { status }),
      ...(priority && { priority }),
      ...(projectId && { projectId }),
      ...(assigneeId && { assigneeId }),
      ...(search && { search })
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/tasks?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 30, // Revalidate every 30 seconds for real-time updates
          tags: ['tasks', `user-${userId}`] 
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch tasks: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      tasks: data.tasks || [],
      total: data.total || 0,
      meta: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: data.total || 0,
        sortBy,
        sortOrder,
        userId,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * POST /api/tasks
 * Creates a new task
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();
    
    const {
      title,
      description,
      status = 'todo',
      priority = 'medium',
      dueDate,
      assigneeId,
      projectId,
      tags = [],
      estimatedHours,
      createdById
    } = body;

    // Validation
    if (!title || !title.trim()) {
      return NextResponse.json(
        { success: false, error: 'Task title is required' },
        { status: 400 }
      );
    }

    if (!assigneeId) {
      return NextResponse.json(
        { success: false, error: 'Assignee ID is required' },
        { status: 400 }
      );
    }

    if (!createdById) {
      return NextResponse.json(
        { success: false, error: 'Creator ID is required' },
        { status: 400 }
      );
    }

    const taskData = {
      title: title.trim(),
      description: description?.trim(),
      status,
      priority,
      dueDate,
      assigneeId,
      projectId,
      tags: Array.isArray(tags) ? tags : [],
      estimatedHours: estimatedHours ? parseInt(estimatedHours) : undefined,
      createdById,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/tasks`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify(taskData)
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to create task: ${response.statusText}`);
    }

    const newTask = await response.json();

    return NextResponse.json({
      success: true,
      task: newTask,
      message: 'Task created successfully'
    }, { status: 201 });
  });
}
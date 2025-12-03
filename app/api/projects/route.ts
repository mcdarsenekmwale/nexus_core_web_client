export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service';

/**
 * GET /api/projects
 * Fetches projects with optional filtering, sorting, and pagination
 */
export async function GET(request: Request) {
  return withErrorHandler(async () => {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const status = searchParams.get('status');
    const priority = searchParams.get('priority');
    const manager = searchParams.get('manager');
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
      ...(manager && { manager }),
      ...(search && { search })
    });

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/projects?${queryParams}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 30, // Revalidate every 30 seconds for real-time updates
          tags: ['projects', `user-${userId}`] 
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to fetch projects: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      projects: data.projects || [],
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
 * POST /api/projects
 * Creates a new project
 */
export async function POST(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();
    
    const {
      name,
      description,
      status = 'planning',
      priority = 'medium',
      startDate,
      endDate,
      managerId,
      teamMembers = [],
      tags = [],
      budget,
      createdById
    } = body;

    // Validation
    if (!name || !name.trim()) {
      return NextResponse.json(
        { success: false, error: 'Project name is required' },
        { status: 400 }
      );
    }

    if (!managerId) {
      return NextResponse.json(
        { success: false, error: 'Manager ID is required' },
        { status: 400 }
      );
    }

    if (!createdById) {
      return NextResponse.json(
        { success: false, error: 'Creator ID is required' },
        { status: 400 }
      );
    }

    // Validate dates
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      return NextResponse.json(
        { success: false, error: 'End date cannot be before start date' },
        { status: 400 }
      );
    }

    const projectData = {
      name: name.trim(),
      description: description?.trim(),
      status,
      priority,
      startDate,
      endDate,
      managerId,
      teamMembers: Array.isArray(teamMembers) ? teamMembers : [],
      tags: Array.isArray(tags) ? tags : [],
      budget: budget ? parseInt(budget) : undefined,
      createdById,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/projects`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify(projectData)
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to create project: ${response.statusText}`);
    }

    const newProject = await response.json();

    return NextResponse.json({
      success: true,
      project: newProject,
      message: 'Project created successfully'
    }, { status: 201 });
  });
}
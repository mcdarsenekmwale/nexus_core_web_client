export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service';

/**
 * GET /api/projects/[id]
 * Fetches a single project by ID
 */
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const projectId = params.id;

    if (!projectId) {
      return NextResponse.json(
        { success: false, error: 'Project ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/projects/${projectId}`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 60, // Revalidate every 60 seconds
          tags: ['projects', `project-${projectId}`] 
        }
      }
    );

    if (!response.ok) {
      if (response.status === 404) {
        return NextResponse.json(
          { success: false, error: 'Project not found' },
          { status: 404 }
        );
      }
      throw new Error(`Failed to fetch project: ${response.statusText}`);
    }

    const project = await response.json();

    return NextResponse.json({
      success: true,
      project,
      meta: {
        projectId,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * PUT /api/projects/[id]
 * Updates an existing project
 */
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const projectId = params.id;
    const body = await request.json();
    
    const {
      name,
      description,
      status,
      priority,
      startDate,
      endDate,
      managerId,
      teamMembers,
      tags,
      budget,
      spent,
      progress
    } = body;

    if (!projectId) {
      return NextResponse.json(
        { success: false, error: 'Project ID is required' },
        { status: 400 }
      );
    }

    // Validate dates if both are provided
    if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
      return NextResponse.json(
        { success: false, error: 'End date cannot be before start date' },
        { status: 400 }
      );
    }

    // Build update data (only include provided fields)
    const updateData: any = {
      updatedAt: new Date().toISOString()
    };

    if (name !== undefined) updateData.name = name.trim();
    if (description !== undefined) updateData.description = description?.trim();
    if (status !== undefined) updateData.status = status;
    if (priority !== undefined) updateData.priority = priority;
    if (startDate !== undefined) updateData.startDate = startDate;
    if (endDate !== undefined) updateData.endDate = endDate;
    if (managerId !== undefined) updateData.managerId = managerId;
    if (teamMembers !== undefined) updateData.teamMembers = Array.isArray(teamMembers) ? teamMembers : [];
    if (tags !== undefined) updateData.tags = Array.isArray(tags) ? tags : [];
    if (budget !== undefined) updateData.budget = budget ? parseInt(budget) : null;
    if (spent !== undefined) updateData.spent = spent ? parseInt(spent) : null;
    if (progress !== undefined) updateData.progress = progress ? parseInt(progress) : 0;

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/projects/${projectId}`,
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
          { success: false, error: 'Project not found' },
          { status: 404 }
        );
      }
      throw new Error(`Failed to update project: ${response.statusText}`);
    }

    const updatedProject = await response.json();

    return NextResponse.json({
      success: true,
      project: updatedProject,
      message: 'Project updated successfully'
    });
  });
}

/**
 * DELETE /api/projects/[id]
 * Deletes a project
 */
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const projectId = params.id;

    if (!projectId) {
      return NextResponse.json(
        { success: false, error: 'Project ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/projects/${projectId}`,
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
          { success: false, error: 'Project not found' },
          { status: 404 }
        );
      }
      throw new Error(`Failed to delete project: ${response.statusText}`);
    }

    return NextResponse.json({
      success: true,
      message: 'Project deleted successfully',
      meta: {
        projectId,
        timestamp: new Date().toISOString()
      }
    });
  });
}

/**
 * PATCH /api/projects/[id]/status
 * Updates only the project status
 */
export async function PATCH(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const projectId = params.id;
    const body = await request.json();
    
    const { status } = body;

    if (!projectId) {
      return NextResponse.json(
        { success: false, error: 'Project ID is required' },
        { status: 400 }
      );
    }

    if (!status) {
      return NextResponse.json(
        { success: false, error: 'Status is required' },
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

    const updateData = {
      status,
      updatedAt: new Date().toISOString()
    };

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/projects/${projectId}/status`,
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
          { success: false, error: 'Project not found' },
          { status: 404 }
        );
      }
      throw new Error(`Failed to update project status: ${response.statusText}`);
    }

    const updatedProject = await response.json();

    return NextResponse.json({
      success: true,
      project: updatedProject,
      message: 'Project status updated successfully'
    });
  });
}
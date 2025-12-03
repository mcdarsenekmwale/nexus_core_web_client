export const dynamic = 'force-dynamic'
import { withErrorHandler } from '../../../../lib/error-handler';
import { NextRequest, NextResponse } from 'next/server';
import { useAuth } from '@clerk/nextjs';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'user-service';

/**
 * GET /api/v1/users/[id]
 * Get a single user by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { userId, orgId } = useAuth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
      const res = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/users/${params.id}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
          'X-User-ID': userId,
          'X-Org-ID': orgId || '',
        },
      });

      if (!res.ok) {
        if (res.status === 404) {
          return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();

      return NextResponse.json({
        success: true,
        data: {
          user: data.user
        },
        timestamp: new Date().toISOString()
      });

    } catch (error: any) {
      console.error(`Error fetching user ${params.id}:`, error);
      
      if (process.env.NODE_ENV === 'development') {
        // Mock response for development
        const mockUsers = generateMockUsers();
        const mockUser = mockUsers.find(u => u.id === params.id);
        
        if (!mockUser) {
          return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({
          success: true,
          data: { user: mockUser },
          timestamp: new Date().toISOString()
        });
      }

      throw error;
    }
  });
}

/**
 * PUT /api/v1/users/[id]
 * Update a user
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { userId, orgId } = useAuth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    try {
      
      // Check if user has permission to update users
      const permissionCheck = await checkUserPermission(userId, 'update_user');
      if (!permissionCheck.allowed) {
        return NextResponse.json(
          { error: 'Insufficient permissions' },
          { status: 403 }
        );
      }

      // Prevent users from modifying themselves if they don't have admin permissions
      if (params.id === userId && !(await checkUserPermission(userId, 'admin')).allowed) {
        return NextResponse.json(
          { error: 'Cannot modify your own account without admin permissions' },
          { status: 403 }
        );
      }

      const res = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/users/${params.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
          'X-User-ID': userId,
          'X-Org-ID': orgId || '',
        },
        body: JSON.stringify({
          ...body,
          updatedBy: userId,
          updatedAt: new Date().toISOString()
        })
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to update user');
      }

      const data = await res.json();

      return NextResponse.json({
        success: true,
        data: {
          user: data.user
        },
        message: 'User updated successfully',
        timestamp: new Date().toISOString()
      });

    } catch (error: any) {
      console.error(`Error updating user ${params.id}:`, error);
      
      if (process.env.NODE_ENV === 'development') {
        // Mock response for development
        const mockUsers = generateMockUsers();
        const mockUser = mockUsers.find(u => u.id === params.id);
        
        if (!mockUser) {
          return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        const updatedUser = {
          ...mockUser,
          ...body,
          updatedAt: new Date().toISOString()
        };

        return NextResponse.json({
          success: true,
          data: { user: updatedUser },
          message: 'User updated successfully (mock)',
          timestamp: new Date().toISOString()
        });
      }

      throw error;
    }
  });
}

/**
 * DELETE /api/v1/users/[id]
 * Delete a user
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { userId, orgId } = useAuth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    try {
      // Check if user has permission to delete users
      const permissionCheck = await checkUserPermission(userId, 'delete_user');
      if (!permissionCheck.allowed) {
        return NextResponse.json(
          { error: 'Insufficient permissions' },
          { status: 403 }
        );
      }

      // Prevent users from deleting themselves
      if (params.id === userId) {
        return NextResponse.json(
          { error: 'Cannot delete your own account' },
          { status: 403 }
        );
      }

      const res = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/users/${params.id}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
          'X-User-ID': userId,
          'X-Org-ID': orgId || '',
        },
        body: JSON.stringify({
          deletedBy: userId,
          deletedAt: new Date().toISOString()
        })
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to delete user');
      }

      return NextResponse.json({
        success: true,
        message: 'User deleted successfully',
        timestamp: new Date().toISOString()
      }, { status: 200 });

    } catch (error: any) {
      console.error(`Error deleting user ${params.id}:`, error);
      
      if (process.env.NODE_ENV === 'development') {
        // Mock response for development
        return NextResponse.json({
          success: true,
          message: 'User deleted successfully (mock)',
          timestamp: new Date().toISOString()
        });
      }

      throw error;
    }
  });
}

// Helper Functions (same as in main route.ts)
async function checkUserPermission(userId: string, permission: string): Promise<{ allowed: boolean; message?: string }> {
  try {
    const res = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/users/${userId}/permissions/${permission}`);
    if (!res.ok) return { allowed: false, message: 'Permission check failed' };
    
    const data = await res.json();
    return { allowed: data.allowed || false, message: data.message };
  } catch {
    return { allowed: true };
  }
}

function generateMockUsers() {
  return [
    {
      id: '1',
      clerkId: 'user_1',
      email: 'alex.johnson@example.com',
      firstName: 'Alex',
      lastName: 'Johnson',
      role: 'admin',
      status: 'active',
      department: 'Engineering',
      jobTitle: 'Lead Developer',
      phone: '+1 (555) 123-4567',
      avatar: 'AJ',
      joinDate: '2023-01-15',
      lastActive: '2024-01-28T10:30:00Z',
      totalTasks: 42,
      completedTasks: 38,
      attendanceRate: 95,
      performanceScore: 92,
      skills: ['React', 'TypeScript', 'Node.js', 'AWS'],
      projects: ['Website Redesign', 'Mobile App'],
      createdAt: '2023-01-15T00:00:00Z',
      updatedAt: '2024-01-28T10:30:00Z'
    }
  ];
}
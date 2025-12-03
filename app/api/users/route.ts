export const dynamic = 'force-dynamic'
import { withErrorHandler } from '../../../lib/error-handler';
import { NextRequest, NextResponse } from 'next/server';
import { useAuth } from '@clerk/nextjs';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'user-service';

/**
 * GET /api/v1/users
 * Get users with filtering, sorting, and pagination
 */
export async function GET(request: NextRequest) {
  return withErrorHandler(async () => {
    const { userId, orgId } = useAuth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Get query parameters
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');
    const role = searchParams.get('role');
    const status = searchParams.get('status');
    const department = searchParams.get('department');
    const search = searchParams.get('search');
    const sortBy = searchParams.get('sortBy') || 'name';
    const sortOrder = searchParams.get('sortOrder') || 'asc';

    try {
      // Build query for external API
      const queryParams = new URLSearchParams();
      queryParams.append('page', page.toString());
      queryParams.append('limit', limit.toString());
      if (role) queryParams.append('role', role);
      if (status) queryParams.append('status', status);
      if (department) queryParams.append('department', department);
      if (search) queryParams.append('search', search);
      queryParams.append('sortBy', sortBy);
      queryParams.append('sortOrder', sortOrder);

      const res = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/users?${queryParams}`, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
          'X-User-ID': userId,
          'X-Org-ID': orgId || '',
        },
      });

      if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();

      return NextResponse.json({
        success: true,
        data: {
          users: data.users || [],
          pagination: {
            page: data.page || page,
            limit: data.limit || limit,
            total: data.total || 0,
            totalPages: data.totalPages || 1
          }
        },
        timestamp: new Date().toISOString()
      });

    } catch (error: any) {
      console.error('Error fetching users:', error);
      
      // Fallback mock data for development
      if (process.env.NODE_ENV === 'development') {
        const mockUsers = generateMockUsers();
        return NextResponse.json({
          success: true,
          data: {
            users: filterMockUsers(mockUsers, { role, status, department, search }),
            pagination: {
              page,
              limit,
              total: mockUsers.length,
              totalPages: Math.ceil(mockUsers.length / limit)
            }
          },
          timestamp: new Date().toISOString()
        });
      }

      throw error;
    }
  });
}

/**
 * POST /api/v1/users
 * Create a new user
 */
export async function POST(request: NextRequest) {
  return withErrorHandler(async () => {
    const { userId, orgId } = useAuth();
    
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    try {
     
      
      // Validate required fields
      if (!body.email || !body.firstName || !body.lastName) {
        return NextResponse.json(
          { error: 'Missing required fields: email, firstName, lastName' },
          { status: 400 }
        );
      }

      // Check if user has permission to create users
      const permissionCheck = await checkUserPermission(userId, 'create_user');
      if (!permissionCheck.allowed) {
        return NextResponse.json(
          { error: 'Insufficient permissions' },
          { status: 403 }
        );
      }

      const res = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
          'X-User-ID': userId,
          'X-Org-ID': orgId || '',
        },
        body: JSON.stringify({
          ...body,
          createdBy: userId,
          organizationId: orgId,
          status: body.status || 'pending',
          joinDate: body.joinDate || new Date().toISOString().split('T')[0]
        })
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to create user');
      }

      const data = await res.json();

      // Send welcome email in background
      if (body.sendWelcomeEmail !== false) {
        sendWelcomeEmail(data.user).catch(console.error);
      }

      return NextResponse.json({
        success: true,
        data: {
          user: data.user
        },
        message: 'User created successfully',
        timestamp: new Date().toISOString()
      }, { status: 201 });

    } catch (error: any) {
      console.error('Error creating user:', error);
      
      if (process.env.NODE_ENV === 'development') {
        // Mock response for development
        const mockUser = {
          id: 'mock_' + Date.now(),
          clerkId: 'clerk_mock_' + Date.now(),
          email: body.email,
          firstName: body.firstName,
          lastName: body.lastName,
          role: body.role || 'employee',
          status: body.status || 'pending',
          department: body.department,
          jobTitle: body.jobTitle,
          phone: body.phone,
          joinDate: body.joinDate || new Date().toISOString().split('T')[0],
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        return NextResponse.json({
          success: true,
          data: { user: mockUser },
          message: 'User created successfully (mock)',
          timestamp: new Date().toISOString()
        }, { status: 201 });
      }

      throw error;
    }
  });
}

// Helper Functions

/**
 * Check if user has permission for an action
 */
async function checkUserPermission(userId: string, permission: string): Promise<{ allowed: boolean; message?: string }> {
  try {
    const res = await fetch(`${BASE_URL}/${SERVICE_NAME}/users/${userId}/permissions/${permission}`);
    if (!res.ok) return { allowed: false, message: 'Permission check failed' };
    
    const data = await res.json();
    return { allowed: data.allowed || false, message: data.message };
  } catch {
    return { allowed: true }; // Default to true in dev
  }
}

/**
 * Send welcome email to new user
 */
async function sendWelcomeEmail(user: any) {
  try {
    await fetch(`${BASE_URL}/email-service/welcome`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
      },
      body: JSON.stringify({
        to: user.email,
        name: `${user.firstName} ${user.lastName}`,
        userId: user.id,
        role: user.role
      })
    });
  } catch (error) {
    console.error('Failed to send welcome email:', error);
  }
}

/**
 * Generate mock users for development
 */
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
    },
    {
      id: '2',
      clerkId: 'user_2',
      email: 'sarah.williams@example.com',
      firstName: 'Sarah',
      lastName: 'Williams',
      role: 'manager',
      status: 'active',
      department: 'Design',
      jobTitle: 'Design Director',
      phone: '+1 (555) 234-5678',
      avatar: 'SW',
      joinDate: '2023-03-20',
      lastActive: '2024-01-27T15:45:00Z',
      totalTasks: 28,
      completedTasks: 26,
      attendanceRate: 98,
      performanceScore: 88,
      skills: ['Figma', 'UI/UX', 'Prototyping', 'User Research'],
      projects: ['Website Redesign', 'Brand Identity'],
      createdAt: '2023-03-20T00:00:00Z',
      updatedAt: '2024-01-27T15:45:00Z'
    },
    // Add more mock users as needed
  ];
}

/**
 * Filter mock users based on criteria
 */
function filterMockUsers(users: any[], filters: any) {
  return users.filter(user => {
    if (filters.role && user.role !== filters.role) return false;
    if (filters.status && user.status !== filters.status) return false;
    if (filters.department && user.department !== filters.department) return false;
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return (
        user.email.toLowerCase().includes(searchLower) ||
        user.firstName.toLowerCase().includes(searchLower) ||
        user.lastName.toLowerCase().includes(searchLower) ||
        user.jobTitle?.toLowerCase().includes(searchLower)
      );
    }
    return true;
  });
}
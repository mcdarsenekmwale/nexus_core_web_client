export const dynamic = 'force-dynamic'
import { withErrorHandler } from '../../../../../lib/error-handler';
import { NextRequest, NextResponse } from 'next/server';
import { useAuth } from '@clerk/nextjs';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'auth-service';

/**
 * POST /api/v1/users/[id]/reset-password
 * Reset user password
 */
export async function POST(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { userId, orgId } = useAuth();
    
    if (!userId) {
      return NextResponse.json({ error: 'UnuseAuthorized' }, { status: 401 });
    }

    try {
      // Check if user has permission to reset passwords
      const permissionCheck = await checkUserPermission(userId, 'reset_password');
      if (!permissionCheck.allowed) {
        return NextResponse.json(
          { error: 'Insufficient permissions' },
          { status: 403 }
        );
      }

      // Get user email first
      const userRes = await fetch(`${BASE_URL}/api/user-service/v1/users/${params.id}`, {
        headers: {
          'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
          'X-User-ID': userId,
        },
      });

      if (!userRes.ok) {
        throw new Error('User not found');
      }

      const userData = await userRes.json();
      const user = userData.user;

      // Send password reset email
      const resetRes = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/password-reset`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
          'X-User-ID': userId,
        },
        body: JSON.stringify({
          email: user.email,
          resetBy: userId,
          resetType: 'admin_forced'
        })
      });

      if (!resetRes.ok) {
        const error = await resetRes.json();
        throw new Error(error.message || 'Failed to reset password');
      }

      // Log the password reset activity
      await fetch(`${BASE_URL}/api/activity-service/v1/activities`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${process.env.API_GATEWAY_TOKEN}`,
        },
        body: JSON.stringify({
          userId: userId,
          type: 'password_reset',
          description: `Password reset initiated for ${user.email}`,
          details: { targetUserId: user.id, initiatedBy: userId }
        })
      });

      return NextResponse.json({
        success: true,
        message: 'Password reset email sent successfully',
        timestamp: new Date().toISOString()
      });

    } catch (error: any) {
      console.error(`Error resetting password for user ${params.id}:`, error);
      
      if (process.env.NODE_ENV === 'development') {
        // Mock success response for development
        return NextResponse.json({
          success: true,
          message: 'Password reset email sent successfully (mock)',
          timestamp: new Date().toISOString()
        });
      }

      throw error;
    }
  });
}

async function checkUserPermission(userId: string, permission: string): Promise<{ allowed: boolean; message?: string }> {
  try {
    const res = await fetch(`${BASE_URL}/api/user-service/v1/users/${userId}/permissions/${permission}`);
    if (!res.ok) return { allowed: false, message: 'Permission check failed' };
    
    const data = await res.json();
    return { allowed: data.allowed || false, message: data.message };
  } catch {
    return { allowed: true };
  }
}
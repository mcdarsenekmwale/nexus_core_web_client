export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'user-service';

/**
 * DELETE /api/team/members/[id]
 * Removes a member from team (soft delete)
 */
export async function DELETE(
  request: Request,
  { params }: { params: { teamId: string, userId: string } }
) {
  return withErrorHandler(async () => {
    const { teamId, userId } = params;

    if (!userId) {
      return NextResponse.json(
        { success: false, error: 'Member ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/team/${teamId}/members/${userId}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({
          status: 'inactive',
          removedAt: new Date().toISOString()
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to remove team member: ${response.statusText}`);
    }

    return NextResponse.json({
      success: true,
      message: 'Team member removed successfully'
    });
  });
}
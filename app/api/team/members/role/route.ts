export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'user-service';

/**
 * PUT /api/team/members/role
 * Updates a team member's role
 */
export async function PUT(request: Request) {
  return withErrorHandler(async () => {
    const body = await request.json();

    // Validate required fields
    if (!body.memberId || !body.role) {
      return NextResponse.json(
        { success: false, error: 'memberId and role are required fields' },
        { status: 400 }
      );
    }

    // Validate role value
    const validRoles = ['employee', 'team_lead', 'manager', 'admin'];
    if (!validRoles.includes(body.role)) {
      return NextResponse.json(
        { success: false, error: 'Invalid role specified' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/users/${body.memberId}/role`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        body: JSON.stringify({
          role: body.role,
          updatedBy: 'system' // In real app, get from auth context
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to update member role: ${response.statusText}`);
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      member: data,
      message: 'Member role updated successfully'
    });
  });
}
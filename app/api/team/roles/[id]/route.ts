export const dynamic = 'force-static'
import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'user-service';

/**
 * DELETE /api/team/roles/[id]
 * Deletes a custom role
 */
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  return withErrorHandler(async () => {
    const { id } = params;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Role ID is required' },
        { status: 400 }
      );
    }

    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/v1/roles/${id}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to delete role: ${response.statusText}`);
    }

    return NextResponse.json({
      success: true,
      message: 'Role deleted successfully'
    });
  });
}
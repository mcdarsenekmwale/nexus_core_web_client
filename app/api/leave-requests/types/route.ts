import { NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service/v1/';

/**
 * GET /api/leave/types
 * Fetches available leave types and their configurations
 */
export async function GET() {
  return withErrorHandler(async () => {
    const response = await fetch(
      `${BASE_URL}/api/${SERVICE_NAME}/leave/types`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'API-Key': process.env.DATA_API_KEY || '',
        },
        next: { 
          revalidate: 86400, // Revalidate daily (leave types rarely change)
          tags: ['leave-types'] 
        }
      }
    );

    if (!response.ok) {
      // Fallback to static data if API fails
      const staticTypes = [
        { value: 'annual', label: 'Annual Leave', description: 'Paid time off for vacation', maxDays: 20 },
        { value: 'sick', label: 'Sick Leave', description: 'Paid time off for illness', maxDays: 10 },
        { value: 'personal', label: 'Personal Leave', description: 'Paid time off for personal reasons', maxDays: 5 },
        { value: 'maternity', label: 'Maternity Leave', description: 'Paid time off for childbirth', maxDays: 90 },
        { value: 'paternity', label: 'Paternity Leave', description: 'Paid time off for new fathers', maxDays: 14 },
        { value: 'unpaid', label: 'Unpaid Leave', description: 'Unpaid time off', maxDays: 30 }
      ];

      return NextResponse.json({
        success: true,
        data: staticTypes,
        meta: {
          source: 'static-fallback',
          timestamp: new Date().toISOString()
        }
      });
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      ...data,
      meta: {
        timestamp: new Date().toISOString()
      }
    });
  });
}
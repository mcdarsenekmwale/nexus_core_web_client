import { NextRequest, NextResponse } from 'next/server';
import { withErrorHandler } from '../../../../lib/error-handler';

const BASE_URL = process.env.API_GATEWAY_URL || 'http://localhost:3001';
const SERVICE_NAME = 'ticket-service';

/**
 * GET /api/tickets/categories
 * Get available ticket categories and their metadata
 */
export async function GET(request: NextRequest) {
  return withErrorHandler(async () => {
    const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/tickets/categories`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      },
      next: { 
        revalidate: 3600, // Revalidate every hour (categories don't change often)
        tags: ['tickets', 'categories'] 
      }
    });

    if (!response.ok) {
      // If categories endpoint doesn't exist, return default categories
      const defaultCategories = [
        { id: 'technical', name: 'Technical', description: 'IT and technical issues', color: '#3B82F6' },
        { id: 'hr', name: 'HR', description: 'Human resources and personnel', color: '#10B981' },
        { id: 'facilities', name: 'Facilities', description: 'Office and facility issues', color: '#F59E0B' },
        { id: 'finance', name: 'Finance', description: 'Financial and accounting matters', color: '#8B5CF6' },
      ];

      return NextResponse.json({
        success: true,
        data: defaultCategories,
        message: 'Using default categories'
      });
    }

    const data = await response.json();

    return NextResponse.json({
      success: true,
      data
    });
  });
}
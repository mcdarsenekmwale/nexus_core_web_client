import { NextResponse } from 'next/server';

export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode: number,
    public details?: any
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

/**
 * Global error handler for API routes
 */
export async function withErrorHandler(handler: () => Promise<NextResponse>) {
  try {
    return await handler();
  } catch (error) {
    console.error('API Route Error:', error);

    // Determine appropriate status code
    let statusCode = 500;
    let errorMessage = 'Internal server error';

    if (error instanceof ApiError) {
      statusCode = error.statusCode;
      errorMessage = error.message;
    } else if (error instanceof Error) {
      if (error.message.includes('Failed to fetch') || error.message.includes('Service')) {
        statusCode = 503;
        errorMessage = 'Service temporarily unavailable';
      } else if (error.message.includes('not found')) {
        statusCode = 404;
        errorMessage = error.message;
      } else if (error.message.includes('required') || error.message.includes('Missing')) {
        statusCode = 400;
        errorMessage = error.message;
      } else if (error.message.includes('permission') || error.message.includes('unauthorized')) {
        statusCode = 403;
        errorMessage = 'Access denied';
      } else if (error.message.includes('validation')) {
        statusCode = 422;
        errorMessage = error.message;
      } else {
        errorMessage = error.message;
      }
    }

    return NextResponse.json(
      {
        success: false,
        error: errorMessage,
        ...(process.env.NODE_ENV === 'development' && { 
          details: error instanceof Error ? error.stack : undefined,
          originalError: error 
        })
      },
      { status: statusCode }
    );
  }
}

/**
 * Helper function to forward requests to microservices
 */
export async function forwardToService(
  serviceName: string,
  path: string,
  request: Request,
  options?: RequestInit
) {
  const baseUrl = process.env.API_GATEWAY_URL || 'http://localhost:3001';
  const url = `${baseUrl}/api/${serviceName}${path}`;
  
  const headers: Record<string, string> = {};
  
  // Forward important headers
  const forwardHeaders = [
    'authorization',
    'content-type',
    'accept',
    'x-request-id',
    'x-user-id',
    'x-organization-id',
  ];
  
  request.headers.forEach((value, key) => {
    if (forwardHeaders.includes(key.toLowerCase())) {
      headers[key] = value;
    }
  });

  // Add API key for service authentication
  const serviceApiKey = process.env[`${serviceName.toUpperCase().replace('-', '_')}_API_KEY`];
  if (serviceApiKey) {
    headers['x-api-key'] = serviceApiKey;
  }

  const response = await fetch(url, {
    ...options,
    headers: {
      ...headers,
      'x-forwarded-for': request.headers.get('x-forwarded-for') || '',
      'x-real-ip': request.headers.get('x-real-ip') || '',
      'user-agent': request.headers.get('user-agent') || '',
      ...options?.headers,
    },
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new ApiError(
      `Service ${serviceName} responded with ${response.status}: ${errorText}`,
      response.status,
      errorText
    );
  }

  return response;
}

/**
 * Validate user profile data
 */
export function validateProfileData(data: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.email?.trim()) {
    errors.push('Email is required');
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push('Invalid email format');
  }

  if (!data.firstName?.trim()) {
    errors.push('First name is required');
  }

  if (!data.lastName?.trim()) {
    errors.push('Last name is required');
  }

  if (data.phone && !/^[\+]?[1-9][\d]{0,15}$/.test(data.phone.replace(/[^0-9+]/g, ''))) {
    errors.push('Invalid phone number format');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Validate password change data
 */
export function validatePasswordData(data: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.currentPassword?.trim()) {
    errors.push('Current password is required');
  }

  if (!data.newPassword?.trim()) {
    errors.push('New password is required');
  } else if (data.newPassword.length < 8) {
    errors.push('New password must be at least 8 characters');
  } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(data.newPassword)) {
    errors.push('Password must contain uppercase, lowercase, and numbers');
  }

  if (data.newPassword !== data.confirmPassword) {
    errors.push('New passwords do not match');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Extract user ID from authorization token
 */
export async function getUserIdFromRequest(request: Request): Promise<string | null> {
  const authHeader = request.headers.get('authorization');
  if (!authHeader?.startsWith('Bearer ')) {
    return null;
  }

  const token = authHeader.substring(7);
  
  // In production, you'd verify JWT token
  // For now, return a mock user ID
  try {
    // Decode token to get user ID (simplified)
    const parts = token.split('.');
    if (parts.length === 3) {
      const payload = JSON.parse(atob(parts[1]));
      return payload.sub || payload.userId || null;
    }
  } catch (error) {
    console.error('Error decoding token:', error);
  }

  return null;
}


/**
 * Validation utility
 */
export function validateRequiredFields(body: any, requiredFields: string[]): string[] {
  const missingFields: string[] = [];
  
  requiredFields.forEach(field => {
    if (!body[field] || (typeof body[field] === 'string' && body[field].trim() === '')) {
      missingFields.push(field);
    }
  });
  
  return missingFields;
}

/**
 * Rate limiting utility
 */
export class RateLimiter {
  private static requests = new Map<string, { count: number; resetTime: number }>();
  
  static check(identifier: string, limit: number, windowMs: number): boolean {
    const now = Date.now();
    const record = this.requests.get(identifier);
    
    if (!record || now > record.resetTime) {
      // Reset or create new record
      this.requests.set(identifier, {
        count: 1,
        resetTime: now + windowMs
      });
      return true;
    }
    
    if (record.count >= limit) {
      return false;
    }
    
    record.count++;
    return true;
  }
}
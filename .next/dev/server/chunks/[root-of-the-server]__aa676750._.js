module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/clients/web-app/lib/error-handler.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "validateTicketData",
    ()=>validateTicketData,
    "withErrorHandler",
    ()=>withErrorHandler
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.3_@babel+core@7.28.5_react-dom@19.2.0_react@19.2.0_sass@1.94.2/node_modules/next/server.js [app-route] (ecmascript)");
;
async function withErrorHandler(handler) {
    try {
        return await handler();
    } catch (error) {
        console.error('API Route Error:', error);
        // Determine appropriate status code
        let statusCode = 500;
        let errorMessage = 'Internal server error';
        if (error instanceof Error) {
            if (error.message.includes('Failed to fetch')) {
                statusCode = 503;
                errorMessage = 'Service temporarily unavailable';
            } else if (error.message.includes('not found')) {
                statusCode = 404;
                errorMessage = error.message;
            } else if (error.message.includes('required') || error.message.includes('Missing')) {
                statusCode = 400;
                errorMessage = error.message;
            } else if (error.message?.includes('permission')) {
                return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                    success: false,
                    error: 'Access denied'
                }, {
                    status: 403
                });
            } else {
                errorMessage = error.message;
            }
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: errorMessage,
            ...("TURBOPACK compile-time value", "development") === 'development' && {
                stack: error instanceof Error ? error.stack : undefined
            }
        }, {
            status: statusCode
        });
    }
}
function validateTicketData(data) {
    const errors = [];
    if (!data.title?.trim()) {
        errors.push('Title is required');
    }
    if (!data.description?.trim()) {
        errors.push('Description is required');
    }
    if (!data.category) {
        errors.push('Category is required');
    }
    if (data.title && data.title.length > 255) {
        errors.push('Title must be less than 255 characters');
    }
    if (data.description && data.description.length > 5000) {
        errors.push('Description must be less than 5000 characters');
    }
    return {
        isValid: errors.length === 0,
        errors
    };
}
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[project]/clients/web-app/lib/auth/middleware.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "validateDashboardAccess",
    ()=>validateDashboardAccess
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.3_@babel+core@7.28.5_react-dom@19.2.0_react@19.2.0_sass@1.94.2/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$clerk$2b$nextjs$40$6$2e$35$2e$4_next$40$16$2e$0$2e$3_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$server$2f$createGetAuth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/@clerk+nextjs@6.35.4_next@16.0.3_react-dom@19.2.0_react@19.2.0/node_modules/@clerk/nextjs/dist/esm/server/createGetAuth.js [app-route] (ecmascript)");
;
;
async function validateDashboardAccess(request) {
    try {
        // Get authorization header
        const authHeader = request.headers.get('authorization');
        const user_id = request.headers.get('x-user-id');
        const { isAuthenticated, userId } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f40$clerk$2b$nextjs$40$6$2e$35$2e$4_next$40$16$2e$0$2e$3_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0$2f$node_modules$2f40$clerk$2f$nextjs$2f$dist$2f$esm$2f$server$2f$createGetAuth$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAuth"])(request);
        // For now, we'll do a simple check
        if (!userId && !isAuthenticated) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Authentication required',
                user_id,
                authHeader
            }, {
                status: 401
            });
        }
        // Additional role-based access control could be added here
        // const user = await getUserFromToken(authHeader);
        // if (!user.hasDashboardAccess) {
        //   return NextResponse.json({ error: 'Insufficient permissions' }, { status: 403 });
        // }
        return null;
    } catch (error) {
        console.error('Auth validation error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            error: 'Authentication failed'
        }, {
            status: 401
        });
    }
}
/**
 * Get user from token (placeholder implementation)
 */ async function getUserFromToken(token) {
    // This would validate the JWT token and return user info
    // For now, return a mock user
    return {
        id: 'user-123',
        email: 'user@example.com',
        role: 'user',
        hasDashboardAccess: true
    };
}
}),
"[project]/clients/web-app/app/api/dashboard/tickets/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.3_@babel+core@7.28.5_react-dom@19.2.0_react@19.2.0_sass@1.94.2/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$clients$2f$web$2d$app$2f$lib$2f$error$2d$handler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/clients/web-app/lib/error-handler.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$clients$2f$web$2d$app$2f$lib$2f$auth$2f$middleware$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/clients/web-app/lib/auth/middleware.ts [app-route] (ecmascript)");
;
;
;
const BASE_URL = ("TURBOPACK compile-time value", "http://localhost:3001") || 'http://localhost:3001';
async function GET(request) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$clients$2f$web$2d$app$2f$lib$2f$error$2d$handler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withErrorHandler"])(async ()=>{
        // Validate user access
        const authError = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$clients$2f$web$2d$app$2f$lib$2f$auth$2f$middleware$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["validateDashboardAccess"])(request);
        if (authError) {
            return authError;
        }
        const { searchParams } = new URL(request.url);
        const limit = parseInt(searchParams.get('limit') || '5');
        const timeframe = searchParams.get('timeframe') || 'today';
        const userId = searchParams.get('userId'); // For user-specific tickets
        const priority = searchParams.get('priority'); // Filter by priority
        try {
            // Build query parameters for ticket service
            const queryParams = new URLSearchParams({
                limit: limit.toString(),
                timeframe,
                ...priority && {
                    priority
                },
                ...userId && {
                    assignedTo: userId
                }
            });
            const response = await fetch(`/api/${BASE_URL}/dashboard/tickets?${queryParams}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'API-Key': process.env.DATA_API_KEY || ''
                },
                next: {
                    revalidate: 30,
                    tags: [
                        'dashboard',
                        'tickets'
                    ]
                }
            });
            let ticketsData;
            if (response.ok) {
                const data = await response.json();
                console.info(data);
                ticketsData = Array.isArray(data) ? data : data.tickets || getFallbackTickets(limit, timeframe);
            } else {
                // Use fallback data if API is unavailable
                console.warn('Dashboard tickets API unavailable, using fallback data');
                ticketsData = getFallbackTickets(limit, timeframe);
            }
            // Transform and enhance ticket data for dashboard display
            const enhancedTickets = ticketsData.map((ticket)=>({
                    id: ticket.id,
                    title: ticket.title,
                    description: ticket.description,
                    category: ticket.category,
                    priority: ticket.priority,
                    status: ticket.status,
                    createdBy: ticket.createdBy,
                    assignedTo: ticket.assignedTo,
                    assignedDepartment: ticket.assignedDepartment,
                    slaStatus: ticket.slaStatus,
                    createdAt: ticket.createdAt,
                    updatedAt: ticket.updatedAt,
                    isActive: ticket.isActive,
                    // Enhanced fields for dashboard
                    urgency: calculateUrgency(ticket.priority, ticket.createdAt),
                    timeOpen: calculateTimeOpen(ticket.createdAt),
                    assigneeName: getAssigneeName(ticket.assignedTo),
                    categoryIcon: getCategoryIcon(ticket.category)
                }));
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                data: enhancedTickets,
                metadata: {
                    total: enhancedTickets.length,
                    limit,
                    timeframe,
                    hasMore: enhancedTickets.length >= limit,
                    ...!response.ok && {
                        source: 'fallback'
                    }
                }
            });
        } catch (error) {
            console.error('Dashboard tickets fetch error:', error);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                data: getFallbackTickets(limit, timeframe),
                message: 'Using fallback tickets data',
                warning: 'Tickets service temporarily unavailable'
            });
        }
    });
}
/**
 * Calculate ticket urgency based on priority and creation time
 */ function calculateUrgency(priority, createdAt) {
    const now = new Date();
    const created = new Date(createdAt);
    const hoursOpen = (now.getTime() - created.getTime()) / (1000 * 60 * 60);
    const urgencyMap = {
        low: 24,
        medium: 12,
        high: 6,
        critical: 2 // Critical after 2 hours
    };
    const threshold = urgencyMap[priority] || 24;
    if (hoursOpen > threshold * 2) return 'critical';
    if (hoursOpen > threshold) return 'high';
    if (hoursOpen > threshold / 2) return 'medium';
    return 'low';
}
/**
 * Calculate how long a ticket has been open
 */ function calculateTimeOpen(createdAt) {
    const now = new Date();
    const created = new Date(createdAt);
    const diffMs = now.getTime() - created.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays > 0) {
        return `${diffDays} day${diffDays > 1 ? 's' : ''}`;
    } else if (diffHours > 0) {
        return `${diffHours} hour${diffHours > 1 ? 's' : ''}`;
    } else {
        return 'Less than 1 hour';
    }
}
/**
 * Get assignee name (mock - would call user service in real app)
 */ function getAssigneeName(assigneeId) {
    if (!assigneeId) return 'Unassigned';
    const assigneeMap = {
        'tech-support-1': 'Sarah Chen',
        'facilities-1': 'Mike Rodriguez',
        'hr-support-1': 'Jessica Williams',
        'finance-1': 'David Kim'
    };
    return assigneeMap[assigneeId] || 'Team Member';
}
/**
 * Get category icon for UI display
 */ function getCategoryIcon(category) {
    const iconMap = {
        technical: '🔧',
        hr: '👥',
        facilities: '🏢',
        finance: '💰'
    };
    return iconMap[category] || '📋';
}
/**
 * Fallback tickets data
 */ function getFallbackTickets(limit, timeframe) {
    const baseTickets = [
        {
            id: '1',
            title: 'Login issue with new update',
            description: 'Users unable to login after the latest system update',
            category: 'technical',
            priority: 'high',
            status: 'open',
            createdBy: 'user-123',
            assignedTo: 'tech-support-1',
            assignedDepartment: 'it',
            slaStatus: 'within_sla',
            createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
            updatedAt: new Date().toISOString(),
            isActive: true
        },
        {
            id: '2',
            title: 'Monitor replacement request',
            description: 'Need a new monitor for workstation setup',
            category: 'facilities',
            priority: 'medium',
            status: 'in_progress',
            createdBy: 'user-456',
            assignedTo: 'facilities-1',
            assignedDepartment: 'facilities',
            slaStatus: 'within_sla',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
            updatedAt: new Date().toISOString(),
            isActive: true
        },
        {
            id: '3',
            title: 'Payroll query - overtime hours',
            description: 'Clarification needed for overtime hour calculation',
            category: 'finance',
            priority: 'medium',
            status: 'open',
            createdBy: 'user-789',
            assignedTo: 'finance-1',
            assignedDepartment: 'finance',
            slaStatus: 'within_sla',
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
            updatedAt: new Date().toISOString(),
            isActive: true
        },
        {
            id: '4',
            title: 'Login issue with new update',
            description: 'Users unable to login after the latest system update. Error message shows "Invalid credentials" even with correct password.',
            category: 'technical',
            priority: 'high',
            status: 'open',
            createdBy: 'user-123',
            assignedTo: 'tech-support-1',
            assignedDepartment: 'it',
            slaStatus: 'within_sla',
            createdAt: new Date('2024-01-15T10:30:00Z'),
            updatedAt: new Date('2024-01-15T10:30:00Z'),
            isActive: true
        },
        {
            id: '5',
            title: 'Monitor replacement request',
            description: 'Need a new monitor for workstation setup. Current monitor has flickering issues.',
            category: 'facilities',
            priority: 'medium',
            status: 'in_progress',
            createdBy: 'user-456',
            assignedTo: 'facilities-1',
            assignedDepartment: 'facilities',
            slaStatus: 'within_sla',
            createdAt: new Date('2024-01-14T14:20:00Z'),
            updatedAt: new Date('2024-01-15T09:15:00Z'),
            isActive: true
        },
        {
            id: '6',
            title: 'Payroll query - overtime hours',
            description: 'Clarification needed for overtime hour calculation in last payroll cycle.',
            category: 'finance',
            priority: 'medium',
            status: 'open',
            createdBy: 'user-789',
            assignedTo: undefined,
            assignedDepartment: 'finance',
            slaStatus: 'within_sla',
            createdAt: new Date('2024-01-15T08:45:00Z'),
            updatedAt: new Date('2024-01-15T08:45:00Z'),
            isActive: true
        }
    ];
    return baseTickets.slice(0, limit);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__aa676750._.js.map
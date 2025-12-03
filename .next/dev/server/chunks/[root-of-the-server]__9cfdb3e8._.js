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
"[project]/clients/web-app/app/api/dashboard/activity/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
        const userId = searchParams.get('userId');
        const limit = parseInt(searchParams.get('limit') || '10');
        const timeframe = searchParams.get('timeframe') || 'today';
        const department = searchParams.get('department'); // Filter by department
        try {
            // Build query parameters for activity service
            const queryParams = new URLSearchParams({
                limit: limit.toString(),
                timeframe,
                userId,
                ...department && {
                    department
                }
            });
            const response = await fetch(`/api/${BASE_URL}/dashboard/activity?${queryParams}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'API-Key': process.env.DATA_API_KEY || ''
                },
                next: {
                    revalidate: 15,
                    tags: [
                        'dashboard',
                        'activity',
                        `user-${userId}`
                    ]
                }
            });
            let activityData;
            if (response.ok) {
                const data = await response.json();
                activityData = Array.isArray(data) ? data : data.activities || data;
            } else {
                // Use fallback data if API is unavailable
                console.warn('Dashboard activity API unavailable, using fallback data');
                activityData = getFallbackActivity(5, timeframe);
            }
            // Transform and enhance activity data
            const enhancedActivity = activityData.map((activity)=>({
                    id: activity.id,
                    type: activity.type,
                    user: {
                        name: activity.user,
                        role: 'user',
                        avatar: activity.userAvatar || getDefaultAvatar(activity.user)
                    },
                    description: activity.description,
                    timestamp: new Date(activity.timestamp),
                    metadata: activity.metadata,
                    // Enhanced fields
                    relativeTime: getRelativeTime(activity.timestamp),
                    actionIcon: getActionIcon(activity.type),
                    priority: getActivityPriority(activity.type),
                    department: activity.metadata?.department || getDepartmentFromUser(activity.user)
                }));
            // Sort by timestamp (most recent first)
            enhancedActivity.sort((a, b)=>new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                data: enhancedActivity,
                metadata: {
                    total: enhancedActivity.length,
                    limit,
                    timeframe,
                    departments: [
                        ...new Set(enhancedActivity.map((a)=>a.department))
                    ],
                    ...!response.ok && {
                        source: 'fallback'
                    }
                }
            });
        } catch (error) {
            console.error('Dashboard activity fetch error:', error);
            console.log(error);
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                data: getFallbackActivity(5, timeframe),
                message: 'Using fallback activity data',
                warning: 'Activity service temporarily unavailable'
            });
        }
    });
}
/**
 * Get relative time string (e.g., "2 hours ago")
 */ function getRelativeTime(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diffMs = now.getTime() - time.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return time.toLocaleDateString();
}
/**
 * Get icon for activity type
 */ function getActionIcon(activityType) {
    const iconMap = {
        ticket_created: '🎫',
        ticket_updated: '✏️',
        ticket_resolved: '✅',
        leave_requested: '🏖️',
        leave_approved: '👍',
        asset_assigned: '💻',
        project_created: '📁',
        comment_added: '💬',
        user_joined: '👋',
        milestone_reached: '🎯'
    };
    return iconMap[activityType] || '📝';
}
/**
 * Get priority for activity item (for styling)
 */ function getActivityPriority(activityType) {
    const priorityMap = {
        ticket_created: 'high',
        ticket_resolved: 'medium',
        leave_approved: 'medium',
        asset_assigned: 'medium',
        milestone_reached: 'high',
        user_joined: 'low'
    };
    return priorityMap[activityType] || 'low';
}
/**
 * Get default avatar URL
 */ function getDefaultAvatar(username) {
    const colors = [
        '#FF6B6B',
        '#4ECDC4',
        '#45B7D1',
        '#96CEB4',
        '#FFEAA7'
    ];
    const color = colors[username.length % colors.length];
    return `https://ui-avatars.com/api/?name=${encodeURIComponent(username)}&background=${color.slice(1)}&color=fff`;
}
/**
 * Mock department assignment
 */ function getDepartmentFromUser(username) {
    const departmentMap = {
        'John Doe': 'Engineering',
        'Jane Smith': 'HR',
        'Mike Johnson': 'IT',
        'Sarah Chen': 'Support',
        'David Kim': 'Finance'
    };
    return departmentMap[username] || 'General';
}
/**
 * Fallback activity data
 */ function getFallbackActivity(limit, timeframe) {
    const baseTime = new Date();
    return [
        {
            id: '1',
            type: 'ticket_created',
            user: {
                name: 'Sarah Chen',
                role: 'Software Engineer',
                avatar: 'SC'
            },
            description: 'created a new support ticket',
            timestamp: new Date(Date.now() - 1000 * 60 * 5),
            metadata: {
                ticketId: 'TKT-001',
                title: 'Server deployment issue'
            }
        },
        {
            id: '2',
            type: 'leave_requested',
            user: {
                name: 'Mike Rodriguez',
                role: 'Product Manager',
                avatar: 'MR'
            },
            description: 'requested time off',
            timestamp: new Date(Date.now() - 1000 * 60 * 15),
            metadata: {
                startDate: '2024-01-15',
                endDate: '2024-01-19'
            }
        },
        {
            id: '3',
            type: 'asset_assigned',
            user: {
                name: 'IT Department',
                role: 'System Admin',
                avatar: 'IT'
            },
            description: 'assigned new equipment',
            timestamp: new Date(Date.now() - 1000 * 60 * 30),
            metadata: {
                assetId: 'AST-456',
                assetType: 'MacBook Pro'
            }
        },
        {
            id: '4',
            type: 'project_updated',
            user: {
                name: 'Alex Thompson',
                role: 'Team Lead',
                avatar: 'AT'
            },
            description: 'updated project deliverables',
            timestamp: new Date(Date.now() - 1000 * 60 * 60),
            metadata: {
                projectId: 'PRJ-789',
                projectName: 'Q1 Launch'
            }
        },
        {
            id: '5',
            type: 'user_joined',
            user: {
                name: 'Jessica Wang',
                role: 'UX Designer',
                avatar: 'JW'
            },
            description: 'joined the design team',
            timestamp: new Date(Date.now() - 1000 * 60 * 120)
        },
        {
            id: '7',
            type: 'ticket_created',
            user: {
                name: 'John Doe',
                role: 'user'
            },
            description: 'created a new support ticket',
            timestamp: new Date(baseTime.getTime() - 1000 * 60 * 15).toISOString(),
            metadata: {
                ticketId: '123',
                ticketTitle: 'Login issue with new update',
                department: 'Engineering'
            }
        },
        {
            id: '8',
            type: 'leave_requested',
            user: {
                name: 'Jane Smith',
                role: 'user'
            },
            description: 'requested vacation time',
            timestamp: new Date(baseTime.getTime() - 1000 * 60 * 60).toISOString(),
            metadata: {
                leaveId: '456',
                duration: '5 days',
                department: 'HR'
            }
        },
        {
            id: '9',
            type: 'asset_assigned',
            user: {
                name: 'Mike Johnson',
                role: 'user'
            },
            description: 'was assigned a new laptop',
            timestamp: new Date(baseTime.getTime() - 1000 * 60 * 60 * 3).toISOString(),
            metadata: {
                assetId: '789',
                assetName: 'MacBook Pro',
                department: 'IT'
            }
        },
        {
            id: '10',
            type: 'ticket_resolved',
            user: {
                name: 'Sarah Chen',
                role: 'user'
            },
            description: 'resolved a high priority ticket',
            timestamp: new Date(baseTime.getTime() - 1000 * 60 * 60 * 5).toISOString(),
            metadata: {
                ticketId: '101',
                ticketTitle: 'Server downtime issue',
                department: 'Support'
            }
        }
    ].slice(0, limit);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__9cfdb3e8._.js.map
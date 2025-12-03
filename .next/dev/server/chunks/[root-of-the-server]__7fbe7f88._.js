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
"[project]/clients/web-app/app/api/dashboard/stats/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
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
        const timeframe = searchParams.get('timeframe') || 'today';
        const userId = searchParams.get('userId'); // For user-specific stats
        try {
            // Fetch stats from API gateway dashboard endpoint
            const response = await fetch(`/api/${BASE_URL}/dashboard/stats?timeframe=${timeframe}${userId ? `&userId=${userId}` : ''}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                    'API-Key': process.env.DATA_API_KEY || ''
                },
                next: {
                    revalidate: 120,
                    tags: [
                        'dashboard-stats',
                        `user-${userId}`,
                        'dashboard',
                        'stats'
                    ]
                }
            });
            let statsData;
            if (response.ok) {
                statsData = await response.json();
            } else {
                // Use fallback data if API is unavailable
                console.warn('Dashboard stats API unavailable, using fallback data');
                statsData = getFallbackStats(timeframe);
            }
            // Enhance stats with additional calculated metrics
            const enhancedStats = {
                ...statsData,
                // Calculate trends (in a real app, this would come from the backend)
                trends: {
                    pendingTickets: calculateTrend('pendingTickets', statsData.pendingTickets, timeframe),
                    teamMembers: calculateTrend('teamMembers', statsData.teamMembers, timeframe),
                    activeProjects: calculateTrend('activeProjects', statsData.activeProjects, timeframe),
                    upcomingLeaves: calculateTrend('upcomingLeaves', statsData.upcomingLeaves, timeframe)
                },
                // Additional calculated metrics
                ticketResolutionRate: calculateResolutionRate(statsData),
                teamProductivity: calculateTeamProductivity(statsData),
                // Metadata
                timeframe,
                generatedAt: new Date().toISOString(),
                isLiveData: response.ok
            };
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                data: enhancedStats,
                ...!response.ok && {
                    message: 'Using cached statistics data'
                }
            });
        } catch (error) {
            console.error('Dashboard stats fetch error:', error);
            // Return comprehensive fallback data
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: true,
                data: getFallbackStats(timeframe),
                message: 'Using fallback statistics data',
                warning: 'Statistics service temporarily unavailable'
            });
        }
    });
}
/**
 * Calculate trend data based on timeframe and current values
 */ function calculateTrend(metric, currentValue, timeframe) {
    // Mock trend calculation - in real app, this would compare with historical data
    const trends = {
        pendingTickets: {
            value: currentValue - 2,
            trend: 'down',
            percentage: -15
        },
        teamMembers: {
            value: currentValue + 1,
            trend: 'up',
            percentage: 2
        },
        activeProjects: {
            value: currentValue,
            trend: 'stable',
            percentage: 0
        },
        upcomingLeaves: {
            value: currentValue + 1,
            trend: 'up',
            percentage: 20
        }
    };
    return trends[metric] || {
        value: currentValue,
        trend: 'stable',
        percentage: 0
    };
}
/**
 * Calculate ticket resolution rate
 */ function calculateResolutionRate(stats) {
    const resolved = stats.resolvedThisWeek || 0;
    const total = (stats.pendingTickets || 0) + resolved;
    return total > 0 ? Math.round(resolved / total * 100) : 0;
}
/**
 * Calculate team productivity score
 */ function calculateTeamProductivity(stats) {
    const resolutionRate = calculateResolutionRate(stats);
    const activeMembers = stats.teamMembers || 1;
    const projects = stats.activeProjects || 1;
    // Simple productivity calculation
    return Math.min(100, Math.round(resolutionRate * 0.6 + activeMembers / 50 * 20 + projects / 10 * 20));
}
/**
 * Fallback statistics data
 */ function getFallbackStats(timeframe) {
    const baseStats = {
        pendingTickets: 12,
        teamMembers: 47,
        activeProjects: 8,
        upcomingLeaves: 5,
        highPriorityTickets: 3,
        resolvedThisWeek: 18,
        averageResponseTime: '2.5h',
        customerSatisfaction: 4.2
    };
    // Adjust stats based on timeframe
    const timeframeMultipliers = {
        today: 1,
        week: 1.2,
        month: 1.5,
        quarter: 2.0
    };
    const multiplier = timeframeMultipliers[timeframe] || 1;
    return {
        ...baseStats,
        pendingTickets: Math.round(baseStats.pendingTickets * multiplier),
        resolvedThisWeek: Math.round(baseStats.resolvedThisWeek * multiplier),
        highPriorityTickets: Math.round(baseStats.highPriorityTickets * multiplier)
    };
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__7fbe7f88._.js.map
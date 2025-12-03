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
"[project]/clients/web-app/app/api/projects/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/.pnpm/next@16.0.3_@babel+core@7.28.5_react-dom@19.2.0_react@19.2.0_sass@1.94.2/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$clients$2f$web$2d$app$2f$lib$2f$error$2d$handler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/clients/web-app/lib/error-handler.ts [app-route] (ecmascript)");
const dynamic = 'force-static';
;
;
const BASE_URL = ("TURBOPACK compile-time value", "http://localhost:3001") || 'http://localhost:3001';
const SERVICE_NAME = 'hr-service';
async function GET(request) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$clients$2f$web$2d$app$2f$lib$2f$error$2d$handler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withErrorHandler"])(async ()=>{
        const { searchParams } = new URL(request.url);
        const userId = searchParams.get('userId');
        const status = searchParams.get('status');
        const priority = searchParams.get('priority');
        const manager = searchParams.get('manager');
        const search = searchParams.get('search');
        const page = searchParams.get('page') || '1';
        const limit = searchParams.get('limit') || '20';
        const sortBy = searchParams.get('sortBy') || 'createdAt';
        const sortOrder = searchParams.get('sortOrder') || 'desc';
        if (!userId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'User ID is required'
            }, {
                status: 400
            });
        }
        // Build query parameters
        const queryParams = new URLSearchParams({
            userId,
            page,
            limit,
            sortBy,
            sortOrder,
            ...status && {
                status
            },
            ...priority && {
                priority
            },
            ...manager && {
                manager
            },
            ...search && {
                search
            }
        });
        const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/projects?${queryParams}`, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'API-Key': process.env.DATA_API_KEY || ''
            },
            next: {
                revalidate: 30,
                tags: [
                    'projects',
                    `user-${userId}`
                ]
            }
        });
        if (!response.ok) {
            throw new Error(`Failed to fetch projects: ${response.statusText}`);
        }
        const data = await response.json();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            projects: data.projects || [],
            total: data.total || 0,
            meta: {
                page: parseInt(page),
                limit: parseInt(limit),
                total: data.total || 0,
                sortBy,
                sortOrder,
                userId,
                timestamp: new Date().toISOString()
            }
        });
    });
}
async function POST(request) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$clients$2f$web$2d$app$2f$lib$2f$error$2d$handler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["withErrorHandler"])(async ()=>{
        const body = await request.json();
        const { name, description, status = 'planning', priority = 'medium', startDate, endDate, managerId, teamMembers = [], tags = [], budget, createdById } = body;
        // Validation
        if (!name || !name.trim()) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Project name is required'
            }, {
                status: 400
            });
        }
        if (!managerId) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Manager ID is required'
            }, {
                status: 400
            });
        }
        if (!createdById) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'Creator ID is required'
            }, {
                status: 400
            });
        }
        // Validate dates
        if (startDate && endDate && new Date(startDate) > new Date(endDate)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                error: 'End date cannot be before start date'
            }, {
                status: 400
            });
        }
        const projectData = {
            name: name.trim(),
            description: description?.trim(),
            status,
            priority,
            startDate,
            endDate,
            managerId,
            teamMembers: Array.isArray(teamMembers) ? teamMembers : [],
            tags: Array.isArray(tags) ? tags : [],
            budget: budget ? parseInt(budget) : undefined,
            createdById,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        const response = await fetch(`${BASE_URL}/api/${SERVICE_NAME}/v1/projects`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'API-Key': process.env.DATA_API_KEY || ''
            },
            body: JSON.stringify(projectData)
        });
        if (!response.ok) {
            throw new Error(`Failed to create project: ${response.statusText}`);
        }
        const newProject = await response.json();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f2e$pnpm$2f$next$40$16$2e$0$2e$3_$40$babel$2b$core$40$7$2e$28$2e$5_react$2d$dom$40$19$2e$2$2e$0_react$40$19$2e$2$2e$0_sass$40$1$2e$94$2e$2$2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            project: newProject,
            message: 'Project created successfully'
        }, {
            status: 201
        });
    });
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ac777f73._.js.map
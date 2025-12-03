module.exports = [
"[project]/clients/web-app/lib/api-client.ts [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ApiError",
    ()=>ApiError,
    "apiClient",
    ()=>apiClient
]);
class ApiClient {
    baseURL;
    defaultHeaders;
    constructor(){
        this.baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api';
        this.defaultHeaders = {
            'Content-Type': 'application/json',
            'API-Key': process.env.DATA_API_KEY || ''
        };
    }
    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            headers: {
                ...this.defaultHeaders,
                ...options.headers
            },
            ...options
        };
        try {
            const response = await fetch(url, config);
            if (!response.ok) {
                const errorData = await response.json().catch(()=>({}));
                throw new ApiError(errorData.error || `API Error: ${response.status} ${response.statusText}`, response.status, await response.text().catch(()=>'No response body'));
            }
            const data = await response.json();
            return data;
        } catch (error) {
            if (error instanceof ApiError) {
                throw error;
            }
            throw new ApiError(error instanceof Error ? error.message : 'Network request failed', 0, 'Network error');
        }
    }
    //general routing
    async get(filters) {
        const queryParams = new URLSearchParams();
        if (filters?.page) queryParams.append('page', filters.page.toString());
        if (filters?.limit) queryParams.append('limit', filters.limit.toString());
        const queryString = queryParams.toString();
        return this.request(`${queryString ? `?${queryString}` : ''}`);
    }
    //put routing
    async put(url, updates) {
        return this.request(`/${url}`, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
    }
    //delete routes
    async delete(url) {
        return this.request(`/${url}`);
    }
    //post/create routes
    async create(url, data) {
        return this.request(`/${url}`, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    }
    // Ticket-specific methods
    // Add to your existing ApiClient class
    async getTickets(filters) {
        const queryParams = new URLSearchParams();
        if (filters?.page) queryParams.append('page', filters.page.toString());
        if (filters?.limit) queryParams.append('limit', filters.limit.toString());
        if (filters?.status) queryParams.append('status', filters.status);
        if (filters?.category) queryParams.append('category', filters.category);
        if (filters?.priority) queryParams.append('priority', filters.priority);
        if (filters?.assignedTo) queryParams.append('assignedTo', filters.assignedTo);
        const queryString = queryParams.toString();
        return this.request(`/tickets${queryString ? `?${queryString}` : ''}`);
    }
    async getTicket(id) {
        return this.request(`/tickets/${id}`);
    }
    async createTicket(ticketData) {
        return this.request('/tickets', {
            method: 'POST',
            body: JSON.stringify(ticketData)
        });
    }
    async updateTicket(id, updates) {
        return this.request(`/tickets/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
    }
    async updateTicketStatus(id, status, comments, updatedBy) {
        return this.request(`/tickets/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({
                status,
                comments,
                updatedBy
            })
        });
    }
    async getTicketStats(timeframe = '30d') {
        return this.request(`/tickets/stats?timeframe=${timeframe}`);
    }
    async getTicketComments(ticketId) {
        return this.request(`/tickets/${ticketId}/comments`);
    }
    async addComment(ticketId, commentData) {
        return this.request(`/tickets/${ticketId}/comments`, {
            method: 'POST',
            body: JSON.stringify(commentData)
        });
    }
}
// Custom error class for API errors
class ApiError extends Error {
    status;
    response;
    constructor(message, status, response){
        super(message), this.status = status, this.response = response;
        this.name = 'ApiError';
    }
}
const apiClient = new ApiClient();
;
}),
"[project]/clients/web-app/app/(app)/tickets/[id]/layout.tsx [app-rsc] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TicketLayout,
    "generateMetadata",
    ()=>generateMetadata
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$clients$2f$web$2d$app$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/clients/web-app/lib/api-client.ts [app-rsc] (ecmascript)");
;
async function generateMetadata({ params }) {
    try {
        const { id } = await params;
        // You might need to fetch ticket data here or use a different approach
        const response = await __TURBOPACK__imported__module__$5b$project$5d2f$clients$2f$web$2d$app$2f$lib$2f$api$2d$client$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["apiClient"].getTicket(id);
        const ticket = response.data;
        return {
            title: `${ticket.title} - NexusCore`,
            description: `Ticket details: ${ticket.description?.substring(0, 100)}...`
        };
    } catch (error) {
        return {
            title: 'Ticket Not Found - NexusCore',
            description: 'The requested ticket could not be found.'
        };
    }
}
function TicketLayout({ children }) {
    return children;
}
}),
];

//# sourceMappingURL=clients_web-app_7627c940._.js.map
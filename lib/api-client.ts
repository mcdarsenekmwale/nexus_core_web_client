class ApiClient {
    private baseURL: string;
    private defaultHeaders: HeadersInit;
  
    constructor() {
      this.baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:3000/api';
      this.defaultHeaders = {
        'Content-Type': 'application/json',
        'API-Key': process.env.DATA_API_KEY || '',
      };
    }
  
  
    private async request<T>(
      endpoint: string, 
      options: RequestInit = {}
    ): Promise<{ success: boolean; data: T; meta?: any }>  {
      const url = `${this.baseURL}${endpoint}`;
      const config: RequestInit = {
        headers: {
          ...this.defaultHeaders,
          ...options.headers,
        },
        ...options,
      };
  
      try {
        
        const response = await fetch(url, config);
        
        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new ApiError(
            errorData.error || `API Error: ${response.status} ${response.statusText}`,
            response.status,
            await response.text().catch(() => 'No response body')
          );
        }
  
        const data = await response.json();
        
        return data;
      } catch (error) {
        
        if (error instanceof ApiError) {
          throw error;
        }
        
        throw new ApiError(
          error instanceof Error ? error.message : 'Network request failed',
          0,
          'Network error'
        );
      }
    }

    //general routing
    async get(url: string, filters?: {
      page?: number;
      limit?: number;
     }, body?: any): Promise<{ data: any[]; pagination: any }>{
        const queryParams = new URLSearchParams();
        
        if (filters?.page) queryParams.append('page', filters.page.toString());
        if (filters?.limit) queryParams.append('limit', filters.limit.toString());

        const queryString = queryParams.toString();
        return this.request<{ data: any[]; pagination: any }>(
          `${url}/${queryString ? `?${queryString}` : ''}`,{
            method: 'GET',
            body: JSON.stringify(body),
          }
      ) as any;
    }

    //put routing
    async put(url: string, updates: any) {
      return this.request<{ data: any; message: string }>(`/${url}`, {
        method: 'PUT',
        body: JSON.stringify(updates),
      });
    }

    //delete routes
    async delete(url: string) {
      return this.request<{ data: any; message: string }>(`/${url}`);
    }

    //post/create routes
    async post(url: string, data?: any) {
      return this.request<{ data: any; message: string }>(`/${url}`, {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
    
  
    // Ticket-specific methods
    // Add to your existing ApiClient class
    async getTickets(filters?: {
      page?: number;
      limit?: number;
      status?: string;
      category?: string;
      priority?: string;
      assignedTo?: string;
    }): Promise<{ data: any[]; pagination: any }> {
      const queryParams = new URLSearchParams();
      
      if (filters?.page) queryParams.append('page', filters.page.toString());
      if (filters?.limit) queryParams.append('limit', filters.limit.toString());
      if (filters?.status) queryParams.append('status', filters.status);
      if (filters?.category) queryParams.append('category', filters.category);
      if (filters?.priority) queryParams.append('priority', filters.priority);
      if (filters?.assignedTo) queryParams.append('assignedTo', filters.assignedTo);

      const queryString = queryParams.toString();
      return this.request<{ data: any[]; pagination: any }>(
        `/tickets${queryString ? `?${queryString}` : ''}`
      ) as any;
    }
  
    async getTicket(id: string) {
      return this.request<{ data: any }>(`/tickets/${id}`);
    }
  
    async createTicket(ticketData: any) {
      return this.request<{ data: any; message: string }>('/tickets', {
        method: 'POST',
        body: JSON.stringify(ticketData),
      });
    }
  
    async updateTicket(id: string, updates: any) {
      return this.request<{ data: any; message: string }>(`/tickets/${id}`, {
        method: 'PUT',
        body: JSON.stringify(updates),
      });
    }
  
    async updateTicketStatus(id: string, status: string, comments?: string, updatedBy?: string) {
      return this.request<{ data: any; message: string }>(`/tickets/${id}/status`, {
        method: 'PATCH',
        body: JSON.stringify({ status, comments, updatedBy }),
      });
    }
  
    async getTicketStats(timeframe: string = '30d') {
      return this.request<{ data: any }>(`/tickets/stats?timeframe=${timeframe}`);
    }
  
    async getTicketComments(ticketId: string) {
      return this.request<{ data: any[] }>(`/tickets/${ticketId}/comments`);
    }
  
    async addComment(ticketId: string, commentData: any) {
      return this.request<{ data: any; message: string }>(`/tickets/${ticketId}/comments`, {
        method: 'POST',
        body: JSON.stringify(commentData),
      });
    }

    // Profile API
    async getProfile() {
      return this.request('/settings/profile');
    }
  
    async updateProfile(data: any) {
      return this.request('/settings/profile', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
  
    // Security API
    async getSecuritySettings() {
      return this.request('/settings/security');
    }
  
    async updatePassword(data: { currentPassword: string; newPassword: string; confirmPassword: string }) {
      return this.request('/settings/security/password', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
  
    async updateTwoFactor(enabled: boolean) {
      return this.request('/settings/security/two-factor', {
        method: 'PUT',
        body: JSON.stringify({ enabled }),
      });
    }
  
    // Notifications API
    async getNotificationPreferences() {
      return this.request('/settings/notifications');
    }
  
    async updateNotificationPreferences(data: any) {
      return this.request('/settings/notifications', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
  
    // Preferences API
    async getPreferences() {
      return this.request('/settings/preferences');
    }
  
    async updatePreferences(data: any) {
      return this.request('/settings/preferences', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
  
    // Team API
    async getTeamSettings() {
      return this.request('/settings/team');
    }
  
    async updateTeamSettings(data: any) {
      return this.request('/settings/team', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
  
    async getTeamMembers(filters?: any) {
      const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
      return this.request(`/settings/team/members${query}`);
    }
  
    async inviteTeamMember(data: { email: string; role: string }) {
      return this.request('/settings/team/invite', {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    }
  
    // API Keys
    async getApiKeys() {
      return this.request('/settings/api-keys');
    }
  
    async createApiKey(data: { name: string; permissions: string[] }) {
      return this.request('/settings/api-keys/create', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
  
    async revokeApiKey(id: string) {
      return this.request(`/settings/api-keys/${id}/revoke`, {
        method: 'DELETE',
      });
    }
  
    // Billing
    async getBillingInfo() {
      return this.request('/settings/billing');
    }
  
    async updatePlan(plan: string) {
      return this.request('/settings/billing/plan', {
        method: 'POST',
        body: JSON.stringify({ plan }),
      });
    }
  
    async getInvoices(page = 1, limit = 10) {
      return this.request(`/settings/billing/invoices?page=${page}&limit=${limit}`);
    }
  
    // Integrations
    async getIntegrations() {
      return this.request('/settings/integrations');
    }
  
    async installIntegration(id: string, config?: any) {
      return this.request(`/settings/integrations/${id}/install`, {
        method: 'POST',
        body: JSON.stringify(config || {}),
      });
    }
  
    async uninstallIntegration(id: string) {
      return this.request(`/settings/integrations/${id}`, {
        method: 'DELETE',
      });
    }
  
    // Audit Logs
    async getAuditLogs(filters?: any) {
      const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
      return this.request(`/settings/audit-logs${query}`);
    }
  
    async exportAuditLogs(filters?: any) {
      const query = filters ? `?${new URLSearchParams(filters).toString()}` : '';
      return this.request(`/settings/audit-logs/export${query}`, {
        //responseType: 'blob',
      });
    }
  }
  
  // Custom error class for API errors
  class ApiError extends Error {
    constructor(
      message: string,
      public status: number,
      public response?: string
    ) {
      super(message);
      this.name = 'ApiError';
    }
  }
  
  export const apiClient = new ApiClient();
  export { ApiError };
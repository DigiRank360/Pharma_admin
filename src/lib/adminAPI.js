import api from '@/lib/api';

export const adminAPI = {
    getDashboardStats: async () => {
        const response = await api.get('/admin/dashboard');
        return response.data;
    },
    getAllOrders: async ({ page = 1, limit = 20 }) => {
        const response = await api.get(`/admin/orders?page=${page}&limit=${limit}`);
        return response.data;
    },
    getOrderStats: async () => {
        const response = await api.get('/admin/orders/stats');
        return response.data;
    },
    getPaymentStats: async () => {
        const response = await api.get('/admin/payments/stats');
        return response.data;
    },
    getAllUsers: async () => {
        const response = await api.get('/admin/users');
        return response.data;
    },
    getAllReturns: async ({ page = 1, limit = 20, status } = {}) => {
        const params = new URLSearchParams({ page: String(page), limit: String(limit) });
        if (status) params.append('status', status);
        const response = await api.get(`/returns/admin/all?${params.toString()}`);
        return response.data;
    }
};

interface OrderParams {
    page?: number;
    limit?: number;
    search?: string;
    trang_thai_don_hang?: string;
    dateRange?: string;
}import apiClient from '@/lib/apiClient';

// --- CÁC HÀM API ---

export const getOrders = async (params: OrderParams) => {
    try {
        const response = await apiClient.get('/admin/order', { params });
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getOrders:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách đơn hàng");
    }
};

export const getOrderById = async (id: string) => {
    try {
        const response = await apiClient.get(`/admin/order/${id}`);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getOrderById:', error);
        throw error.response?.data || new Error("Lỗi khi lấy chi tiết đơn hàng");
    }
};

export const updateOrderStatus = async (id: string, payload: { trang_thai_don_hang: string; id_shipper?: string }) => {
    try {
        const response = await apiClient.put(`/admin/order/${id}/status`, payload);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi updateOrderStatus:', error);
        throw error.response?.data || new Error("Lỗi khi cập nhật trạng thái");
    }
};

export const getShippers = async () => {
    try {
        const response = await apiClient.get('/admin/users', { params: { vai_tro: 'shipper' } });
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getShippers:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách shipper");
    }
};

export const createOrder = async (orderData: any) => {
    try {
        const response = await apiClient.post('/admin/order', orderData);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi createOrder:', error);
        throw error.response?.data || new Error("Lỗi khi tạo đơn hàng");
    }
};

export const getReport = async (query: any) => {
    try {
        const response = await apiClient.get('/admin/order/report', { params: query });
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getReport:', error);
        throw error.response?.data || new Error("Lỗi khi lấy báo cáo");
    }
};

export const searchProducts = async (term: string) => {
    try {
        const response = await apiClient.get('/admin/order/search-products', { params: { term } });
        return response.data;
    } catch (error: any) {
        console.error('Lỗi searchProducts:', error);
        throw error.response?.data || new Error("Lỗi khi tìm kiếm sản phẩm");
    }
};
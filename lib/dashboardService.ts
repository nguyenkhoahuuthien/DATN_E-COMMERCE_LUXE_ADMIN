import apiClient from '@/lib/apiClient';

// --- CÁC HÀM API ---

export const getDashboardSummary = async () => {
    try {
        const response = await apiClient.get('/admin/dashboard/summary');
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getDashboardSummary:', error);
        throw error.response?.data || new Error("Lỗi khi lấy thống kê tổng quan");
    }
};

export const getDashboardTopProductsMonth = async () => {
    try {
        const response = await apiClient.get('/admin/dashboard/san-pham-ban-chay');
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getDashboardTopProductsMonth:', error);
        throw error.response?.data || new Error("Lỗi khi lấy sản phẩm bán chạy");
    }
};
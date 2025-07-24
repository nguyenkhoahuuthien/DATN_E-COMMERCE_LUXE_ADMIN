import apiClient from '@/lib/apiClient';

/**
 * Lấy danh sách voucher từ backend
 */
export const getVouchers = async (params: any) => {
    try {
        const response = await apiClient.get('/admin/vouchers', { params });
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getVouchers:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách voucher");
    }
};

/**
 * Thêm một voucher mới
 */
export const addVoucher = async (voucherData: any) => {
    try {
        const response = await apiClient.post('/admin/vouchers', voucherData);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi addVoucher:', error);
        throw error.response?.data || new Error("Lỗi khi thêm voucher");
    }
};

/**
 * Lấy chi tiết một voucher bằng ID
 */
export const getVoucherById = async (id: string) => {
    try {
        const response = await apiClient.get(`/admin/vouchers/${id}`);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getVoucherById:', error);
        throw error.response?.data || new Error("Lỗi khi lấy chi tiết voucher");
    }
};

/**
 * Cập nhật một voucher
 */
export const updateVoucher = async (id: string, voucherData: any) => {
    try {
        const response = await apiClient.put(`/admin/vouchers/${id}`, voucherData);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi updateVoucher:', error);
        throw error.response?.data || new Error("Lỗi khi cập nhật voucher");
    }
};

/**
 * Xóa một voucher
 */
export const deleteVoucher = async (id: string) => {
    try {
        const response = await apiClient.delete(`/admin/vouchers/${id}`);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi deleteVoucher:', error);
        throw error.response?.data || new Error("Lỗi khi xóa voucher");
    }
};

/**
 * Lấy danh sách người dùng để chọn khi tặng voucher
 */
export const getUsers = async (search?: string) => {
    try {
        const params = search ? { search } : {};
        const response = await apiClient.get('/admin/vouchers/users/list', { params });
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getUsers:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách người dùng");
    }
};
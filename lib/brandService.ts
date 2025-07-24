import apiClient from '@/lib/apiClient';

// --- CÁC HÀM API CHO THƯƠNG HIỆU ---

export const getBrands = async (params: any) => {
    try {
        const response = await apiClient.get('/admin/brands', { params });
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getBrands:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách thương hiệu");
    }
};

export const addBrand = async (brandData: any) => {
    try {
        const response = await apiClient.post('/admin/brands', brandData);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi addBrand:', error);
        throw error.response?.data || new Error("Lỗi khi thêm thương hiệu");
    }
};

export const getBrandById = async (id: string) => {
    try {
        const response = await apiClient.get(`/admin/brands/${id}`);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getBrandById:', error);
        throw error.response?.data || new Error("Lỗi khi lấy chi tiết thương hiệu");
    }
};

export const updateBrand = async (id: string, brandData: any) => {
    try {
        const response = await apiClient.put(`/admin/brands/${id}`, brandData);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi updateBrand:', error);
        throw error.response?.data || new Error("Lỗi khi cập nhật thương hiệu");
    }
};

export const deleteBrand = async (id: string) => {
    try {
        const response = await apiClient.delete(`/admin/brands/${id}`);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi deleteBrand:', error);
        throw error.response?.data || new Error("Lỗi khi xóa thương hiệu");
    }
};
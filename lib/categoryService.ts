import apiClient from '@/lib/apiClient';

/**
 * Lấy danh sách danh mục từ backend
 */
export const getCategories = async (params: any) => {
    try {
        const response = await apiClient.get('/admin/categories', { params });
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getCategories:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách danh mục");
    }
};

/**
 * Thêm một danh mục mới
 */
export const addCategory = async (categoryData: any) => {
    try {
        const response = await apiClient.post('/admin/categories', categoryData);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi addCategory:', error);
        throw error.response?.data || new Error("Lỗi khi thêm danh mục");
    }
};

/**
 * Lấy chi tiết một danh mục bằng ID
 */
export const getCategoryById = async (id: string) => {
    try {
        const response = await apiClient.get(`/admin/categories/${id}`);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getCategoryById:', error);
        throw error.response?.data || new Error("Lỗi khi lấy chi tiết danh mục");
    }
};

/**
 * Cập nhật một danh mục
 */
export const updateCategory = async (id: string, categoryData: any) => {
    try {
        const response = await apiClient.put(`/admin/categories/${id}`, categoryData);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi updateCategory:', error);
        throw error.response?.data || new Error("Lỗi khi cập nhật danh mục");
    }
};

/**
 * Xóa một danh mục
 */
export const deleteCategory = async (id: string) => {
    try {
        const response = await apiClient.delete(`/admin/categories/${id}`);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi deleteCategory:', error);
        throw error.response?.data || new Error("Lỗi khi xóa danh mục");
    }
};
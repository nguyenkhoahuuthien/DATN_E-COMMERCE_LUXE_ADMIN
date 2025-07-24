import apiClient from '@/lib/apiClient';

// --- CÁC HÀM API ---

// Lấy danh sách tất cả người dùng
export const getUsers = async () => {
    try {
        const response = await apiClient.get('/admin/users');
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getUsers:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách người dùng");
    }
};

// Lấy danh sách shippers
export const getShippers = async () => {
    try {
        const response = await apiClient.get('/admin/users/shippers');
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getShippers:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách shippers");
    }
};

// Lấy danh sách khách hàng
export const getCustomers = async () => {
    try {
        const response = await apiClient.get('/admin/users/customers');
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getCustomers:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách khách hàng");
    }
};

// Tạo người dùng mới
export const createUser = async (userData: any) => {
    try {
        const response = await apiClient.post('/admin/users', userData);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi createUser:', error);
        throw error.response?.data || new Error("Lỗi khi tạo người dùng mới");
    }
};

// Cập nhật thông tin người dùng
export const updateUser = async (userId: string, userData: any) => {
    try {
        const response = await apiClient.put(`/admin/users/${userId}`, userData);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi updateUser:', error);
        throw error.response?.data || new Error("Lỗi khi cập nhật người dùng");
    }
};

// Xóa người dùng
export const deleteUser = async (userId: string) => {
    try {
        const response = await apiClient.delete(`/admin/users/${userId}`);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi deleteUser:', error);
        throw error.response?.data || new Error("Lỗi khi xóa người dùng");
    }
};

// Lấy thông tin chi tiết một người dùng
export const getUserById = async (userId: string) => {
    try {
        const response = await apiClient.get(`/admin/users/${userId}`);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi getUserById:', error);
        throw error.response?.data || new Error("Lỗi khi lấy thông tin người dùng");
    }
};

// Kích hoạt/vô hiệu hóa tài khoản
export const toggleUserStatus = async (userId: string) => {
    try {
        const response = await apiClient.patch(`/admin/users/${userId}/toggle-status`);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi toggleUserStatus:', error);
        throw error.response?.data || new Error("Lỗi khi thay đổi trạng thái người dùng");
    }
};

// --- AUTH SERVICE (giữ lại các hàm xác thực) ---
export const authService = {
    // Kiểm tra trạng thái đăng nhập
    checkAuth: async () => {
        try {
            const response = await apiClient.get('/auth/me');
            return { success: true, user: response.data.user };
        } catch (error) {
            return { success: false, error };
        }
    },

    // Refresh token thủ công
    refreshToken: async () => {
        try {
            const response = await apiClient.post('/auth/refresh-token');
            return { success: true, access_token: response.data.access_token };
        } catch (error) {
            return { success: false, error };
        }
    },

    // Logout
    logout: async () => {
        try {
            await apiClient.post('/auth/logout');
            return { success: true };
        } catch (error) {
            // Vẫn logout ở client dù server lỗi
            return { success: true };
        }
    }
};
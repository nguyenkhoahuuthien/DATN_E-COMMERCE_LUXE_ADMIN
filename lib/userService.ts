import apiClient from '@/lib/apiClient';

// Định nghĩa types
interface NguoiDung {
  _id: string;
  ho_ten: string;
  email: string;
  so_dien_thoai: string;
  vai_tro: string;
  trang_thai: boolean;
  avatar?: string;
}

interface Pagination {
  currentPage: number;
  totalPages: number;
  totalUsers: number;
  limit: number;
}

interface ApiResponse {
  success: boolean;
  data: NguoiDung[];
  pagination: Pagination;
  message?: string;
}

interface QueryParams {
  page?: number;
  limit?: number;
  search?: string;
  vai_tro?: string;
  [key: string]: any;
}

// --- CÁC HÀM API ---

// Lấy danh sách tất cả người dùng với query parameters
export const getUsers = async (params?: QueryParams): Promise<ApiResponse> => {
    try {
        console.log('🔍 getUsers called with params:', params);
        
        // Tạo query string từ params
        const queryString = params ? new URLSearchParams(
            Object.entries(params)
                .filter(([_, value]) => value !== '' && value !== null && value !== undefined)
                .map(([key, value]) => [key, String(value)])
        ).toString() : '';
        
        const url = queryString ? `/admin/users?${queryString}` : '/admin/users';
        console.log('📡 API URL:', url);
        
        const response = await apiClient.get(url);
        console.log('✅ getUsers response:', response.data);
        
        return response.data;
    } catch (error: any) {
        console.error('❌ Lỗi getUsers:', error);
        console.error('Error details:', error.response?.data);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách người dùng");
    }
};

// Lấy danh sách shippers - sử dụng endpoint chung với filter
export const getShippers = async (params?: QueryParams): Promise<ApiResponse> => {
    try {
        console.log('🔍 getShippers called with params:', params);
        
        // Thêm filter vai_tro = 'shipper'
        const shippersParams = { ...params, vai_tro: 'shipper' };
        
        const queryString = new URLSearchParams(
            Object.entries(shippersParams)
                .filter(([_, value]) => value !== '' && value !== null && value !== undefined)
                .map(([key, value]) => [key, String(value)])
        ).toString();
        
        const url = `/admin/users?${queryString}`;
        console.log('📡 API URL:', url);
        
        const response = await apiClient.get(url);
        console.log('✅ getShippers response:', response.data);
        
        return response.data;
    } catch (error: any) {
        console.error('❌ Lỗi getShippers:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách shippers");
    }
};

// Lấy danh sách khách hàng - sử dụng endpoint chung với filter
export const getCustomers = async (params?: QueryParams): Promise<ApiResponse> => {
    try {
        console.log('🔍 getCustomers called with params:', params);
        
        // Thêm filter vai_tro = 'khach_hang'
        const customersParams = { ...params, vai_tro: 'khach_hang' };
        
        const queryString = new URLSearchParams(
            Object.entries(customersParams)
                .filter(([_, value]) => value !== '' && value !== null && value !== undefined)
                .map(([key, value]) => [key, String(value)])
        ).toString();
        
        const url = `/admin/users?${queryString}`;
        console.log('📡 API URL:', url);
        
        const response = await apiClient.get(url);
        console.log('✅ getCustomers response:', response.data);
        
        return response.data;
    } catch (error: any) {
        console.error('❌ Lỗi getCustomers:', error);
        throw error.response?.data || new Error("Lỗi khi lấy danh sách khách hàng");
    }
};

// Tạo người dùng mới
export const addUser = async (userData: Partial<NguoiDung>) => {
    try {
        const response = await apiClient.post('/admin/users', userData);
        return response.data;
    } catch (error: any) {
        console.error('Lỗi createUser:', error);
        throw error.response?.data || new Error("Lỗi khi tạo người dùng mới");
    }
};

// Cập nhật thông tin người dùng
export const updateUser = async (userId: string, userData: Partial<NguoiDung>) => {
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

// --- AUTH SERVICE ---
export const authService = {
    checkAuth: async () => {
        try {
            const response = await apiClient.get('/auth/me');
            return { success: true, user: response.data.user };
        } catch (error) {
            return { success: false, error };
        }
    },

    refreshToken: async () => {
        try {
            const response = await apiClient.post('/auth/refresh-token');
            return { success: true, access_token: response.data.access_token };
        } catch (error) {
            return { success: false, error };
        }
    },

    logout: async () => {
        try {
            await apiClient.post('/auth/logout');
            return { success: true };
        } catch (error) {
            return { success: true };
        }
    }
};
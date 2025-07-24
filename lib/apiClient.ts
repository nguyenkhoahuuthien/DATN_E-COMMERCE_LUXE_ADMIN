// lib/apiClient.ts
import { logoutSuccess } from '@/app/redux/authSlice';
import { store } from '@/app/redux/store';
import axios from 'axios';

// Tạo instance axios chung
const apiClient = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: { 'Content-Type': 'application/json' },
    withCredentials: true, // Để gửi cookies
});

// Request interceptor
apiClient.interceptors.request.use(
    (config) => {
        try {
            // Lấy token từ Redux store (ưu tiên)
            const state = store.getState();
            const token = state.auth.login.currentUser?.access_token;

            if (token) {
                config.headers['Authorization'] = `Bearer ${token}`;
                console.log("✅ Token đã được đính kèm từ Redux");
                return config;
            }

            // Fallback: lấy từ localStorage nếu Redux chưa có
            const persistState = localStorage.getItem('persist:root');
            if (persistState) {
                try {
                    const parsedRoot = JSON.parse(persistState);
                    const authState = JSON.parse(parsedRoot.auth);
                    const fallbackToken = authState.login?.currentUser?.access_token;
                    
                    if (fallbackToken) {
                        config.headers['Authorization'] = `Bearer ${fallbackToken}`;
                        console.log("✅ Token đã được đính kèm từ localStorage");
                    } else {
                        console.log("❌ Không tìm thấy token");
                    }
                } catch (e) {
                    console.error("Lỗi parse localStorage:", e);
                }
            }
        } catch (error) {
            console.error("Lỗi trong request interceptor:", error);
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
apiClient.interceptors.response.use(
    (response) => {
        return response;
    },
    async (error) => {
        const originalRequest = error.config;

        // Xử lý lỗi 401 (Unauthorized)
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                console.log("🔄 Đang thử refresh token...");
                
                // Thử refresh token
                const refreshResponse = await axios.post(
                    `${process.env.NEXT_PUBLIC_API_URL}/auth/refresh-token`,
                    {},
                    { withCredentials: true }
                );

                if (refreshResponse.data.access_token) {
                    console.log("✅ Refresh token thành công");
                    
                    // Cập nhật token mới vào Redux
                    const state = store.getState();
                    const currentUser = state.auth.login.currentUser;
                    
                    if (currentUser) {
                        store.dispatch({
                            type: 'auth/loginSuccess',
                            payload: {
                                ...currentUser,
                                access_token: refreshResponse.data.access_token
                            }
                        });

                        // Retry request gốc với token mới
                        originalRequest.headers['Authorization'] = 
                            `Bearer ${refreshResponse.data.access_token}`;
                        
                        return apiClient(originalRequest);
                    }
                }
            } catch (refreshError) {
                console.error('❌ Refresh token thất bại:', refreshError);
            }

            // Nếu refresh thất bại hoặc không có currentUser, logout
            console.log("🔴 Đang thực hiện logout do token hết hạn");
            localStorage.removeItem('persist:root');
            store.dispatch(logoutSuccess());
            
            // Không redirect ở đây, để component AuthGuard xử lý
        }

        // Xử lý lỗi 403 (Forbidden)
        if (error.response?.status === 403) {
            console.error("❌ Không có quyền truy cập");
        }

        return Promise.reject(error);
    }
);

export default apiClient;
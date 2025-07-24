// app/AppWrapper.tsx
"use client";
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from './redux/store';
import { loginSuccess, logoutSuccess } from './redux/authSlice';
import { authService } from '@/lib/userService';

interface AppWrapperProps {
  children: React.ReactNode;
}

const AppWrapper = ({ children }: AppWrapperProps) => {
  const [isInitialized, setIsInitialized] = useState(false);
  const [initError, setInitError] = useState<string | null>(null);
  const dispatch = useDispatch<AppDispatch>();
  
  // Safely access Redux state with fallback
  const authState = useSelector((state: RootState) => state?.auth?.login);
  const currentUser = authState?.currentUser;
  const isAuthLoading = authState?.isLoading ?? false;

  useEffect(() => {
    const initializeApp = async () => {
      try {
        setInitError(null);
        
        // Kiểm tra môi trường
        if (typeof window === 'undefined') {
          console.log('Running on server side, skipping auth check');
          setIsInitialized(true);
          return;
        }

        // Nếu đã có user trong Redux, kiểm tra tính hợp lệ
        if (currentUser?.access_token) {
          try {
            const authCheck = await authService.checkAuth();
            
            if (authCheck.success && authCheck.user) {
              // Cập nhật thông tin user mới nhất
              dispatch(loginSuccess({
                ...authCheck.user,
                access_token: currentUser.access_token
              }));
            } else {
              // Token không hợp lệ, thử refresh
              const refreshResult = await authService.refreshToken();
              
              if (refreshResult.success && refreshResult.access_token) {
                // Refresh thành công, lấy lại thông tin user
                const newAuthCheck = await authService.checkAuth();
                if (newAuthCheck.success && newAuthCheck.user) {
                  dispatch(loginSuccess({
                    ...newAuthCheck.user,
                    access_token: refreshResult.access_token
                  }));
                } else {
                  dispatch(logoutSuccess());
                }
              } else {
                // Refresh thất bại, logout
                dispatch(logoutSuccess());
              }
            }
          } catch (authError) {
            console.warn('Auth check failed:', authError);
            // Không logout ngay, có thể chỉ là lỗi network tạm thời
          }
        }
      } catch (error) {
        console.error('App initialization error:', error);
        setInitError('Không thể khởi tạo ứng dụng. Vui lòng thử lại.');
        
        // Chỉ logout nếu lỗi nghiêm trọng
        if (error instanceof Error && error.message.includes('auth')) {
          dispatch(logoutSuccess());
        }
      } finally {
        setIsInitialized(true);
      }
    };

    // Đợi Redux rehydrate và đảm bảo component đã mount
    const timer = setTimeout(() => {
      initializeApp();
    }, 300); // Tăng thời gian delay để đảm bảo ổn định

    return () => clearTimeout(timer);
  }, []); // Chỉ chạy 1 lần khi component mount

  // Hiển thị error nếu có
  if (initError) {
    return (
      <div className="fixed inset-0 bg-red-50 flex items-center justify-center z-50">
        <div className="text-center p-8 max-w-md">
          <div className="text-red-500 text-4xl mb-4">
            <i className="fas fa-exclamation-triangle"></i>
          </div>
          <h2 className="text-xl font-bold text-red-700 mb-2">
            Lỗi khởi tạo
          </h2>
          <p className="text-red-600 mb-4">{initError}</p>
          <button 
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Tải lại trang
          </button>
        </div>
      </div>
    );
  }

  // Hiển thị loading khi đang khởi tạo
  if (!isInitialized) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-yellow-50 to-yellow-100 flex items-center justify-center z-50">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-yellow-200 border-t-yellow-500 mx-auto mb-6"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <i className="fas fa-crown text-yellow-500 text-2xl"></i>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Luxe Store Admin
          </h2>
          <p className="text-gray-600">Đang khởi tạo hệ thống...</p>
          <div className="mt-4">
            <div className="animate-pulse flex space-x-1 justify-center">
              <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
              <div className="w-2 h-2 bg-yellow-500 rounded-full animation-delay-200"></div>
              <div className="w-2 h-2 bg-yellow-500 rounded-full animation-delay-400"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default AppWrapper;
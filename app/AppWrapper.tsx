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
  const dispatch = useDispatch<AppDispatch>();
  const currentUser = useSelector((state: RootState) => state.auth.login.currentUser);

  useEffect(() => {
    const initializeApp = async () => {
      try {
        // Nếu đã có user trong Redux, kiểm tra tính hợp lệ
        if (currentUser?.access_token) {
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
        }
      } catch (error) {
        console.error('App initialization error:', error);
        // Nếu có lỗi, logout để đảm bảo trạng thái sạch
        dispatch(logoutSuccess());
      } finally {
        setIsInitialized(true);
      }
    };

    // Delay nhỏ để đảm bảo Redux đã rehydrate
    const timer = setTimeout(() => {
      initializeApp();
    }, 100);

    return () => clearTimeout(timer);
  }, []); // Chỉ chạy 1 lần khi component mount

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
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default AppWrapper;
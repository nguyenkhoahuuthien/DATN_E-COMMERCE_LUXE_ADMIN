// hooks/useAuth.ts
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '@/app/redux/store';
import { loginRequest, logoutRequest } from '@/app/redux/apiRequest';
import { INguoiDung } from '@/interface/INguoiDung';
import { authService } from '@/lib/userService';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { currentUser, isLoading, error } = useSelector(
    (state: RootState) => state.auth.login
  );

  // Kiểm tra xem user có phải admin không
  const isAdmin = currentUser?.vai_tro === 'admin';
  
  // Kiểm tra xem user đã đăng nhập chưa
  const isAuthenticated = !!currentUser;

  // Hàm đăng nhập
  const login = async (userData: INguoiDung) => {
    return await loginRequest(userData, dispatch);
  };

  // Hàm đăng xuất
  const logout = async () => {
    return await logoutRequest(dispatch);
  };

  // Hàm kiểm tra quyền truy cập admin
  const requireAdmin = () => {
    if (!isAuthenticated) {
      throw new Error('Bạn cần đăng nhập để truy cập');
    }
    if (!isAdmin) {
      throw new Error('Bạn không có quyền quản trị');
    }
    return true;
  };

  // Hàm refresh token
  const refreshToken = async () => {
    return await authService.refreshToken();
  };

  // Hàm kiểm tra trạng thái auth
  const checkAuth = async () => {
    return await authService.checkAuth();
  };

  return {
    // State
    currentUser,
    isLoading,
    error,
    isAuthenticated,
    isAdmin,
    
    // Actions
    login,
    logout,
    refreshToken,
    checkAuth,
    requireAdmin,
  };
};

export default useAuth;
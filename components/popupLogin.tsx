// components/popupLogin.tsx
"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/redux/store";
import { INguoiDung } from "@/interface/INguoiDung";
import { loginRequest } from "@/app/redux/apiRequest";

interface PopupLoginAdminProps {
  onSuccess?: () => void;
  onError?: (errorMsg: string) => void;
}

const PopupLoginAdmin = ({ onSuccess, onError }: PopupLoginAdminProps) => {
  const [user, setUser] = useState<Partial<INguoiDung>>({
    email: "",
    mat_khau: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  
  // Access Redux state with proper error handling
  const authState = useSelector((state: RootState) => {
    try {
      console.log('Popup - Full auth state:', state?.auth); // Debug log
      
      // Đảm bảo structure đúng: state.auth.login
      if (state?.auth?.login) {
        return state.auth.login;
      }
      
      // Fallback nếu không có login state
      return { 
        currentUser: null, 
        isLoading: false, 
        error: null 
      };
    } catch (err) {
      console.error('Error accessing auth state in popup:', err);
      return { 
        currentUser: null, 
        isLoading: false, 
        error: null 
      };
    }
  });
  
  const { isLoading } = authState;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user.email || !user.mat_khau) {
      const errorMsg = "Vui lòng nhập đầy đủ email và mật khẩu";
      setError(errorMsg);
      onError?.(errorMsg);
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      console.log('Attempting login with:', { email: user.email }); // Debug log
      
      if (!dispatch) {
        throw new Error("Redux dispatch không khả dụng");
      }

      const result = await loginRequest(user as INguoiDung, dispatch);
      console.log('Login result:', result); // Debug log
      
      if (result && result.success) {
        if (result.user?.vai_tro === "admin") {
          console.log('Admin login successful'); // Debug log
          onSuccess?.();
        } else {
          const errorMsg = "Bạn không có quyền truy cập vào trang quản trị";
          setError(errorMsg);
          onError?.(errorMsg);
        }
      } else {
        const errorMsg = result?.message || "Đăng nhập thất bại";
        setError(errorMsg);
        onError?.(errorMsg);
      }
    } catch (err: any) {
      console.error('Login error:', err);
      const errorMsg = err?.message || "Có lỗi xảy ra, vui lòng thử lại";
      setError(errorMsg);
      onError?.(errorMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[9999] flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all">
        <div className="text-center mb-6">
          <div className="mx-auto w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-4">
            <i className="fas fa-crown text-yellow-500 text-2xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Đăng nhập Admin
          </h2>
          <p className="text-gray-600 text-sm">
            Vui lòng đăng nhập để truy cập trang quản trị
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <i className="fas fa-envelope mr-2 text-gray-400"></i>
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Nhập email của bạn"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
              value={user.email || ""}
              onChange={handleChange}
              required
              disabled={isSubmitting || isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <i className="fas fa-lock mr-2 text-gray-400"></i>
              Mật khẩu
            </label>
            <input
              type="password"
              name="mat_khau"
              placeholder="Nhập mật khẩu"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all"
              value={user.mat_khau || ""}
              onChange={handleChange}
              required
              disabled={isSubmitting || isLoading}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex items-center">
              <i className="fas fa-exclamation-circle text-red-500 mr-2"></i>
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-white py-3 px-4 rounded-lg hover:from-yellow-600 hover:to-yellow-700 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center font-medium"
          >
            {isSubmitting || isLoading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Đang đăng nhập...
              </>
            ) : (
              <>
                <i className="fas fa-sign-in-alt mr-2"></i>
                Đăng nhập
              </>
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 flex items-center justify-center">
            <i className="fas fa-shield-alt mr-1"></i>
            Chỉ tài khoản Admin mới có thể truy cập trang này
          </p>
        </div>
      </div>
    </div>
  );
};

export default PopupLoginAdmin;
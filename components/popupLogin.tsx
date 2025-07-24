// components/popupLogin.tsx
"use client";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/app/redux/store";
import { INguoiDung } from "@/interface/INguoiDung";
import { loginRequest } from "@/app/redux/apiRequest";

interface PopupLoginAdminProps {
  onSuccess?: () => void;
}

const PopupLoginAdmin = ({ onSuccess }: PopupLoginAdminProps) => {
  const [user, setUser] = useState<Partial<INguoiDung>>({
    email: "",
    mat_khau: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  const { isLoading } = useSelector((state: RootState) => state.auth.login);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser(prev => ({ ...prev, [name]: value }));
    // Xóa lỗi khi user bắt đầu nhập
    if (error) setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user.email || !user.mat_khau) {
      setError("Vui lòng nhập đầy đủ email và mật khẩu");
      return;
    }

    setIsSubmitting(true);
    setError("");

    try {
      // Gọi API login
      const result = await loginRequest(user as INguoiDung, dispatch);
      
      if (result.success) {
        // Kiểm tra vai trò admin
        if (result.user?.vai_tro === "admin") {
          // Thành công, gọi callback
          onSuccess?.();
        } else {
          setError("Bạn không có quyền truy cập vào trang quản trị");
        }
      } else {
        setError(result.message || "Đăng nhập thất bại");
      }
    } catch (err: any) {
      setError(err.message || "Có lỗi xảy ra, vui lòng thử lại");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-[9999] flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-xl w-[90%] max-w-md">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Đăng nhập Admin
          </h2>
          <p className="text-gray-600 text-sm">
            Vui lòng đăng nhập để truy cập trang quản trị
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              placeholder="Nhập email của bạn"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              value={user.email || ""}
              onChange={handleChange}
              required
              disabled={isSubmitting || isLoading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mật khẩu
            </label>
            <input
              type="password"
              name="mat_khau"
              placeholder="Nhập mật khẩu"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
              value={user.mat_khau || ""}
              onChange={handleChange}
              required
              disabled={isSubmitting || isLoading}
            />
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="w-full bg-yellow-500 text-white py-2 px-4 rounded-md hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {isSubmitting || isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Đang đăng nhập...
              </>
            ) : (
              "Đăng nhập"
            )}
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">
            Chỉ tài khoản Admin mới có thể truy cập trang này
          </p>
        </div>
      </div>
    </div>
  );
};

export default PopupLoginAdmin;
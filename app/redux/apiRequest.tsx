// app/redux/apiRequest.ts
import axios from "axios";
import { INguoiDung } from "@/interface/INguoiDung";
import { AppDispatch } from "./store";
import {
  loginStart,
  loginSuccess,
  loginFailure,
  logoutStart,
  logoutSuccess,
  logoutFailure,
  registerStart,
  registerSuccess,
  registerFailure,
} from "./authSlice";

// Tạo axios instance
const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true, // Để gửi cookies
});

// Interface cho response
interface LoginResponse {
  success: boolean;
  message: string;
  user?: INguoiDung;
  access_token?: string;
}

// Hàm login
export const loginRequest = async (
  user: INguoiDung,
  dispatch: AppDispatch
): Promise<LoginResponse> => {
  dispatch(loginStart());

  try {
    const response = await apiClient.post("/auth/login", {
      email: user.email,
      mat_khau: user.mat_khau,
    });

    if (response.data && response.data.access_token) {
      // Tạo user object với access_token
      const userData: INguoiDung = {
        ...response.data,
        access_token: response.data.access_token,
      };

      // Dispatch success
      dispatch(loginSuccess(userData));

      return {
        success: true,
        message: response.data.message || "Đăng nhập thành công",
        user: userData,
      };
    } else {
      throw new Error("Không nhận được token từ server");
    }
  } catch (error: any) {
    const errorMessage = 
      error.response?.data?.message || 
      error.message || 
      "Đăng nhập thất bại";

    dispatch(loginFailure(errorMessage));

    return {
      success: false,
      message: errorMessage,
    };
  }
};

// Hàm register
export const registerRequest = async (
  user: INguoiDung,
  dispatch: AppDispatch
): Promise<{ success: boolean; message: string }> => {
  dispatch(registerStart());

  try {
    const response = await apiClient.post("/auth/register", {
      ho_ten: user.ho_ten,
      email: user.email,
      mat_khau: user.mat_khau,
      xac_nhan_mat_khau: user.xac_nhan_mat_khau,
    });

    dispatch(registerSuccess());

    return {
      success: true,
      message: response.data.message || "Đăng ký thành công",
    };
  } catch (error: any) {
    const errorMessage = 
      error.response?.data?.message || 
      error.message || 
      "Đăng ký thất bại";

    dispatch(registerFailure(errorMessage));

    return {
      success: false,
      message: errorMessage,
    };
  }
};

// Hàm logout
export const logoutRequest = async (
  dispatch: AppDispatch
): Promise<{ success: boolean; message: string }> => {
  dispatch(logoutStart());

  try {
    await apiClient.post("/auth/logout");
    dispatch(logoutSuccess());

    return {
      success: true,
      message: "Đăng xuất thành công",
    };
  } catch (error: any) {
    const errorMessage = 
      error.response?.data?.message || 
      error.message || 
      "Đăng xuất thất bại";

    dispatch(logoutFailure(errorMessage));

    return {
      success: false,
      message: errorMessage,
    };
  }
};

// Hàm refresh token
export const refreshTokenRequest = async (
  dispatch: AppDispatch
): Promise<{ success: boolean; access_token?: string }> => {
  try {
    const response = await apiClient.post("/auth/refresh-token");
    
    if (response.data && response.data.access_token) {
      return {
        success: true,
        access_token: response.data.access_token,
      };
    }

    return { success: false };
  } catch (error) {
    console.error("Refresh token failed:", error);
    dispatch(logoutSuccess()); // Tự động logout nếu refresh token thất bại
    return { success: false };
  }
};

// Hàm get current user
export const getCurrentUserRequest = async (
  dispatch: AppDispatch
): Promise<{ success: boolean; user?: INguoiDung }> => {
  try {
    const response = await apiClient.get("/auth/me");
    
    if (response.data && response.data.user) {
      return {
        success: true,
        user: response.data.user,
      };
    }

    return { success: false };
  } catch (error) {
    console.error("Get current user failed:", error);
    return { success: false };
  }
};

export default apiClient;
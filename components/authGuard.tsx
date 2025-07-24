// components/AdminAuthGuard.tsx
"use client";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/app/redux/store";
import PopupLoginAdmin from "./popupLogin";

const AdminAuthGuard = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [showPopup, setShowPopup] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Access Redux state with proper error handling
  const authState = useSelector((state: RootState) => {
    try {
      console.log('Full auth state:', state?.auth); // Debug log
      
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
      console.error('Error accessing auth state:', err);
      return { 
        currentUser: null, 
        isLoading: false,
        error: null 
      };
    }
  });

  const { currentUser, isLoading: authLoading } = authState;

  useEffect(() => {
    // Đợi Redux rehydrate xong
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isLoading && !authLoading) {
      try {
        console.log('Current user:', currentUser); // Debug log
        
        // Kiểm tra xem user có phải admin không
        const isAdmin = currentUser && currentUser.vai_tro === "admin";
        setShowPopup(!isAdmin);
      } catch (err) {
        console.error('Error checking admin status:', err);
        setShowPopup(true);
      }
    }
  }, [currentUser, isLoading, authLoading]);

  // Hiển thị loading khi đang khởi tạo
  if (isLoading || authLoading) {
    return (
      <div className="fixed inset-0 bg-gray-100 flex items-center justify-center z-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang kiểm tra quyền truy cập...</p>
        </div>
      </div>
    );
  }

  // Nếu chưa đăng nhập hoặc không phải admin, hiển thị popup
  if (showPopup) {
    return (
      <PopupLoginAdmin 
        onSuccess={() => {
          setShowPopup(false);
          setError(null);
        }}
        onError={(errorMsg) => {
          setError(errorMsg);
        }}
      />
    );
  }

  // Đã đăng nhập và là admin, hiển thị nội dung
  return <>{children}</>;
};

export default AdminAuthGuard;
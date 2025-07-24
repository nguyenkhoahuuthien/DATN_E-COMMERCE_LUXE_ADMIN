// components/AdminAuthGuard.tsx
"use client";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/app/redux/store";
import PopupLoginAdmin from "./popupLogin";

const AdminAuthGuard = ({ children }: { children: React.ReactNode }) => {
  const [isAppReady, setIsAppReady] = useState(false);
  const [showPopup, setShowPopup] = useState(false);

  const { currentUser, isLoading: authLoading } = useSelector(
    (state: RootState) => state.auth.login
  );

  // Chờ 100ms cho Redux rehydrate
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAppReady(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Khi app sẵn sàng, kiểm tra quyền admin
  useEffect(() => {
    if (!isAppReady || authLoading) return;

    if (!currentUser || currentUser.vai_tro !== "admin") {
      setShowPopup(true);
    } else {
      setShowPopup(false);
    }
  }, [currentUser, isAppReady, authLoading]);

  // Loading khi chưa sẵn sàng
  if (!isAppReady || authLoading) {
    return (
      <div className="fixed inset-0 bg-gray-100 flex items-center justify-center z-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang kiểm tra quyền truy cập...</p>
        </div>
      </div>
    );
  }

  // Không phải admin hoặc chưa login
  if (showPopup) {
    return <PopupLoginAdmin onSuccess={() => setShowPopup(false)} />;
  }

  // Là admin → render nội dung
  return <>{children}</>;
};

export default AdminAuthGuard;

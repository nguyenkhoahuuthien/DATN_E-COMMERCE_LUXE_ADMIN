"use client";
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { setUserFromCookie } from "../redux/authSlice"; // hoặc từ đúng path slice của bạn

export default function useAuthGuard() {
  const user = useSelector((state: any) => state.auth.currentUser);
  const dispatch = useDispatch();
  const [isInitialized, setIsInitialized] = useState(false);

  // ✅ Đồng bộ Redux từ localStorage nếu Redux chưa có
  useEffect(() => {
    if (!user) {
      const storedUser = localStorage.getItem("user");
      if (storedUser) {
        dispatch(setUserFromCookie(JSON.parse(storedUser)));
      }
    }
    setIsInitialized(true);
  }, []);

  // ✅ Nếu sau khi khởi tạo mà không có user → redirect
  useEffect(() => {
    if (isInitialized && !user) {
      window.location.replace("https://luxe-customer-web-25-local.vercel.app/sign-in");
    }
  }, [isInitialized, user]);

  return null;
}

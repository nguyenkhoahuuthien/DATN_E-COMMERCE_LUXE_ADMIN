"use client";
import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { setUserFromCookie } from "../redux/authSlice";

export default function AuthCallbackPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const token = searchParams.get("token");
    const userRaw = searchParams.get("user");

    if (token && userRaw) {
      try {
        const user = JSON.parse(decodeURIComponent(userRaw));
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("token", token);
        dispatch(setUserFromCookie(user));
        router.replace("/");
      } catch (error) {
        console.error("Lỗi khi parse user:", error);
        router.replace("/sign-in");
      }
    } else {
      router.replace("/sign-in");
    }
  }, []);

  return <p>Đang xử lý đăng nhập...</p>;
}

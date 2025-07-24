"use client";
import type React from "react";
import "./globals.css";
import { Poppins } from "next/font/google";
import { store, persistor } from "./redux/store";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { ToastContainer, Slide } from "react-toastify";
import AdminAuthGuard from "@/components/authGuard";
import "react-toastify/dist/ReactToastify.css";
import AppWrapper from "./AppWrapper";

// Initialize the Poppins font
const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
});

// Loading component cho PersistGate
const PersistLoading = () => (
  <div className="fixed inset-0 bg-gray-50 flex items-center justify-center z-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-yellow-500 mx-auto mb-6"></div>
      <h2 className="text-xl font-semibold text-gray-700 mb-2">
        Đang khởi tạo ứng dụng
      </h2>
      <p className="text-gray-500">Vui lòng đợi trong giây lát...</p>
    </div>
  </div>
);

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={poppins.className}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <title>Luxe Store Admin</title>
        <meta name="description" content="Trang quản trị Luxe Store" />
      </head>
      <body style={{ backgroundColor: "#f9fafb" }} className="antialiased">
        <Provider store={store}>
          <PersistGate loading={<PersistLoading />} persistor={persistor}>
            <AppWrapper>
              <AdminAuthGuard>
                {children}
              </AdminAuthGuard>
              <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                transition={Slide}
                toastClassName="relative flex text-sm font-medium text-white p-3 min-h-10 rounded-md justify-between overflow-hidden cursor-pointer"
                theme="light"
              />
            </AppWrapper>
          </PersistGate>
        </Provider>
      </body>
    </html>
  );
}
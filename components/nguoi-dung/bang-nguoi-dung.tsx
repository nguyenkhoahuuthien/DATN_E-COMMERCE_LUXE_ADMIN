"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import NhanVaiTro from "../ui/nhan-vai-tro"
import NhanTrangThai from "../ui/nhan-trang-thai"
import PhanTrang from "../ui/phan-trang"
import NutThaoTac from "../ui/nut-thao-tac"
import Image from "next/image"
import { toggleUserStatus } from "@/lib/userService"
import { useToast } from "../Toast"

// Cập nhật interface để khớp với dữ liệu backend
interface NguoiDung {
  _id: string
  ho_ten: string
  email: string
  so_dien_thoai: string
  vai_tro: string
  trang_thai: boolean
  avatar?: string
}

interface Pagination {
  currentPage: number;
  totalPages: number;
  totalUsers: number;
  limit: number;
}

interface BangNguoiDungProps {
  users: NguoiDung[]
  pagination: Pagination | null
  onPageChange: (page: number) => void
  onDeleteSuccess: () => void;
  onStatusChange: () => void; // Thêm callback cho thay đổi status
}

export default function BangNguoiDung({ 
  users, 
  pagination, 
  onPageChange, 
  onDeleteSuccess, 
  onStatusChange 
}: BangNguoiDungProps) {
  const router = useRouter();
  const [loadingStates, setLoadingStates] = useState<{ [key: string]: boolean }>({});
  const { showToast, ToastContainer } = useToast();

  const handleEdit = (userId: string) => {
    router.push(`/users/${userId}/edit`);
  }

  const handleDelete = async (userId: string) => {
    if (confirm("Bạn có chắc chắn muốn xóa người dùng này?")) {
      // TODO: Implement delete functionality
      console.log("Xóa người dùng:", userId);
      alert("Chức năng xóa đang được phát triển. Dữ liệu sẽ được làm mới.");
      onDeleteSuccess();
    }
  }

  const handleToggleStatus = async (userId: string, currentStatus: boolean) => {
    const action = currentStatus ? "vô hiệu hóa" : "kích hoạt";
    
    if (!confirm(`Bạn có chắc chắn muốn ${action} tài khoản này?`)) {
      return;
    }

    // Set loading state cho user này
    setLoadingStates(prev => ({ ...prev, [userId]: true }));

    try {
      console.log(`🔄 ${action} tài khoản:`, userId);
      
      const response = await toggleUserStatus(userId);
      
      if (response.success) {
        console.log(`✅ ${action} thành công:`, response);
        
        // Hiển thị thông báo thành công
        const successMessage = currentStatus 
          ? "Đã vô hiệu hóa tài khoản thành công!" 
          : "Đã kích hoạt tài khoản thành công!";
        
        showToast(successMessage, 'success');
        
        // Callback để reload dữ liệu
        onStatusChange();
      } else {
        throw new Error(response.message || `Không thể ${action} tài khoản`);
      }
    } catch (error: any) {
      console.error(`❌ Lỗi ${action}:`, error);
      
      const errorMessage = error.message || `Có lỗi xảy ra khi ${action} tài khoản`;
      showToast(`Lỗi: ${errorMessage}`, 'error');
    } finally {
      // Clear loading state
      setLoadingStates(prev => ({ ...prev, [userId]: false }));
    }
  }

  return (
    <>
      <ToastContainer />
      <div className="bg-white rounded-lg shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tên</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Điện thoại</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vai trò</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Thao tác</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user) => (
              <tr key={user._id} className={loadingStates[user._id] ? "opacity-50" : ""}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-100 relative">
                      <Image
                        src={user.avatar || 'https://placehold.co/40x40/EFEFEF/333333?text=A'}
                        alt={user.ho_ten}
                        fill
                        sizes="40px"
                        className="rounded-full object-cover"
                      />
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium">{user.ho_ten}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">{user.so_dien_thoai || 'N/A'}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <NhanVaiTro role={user.vai_tro} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <NhanTrangThai status={user.trang_thai ? 'active' : 'inactive'} />
                    
                    {/* Toggle Status Button */}
                    <button
                      onClick={() => handleToggleStatus(user._id, user.trang_thai)}
                      disabled={loadingStates[user._id]}
                      className={`
                        relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
                        ${user.trang_thai 
                          ? 'bg-green-600 hover:bg-green-700' 
                          : 'bg-gray-200 hover:bg-gray-300'
                        }
                        ${loadingStates[user._id] ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                      `}
                      title={user.trang_thai ? "Click để vô hiệu hóa" : "Click để kích hoạt"}
                    >
                      <span
                        className={`
                          inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                          ${user.trang_thai ? 'translate-x-6' : 'translate-x-1'}
                        `}
                      />
                      
                      {/* Loading spinner */}
                      {loadingStates[user._id] && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="h-3 w-3 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                        </div>
                      )}
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center space-x-2">
                    <NutThaoTac
                      viewUrl={`/users/${user._id}`}
                      // onEdit={() => handleEdit(user._id)}
                      // onDelete={() => handleDelete(user._id)}
                    />
                    
                    {/* Quick Status Actions */}
                    <div className="flex space-x-1">
                      {user.trang_thai ? (
                        <button
                          onClick={() => handleToggleStatus(user._id, user.trang_thai)}
                          disabled={loadingStates[user._id]}
                          className="text-xs px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 disabled:opacity-50"
                        >
                          {loadingStates[user._id] ? "..." : "Khóa"}
                        </button>
                      ) : (
                        <button
                          onClick={() => handleToggleStatus(user._id, user.trang_thai)}
                          disabled={loadingStates[user._id]}
                          className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 disabled:opacity-50"
                        >
                          {loadingStates[user._id] ? "..." : "Mở"}
                        </button>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {pagination && pagination.totalPages > 1 && (
        <PhanTrang
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalUsers}
          itemsPerPage={pagination.limit}
          onPageChange={onPageChange}
        />
      )}
    </div>
    </>
  )
}
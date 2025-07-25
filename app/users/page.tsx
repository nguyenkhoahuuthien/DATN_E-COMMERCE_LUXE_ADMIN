"use client"

import { useState, useEffect, useCallback } from "react"
import BoCucAdmin from "@/components/layout/bo-cuc-admin"
import ThaoTacNguoiDung from "@/components/nguoi-dung/thao-tac-nguoi-dung"
import TabLocNguoiDung from "@/components/nguoi-dung/tab-loc-nguoi-dung"
import BangNguoiDung from "@/components/nguoi-dung/bang-nguoi-dung"
import { getUsers, getShippers, getCustomers } from "@/lib/userService"

// Định nghĩa interfaces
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

interface ApiResponse {
  success: boolean;
  data: NguoiDung[];
  pagination: Pagination;
  message?: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<NguoiDung[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State cho các tham số truy vấn
  const [queryParams, setQueryParams] = useState({
    page: 1,
    limit: 6,
    search: '',
    vai_tro: '',
  });

  // State cho filter hiện tại
  const [currentFilter, setCurrentFilter] = useState('all');

  // Hàm gọi API dựa trên filter
  const fetchUsers = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      // Loại bỏ các tham số rỗng
      const activeParams: Record<string, any> = {};
      
      Object.entries(queryParams).forEach(([key, value]) => {
        if (key === 'vai_tro' && currentFilter !== 'all') {
          return; // Không gửi vai_tro khi dùng API riêng
        }
        if (value !== '' && value !== null && value !== undefined) {
          activeParams[key] = value;
        }
      });

      console.log('Fetching with params:', activeParams, 'Filter:', currentFilter);

      let response: ApiResponse;
      
      // Chọn API phù hợp dựa trên filter
      switch (currentFilter) {
        case 'shippers':
          response = await getShippers(activeParams);
          break;
        case 'customers':
          response = await getCustomers(activeParams);
          break;
        default:
          response = await getUsers(activeParams);
          break;
      }

      console.log('API Response:', response);

      if (response && response.success) {
        setUsers(response.data || []);
        setPagination(response.pagination || null);
      } else {
        throw new Error(response?.message || "Không thể lấy dữ liệu người dùng");
      }
    } catch (err: any) {
      console.error('Fetch users error:', err);
      setError(err?.message || "Có lỗi xảy ra khi tải dữ liệu");
      setUsers([]);
      setPagination(null);
    } finally {
      setIsLoading(false);
    }
  }, [queryParams, currentFilter]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Xử lý tìm kiếm
  const handleSearch = useCallback((query: string) => {
    console.log('Search query:', query);
    setQueryParams(prev => ({ 
      ...prev, 
      search: query.trim(), 
      page: 1 
    }));
  }, []);

  // Xử lý lọc theo vai trò từ các tab
  const handleFilterChange = useCallback((filter: string) => {
    console.log('Filter changed to:', filter);
    
    setCurrentFilter(filter);
    setQueryParams(prev => ({ 
      ...prev, 
      vai_tro: '', 
      page: 1 
    }));
  }, []);

  // Xử lý phân trang
  const handlePageChange = useCallback((page: number) => {
    console.log('Page changed to:', page);
    setQueryParams(prev => ({ ...prev, page }));
  }, []);

  return (
    <BoCucAdmin title="Quản lý người dùng">
      <ThaoTacNguoiDung onSearch={handleSearch} />
      <TabLocNguoiDung onFilterChange={handleFilterChange} />

      {/* Debug info - chỉ hiển thị trong development */}
      {process.env.NODE_ENV === 'development' && (
        <div className="mb-4 p-2 bg-blue-50 rounded text-xs">
          <p>🔍 Debug: Filter="{currentFilter}", Search="{queryParams.search}", Page={queryParams.page}</p>
        </div>
      )}

      {isLoading && (
        <div className="text-center mt-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-2 text-gray-600">Đang tải dữ liệu...</p>
        </div>
      )}
      
      {error && (
        <div className="text-center mt-8 p-4 bg-red-50 rounded-lg">
          <p className="text-red-600">❌ Lỗi: {error}</p>
          <button 
            onClick={fetchUsers}
            className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Thử lại
          </button>
        </div>
      )}

      {!isLoading && !error && (
        <>
          <div className="mb-4 text-sm text-gray-600">
            Hiển thị: {users.length} người dùng
            {pagination && (
              <span>
                {" "}(Trang {pagination.currentPage}/{pagination.totalPages}, Tổng: {pagination.totalUsers})
              </span>
            )}
          </div>
          
          <BangNguoiDung
            users={users}
            pagination={pagination}
            onPageChange={handlePageChange}
            onDeleteSuccess={fetchUsers}
            onStatusChange={fetchUsers} // Thêm callback cho thay đổi status
          />
        </>
      )}

      {!isLoading && !error && users.length === 0 && (
        <div className="text-center mt-8 p-8 bg-gray-50 rounded-lg">
          <p className="text-gray-600">📭 Không tìm thấy người dùng nào</p>
          {queryParams.search && (
            <p className="text-sm text-gray-500 mt-2">
              Thử tìm kiếm với từ khóa khác: "{queryParams.search}"
            </p>
          )}
        </div>
      )}
    </BoCucAdmin>
  )
}
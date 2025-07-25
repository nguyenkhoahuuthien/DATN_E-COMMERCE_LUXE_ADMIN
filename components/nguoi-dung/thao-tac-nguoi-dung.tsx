"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"

interface ThaoTacNguoiDungProps {
  onSearch: (query: string) => void
}

export default function ThaoTacNguoiDung({ onSearch }: ThaoTacNguoiDungProps) {
  const [searchQuery, setSearchQuery] = useState("")

  // Debounce search để tránh gọi API quá nhiều
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onSearch(searchQuery)
    }, 500) // Đợi 500ms sau khi user ngừng gõ

    return () => clearTimeout(timeoutId)
  }, [searchQuery, onSearch])

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQuery(query)
  }

  const handleClearSearch = () => {
    setSearchQuery("")
    onSearch("")
  }

  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
      <div className="relative w-full md:w-64">
        <input
          type="text"
          value={searchQuery}
          onChange={handleSearch}
          placeholder="Tìm theo tên, email, điện thoại..."
          className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />
        <i className="fas fa-search absolute left-3 top-3 text-gray-400"></i>
        
        {/* Nút xóa search */}
        {searchQuery && (
          <button
            onClick={handleClearSearch}
            className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
            type="button"
          >
            <i className="fas fa-times"></i>
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
        <Link
          href="/users/add"
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-yellow-600 flex items-center justify-center transition-colors"
        >
          <i className="fas fa-plus mr-2"></i>
          Thêm người dùng mới
        </Link>
      </div>
    </div>
  )
}
"use client"

interface NhanTrangThaiProps {
  status: 'active' | 'inactive'
  size?: 'sm' | 'md' | 'lg'
  showIcon?: boolean
}

export default function NhanTrangThai({ 
  status, 
  size = 'md', 
  showIcon = true 
}: NhanTrangThaiProps) {
  const getStatusConfig = () => {
    const configs = {
      active: {
        label: 'Hoạt động',
        bgColor: 'bg-green-100',
        textColor: 'text-green-800',
        borderColor: 'border-green-200',
        icon: '✅',
        dotColor: 'bg-green-400'
      },
      inactive: {
        label: 'Tạm khóa',
        bgColor: 'bg-red-100', 
        textColor: 'text-red-800',
        borderColor: 'border-red-200',
        icon: '❌',
        dotColor: 'bg-red-400'
      }
    }
    return configs[status]
  }

  const getSizeClasses = () => {
    const sizes = {
      sm: 'px-2 py-1 text-xs',
      md: 'px-3 py-1 text-sm',
      lg: 'px-4 py-2 text-base'
    }
    return sizes[size]
  }

  const config = getStatusConfig()
  const sizeClasses = getSizeClasses()

  return (
    <span 
      className={`
        inline-flex items-center rounded-full font-medium border
        ${config.bgColor} ${config.textColor} ${config.borderColor} ${sizeClasses}
      `}
    >
      {showIcon && (
        <span className="mr-1">{config.icon}</span>
      )}
      
      {/* Animated dot */}
      <span 
        className={`
          w-2 h-2 rounded-full mr-2 ${config.dotColor}
          ${status === 'active' ? 'animate-pulse' : ''}
        `}
      />
      
      {config.label}
    </span>
  )
}
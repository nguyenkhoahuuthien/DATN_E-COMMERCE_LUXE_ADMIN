export interface INguoiDung {
    _id?: string;
    access_token?: string | null; // Optional because it may not be present in all contexts
    ho_ten?: string;
    email?: string;
    mat_khau?: string; // Optional because it depends on loginType
    mat_khau_moi?: string; // Optional because it depends on loginType
    xac_nhan_mat_khau?: string; // Optional because it depends on loginType
    so_dien_thoai?: string;
    avatar?: string;
    dia_chi?: string;
    vai_tro?: 'khach_hang' | 'admin' | 'shipper';
    ngay_thang_nam_sinh?: string;
    gioi_tinh?: 'nam' | 'nữ' | 'khác';
    trang_thai?: boolean;
    googleId?: string;
    facebookId?: string;
    loginType?: 'form' | 'google' | 'facebook';
    created_at?: Date;
    updated_at?: Date;
}
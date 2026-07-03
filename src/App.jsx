import { BrowserRouter, Routes, Route } from "react-router-dom";

// auth
import DangNhap from "./pages/auth/DangNhap";
import DangKy from "./pages/auth/DangKy";

// user
import UserLayout from "./components/UserLayout";
import TrangChu from "./pages/user/TrangChu";
import PhuongTien from "./pages/user/PhuongTien";
import ThemPhuongTien from "./pages/user/ThemPhuongTien";
import DatLich from "./pages/user/DatLich";
import HoSo from "./pages/user/HoSo";

import ThongBao from "./pages/user/ThongBao";
import ThanhToan from "./pages/user/ThanhToan";
import LichHenCuaToi from "./pages/user/LichHenCuaToi";

// staff
import StaffLayout from "./components/StaffLayout";
import TongQuanStaff from "./pages/staff/TongQuan";
import ThongTin from "./pages/staff/ThongTin";
import LichHen from "./pages/staff/LichHen";
import KetQuaDangKiem from "./pages/staff/KetQuaDangKiem";
import TraCuu from "./pages/staff/TraCuu";

// admin
import AdminLayout from "./components/AdminLayout";
import TongQuanAdmin from "./pages/admin/TongQuan";
import NguoiDung from "./pages/admin/NguoiDung";
import PhuongTienTatCa from "./pages/admin/PhuongTienTatCa";
import KhungGio from "./pages/admin/KhungGio";
import QuanLyLoaiXe from "./pages/admin/QuanLyLoaiXe";
import QuanLyBangGia from "./pages/admin/QuanLyBangGia";
import LichSuThanhToan from "./pages/admin/LichSuThanhToan";
import QuanLyTrungTam from "./pages/admin/QuanLyTrungTam";

// components
import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* AUTH */}
        <Route path="/" element={<DangNhap />} />
        <Route path="/register" element={<DangKy />} />

        {/* USER */}
        <Route
          path="/"
          element={
            <ProtectedRoute role="USER">
              <UserLayout />
            </ProtectedRoute>
          }
        >
          <Route path="home" element={<TrangChu />} />
          <Route path="vehicles" element={<PhuongTien />} />
          <Route path="vehicles/add" element={<ThemPhuongTien />} />
          <Route path="booking" element={<DatLich />} />
          <Route path="my-bookings" element={<LichHenCuaToi />} />
          <Route path="profile" element={<HoSo />} />
          <Route path="notifications" element={<ThongBao />} />
          <Route path="payments" element={<ThanhToan />} />
        </Route>

        {/* STAFF */}
        <Route
          path="/staff"
          element={
            <ProtectedRoute role="STAFF">
              <StaffLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<TongQuanStaff />} />
          <Route path="dashboard" element={<TongQuanStaff />} />
          <Route path="bookings" element={<LichHen />} />
          <Route path="result" element={<KetQuaDangKiem />} />
          <Route path="info" element={<ThongTin />} />
          <Route path="search" element={<TraCuu />} />
        </Route>

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<TongQuanAdmin />} />
          <Route path="users" element={<NguoiDung />} />
          <Route path="vehicles" element={<PhuongTienTatCa />} />
          <Route path="khunggio" element={<KhungGio />} />
          <Route path="loaixe" element={<QuanLyLoaiXe />} />
          <Route path="banggia" element={<QuanLyBangGia />} />
          <Route path="thanhtoan" element={<LichSuThanhToan />} />
          <Route path="trungtam" element={<QuanLyTrungTam />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
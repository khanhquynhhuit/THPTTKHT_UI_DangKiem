import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import bannerImage from "../../assets/43c52dca7c9c8d7cabf0cdb83f9c1fbd.jpg";

export default function LichHenCuaToi() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingBooking, setEditingBooking] = useState(null);
  
  // Edit Form State
  const [centers, setCenters] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [khungGios, setKhungGios] = useState([]);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    maTrungTam: "",
    maPhuongTien: "",
    maKhungGio: "",
  });

  useEffect(() => {
    fetchMyBookings();
  }, []);

  const fetchMyBookings = async () => {
    try {
      setLoading(true);
      const res = await api.get("/bookings/my");
      // Sắp xếp lịch hẹn mới nhất lên đầu
      const sortedBookings = res.data.sort((a, b) => new Date(b.thoiGianHen) - new Date(a.thoiGianHen));
      setBookings(sortedBookings);
    } catch (err) {
      console.error("Lỗi lấy lịch hẹn:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn hủy lịch hẹn này?")) return;
    try {
      await api.put(`/bookings/cancel/${id}`);
      alert("Hủy lịch thành công!");
      fetchMyBookings();
    } catch (err) {
      console.error(err);
      alert("Hủy lịch thất bại.");
    }
  };

  // ----- EDIT LOGIC -----
  const openEditModal = async (booking) => {
    setEditingBooking(booking);
    setForm({
      maTrungTam: booking.maTrungTam || "",
      maPhuongTien: booking.maPhuongTien || "",
      maKhungGio: booking.maKhungGio || "",
    });
    
    setShowModal(true);

    try {
      // Load centers and vehicles
      const [centerRes, vehicleRes] = await Promise.all([
        api.get("/inspectioncenters"),
        api.get("/vehicle/my"),
      ]);
      setCenters(centerRes.data || []);
      setVehicles(vehicleRes.data || []);

      // Load time slots for the current center
      if (booking.maTrungTam) {
        fetchKhungGios(booking.maTrungTam, booking.maKhungGio);
      }
    } catch (err) {
      console.error("Load modal data error:", err);
    }
  };

  const fetchKhungGios = async (centerId, currentSlotId = null) => {
    try {
      const res = await api.get(`/TimeSlots/center/${centerId}`);
      const now = new Date();
      // Giữ lại các khung giờ chưa đầy (ở tương lai), HOẶC khung giờ hiện tại của lịch hẹn này
      const availableSlots = res.data.filter(slot => {
        const slotTime = new Date(slot.thoiGian);
        return (slot.soLuongDaDat < slot.soLuongToiDa && slotTime > now) || slot.maKhungGio === currentSlotId;
      });
      setKhungGios(availableSlots);
    } catch (error) {
      console.error("Lỗi lấy khung giờ:", error);
      setKhungGios([]);
    }
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });

    if (name === "maTrungTam") {
      setForm(prev => ({ ...prev, maKhungGio: "" }));
      fetchKhungGios(value);
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!form.maPhuongTien || !form.maTrungTam || !form.maKhungGio) {
      alert("Vui lòng chọn đầy đủ thông tin");
      return;
    }

    try {
      setSaving(true);
      await api.put(`/bookings/${editingBooking.maLichHen}`, {
        maTrungTam: Number(form.maTrungTam),
        maPhuongTien: Number(form.maPhuongTien),
        maKhungGio: Number(form.maKhungGio),
      });

      alert("Cập nhật lịch hẹn thành công!");
      setShowModal(false);
      fetchMyBookings();
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Cập nhật thất bại");
    } finally {
      setSaving(false);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "BOOKED":
      case "PENDING":
        return <span className="badge bg-warning text-dark px-3 py-2 rounded-pill">Đang chờ</span>;
      case "COMPLETED":
        return <span className="badge bg-success px-3 py-2 rounded-pill">Đã hoàn thành</span>;
      case "CANCELLED":
        return <span className="badge bg-danger px-3 py-2 rounded-pill">Đã hủy</span>;
      default:
        return <span className="badge bg-secondary px-3 py-2 rounded-pill">{status}</span>;
    }
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border text-danger"></div>
      </div>
    );
  }

  return (
    <>
      <div
        className="mb-5 p-5 text-center text-white"
        style={{
          minHeight: "420px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundImage: `url(${bannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
          }}
        />

        <div style={{ position: "relative", zIndex: 2 }}>
          <h1 className="display-4 fw-bold mb-3">
            HỆ THỐNG ĐĂNG KIỂM XE
          </h1>
          <p className="lead mb-4">
            Hệ thống đặt lịch kiểm định xe trực tuyến nhanh chóng
          </p>

          <Link to="/booking" className="btn btn-light btn-lg px-5">
            ĐẶT LỊCH NGAY
          </Link>
        </div>
      </div>

      <div className="container py-4">
        <h2 className="mb-4 fw-bold text-center">LỊCH HẸN CỦA TÔI</h2>

        {bookings.length === 0 ? (
          <div className="alert alert-info text-center shadow-sm">
            Bạn chưa có lịch hẹn nào.
          </div>
        ) : (
          <div className="row g-4">
            {bookings.map((booking) => (
              <div className="col-md-6" key={booking.maLichHen}>
                <div className="card shadow-sm border-0 rounded-4 h-100">
                  <div className="card-header bg-white border-bottom-0 pt-4 pb-0 d-flex justify-content-between align-items-center">
                    <h5 className="fw-bold mb-0" style={{ color: "var(--honda-red)" }}>
                      Lịch Hẹn #{booking.maLichHen}
                    </h5>
                    {getStatusBadge(booking.trangThai)}
                  </div>
                  <div className="card-body">
                    <p className="mb-2"><strong><i className="bi bi-car-front me-2"></i>Phương tiện:</strong> {booking.bienSo}</p>
                    <p className="mb-2"><strong><i className="bi bi-geo-alt me-2"></i>Trung tâm:</strong> {booking.tenTrungTam}</p>
                    <p className="mb-3">
                      <strong><i className="bi bi-calendar-event me-2"></i>Thời gian:</strong>{" "}
                      {booking.thoiGianHen ? new Date(booking.thoiGianHen).toLocaleString('vi-VN') : "Chưa xác định"}
                    </p>
                    
                    {/* Chỉ hiển thị nút sửa/hủy nếu trạng thái là đang chờ */}
                    {(booking.trangThai === "BOOKED" || booking.trangThai === "PENDING") && (
                      <div className="d-flex gap-2 mt-4 pt-3 border-top">
                        <button 
                          className="btn btn-outline-dark flex-grow-1 fw-semibold"
                          onClick={() => openEditModal(booking)}
                        >
                          <i className="bi bi-pencil-square me-2"></i>Sửa lịch
                        </button>
                        <button 
                          className="btn btn-outline-danger flex-grow-1 fw-semibold"
                          onClick={() => handleCancel(booking.maLichHen)}
                        >
                          <i className="bi bi-x-circle me-2"></i>Hủy lịch
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* MODAL SỬA LỊCH */}
        {showModal && (
          <div className="modal fade show d-block" style={{ backgroundColor: "rgba(0,0,0,0.5)" }} tabIndex="-1">
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content rounded-4 border-0">
                <div className="modal-header border-bottom-0 pb-0">
                  <h5 className="modal-title fw-bold">CHỈNH SỬA LỊCH HẸN #{editingBooking?.maLichHen}</h5>
                  <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
                </div>
                <div className="modal-body">
                  <form onSubmit={handleSaveEdit}>
                    <div className="mb-3">
                      <label className="form-label fw-bold">Phương tiện</label>
                      <select
                        className="form-select"
                        name="maPhuongTien"
                        value={form.maPhuongTien}
                        onChange={handleFormChange}
                      >
                        <option value="">-- Chọn xe --</option>
                        {vehicles.map((v) => (
                          <option key={v.maPhuongTien} value={v.maPhuongTien}>{v.bienSo}</option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-3">
                      <label className="form-label fw-bold">Trung tâm đăng kiểm</label>
                      <select
                        className="form-select"
                        name="maTrungTam"
                        value={form.maTrungTam}
                        onChange={handleFormChange}
                      >
                        <option value="">-- Chọn trung tâm --</option>
                        {centers.map((c) => (
                          <option key={c.maTrungTam} value={c.maTrungTam}>{c.tenTrungTam}</option>
                        ))}
                      </select>
                    </div>

                    <div className="mb-4">
                      <label className="form-label fw-bold">Khung giờ</label>
                      <select
                        className="form-select"
                        name="maKhungGio"
                        value={form.maKhungGio}
                        onChange={handleFormChange}
                      >
                        <option value="">-- Chọn khung giờ --</option>
                        {khungGios.map((kg) => (
                          <option key={kg.maKhungGio} value={kg.maKhungGio}>
                            {new Date(kg.thoiGian).toLocaleString('vi-VN')} 
                            {kg.maKhungGio === editingBooking?.maKhungGio ? " (Giờ hiện tại)" : ` (Còn ${kg.soLuongToiDa - kg.soLuongDaDat} chỗ)`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="d-flex gap-2">
                      <button type="button" className="btn btn-secondary flex-grow-1" onClick={() => setShowModal(false)}>Hủy</button>
                      <button type="submit" className="btn btn-dark flex-grow-1" disabled={saving}>
                        {saving ? "Đang lưu..." : "Lưu thay đổi"}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

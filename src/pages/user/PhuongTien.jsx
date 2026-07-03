import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  // Edit Modal State
  const [showModal, setShowModal] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    bienSo: "",
    maLoaiXe: "",
    namSanXuat: "",
    trangThai: "ACTIVE"
  });

  useEffect(() => {
    fetchVehicles();
    fetchVehicleTypes();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await api.get("/vehicle/my");
      setVehicles(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchVehicleTypes = async () => {
    try {
      const res = await api.get("/vehicletypes");
      setVehicleTypes(res.data);
    } catch (err) {
      console.error("Failed to load vehicle types", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa phương tiện này?")) return;
    try {
      await api.delete(`/vehicle/${id}`);
      fetchVehicles();
    } catch (err) {
      alert("Xóa thất bại");
    }
  };

  const handleEdit = (v) => {
    setEditingVehicle(v);
    setForm({
      bienSo: v.bienSo,
      maLoaiXe: v.maLoaiXe || "",
      namSanXuat: v.namSanXuat || "",
      trangThai: v.trangThai
    });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingVehicle(null);
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    try {
      setSaving(true);
      await api.put(`/vehicle/${editingVehicle.maPhuongTien}`, {
        bienSo: form.bienSo,
        maLoaiXe: Number(form.maLoaiXe),
        namSanXuat: Number(form.namSanXuat),
        trangThai: form.trangThai
      });
      closeModal();
      fetchVehicles();
    } catch (err) {
      alert("Sửa thất bại. Vui lòng kiểm tra lại thông tin.");
    } finally {
      setSaving(false);
    }
  };

  return (

    <div>
      
    <div
        className="mb-5 p-5 text-center text-white"
        style={{
          minHeight: "420px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundImage:
            "url('src/assets/43c52dca7c9c8d7cabf0cdb83f9c1fbd.jpg",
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
    <div className="container">

      
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 700 }}>PHƯƠNG TIỆN CỦA TÔI</h2>
        <Link to="/vehicles/add" className="btn btn-honda">THÊM XE MỚI</Link>
      </div>

      <div className="honda-card p-4">
        {loading ? (
          <p className="text-muted">Đang tải dữ liệu...</p>
        ) : (
          <div className="table-responsive">
            <table className="table honda-table">
              <thead>
                <tr>
                  <th>BIỂN SỐ</th>
                  <th>NĂM SẢN XUẤT</th>
                  <th>KIỂM ĐỊNH GẦN NHẤT</th>
                  <th>HẠN KIỂM ĐỊNH</th>
                  <th>TRẠNG THÁI</th>
                  <th className="text-end">THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.length > 0 ? (
                  vehicles.map(v => (
                    <tr key={v.maPhuongTien}>
                      <td style={{ fontWeight: 700, color: 'var(--honda-red)' }}>{v.bienSo}</td>
                      <td>{v.namSanXuat}</td>
                      <td>{v.ngayDangKiemGanNhat || '---'}</td>
                      <td>{v.ngayDangKiemTiepTheo || '---'}</td>
                      <td>
                        <span className={`honda-badge ${v.trangThai === 'ACTIVE' ? 'badge-black' : 'badge-gray'}`}>
                          {v.trangThai}
                        </span>
                      </td>
                      <td className="text-end">
                        <button className="btn btn-sm btn-outline-dark me-2" onClick={() => handleEdit(v)}>Sửa</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(v.maPhuongTien)}>Xóa</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-4 text-muted">BẠN CHƯA ĐĂNG KÝ PHƯƠNG TIỆN NÀO</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>

    {/* Modal Sửa Phương Tiện */}
    {showModal && (
      <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content" style={{ border: 'none', borderRadius: '0', boxShadow: '0 10px 30px rgba(0,0,0,0.2)' }}>
            <div className="modal-header bg-dark text-white rounded-0">
              <h5 className="modal-title fw-bold">SỬA THÔNG TIN PHƯƠNG TIỆN</h5>
              <button type="button" className="btn-close btn-close-white" onClick={closeModal}></button>
            </div>
            <div className="modal-body p-4">
              <form onSubmit={handleSaveEdit}>
                <div className="mb-3">
                  <label className="form-label fw-bold">Biển số</label>
                  <input
                    type="text"
                    className="form-control rounded-0"
                    value={form.bienSo}
                    onChange={(e) => setForm({...form, bienSo: e.target.value})}
                    required
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label fw-bold">Loại xe</label>
                  <select
                    className="form-select rounded-0"
                    value={form.maLoaiXe}
                    onChange={(e) => setForm({...form, maLoaiXe: e.target.value})}
                    required
                  >
                    <option value="">-- Chọn loại xe --</option>
                    {vehicleTypes.map(vt => (
                      <option key={vt.maLoaiXe} value={vt.maLoaiXe}>{vt.tenLoaiXe}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label fw-bold">Năm sản xuất</label>
                  <input
                    type="number"
                    className="form-control rounded-0"
                    value={form.namSanXuat}
                    onChange={(e) => setForm({...form, namSanXuat: e.target.value})}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold">Trạng thái</label>
                  <select
                    className="form-select rounded-0"
                    value={form.trangThai}
                    onChange={(e) => setForm({...form, trangThai: e.target.value})}
                    required
                  >
                    <option value="ACTIVE">Hoạt động (ACTIVE)</option>
                    <option value="EXPIRED">Hết hạn (EXPIRED)</option>
                  </select>
                </div>

                <div className="d-flex justify-content-end gap-2">
                  <button type="button" className="btn btn-outline-secondary rounded-0 px-4" onClick={closeModal}>Hủy</button>
                  <button type="submit" className="btn btn-dark rounded-0 px-4" disabled={saving}>
                    {saving ? "Đang lưu..." : "LƯU THAY ĐỔI"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    )}

    </div>
  );
}
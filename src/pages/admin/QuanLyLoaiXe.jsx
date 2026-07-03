import { useState, useEffect } from "react";
import api from "../../services/api";

export default function QuanLyLoaiXe() {
  const [loaiXes, setLoaiXes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  const [form, setForm] = useState({ id: null, tenLoaiXe: "", chuKyDangKiemThang: "" });

  const fetchLoaiXes = async () => {
    try {
      setLoading(true);
      const res = await api.get("/VehicleTypes");
      setLoaiXes(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLoaiXes();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (form.id) {
        await api.put(`/VehicleTypes/${form.id}`, {
          tenLoaiXe: form.tenLoaiXe,
          chuKyDangKiemThang: parseInt(form.chuKyDangKiemThang)
        });
        alert("Cập nhật loại xe thành công!");
      } else {
        await api.post("/VehicleTypes", {
          tenLoaiXe: form.tenLoaiXe,
          chuKyDangKiemThang: parseInt(form.chuKyDangKiemThang)
        });
        alert("Thêm loại xe thành công!");
      }
      setShowModal(false);
      fetchLoaiXes();
    } catch (error) {
      console.error(error);
      alert("Lỗi khi lưu loại xe.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa loại xe này?")) return;
    try {
      await api.delete(`/VehicleTypes/${id}`);
      alert("Xóa loại xe thành công!");
      fetchLoaiXes();
    } catch (error) {
      console.error(error);
      alert("Lỗi khi xóa loại xe.");
    }
  };

  const openModal = (lx = null) => {
    if (lx) {
      setForm({ id: lx.maLoaiXe, tenLoaiXe: lx.tenLoaiXe, chuKyDangKiemThang: lx.chuKyDangKiemThang });
    } else {
      setForm({ id: null, tenLoaiXe: "", chuKyDangKiemThang: "" });
    }
    setShowModal(true);
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 style={{fontWeight: 700, margin: 0 }}>QUẢN LÝ LOẠI XE</h2>
        <button className="btn btn-honda" onClick={() => openModal()}>
          + THÊM LOẠI XE
        </button>
      </div>
      
      <div className="honda-card p-4">
        {loading ? (
          <div className="text-muted">Đang đồng bộ dữ liệu...</div>
        ) : (
          <div className="table-responsive">
            <table className="table honda-table mb-0">
              <thead>
                <tr>
                  <th>MÃ LOẠI XE</th>
                  <th>TÊN LOẠI XE</th>
                  <th>CHU KỲ ĐĂNG KIỂM (THÁNG)</th>
                  <th className="text-end">THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {loaiXes.length > 0 ? (
                  loaiXes.map((lx) => (
                    <tr key={lx.maLoaiXe}>
                      <td style={{ color: 'var(--honda-gray-dark)' }}>#{lx.maLoaiXe}</td>
                      <td style={{ fontWeight: 600 }}>{lx.tenLoaiXe}</td>
                      <td>{lx.chuKyDangKiemThang} tháng</td>
                      <td className="text-end">
                        <button className="btn btn-sm btn-outline-honda me-2" onClick={() => openModal(lx)}>SỬA</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(lx.maLoaiXe)}>XÓA</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="4" className="text-center py-5 text-muted">CHƯA CÓ DỮ LIỆU</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content honda-card">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title" style={{ fontWeight: 700 }}>
                  {form.id ? "CẬP NHẬT LOẠI XE" : "THÊM LOẠI XE MỚI"}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label" style={{ fontWeight: 600 }}>Tên Loại Xe</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={form.tenLoaiXe}
                      onChange={(e) => setForm({...form, tenLoaiXe: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ fontWeight: 600 }}>Chu Kỳ Đăng Kiểm (Tháng)</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      value={form.chuKyDangKiemThang}
                      onChange={(e) => setForm({...form, chuKyDangKiemThang: e.target.value})}
                      required 
                      min="1"
                    />
                  </div>
                </div>
                <div className="modal-footer border-0 pt-0">
                  <button type="button" className="btn btn-outline-honda" onClick={() => setShowModal(false)}>Hủy</button>
                  <button type="submit" className="btn btn-honda">Lưu</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

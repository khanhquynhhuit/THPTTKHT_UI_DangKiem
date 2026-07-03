import { useState, useEffect } from "react";
import api from "../../services/api";

export default function QuanLyBangGia() {
  const [bangGias, setBangGias] = useState([]);
  const [loaiXes, setLoaiXes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  const [form, setForm] = useState({ id: null, maLoaiXe: "", giaDangKiem: "" });

  const fetchData = async () => {
    try {
      setLoading(true);
      const [resPrices, resVehicleTypes] = await Promise.all([
        api.get("/Prices"),
        api.get("/VehicleTypes")
      ]);
      setBangGias(resPrices.data);
      setLoaiXes(resVehicleTypes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (form.id) {
        await api.put(`/Prices/${form.id}`, {
          maLoaiXe: parseInt(form.maLoaiXe),
          giaDangKiem: parseFloat(form.giaDangKiem)
        });
        alert("Cập nhật bảng giá thành công!");
      } else {
        await api.post("/Prices", {
          maLoaiXe: parseInt(form.maLoaiXe),
          giaDangKiem: parseFloat(form.giaDangKiem)
        });
        alert("Thêm bảng giá thành công!");
      }
      setShowModal(false);
      fetchData();
    } catch (error) {
      console.error(error);
      alert(error.response?.data || "Lỗi khi lưu bảng giá.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa bảng giá này?")) return;
    try {
      await api.delete(`/Prices/${id}`);
      alert("Xóa bảng giá thành công!");
      fetchData();
    } catch (error) {
      console.error(error);
      alert("Lỗi khi xóa bảng giá.");
    }
  };

  const openModal = (bg = null) => {
    if (bg) {
      setForm({ id: bg.maGia, maLoaiXe: bg.maLoaiXe, giaDangKiem: bg.giaDangKiem });
    } else {
      setForm({ id: null, maLoaiXe: loaiXes.length > 0 ? loaiXes[0].maLoaiXe : "", giaDangKiem: "" });
    }
    setShowModal(true);
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 style={{ fontWeight: 700, margin: 0 }}>QUẢN LÝ BẢNG GIÁ</h2>
        <button className="btn btn-honda" onClick={() => openModal()}>
          + THÊM BẢNG GIÁ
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
                  <th>MÃ GIÁ</th>
                  <th>LOẠI XE</th>
                  <th>GIÁ ĐĂNG KIỂM</th>
                  <th className="text-end">THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {bangGias.length > 0 ? (
                  bangGias.map((bg) => (
                    <tr key={bg.maGia}>
                      <td style={{ color: 'var(--honda-gray-dark)' }}>#{bg.maGia}</td>
                      <td style={{ fontWeight: 600 }}>{bg.tenLoaiXe}</td>
                      <td style={{ color: 'var(--honda-red)', fontWeight: 'bold' }}>
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(bg.giaDangKiem)}
                      </td>
                      <td className="text-end">
                        <button className="btn btn-sm btn-outline-honda me-2" onClick={() => openModal(bg)}>SỬA</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(bg.maGia)}>XÓA</button>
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
                  {form.id ? "CẬP NHẬT BẢNG GIÁ" : "THÊM BẢNG GIÁ MỚI"}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label" style={{ fontWeight: 600 }}>Loại Xe</label>
                    <select 
                      className="form-control"
                      value={form.maLoaiXe}
                      onChange={(e) => setForm({...form, maLoaiXe: e.target.value})}
                      required
                    >
                      <option value="" disabled>-- Chọn loại xe --</option>
                      {loaiXes.map(lx => (
                        <option key={lx.maLoaiXe} value={lx.maLoaiXe}>
                          {lx.tenLoaiXe}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ fontWeight: 600 }}>Giá Đăng Kiểm (VND)</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      value={form.giaDangKiem}
                      onChange={(e) => setForm({...form, giaDangKiem: e.target.value})}
                      required 
                      min="0"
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

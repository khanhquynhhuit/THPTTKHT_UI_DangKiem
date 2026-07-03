import { useState, useEffect } from "react";
import api from "../../services/api";

export default function QuanLyTrungTam() {
  const [trungTams, setTrungTams] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  
  const [form, setForm] = useState({ id: null, tenTrungTam: "", diaChi: "", gioLamViec: "" });

  const fetchTrungTams = async () => {
    try {
      setLoading(true);
      const res = await api.get("/InspectionCenters");
      setTrungTams(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrungTams();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (form.id) {
        await api.put(`/InspectionCenters/${form.id}`, {
          tenTrungTam: form.tenTrungTam,
          diaChi: form.diaChi,
          gioLamViec: form.gioLamViec
        });
        alert("Cập nhật trung tâm thành công!");
      } else {
        await api.post("/InspectionCenters", {
          tenTrungTam: form.tenTrungTam,
          diaChi: form.diaChi,
          gioLamViec: form.gioLamViec
        });
        alert("Thêm trung tâm thành công!");
      }
      setShowModal(false);
      fetchTrungTams();
    } catch (error) {
      console.error(error);
      alert("Lỗi khi lưu trung tâm.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa trung tâm này? (Lưu ý: sẽ xóa toàn bộ khung giờ liên quan)")) return;
    try {
      await api.delete(`/InspectionCenters/${id}`);
      alert("Xóa trung tâm thành công!");
      fetchTrungTams();
    } catch (error) {
      console.error(error);
      alert("Lỗi khi xóa trung tâm.");
    }
  };

  const openModal = (tt = null) => {
    if (tt) {
      setForm({ id: tt.maTrungTam, tenTrungTam: tt.tenTrungTam, diaChi: tt.diaChi, gioLamViec: tt.gioLamViec });
    } else {
      setForm({ id: null, tenTrungTam: "", diaChi: "", gioLamViec: "" });
    }
    setShowModal(true);
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 style={{fontWeight: 700, margin: 0 }}>QUẢN LÝ TRUNG TÂM ĐĂNG KIỂM</h2>
        <button className="btn btn-honda" onClick={() => openModal()}>
          + THÊM TRUNG TÂM
        </button>
      </div>
      
      <div className="honda-card p-4">
        {loading ? (
          <div className="text-muted">Đang tải dữ liệu...</div>
        ) : (
          <div className="table-responsive">
            <table className="table honda-table mb-0">
              <thead>
                <tr>
                  <th>MÃ TT</th>
                  <th>TÊN TRUNG TÂM</th>
                  <th>ĐỊA CHỈ</th>
                  <th>GIỜ LÀM VIỆC</th>
                  <th className="text-end">THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {trungTams.length > 0 ? (
                  trungTams.map((tt) => (
                    <tr key={tt.maTrungTam}>
                      <td style={{ color: 'var(--honda-gray-dark)' }}>#{tt.maTrungTam}</td>
                      <td style={{ fontWeight: 600 }}>{tt.tenTrungTam}</td>
                      <td>{tt.diaChi}</td>
                      <td>{tt.gioLamViec}</td>
                      <td className="text-end">
                        <button className="btn btn-sm btn-outline-honda me-2" onClick={() => openModal(tt)}>SỬA</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(tt.maTrungTam)}>XÓA</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-5 text-muted">CHƯA CÓ DỮ LIỆU</td>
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
                  {form.id ? "CẬP NHẬT TRUNG TÂM" : "THÊM TRUNG TÂM MỚI"}
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSave}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label" style={{ fontWeight: 600 }}>Tên Trung Tâm</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={form.tenTrungTam}
                      onChange={(e) => setForm({...form, tenTrungTam: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ fontWeight: 600 }}>Địa Chỉ</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={form.diaChi}
                      onChange={(e) => setForm({...form, diaChi: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ fontWeight: 600 }}>Giờ Làm Việc</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      placeholder="VD: 07:00 - 17:00"
                      value={form.gioLamViec}
                      onChange={(e) => setForm({...form, gioLamViec: e.target.value})}
                      required 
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

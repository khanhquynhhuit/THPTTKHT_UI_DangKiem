import { useState, useEffect } from "react";
import api from "../../services/api";

export default function KhungGio() {
  const [khungGios, setKhungGios] = useState([]);
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Form state
  const [maTrungTam, setMaTrungTam] = useState("");
  const [thoiGian, setThoiGian] = useState("");
  const [soLuongToiDa, setSoLuongToiDa] = useState("");

  const fetchKhungGios = async () => {
    try {
      setLoading(true);
      // Gọi endpoint /TimeSlots mới thêm trong API
      const [resKhungGios, resCenters] = await Promise.all([
        api.get("/TimeSlots"),
        api.get("/InspectionCenters")
      ]);
      setKhungGios(resKhungGios.data);
      setCenters(resCenters.data);
      
      // Mặc định chọn trung tâm đầu tiên nếu có
      if (resCenters.data && resCenters.data.length > 0 && !maTrungTam) {
        setMaTrungTam(resCenters.data[0].maTrungTam.toString());
      }
    } catch (error) {
      console.error("Lỗi khi tải dữ liệu:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchKhungGios();
  }, []);

  const handleAddKhungGio = async (e) => {
    e.preventDefault();
    try {
      await api.post("/TimeSlots", {
        maTrungTam: parseInt(maTrungTam),
        thoiGian,
        soLuongToiDa: parseInt(soLuongToiDa)
      });
      alert("Thêm khung giờ thành công!");
      setShowModal(false);
      if (centers.length > 0) {
        setMaTrungTam(centers[0].maTrungTam.toString());
      } else {
        setMaTrungTam("");
      }
      setThoiGian("");
      setSoLuongToiDa("");
      fetchKhungGios();
    } catch (error) {
      console.error(error);
      alert("Lỗi khi thêm khung giờ.");
    }
  };

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 style={{fontWeight: 700, margin: 0 }}>QUẢN LÝ KHUNG GIỜ</h2>
        <button className="btn btn-honda" onClick={() => setShowModal(true)}>
          + THÊM KHUNG GIỜ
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
                  <th>MÃ KHUNG GIỜ</th>
                  <th>TRUNG TÂM</th>
                  <th>THỜI GIAN</th>
                  <th>SỐ LƯỢNG TỐI ĐA</th>
                  <th>SỐ LƯỢNG ĐÃ ĐẶT</th>
                  <th className="text-end">THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {khungGios && khungGios.length > 0 ? (
                  khungGios.map((kg) => {
                    const center = centers.find(c => c.maTrungTam === kg.maTrungTam);
                    return (
                      <tr key={kg.maKhungGio}>
                        <td style={{ color: 'var(--honda-gray-dark)' }}>#{kg.maKhungGio}</td>
                        <td style={{ fontWeight: 600 }}>{center ? center.tenTrungTam : `Mã TT: ${kg.maTrungTam}`}</td>
                        <td>{new Date(kg.thoiGian).toLocaleString('vi-VN')}</td>
                        <td>{kg.soLuongToiDa}</td>
                        <td>
                          <span className="honda-badge badge-black">
                            {kg.soLuongDaDat}
                          </span>
                        </td>
                        <td className="text-end">
                          <button className="btn btn-sm btn-outline-honda">XÓA</button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-5 text-muted">CHƯA CÓ DỮ LIỆU</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Thêm Khung Giờ */}
      {showModal && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content honda-card">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title" style={{ fontWeight: 700 }}>THÊM KHUNG GIỜ MỚI</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleAddKhungGio}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label" style={{ fontWeight: 600 }}>Trung Tâm Đăng Kiểm</label>
                    <select 
                      className="form-control"
                      value={maTrungTam}
                      onChange={(e) => setMaTrungTam(e.target.value)}
                      required
                    >
                      <option value="" disabled>-- Chọn trung tâm --</option>
                      {centers.map(c => (
                        <option key={c.maTrungTam} value={c.maTrungTam}>
                          {c.tenTrungTam}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ fontWeight: 600 }}>Thời Gian</label>
                    <input 
                      type="datetime-local" 
                      className="form-control" 
                      value={thoiGian}
                      onChange={(e) => setThoiGian(e.target.value)}
                      required 
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label" style={{ fontWeight: 600 }}>Số Lượng Tối Đa</label>
                    <input 
                      type="number" 
                      className="form-control" 
                      value={soLuongToiDa}
                      onChange={(e) => setSoLuongToiDa(e.target.value)}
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

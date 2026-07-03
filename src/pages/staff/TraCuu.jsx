import { useState } from "react";
import api from "../../services/api";

export default function TraCuu() {
  const [bienSo, setBienSo] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!bienSo.trim()) return;

    try {
      setLoading(true);
      setError("");
      setResult(null);
      const res = await api.get(`/vehicle/search?bienSo=${bienSo.trim()}`);
      setResult(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data || "Không tìm thấy dữ liệu về phương tiện này.");
    } finally {
      setLoading(false);
    }
  };

  const getResultBadge = (ketQua) => {
    if (ketQua === "PASS") return <span className="honda-badge badge-red">ĐẠT</span>;
    if (ketQua === "FAIL") return <span className="honda-badge badge-black">KHÔNG ĐẠT</span>;
    return <span className="honda-badge badge-gray">CHƯA KHÁM</span>;
  };

  return (
    <div className="container">
      <h2 className="mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 800 }}>TRA CỨU LỊCH SỬ ĐĂNG KIỂM</h2>

      {/* Search Box */}
      <div className="honda-card p-4 mb-4" style={{ borderTop: "4px solid var(--honda-red)" }}>
        <form onSubmit={handleSearch}>
          <div className="row align-items-end">
            <div className="col-md-8 mb-3 mb-md-0">
              <label className="form-label fw-bold">Biển số xe cần tra cứu</label>
              <input 
                type="text" 
                className="form-control form-control-lg text-uppercase fw-bold" 
                placeholder="Ví dụ: 51H-123.45"
                value={bienSo}
                onChange={(e) => setBienSo(e.target.value)}
                style={{ letterSpacing: '2px' }}
              />
            </div>
            <div className="col-md-4">
              <button 
                type="submit" 
                className="btn btn-honda btn-lg w-100 fw-bold"
                disabled={loading}
              >
                {loading ? "ĐANG TÌM..." : "TRA CỨU NGAY"}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Error Message */}
      {error && (
        <div className="alert alert-danger" style={{ fontWeight: 600, borderLeft: "5px solid #dc3545" }}>
          <i className="bi bi-exclamation-triangle-fill me-2"></i>
          {error}
        </div>
      )}

      {/* Result Section */}
      {result && (
        <div className="row">
          {/* Info Card */}
          <div className="col-lg-4 mb-4">
            <div className="honda-card p-4 h-100">
              <h5 className="mb-4" style={{ fontWeight: 800, borderBottom: '2px solid #eee', paddingBottom: '10px' }}>THÔNG TIN CHUNG</h5>
              
              <div className="mb-4">
                <p className="text-muted mb-1" style={{ fontSize: '0.85rem', fontWeight: 600 }}>BIỂN SỐ XE</p>
                <h3 className="fw-bold" style={{ color: 'var(--honda-red)', letterSpacing: '1px' }}>{result.phuongTien.bienSo}</h3>
              </div>

              <div className="mb-3">
                <p className="text-muted mb-1" style={{ fontSize: '0.85rem', fontWeight: 600 }}>LOẠI XE</p>
                <p className="fw-bold mb-0">{result.phuongTien.loaiXe || "N/A"} - Đời {result.phuongTien.namSanXuat}</p>
              </div>

              <div className="mb-4">
                <p className="text-muted mb-1" style={{ fontSize: '0.85rem', fontWeight: 600 }}>CHỦ XE</p>
                <p className="fw-bold mb-0"><i className="bi bi-person-fill me-2"></i>{result.chuXe.hoTen}</p>
                <p className="fw-medium mb-0"><i className="bi bi-telephone-fill me-2"></i>{result.chuXe.soDienThoai}</p>
              </div>
            </div>
          </div>

          {/* History Timeline/Table */}
          <div className="col-lg-8 mb-4">
            <div className="honda-card p-4 h-100">
              <h5 className="mb-4" style={{ fontWeight: 800, borderBottom: '2px solid #eee', paddingBottom: '10px' }}>LỊCH SỬ KIỂM ĐỊNH</h5>
              
              {result.lichSuKham && result.lichSuKham.length > 0 ? (
                <div className="table-responsive">
                  <table className="table honda-table">
                    <thead>
                      <tr>
                        <th>NGÀY KHÁM</th>
                        <th>TRUNG TÂM</th>
                        <th>KẾT QUẢ</th>
                        <th>GHI CHÚ / LỖI</th>
                      </tr>
                    </thead>
                    <tbody>
                      {result.lichSuKham.map((ls) => (
                        <tr key={ls.maLichHen}>
                          <td style={{ fontWeight: 600 }}>
                            {ls.ngayKham ? new Date(ls.ngayKham).toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" }) : "N/A"}
                          </td>
                          <td>{ls.trungTam || "N/A"}</td>
                          <td>{getResultBadge(ls.ketQua)}</td>
                          <td style={{ color: ls.ketQua === 'FAIL' ? 'var(--honda-red)' : 'inherit' }}>
                            {ls.loiViPham || "-"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-5 text-muted">
                  <p className="mb-0 fw-medium">Chiếc xe này chưa có lịch sử khám nào trong hệ thống.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

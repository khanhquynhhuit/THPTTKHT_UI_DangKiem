import { useState, useEffect } from "react";
import api from "../../services/api";

export default function LichSuThanhToan() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const res = await api.get("/Payments/history");
      setHistory(res.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div className="container">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 style={{fontWeight: 700, margin: 0 }}>LỊCH SỬ THANH TOÁN</h2>
      </div>
      
      <div className="honda-card p-4">
        {loading ? (
          <div className="text-muted">Đang tải dữ liệu...</div>
        ) : (
          <div className="table-responsive">
            <table className="table honda-table mb-0">
              <thead>
                <tr>
                  <th>MÃ GIAO DỊCH</th>
                  <th>NGƯỜI DÙNG</th>
                  <th>BIỂN SỐ XE</th>
                  <th>SỐ TIỀN</th>
                  <th>PHƯƠNG THỨC</th>
                  <th>THỜI GIAN</th>
                  <th>TRẠNG THÁI</th>
                </tr>
              </thead>
              <tbody>
                {history.length > 0 ? (
                  history.map((item) => (
                    <tr key={item.maLichSu}>
                      <td style={{ color: 'var(--honda-gray-dark)' }}>#{item.maThanhToan}</td>
                      <td style={{ fontWeight: 600 }}>{item.tenNguoiDung}</td>
                      <td>{item.bienSo}</td>
                      <td style={{ color: 'var(--honda-red)', fontWeight: 'bold' }}>
                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(item.soTien)}
                      </td>
                      <td>{item.phuongThucThanhToan}</td>
                      <td>{new Date(item.ngayTao).toLocaleString('vi-VN')}</td>
                      <td>
                        <span className={`badge ${
                          item.trangThai === 'SUCCESS' ? 'bg-success' :
                          item.trangThai === 'FAILED' ? 'bg-danger' : 'bg-warning'
                        }`}>
                          {item.trangThai === 'SUCCESS' ? 'THÀNH CÔNG' :
                           item.trangThai === 'FAILED' ? 'THẤT BẠI' : 'ĐANG CHỜ'}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-5 text-muted">CHƯA CÓ GIAO DỊCH NÀO</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

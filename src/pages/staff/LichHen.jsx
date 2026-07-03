import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Bookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/bookings/staff");
      setBookings(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleInspect = (bookingId) => {
    navigate(`/staff/result?bookingId=${bookingId}`);
  };

  return (
    <div className="container">
      <h2 className="mb-4" style={{fontWeight: 700 }}>DANH SÁCH LỊCH HẸN HÔM NAY</h2>
      
      <div className="honda-card p-4">
        {loading ? (
          <p className="text-muted">Đang tải dữ liệu...</p>
        ) : (
          <div className="table-responsive">
            <table className="table honda-table">
              <thead>
                <tr>
                  <th>MÃ LỊCH HẸN</th>
                  <th>BIỂN SỐ</th>
                  <th>CHỦ XE</th>
                  <th>THỜI GIAN</th>
                  <th>TRẠNG THÁI</th>
                  <th className="text-end">THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {bookings.length > 0 ? (
                  bookings.map(b => (
                    <tr key={b.maLichHen}>
                      <td style={{ fontWeight: 600 }}>#{b.maLichHen}</td>
                      <td style={{ color: 'var(--honda-red)', fontWeight: 700 }}>{b.bienSo}</td>
                      <td>{b.tenKhachHang}</td>
                      <td>{b.ngayHen} | {b.gioHen}</td>
                      <td>
                        <span className={`honda-badge ${b.trangThai === 'BOOKED' ? 'badge-black' : 'badge-gray'}`}>
                          {b.trangThai}
                        </span>
                      </td>
                      <td className="text-end">
                        {b.trangThai === "BOOKED" && (
                          <button 
                            className="btn btn-sm btn-honda"
                            onClick={() => handleInspect(b.maLichHen)}
                          >
                            GHI NHẬN KẾT QUẢ
                          </button>
                        )}
                        {b.trangThai === "COMPLETED" && (
                          <span className="text-success fw-bold">ĐÃ XONG</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-4 text-muted">HÔM NAY KHÔNG CÓ LỊCH HẸN</td>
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
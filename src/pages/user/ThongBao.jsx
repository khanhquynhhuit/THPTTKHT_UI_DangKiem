import { useState, useEffect } from "react";
import api from "../../services/api";

export default function ThongBao() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotifications = async () => {
    try {
      await api.put("/notifications/read-all");
      const res = await api.get("/notifications/my");
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  return (
    <div className="container">
      <h2 className="mb-4" style={{fontWeight: 700 }}>THÔNG BÁO CỦA BẠN</h2>
      
      <div className="honda-card p-4">
        {loading ? (
          <p className="text-muted">Đang tải...</p>
        ) : notifications.length === 0 ? (
          <div className="text-center py-5 text-muted">BẠN KHÔNG CÓ THÔNG BÁO NÀO.</div>
        ) : (
          <div className="list-group">
            {notifications.map(n => (
              <div key={n.maThongBao} className={`list-group-item border-0 border-bottom py-3 px-3 ${(n.trangThai === 'UNREAD' || n.trangThai === 'SENT') ? 'bg-light' : ''}`}>
                <div className="d-flex w-100 justify-content-between align-items-center mb-1">
                  <h6 className="mb-0 fw-bold" style={{ color: n.loaiThongBao === 'SYSTEM' ? 'var(--honda-blue)' : n.loaiThongBao === 'REMINDER' ? '#ff9800' : 'var(--honda-red)' }}>
                    {n.loaiThongBao === 'SYSTEM' ? 'HỆ THỐNG' : n.loaiThongBao === 'REMINDER' ? 'NHẮC LỊCH ĐĂNG KIỂM' : 'KẾT QUẢ ĐĂNG KIỂM'}
                  </h6>
                  <small className="text-muted">
                    {new Date(n.ngayTao).toLocaleString("vi-VN", { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' })}
                  </small>
                </div>
                <p className="mb-0 text-dark">{n.noiDung}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

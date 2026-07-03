import { useState, useEffect } from "react";
import api from "../../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    pending: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/bookings/dashboard");
        setStats(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="py-2">
      <h3 className="mb-4 text-dark" style={{fontWeight: 700, letterSpacing: "-0.5px" }}>TỔNG QUAN (STAFF)</h3>
      <div className="row g-4 mt-2 mb-5">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="text-secondary fw-semibold mb-2" style={{ fontSize: "0.85rem", letterSpacing: "1px" }}>LỊCH HẸN TRONG NGÀY</div>
            <div className="display-5 fw-bold text-dark">{stats.todayBookings || 0}</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="text-secondary fw-semibold mb-2" style={{ fontSize: "0.85rem", letterSpacing: "1px" }}>ĐANG CHỜ KIỂM ĐỊNH</div>
            <div className="display-5 fw-bold text-dark">{stats.pending || 0}</div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100" style={{ backgroundColor: "#111" }}>
            <div className="text-light fw-semibold mb-2 opacity-75" style={{ fontSize: "0.85rem", letterSpacing: "1px" }}>ĐÃ HOÀN THÀNH</div>
            <div className="display-5 fw-bold text-white">{stats.completed || 0}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

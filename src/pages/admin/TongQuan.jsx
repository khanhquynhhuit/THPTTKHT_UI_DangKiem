import { useState, useEffect } from "react";
import api from "../../services/api";

export default function Dashboard() {
  const [stats, setStats] = useState({
    users: 0,
    vehicles: 0,
    bookings: 0,
    completed: 0
  });
  const [revenueStats, setRevenueStats] = useState({
    today: 0,
    month: 0,
    year: 0
  });
  const [timeFilter, setTimeFilter] = useState('month'); // 'day', 'month', 'year'
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [resStats, resRevenue] = await Promise.all([
          api.get("/bookings/admin-dashboard"),
          api.get("/payments/revenue-stats")
        ]);
        setStats(resStats.data);
        setRevenueStats(resRevenue.data);
      } catch (error) {
        console.error("Lỗi tải dashboard", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return <div className="container-fluid text-muted">Đang đồng bộ dữ liệu...</div>;
  }

  return (
    <div className="container-fluid py-2">
      <h3 className="mb-4 text-dark" style={{fontWeight: 700, letterSpacing: "-0.5px" }}>TỔNG QUAN HỆ THỐNG</h3>
      <div className="row g-4 mb-5">
        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="text-secondary fw-semibold mb-2" style={{ fontSize: "0.85rem", letterSpacing: "1px" }}>TỔNG SỐ TÀI KHOẢN</div>
            <div className="display-5 fw-bold text-dark">{stats.users}</div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="text-secondary fw-semibold mb-2" style={{ fontSize: "0.85rem", letterSpacing: "1px" }}>PHƯƠNG TIỆN ĐÃ ĐĂNG KÝ</div>
            <div className="display-5 fw-bold text-dark">{stats.vehicles}</div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100 bg-white">
            <div className="text-secondary fw-semibold mb-2" style={{ fontSize: "0.85rem", letterSpacing: "1px" }}>TỔNG LỊCH HẸN</div>
            <div className="display-5 fw-bold text-dark">{stats.bookings}</div>
          </div>
        </div>
        <div className="col-md-6 col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 p-4 h-100" style={{ backgroundColor: "#111" }}>
            <div className="text-light fw-semibold mb-2 opacity-75" style={{ fontSize: "0.85rem", letterSpacing: "1px" }}>ĐÃ KIỂM ĐỊNH THÀNH CÔNG</div>
            <div className="display-5 fw-bold text-white">{stats.completed}</div>
          </div>
        </div>
      </div>

      <h3 className="mb-4 text-dark" style={{fontWeight: 700, letterSpacing: "-0.5px" }}>BÁO CÁO DOANH THU</h3>
      <div className="card border-0 shadow-sm rounded-4 bg-white mb-5">
        <div className="card-header bg-white border-0 pt-4 pb-0 px-4 d-flex justify-content-between align-items-center flex-wrap">
          <div className="text-secondary fw-semibold" style={{ fontSize: "0.9rem", letterSpacing: "1px" }}>
            TỔNG DOANH THU 
            {timeFilter === 'day' && ' HÔM NAY'}
            {timeFilter === 'month' && ' THÁNG NÀY'}
            {timeFilter === 'year' && ' NĂM NAY'}
          </div>
          <div className="btn-group shadow-sm mt-3 mt-md-0">
            <button 
              className={`btn btn-sm ${timeFilter === 'day' ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => setTimeFilter('day')}
              style={{ fontWeight: 600 }}
            >
              HÔM NAY
            </button>
            <button 
              className={`btn btn-sm ${timeFilter === 'month' ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => setTimeFilter('month')}
              style={{ fontWeight: 600 }}
            >
              THÁNG NÀY
            </button>
            <button 
              className={`btn btn-sm ${timeFilter === 'year' ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => setTimeFilter('year')}
              style={{ fontWeight: 600 }}
            >
              NĂM NAY
            </button>
          </div>
        </div>
        <div className="card-body p-4">
          <div className="display-4 fw-bold" style={{ color: 'var(--honda-red)' }}>
            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(
              timeFilter === 'day' ? revenueStats.today : 
              timeFilter === 'month' ? revenueStats.month : 
              revenueStats.year
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
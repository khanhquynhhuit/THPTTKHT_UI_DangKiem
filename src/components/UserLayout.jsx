import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";

export default function UserLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    fetchNotifications();
  }, [location.pathname]); // Refresh on navigation

  const fetchNotifications = async () => {
    try {
      const res = await api.get("/notifications/my");
      const unread = res.data.filter(n => n.trangThai === "UNREAD" || n.trangThai === "SENT").length;
      setUnreadCount(unread);
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const navItems = [
    { name: "Trang chủ", path: "/home" },
    { name: "Phương tiện của tôi", path: "/vehicles" },
    { name: "Đặt lịch mới", path: "/booking" },
    { name: "Lịch hẹn của tôi", path: "/my-bookings" },
    { name: "Hồ sơ", path: "/profile" },
    { name: "Thanh toán", path: "/payments" },
    { name: "Thông báo", path: "/notifications", badge: unreadCount }
  ];

  return (
    <div className="d-flex flex-column vh-100 container">
      <nav className="navbar navbar-expand-lg honda-navbar">
        <div className="container">
          <Link className="navbar-brand" to="/home">
            <strong>USER</strong>
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#userNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="userNavbar">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
              {navItems.map((item) => (
                <li className="nav-item" key={item.path}>
                  <Link
                    className={`nav-link honda-nav-link ${location.pathname === item.path ? "active" : ""}`}
                    to={item.path}
                  >
                    {item.name}
                    {item.badge > 0 && (
                      <span className="badge bg-danger ms-1">{item.badge}</span>
                    )}
                  </Link>
                </li>
              ))}
              <li className="nav-item ms-lg-4 mt-3 mt-lg-0">
                <button className="btn btn-outline-honda" onClick={handleLogout}>
                  Đăng xuất
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="flex-grow-1 p-4" style={{ backgroundColor: "var(--honda-gray)", overflowY: "auto" }}>
        <Outlet />
      </div>
    </div>
  );
}

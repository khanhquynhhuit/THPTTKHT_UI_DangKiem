import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";

export default function StaffLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const navItems = [
    { name: "Tổng quan", path: "/staff/dashboard" },
    { name: "Tra cứu xe", path: "/staff/search" },
    { name: "Lịch hẹn", path: "/staff/bookings" },
    { name: "Hồ sơ", path: "/staff/info" }
  ];

  return (
    <div className="d-flex flex-column vh-100" style={{ backgroundColor: "#f8f9fa" }}>
      {/* Top Navbar with sleek white style */}
      <nav 
        className="navbar navbar-expand-lg navbar-light bg-white border-bottom shadow-sm" 
        style={{ padding: "12px 0" }}
      >
        <div className="container">
          <Link className="navbar-brand fw-bold fs-4 text-dark" to="/staff/dashboard" style={{ letterSpacing: "1px" }}>
            <span>STAFF</span> 
          </Link>
          <button
            className="navbar-toggler border-0 shadow-none"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#staffNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="staffNavbar">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0 ms-lg-4 gap-2">
              {navItems.map((item) => {
                const isActive = item.path === '/staff/dashboard' 
                  ? location.pathname === '/staff/dashboard' || location.pathname === '/staff'
                  : location.pathname.startsWith(item.path);

                return (
                  <li className="nav-item" key={item.path}>
                    <Link
                      className={`nav-link px-3 py-2 fw-semibold rounded ${isActive ? "text-white" : "text-dark"}`}
                      to={item.path}
                      style={{ 
                        transition: "all 0.3s ease",
                        backgroundColor: isActive ? "#111" : "transparent"
                      }}
                    >
                      {item.name}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="d-flex align-items-center mt-3 mt-lg-0">
              <span className="text-secondary me-3 fw-medium">
                <i className="bi bi-person-circle me-1"></i> Staff
              </span>
              <button className="btn btn-outline-dark fw-bold rounded-3 px-4" onClick={handleLogout}>
                Đăng xuất
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <div className="flex-grow-1 p-4" style={{ overflowY: "auto" }}>
        <div className="container">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

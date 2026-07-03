import { Outlet, Link, useNavigate, useLocation } from "react-router-dom";

export default function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };

  const navItems = [
    { name: "Tổng quan", path: "/admin" },
    { name: "Tài khoản", path: "/admin/users" },
    { name: "Phương tiện", path: "/admin/vehicles" },
    { name: "Trung tâm", path: "/admin/trungtam" },
    { name: "Khung giờ", path: "/admin/khunggio" },
    { name: "Loại xe", path: "/admin/loaixe" },
    { name: "Bảng giá", path: "/admin/banggia" },
    { name: "Thanh toán", path: "/admin/thanhtoan" }
  ];

  return (
    <div className="d-flex vh-100" style={{ backgroundColor: "#f3f4f6" }}>
      {/* Sidebar */}
      <div 
        className="d-flex flex-column flex-shrink-0 p-3 bg-white border-end shadow-sm" 
        style={{ width: "260px", zIndex: 10 }}
      >
        <div className="d-flex align-items-center mb-4 mt-2 px-3 text-decoration-none">
          <span className="fs-5 fw-bold" style={{ letterSpacing: "1px", color: "#111" }}>
            ADMIN
          </span>
        </div>
        
        <ul className="nav nav-pills flex-column mb-auto gap-2">
          {navItems.map((item) => {
            const isActive = item.path === '/admin' 
              ? location.pathname === '/admin' 
              : location.pathname.startsWith(item.path);

            return (
              <li className="nav-item" key={item.path}>
                <Link
                  to={item.path}
                  className={`nav-link px-3 py-2 d-flex align-items-center fw-semibold ${
                    isActive ? "active" : "text-dark"
                  }`}
                  style={isActive ? { backgroundColor: "#111", color: "#fff", borderRadius: "8px" } : { borderRadius: "8px" }}
                >
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
        
        <hr />
        <div className="dropdown">
          <button 
            className="btn btn-outline-dark w-100 fw-bold rounded-3"
            onClick={handleLogout}
          >
            Đăng xuất
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column overflow-hidden">
        {/* Header */}
        <header className="bg-white border-bottom shadow-sm px-4 py-3 d-flex justify-content-between align-items-center">
          <h5 className="mb-0 fw-bold text-secondary">
            {navItems.find(i => {
                if (i.path === '/admin') return location.pathname === '/admin';
                return location.pathname.startsWith(i.path);
            })?.name || "Bảng điều khiển"}
          </h5>
          <div>
            <span className="badge bg-dark px-3 py-2 rounded-pill shadow-sm">
              Quản lý
            </span>
          </div>
        </header>
        
        {/* Scrollable Content */}
        <main className="flex-grow-1 p-4 overflow-auto" style={{ backgroundColor: "#f8f9fa" }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
}

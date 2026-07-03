import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import bgImage from "../../assets/7d8177497ee59ce7ef9575001206df19.jpg";
export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    try {
      setLoading(true);
      const res = await api.post("/auth/login", {
        email: email.trim(),
        matKhau: password.trim(),
      });

      const token = res.data.token;
      localStorage.setItem("token", token);

      const payload = JSON.parse(atob(token.split(".")[1]));
      const role = payload["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
      const userRole = role ? role.toUpperCase() : "USER";

      localStorage.setItem("role", userRole);

      if (userRole === "ADMIN") {
        navigate("/admin");
      } else if (userRole === "STAFF") {
        navigate("/staff/dashboard");
      } else {
        navigate("/home");
      }
    } catch (err) {
      alert(err.response?.data || "Sai email hoặc mật khẩu");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container d-flex justify-content-center align-items-center vh-100"
     style={{
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
    >

      <div className="card p-4 shadow-lg border-0 " 
        style={{
            width: 420,
            borderRadius: 16,
            background: "rgba(255, 255, 255, 0.9)"
          }}      
      
      >

        <div className="text-center mb-3">
          <h2 style={{ fontWeight: 700 }}>ĐĂNG NHẬP</h2>
        </div>

        <form onSubmit={handleLogin}>
          <div className="mb-3">
            <label className="form-label">Email truy cập</label>
            <input
              type="email"
              className="form-control"
              placeholder="Nhập email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Mật khẩu</label>
            <input
              type="password"
              className="form-control"
              placeholder="Nhập mật khẩu"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="btn btn-primary w-100" disabled={loading}>
            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </button>
        </form>

        <div className="text-center mt-3">
          <span>Chưa có tài khoản? </span>
          <Link to="/register">Đăng ký</Link>
        </div>
      </div>
    </div>
  );
}
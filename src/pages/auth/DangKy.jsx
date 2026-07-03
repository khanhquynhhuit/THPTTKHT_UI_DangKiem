import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import bgImage from "../../assets/7d8177497ee59ce7ef9575001206df19.jpg";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    hoTen: "",
    email: "",
    soDienThoai: "",
    matKhau: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const register = async (e) => {
    e.preventDefault();

    if (!form.hoTen || !form.email || !form.soDienThoai || !form.matKhau) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (form.matKhau.length < 6) {
      alert("Mật khẩu phải từ 6 ký tự trở lên");
      return;
    }

    if (form.matKhau !== form.confirmPassword) {
      alert("Mật khẩu xác nhận không khớp");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/register", {
        hoTen: form.hoTen,
        email: form.email,
        soDienThoai: form.soDienThoai,
        matKhau: form.matKhau,
      });

      alert("Đăng ký thành công!");
      navigate("/");
    } catch (err) {
      alert(err.response?.data || "Đăng ký thất bại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
 style={{
    backgroundImage: `url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
    >
      <div
        className="card shadow-lg border-0 p-4"
         style={{
            width: 420,
            borderRadius: 16,
            background: "rgba(255, 255, 255, 0.9)"
          }}  
      >
        <h3 className="text-center fw-bold mb-3">ĐĂNG KÝ</h3>

        <form onSubmit={register}>
          <input
            className="form-control mb-2"
            name="hoTen"
            placeholder="Họ và tên"
            onChange={handleChange}
          />

          <input
            className="form-control mb-2"
            name="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            className="form-control mb-2"
            name="soDienThoai"
            placeholder="Số điện thoại"
            onChange={handleChange}
          />

          <input
            type="password"
            className="form-control mb-2"
            name="matKhau"
            placeholder="Mật khẩu"
            onChange={handleChange}
          />

          <input
            type="password"
            className="form-control mb-3"
            name="confirmPassword"
            placeholder="Nhập lại mật khẩu"
            onChange={handleChange}
          />

          <button className="btn btn-success w-100" disabled={loading}>
            {loading ? "Đang xử lý..." : "Đăng ký"}
          </button>
        </form>

        <div className="text-center mt-3">
          <small>
            Đã có tài khoản? <Link to="/">Đăng nhập</Link>
          </small>
        </div>
      </div>
    </div>
  );
}
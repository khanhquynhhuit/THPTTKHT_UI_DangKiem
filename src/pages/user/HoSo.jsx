import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import bannerImage from "../../assets/43c52dca7c9c8d7cabf0cdb83f9c1fbd.jpg";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api.get("/auth/me");
        setUser(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchUser();
  }, []);

  if (!user) return <div className="container mt-4">Đang tải hồ sơ...</div>;

  return (
    <>
      <div
        className="mb-5 p-5 text-center text-white"
        style={{
          minHeight: "420px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundImage: `url(${bannerImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(0,0,0,0.6)",
          }}
        />

        <div style={{ position: "relative", zIndex: 2 }}>
          <h1 className="display-4 fw-bold mb-3">
            HỆ THỐNG ĐĂNG KIỂM XE
          </h1>
          <p className="lead mb-4">
            Hệ thống đặt lịch kiểm định xe trực tuyến nhanh chóng
          </p>

          <Link to="/booking" className="btn btn-light btn-lg px-5">
            ĐẶT LỊCH NGAY
          </Link>
        </div>
      </div>
      <div className="container">
      <h2 className="mb-4 text-center" style={{ fontWeight: 700 }}>HỒ SƠ KHÁCH HÀNG</h2>
      <div className="row">
        <div className="col-md-6 mx-auto">
          <div className="card shadow">
            <div className="honda-card p-5 text-center">
              <h3 className="mb-4" style={{ color: 'var(--honda-red)', fontWeight: 700, textTransform: 'uppercase' }}>{user.hoTen}</h3>

              <table className="table table-borderless text-start mx-auto" style={{ maxWidth: '400px' }}>
                <tbody>
                  <tr>
                    <td className="text-muted fw-bold">MÃ KHÁCH HÀNG:</td>
                    <td className="fw-bold text-dark">#{user.id}</td>
                  </tr>
                  <tr>
                    <td className="text-muted fw-bold">EMAIL:</td>
                    <td className="text-dark">{user.email}</td>
                  </tr>
                  <tr>
                    <td className="text-muted fw-bold">ĐIỆN THOẠI:</td>
                    <td className="text-dark">{user.soDienThoai}</td>
                  </tr>
                   <tr>
                    <td className="text-muted fw-bold">QUYỀN TRUY CẬP:</td>
                    <td className="text-dark">{user.vaiTro}</td>
                  </tr>
                </tbody>
              </table>
              {/* <button className="btn btn-outline-honda mt-4 px-5">CẬP NHẬT THÔNG TIN</button> */}
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
}
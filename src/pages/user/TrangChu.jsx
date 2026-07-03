import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div>
      <div
        className="mb-5 p-5 text-center text-white"
        style={{
          minHeight: "420px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          backgroundImage:
            "url('src/assets/43c52dca7c9c8d7cabf0cdb83f9c1fbd.jpg",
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

      <div className="container mb-5">
        <h2 className="text-center mb-5 fw-bold">
          DỊCH VỤ CỦA CHÚNG TÔI
        </h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow h-100 border-0">
              <div className="card-body text-center d-flex flex-column justify-content-between">
                <div>
                  <h5 className="fw-bold">
                    QUẢN LÝ PHƯƠNG TIỆN
                  </h5>
                  <p>
                    Thêm, chỉnh sửa và quản lý danh sách xe của bạn.
                  </p>
                </div>
                <Link to="/vehicles" className="btn btn-outline-dark ">
                  XEM XE
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow h-100 border-0">
              <div className="card-body text-center d-flex flex-column justify-content-between">
                <div>
                  <h5 className="fw-bold">
                    ĐẶT LỊCH KIỂM ĐỊNH
                  </h5>
                  <p>
                    Chọn thời gian phù hợp để đăng kiểm xe nhanh chóng.
                  </p>
                </div>
                <Link to="/booking" className="btn btn-outline-dark">
                  ĐẶT LỊCH
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow h-100 border-0">
              <div className="card-body text-center d-flex flex-column justify-content-between">
                <div>
                  <h5 className="fw-bold">
                    THÔNG TIN CÁ NHÂN
                  </h5>
                  <p>
                    Xem lịch sử đăng kiểm và thông tin tài khoản.
                  </p>
                </div>
                <Link to="/profile" className="btn btn-outline-dark">
                  XEM HỒ SƠ
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>


    </div>
  );
}
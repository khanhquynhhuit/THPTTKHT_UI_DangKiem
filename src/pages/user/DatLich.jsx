import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import bannerImage from "../../assets/43c52dca7c9c8d7cabf0cdb83f9c1fbd.jpg";

export default function Booking() {
  const [centers, setCenters] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [khungGios, setKhungGios] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);

  const [form, setForm] = useState({
    maTrungTam: "",
    maPhuongTien: "",
    maKhungGio: "",
  });

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      setPageLoading(true);

      const [centerRes, vehicleRes] = await Promise.all([
        api.get("/inspectioncenters"),
        api.get("/vehicle/my"),
      ]);

      const centersData = centerRes.data || [];
      const vehiclesData = vehicleRes.data || [];

      setCenters(centersData);
      setVehicles(vehiclesData);

      setForm({
        maTrungTam: centersData?.[0]?.maTrungTam || "",
        maPhuongTien: vehiclesData?.[0]?.maPhuongTien || "",
        maKhungGio: "",
      });

      if (centersData.length > 0) {
        fetchKhungGios(centersData[0].maTrungTam);
      }
    } catch (err) {
      console.error("Load data error:", err);
    } finally {
      setPageLoading(false);
    }
  };

  const fetchKhungGios = async (centerId) => {
    try {
      const res = await api.get(`/TimeSlots/center/${centerId}`);
      // Lọc các khung giờ chưa đầy và ở tương lai
      const now = new Date();
      const availableSlots = res.data.filter(slot => {
        const slotTime = new Date(slot.thoiGian);
        return slot.soLuongDaDat < slot.soLuongToiDa && slotTime > now;
      });
      setKhungGios(availableSlots);
      
      // Auto-select first available slot if any
      setForm(prev => ({
        ...prev,
        maKhungGio: availableSlots.length > 0 ? availableSlots[0].maKhungGio.toString() : ""
      }));
    } catch (error) {
      console.error("Lỗi lấy khung giờ:", error);
      setKhungGios([]);
      setForm(prev => ({ ...prev, maKhungGio: "" }));
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });

    if (name === "maTrungTam") {
      fetchKhungGios(value);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.maPhuongTien || !form.maTrungTam || !form.maKhungGio) {
      alert("Vui lòng chọn đầy đủ thông tin");
      return;
    }

    try {
      setLoading(true);

      await api.post("/bookings", {
        maTrungTam: Number(form.maTrungTam),
        maPhuongTien: Number(form.maPhuongTien),
        maKhungGio: Number(form.maKhungGio),
      });

      alert("Đặt lịch thành công!");

      // Refresh data
      fetchKhungGios(form.maTrungTam);
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Đặt lịch thất bại");
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-danger"></div>
      </div>
    );
  }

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
      <div className="container py-4">
        <h2 className="mb-4 fw-bold text-center">ĐẶT LỊCH ĐĂNG KIỂM</h2>

      <div className="card shadow p-4 mx-auto" style={{ maxWidth: "800px" }}>
        <form onSubmit={handleSubmit}>


          <div className="mb-3">
            <label className="form-label fw-bold">PHƯƠNG TIỆN</label>

            <select
              className="form-select"
              name="maPhuongTien"
              value={form.maPhuongTien}
              onChange={handleChange}
            >
              <option value="">-- Chọn xe --</option>
              {vehicles.map((v) => (
                <option key={v.maPhuongTien} value={v.maPhuongTien}>
                  {v.bienSo}
                </option>
              ))}
            </select>

            {vehicles.length === 0 && (
              <small className="text-danger">
                Bạn chưa có xe. Vui lòng thêm xe trước.
              </small>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label fw-bold">TRUNG TÂM</label>

            <select
              className="form-select"
              name="maTrungTam"
              value={form.maTrungTam}
              onChange={handleChange}
            >
              <option value="">-- Chọn trung tâm --</option>
              {centers.map((c) => (
                <option key={c.maTrungTam} value={c.maTrungTam}>
                  {c.tenTrungTam} - {c.diaChi}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">KHUNG GIỜ</label>
            <select
              className="form-select"
              name="maKhungGio"
              value={form.maKhungGio}
              onChange={handleChange}
            >
              <option value="">-- Chọn khung giờ --</option>
              {khungGios.map((kg) => (
                <option key={kg.maKhungGio} value={kg.maKhungGio}>
                  {new Date(kg.thoiGian).toLocaleString('vi-VN')} (Còn {kg.soLuongToiDa - kg.soLuongDaDat} chỗ)
                </option>
              ))}
            </select>
            {khungGios.length === 0 && form.maTrungTam && (
              <small className="text-danger">
                Không có khung giờ nào trống ở trung tâm này.
              </small>
            )}
          </div>


          <button
            type="submit"
            className="btn btn-outline-dark w-100 fw-bold"
            disabled={loading || vehicles.length === 0}
          >
            {loading ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Đang xử lý...
              </>
            ) : (
              "XÁC NHẬN ĐẶT LỊCH"
            )}
          </button>
        </form>
      </div>
    </div>
    </>
  );
}
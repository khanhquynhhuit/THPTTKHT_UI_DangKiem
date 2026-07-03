import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function AddVehicle() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    bienSo: "",
    maLoaiXe: 1,
    namSanXuat: new Date().getFullYear(),
  });
  const [loading, setLoading] = useState(false);

  const [loaiXes, setLoaiXes] = useState([]);

  useEffect(() => {
    const fetchLoaiXes = async () => {
      try {
        const res = await api.get("/VehicleTypes");
        setLoaiXes(res.data);
        if (res.data.length > 0) {
          setForm(prev => ({ ...prev, maLoaiXe: res.data[0].maLoaiXe }));
        }
      } catch (err) {
        console.error("Lỗi khi tải loại xe:", err);
      }
    };
    fetchLoaiXes();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.bienSo) {
      alert("Vui lòng nhập biển số xe");
      return;
    }

    try {
      setLoading(true);
      await api.post("/vehicle", {
        bienSo: form.bienSo.toUpperCase(),
        maLoaiXe: parseInt(form.maLoaiXe),
        namSanXuat: parseInt(form.namSanXuat)
      });
      alert("Đăng ký phương tiện thành công");
      navigate("/vehicles");
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra khi thêm xe");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h2 className="mb-4 text-center" style={{fontWeight: 700 }}>ĐĂNG KÝ PHƯƠNG TIỆN MỚI</h2>
      
      <div className="card shadow p-4 mx-auto" style={{ maxWidth: '600px' }}>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="form-label fw-bold">BIỂN SỐ XE</label>
            <input
              type="text"
              className="form-control"
              name="bienSo"
              placeholder="VD: 30A-123.45"
              value={form.bienSo}
              onChange={handleChange}
              required
              style={{ textTransform: 'uppercase' }}
            />
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">LOẠI XE</label>
            <select
              className="form-select"
              name="maLoaiXe"
              value={form.maLoaiXe}
              onChange={handleChange}
              style={{ borderRadius: 0, border: '1px solid #d1d5db' }}
              required
            >
              <option value="" disabled>-- Chọn loại xe --</option>
              {loaiXes.map((lx) => (
                <option key={lx.maLoaiXe} value={lx.maLoaiXe}>
                  {lx.tenLoaiXe}
                </option>
              ))}
            </select>
          </div>

          <div className="mb-5">
            <label className="form-label fw-bold">NĂM SẢN XUẤT</label>
            <input
              type="number"
              className="form-control"
              name="namSanXuat"
              value={form.namSanXuat}
              onChange={handleChange}
              min="1990"
              max={new Date().getFullYear()}
              required
            />
          </div>

          <button className="btn btn-honda w-100" disabled={loading}>
            {loading ? "ĐANG XỬ LÝ..." : "XÁC NHẬN THÊM XE"}
          </button>
        </form>
      </div>
    </div>
  );
}
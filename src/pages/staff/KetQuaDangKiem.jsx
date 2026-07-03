import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function InspectionResult() {
  const [searchParams] = useSearchParams();
  const bookingId = searchParams.get("bookingId");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    danhGia: "ĐẠT",
    loiViPham: ""
  });
  const [loading, setLoading] = useState(false);
  const [bookingDetail, setBookingDetail] = useState(null);

  useEffect(() => {
    if (bookingId) {
      api.get(`/bookings/detail/${bookingId}`)
        .then(res => setBookingDetail(res.data))
        .catch(err => console.error("Lỗi lấy chi tiết lịch hẹn:", err));
    }
  }, [bookingId]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const ketQuaApi = form.danhGia === "ĐẠT" ? "PASS" : "FAIL";

      await api.post("/inspectionresults", {
        maLichHen: parseInt(bookingId),
        ketQua: ketQuaApi,
        ghiChu: form.loiViPham || ""
      });
      alert("Đã ghi nhận kết quả thành công!");
      navigate("/staff/bookings");
    } catch (err) {
      console.error(err);
      alert("Có lỗi xảy ra khi lưu kết quả.");
    } finally {
      setLoading(false);
    }
  };

  if (!bookingId) {
    return <div className="container mt-4">Không tìm thấy mã lịch hẹn!</div>;
  }

  return (
    <div className="container">
      <h2 className="mb-4" style={{ fontFamily: 'var(--font-heading)', fontWeight: 800 }}>GHI NHẬN KẾT QUẢ KIỂM ĐỊNH</h2>
      
      {bookingDetail && (
        <div className="row mb-4">
          <div className="col-md-6 mb-3 mb-md-0">
            <div className="honda-card p-3 h-100">
              <h5 style={{ fontWeight: 700, color: 'var(--honda-red)', borderBottom: '2px solid #f3f4f6', paddingBottom: '10px' }}>THÔNG TIN CHỦ XE</h5>
              <div className="mt-3">
                <p className="mb-2"><strong>Họ và tên:</strong> {bookingDetail.chuXe?.hoTen || 'Không có dữ liệu'}</p>
                <p className="mb-2"><strong>Số điện thoại:</strong> {bookingDetail.chuXe?.soDienThoai || 'Không có dữ liệu'}</p>
                <p className="mb-0"><strong>Email:</strong> {bookingDetail.chuXe?.email || 'Không có dữ liệu'}</p>
              </div>
            </div>
          </div>
          <div className="col-md-6">
            <div className="honda-card p-3 h-100">
              <h5 style={{ fontWeight: 700, color: 'var(--honda-red)', borderBottom: '2px solid #f3f4f6', paddingBottom: '10px' }}>THÔNG TIN PHƯƠNG TIỆN</h5>
              <div className="mt-3">
                <p className="mb-2"><strong>Biển số xe:</strong> <span className="honda-badge badge-black fs-6">{bookingDetail.phuongTien?.bienSo}</span></p>
                <p className="mb-2"><strong>Loại xe:</strong> {bookingDetail.phuongTien?.tenLoaiXe || 'Không có dữ liệu'}</p>
                <p className="mb-0"><strong>Năm sản xuất:</strong> {bookingDetail.phuongTien?.namSanXuat || 'Không có dữ liệu'}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="honda-card p-4 mx-auto" style={{ maxWidth: '800px' }}>
        <h4 className="mb-4 text-center" style={{ color: 'var(--honda-gray-dark)', fontWeight: 700 }}>PHIẾU ĐÁNH GIÁ (LỊCH HẸN #{bookingId})</h4>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">ĐÁNH GIÁ</label>
            <select 
              className="form-select" 
              name="danhGia"
              value={form.danhGia}
              onChange={handleChange}
              style={{ borderRadius: 0, border: '1px solid #d1d5db' }}
            >
              <option value="ĐẠT">ĐẠT</option>
              <option value="KHÔNG ĐẠT">KHÔNG ĐẠT</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="form-label fw-bold">{form.danhGia === "KHÔNG ĐẠT" ? "LỖI VI PHẠM (GHI CHÚ)" : "GHI CHÚ"}</label>
            <textarea 
              className="form-control" 
              name="loiViPham"
              value={form.loiViPham}
              onChange={handleChange}
              rows="4"
              required={form.danhGia === "KHÔNG ĐẠT"}
              placeholder={form.danhGia === "KHÔNG ĐẠT" ? "Nhập chi tiết lỗi vi phạm..." : "Ghi chú thêm (không bắt buộc)..."}
            ></textarea>
          </div>

          <button type="submit" className="btn btn-honda w-100" disabled={loading}>
            {loading ? "ĐANG LƯU DỮ LIỆU..." : "HOÀN TẤT GHI NHẬN"}
          </button>
        </form>
      </div>
    </div>
  );
}
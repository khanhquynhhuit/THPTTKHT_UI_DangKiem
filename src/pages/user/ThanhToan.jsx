import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import bannerImage from "../../assets/43c52dca7c9c8d7cabf0cdb83f9c1fbd.jpg";

export default function ThanhToan() {
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [method, setMethod] = useState("BANK_TRANSFER");

  const fetchPayments = async () => {
    try {
      const res = await api.get("/payments/my");
      setPayments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handlePay = async (e) => {
    e.preventDefault();
    if (!selectedPayment) return;
    try {
      await api.post(`/payments/${selectedPayment.maThanhToan}/pay`, {
        phuongThuc: method
      });
      alert("Thanh toán thành công!");
      setShowModal(false);
      fetchPayments();
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Lỗi khi thanh toán.");
    }
  };

  const openModal = (p) => {
    setSelectedPayment(p);
    setShowModal(true);
  };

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
      <h2 className="mb-4" style={{ fontWeight: 700 }}>HÓA ĐƠN CỦA BẠN</h2>
      
      <div className="honda-card p-4">
        {loading ? (
          <p className="text-muted">Đang tải...</p>
        ) : (
          <div className="table-responsive">
            <table className="table honda-table mb-0">
              <thead>
                <tr>
                  <th>MÃ HÓA ĐƠN</th>
                  <th>BIỂN SỐ</th>
                  <th>SỐ TIỀN (VND)</th>
                  <th>TRẠNG THÁI</th>
                  <th className="text-end">THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {payments.length > 0 ? (
                  payments.map(p => (
                    <tr key={p.maThanhToan}>
                      <td className="fw-bold text-muted">#{p.maThanhToan}</td>
                      <td className="fw-bold" style={{ color: 'var(--honda-red)' }}>{p.bienSo}</td>
                      <td className="fw-bold">{p.soTien.toLocaleString('vi-VN')} đ</td>
                      <td>
                        <span className={`honda-badge ${p.trangThai === 'SUCCESS' ? 'badge-gray' : 'badge-black'}`}>
                          {p.trangThai}
                        </span>
                      </td>
                      <td className="text-end">
                        {p.trangThai === 'PENDING' ? (
                          <button className="btn btn-sm btn-honda" onClick={() => openModal(p)}>THANH TOÁN NGAY</button>
                        ) : (
                          <span className="text-success fw-bold">ĐÃ THANH TOÁN</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center py-5 text-muted">BẠN KHÔNG CÓ HÓA ĐƠN NÀO.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showModal && selectedPayment && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content honda-card">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">THANH TOÁN HÓA ĐƠN #{selectedPayment.maThanhToan}</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handlePay}>
                <div className="modal-body">
                  <div className="alert alert-danger" style={{ backgroundColor: '#fff5f5', borderLeft: '4px solid var(--honda-red)' }}>
                    <strong>Biển số:</strong> {selectedPayment.bienSo} <br/>
                    <strong>Số tiền cần thanh toán:</strong> <span className="fs-4 fw-bold">{selectedPayment.soTien.toLocaleString('vi-VN')} đ</span>
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label fw-bold">Chọn Phương Thức Thanh Toán</label>
                    <select className="form-select rounded-0 border-dark" value={method} onChange={e => setMethod(e.target.value)}>
                      <option value="BANK_TRANSFER">Chuyển khoản Ngân hàng</option>
                      <option value="VNPAY">Cổng VNPAY</option>
                      <option value="MOMO">Ví MoMo</option>
                      <option value="CASH">Tiền mặt tại trung tâm</option>
                    </select>
                  </div>
                </div>
                <div className="modal-footer border-0 pt-0">
                  <button type="button" className="btn btn-outline-dark rounded-0 px-4" onClick={() => setShowModal(false)}>Hủy</button>
                  <button type="submit" className="btn btn-honda px-4">XÁC NHẬN THANH TOÁN</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}

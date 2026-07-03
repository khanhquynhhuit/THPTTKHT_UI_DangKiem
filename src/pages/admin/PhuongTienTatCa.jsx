import { useState, useEffect } from "react";
import api from "../../services/api";

export default function VehiclesAll() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  useEffect(() => {
    const fetchVehicles = async () => {
      try {
        setLoading(true);
        const res = await api.get("/vehicle/all");
        setVehicles(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchVehicles();
  }, []);

  const getStatusBadgeClass = (status) => {
    if (status === 'ACTIVE') return 'honda-badge badge-black';
    return 'honda-badge badge-red';
  };

  return (
    <div className="container">
      <h2 className="mb-4" style={{ fontWeight: 700 }}>QUẢN LÝ PHƯƠNG TIỆN</h2>
      
      <div className="honda-card p-4">
        {loading ? (
          <div className="text-muted">Đang đồng bộ dữ liệu...</div>
        ) : (
          <div className="table-responsive">
            <table className="table honda-table mb-0">
              <thead>
                <tr>
                  <th>BIỂN SỐ</th>
                  <th>CHỦ XE</th>
                  <th>NĂM SX</th>
                  <th>ĐK GẦN NHẤT</th>
                  <th>ĐK TIẾP THEO</th>
                  <th>TRẠNG THÁI</th>
                  <th className="text-end">THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {vehicles.length > 0 ? (
                  vehicles.map((v) => (
                    <tr key={v.maPhuongTien}>
                      <td style={{ fontWeight: 700, color: 'var(--honda-red)' }}>
                        {v.bienSo}
                      </td>
                      <td style={{ fontWeight: 500 }}>{v.chuXe}</td>
                      <td>{v.namSanXuat}</td>
                      <td>{v.ngayDangKiemGanNhat || '---'}</td>
                      <td>{v.ngayDangKiemTiepTheo || '---'}</td>
                      <td>
                        <span className={getStatusBadgeClass(v.trangThai)}>
                          {v.trangThai}
                        </span>
                      </td>
                      <td className="text-end">
                        <button className="btn btn-sm btn-outline-honda" onClick={() => setSelectedVehicle(v)}>CHI TIẾT</button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-5 text-muted">CHƯA CÓ DỮ LIỆU</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedVehicle && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content honda-card">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">CHI TIẾT PHƯƠNG TIỆN</h5>
                <button type="button" className="btn-close" onClick={() => setSelectedVehicle(null)}></button>
              </div>
              <div className="modal-body">
                <ul className="list-group list-group-flush mb-3">
                  <li className="list-group-item d-flex justify-content-between px-0">
                    <span className="text-muted">Biển số:</span>
                    <strong style={{ color: 'var(--honda-red)' }}>{selectedVehicle.bienSo}</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between px-0">
                    <span className="text-muted">Loại xe:</span>
                    <strong>{selectedVehicle.loaiXe || '---'}</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between px-0">
                    <span className="text-muted">Năm sản xuất:</span>
                    <strong>{selectedVehicle.namSanXuat}</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between px-0">
                    <span className="text-muted">Chủ xe:</span>
                    <strong>{selectedVehicle.chuXe}</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between px-0">
                    <span className="text-muted">Điện thoại:</span>
                    <strong>{selectedVehicle.sdt || '---'}</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between px-0">
                    <span className="text-muted">Email:</span>
                    <strong>{selectedVehicle.email || '---'}</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between px-0">
                    <span className="text-muted">ĐK Gần Nhất:</span>
                    <strong>{selectedVehicle.ngayDangKiemGanNhat || '---'}</strong>
                  </li>
                  <li className="list-group-item d-flex justify-content-between px-0">
                    <span className="text-muted">ĐK Tiếp Theo:</span>
                    <strong>{selectedVehicle.ngayDangKiemTiepTheo || '---'}</strong>
                  </li>
                </ul>
              </div>
              <div className="modal-footer border-0 pt-0">
                <button type="button" className="btn btn-outline-dark px-4" onClick={() => setSelectedVehicle(null)}>Đóng</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
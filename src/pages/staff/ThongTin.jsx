import { useState, useEffect } from "react";
import api from "../../services/api";

export default function Info() {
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

  if (!user) return <div className="container mt-4">Đang tải thông tin...</div>;

  return (
    <div className="container">
      <h2 className="mb-4 text-center" style={{ fontWeight: 700 }}>THÔNG TIN NHÂN VIÊN</h2>
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="honda-card p-5 text-center">
              <h3 className="mb-4" style={{ fontWeight: 700 }}>{user.hoTen}</h3>

              <table className="table table-borderless text-start mx-auto" style={{ maxWidth: '400px' }}>
                <tbody>

                  <tr>
                    <td className="text-muted fw-bold">VAI TRÒ:</td>
                    <td className="fw-bold">{user.vaiTro}</td>
                  </tr>

                  <tr>
                    <td className="text-muted fw-bold">EMAIL:</td>
                    <td>{user.email}</td>
                  </tr>

                  <tr>
                    <td className="text-muted fw-bold">ĐIỆN THOẠI:</td>
                    <td>{user.soDienThoai}</td>
                  </tr>

                  <tr>
                    <td className="text-muted fw-bold">QUYỀN TRUY CẬP:</td>
                    <td>{user.vaiTro}</td>
                  </tr>
                  
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

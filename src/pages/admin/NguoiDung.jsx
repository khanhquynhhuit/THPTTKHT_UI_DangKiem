import { useState, useEffect } from "react";
import api from "../../services/api";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const res = await api.get("/auth/users");
        setUsers(res.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const [selectedUser, setSelectedUser] = useState(null);
  const [newRole, setNewRole] = useState("USER");

  useEffect(() => {
    if (selectedUser) {
      setNewRole(selectedUser.vaiTro);
    }
  }, [selectedUser]);

  const handleRoleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedUser || selectedUser.vaiTro === 'ADMIN') return;
    
    try {
      await api.put(`/auth/change-role/${selectedUser.id}`, { role: newRole });
      alert("Cập nhật vai trò thành công");
      setSelectedUser(null);
      // refetch users
      const res = await api.get("/auth/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Đã có lỗi xảy ra");
    }
  };

  const handleDeleteUser = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn vô hiệu hóa người dùng này?")) return;
    try {
      await api.delete(`/auth/users/${id}`);
      alert("Xóa người dùng thành công");
      // refetch users
      const res = await api.get("/auth/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      alert(err.response?.data || "Xóa thất bại");
    }
  };

  const getRoleBadgeClass = (role) => {
    if (role === 'ADMIN') return 'honda-badge badge-red';
    if (role === 'STAFF') return 'honda-badge badge-black';
    return 'honda-badge badge-gray';
  };

  return (
    <div className="container-fluid">
      <h2 className="mb-4" style={{fontWeight: 700 }}>QUẢN LÝ NGƯỜI DÙNG</h2>
      
      <div className="honda-card p-4">
        {loading ? (
          <div className="text-muted">Đang đồng bộ dữ liệu...</div>
        ) : (
          <div className="table-responsive">
            <table className="table honda-table mb-0">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>HỌ VÀ TÊN</th>
                  <th>EMAIL</th>
                  <th>SỐ ĐIỆN THOẠI</th>
                  <th>VAI TRÒ</th>
                  <th className="text-end">THAO TÁC</th>
                </tr>
              </thead>
              <tbody>
                {users.length > 0 ? (
                  users.map((u) => (
                    <tr key={u.id}>
                      <td style={{ color: 'var(--honda-gray-dark)' }}>#{u.id}</td>
                      <td style={{ fontWeight: 600 }}>{u.hoTen}</td>
                      <td>{u.email}</td>
                      <td>{u.soDienThoai}</td>
                      <td>
                        <span className={getRoleBadgeClass(u.vaiTro)}>
                          {u.vaiTro}
                        </span>
                      </td>
                      <td className="text-end">
                        <button className="btn btn-sm btn-outline-honda" onClick={() => setSelectedUser(u)}>ĐỔI VAI TRÒ</button>
                        <button 
                          className="btn btn-sm btn-outline-danger ms-2" 
                          onClick={() => handleDeleteUser(u.id)}
                          disabled={u.vaiTro === 'ADMIN'}
                        >
                          XÓA
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="text-center py-5 text-muted">CHƯA CÓ DỮ LIỆU</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedUser && (
        <div className="modal" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content honda-card">
              <div className="modal-header border-0 pb-0">
                <h5 className="modal-title fw-bold">THAY ĐỔI VAI TRÒ</h5>
                <button type="button" className="btn-close" onClick={() => setSelectedUser(null)}></button>
              </div>
              <form onSubmit={handleRoleSubmit}>
                <div className="modal-body">
                  <div className="mb-3">
                    <label className="form-label">Người dùng</label>
                    <input type="text" className="form-control" value={selectedUser.hoTen} disabled />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Vai trò mới</label>
                    <select 
                      className="form-select border-dark" 
                      value={newRole} 
                      onChange={(e) => setNewRole(e.target.value)}
                      disabled={selectedUser.vaiTro === 'ADMIN'}
                    >
                      <option value="USER">USER - Người Dùng</option>
                      <option value="STAFF">STAFF - Nhân Viên</option>
                      <option value="ADMIN">ADMIN - Quản lý</option>
                    </select>
                    {selectedUser.vaiTro === 'ADMIN' && (
                      <small className="text-danger mt-2 d-block">Không thể thay đổi quyền của tài khoản ADMIN!</small>
                    )}
                  </div>
                </div>
                <div className="modal-footer border-0 pt-0">
                  <button type="button" className="btn btn-outline-dark px-4" onClick={() => setSelectedUser(null)}>Hủy</button>
                  <button 
                    type="submit" 
                    className="btn btn-honda px-4"
                    disabled={selectedUser.vaiTro === 'ADMIN'}
                  >
                    LƯU THAY ĐỔI
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
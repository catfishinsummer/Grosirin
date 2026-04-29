import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    password: '',
    role: 'user',
    telepon: '',
    alamat: '',
    provinsi: '',
    kota: ''
  });

  const fetchUsers = async () => {
    try {
      const res = await api.get('/admin/users');
      setUsers(res.users || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchProvinces = async () => {
    try {
      const res = await api.get('/regions/provinces');
      setProvinces(res.provinces || []);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchCities = async (provName) => {
    if (!provName) return setCities([]);
    try {
      const res = await api.get(`/regions/cities/${provName}`);
      setCities(res.cities || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchProvinces();
  }, []);

  const handleShowModal = async (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        nama: user.nama,
        email: user.email,
        password: '', // Empty password for editing
        role: user.role,
        telepon: user.telepon || '',
        alamat: user.alamat || '',
        provinsi: user.provinsi || '',
        kota: user.kota || ''
      });
      if (user.provinsi) fetchCities(user.provinsi);
    } else {
      setEditingUser(null);
      setFormData({
        nama: '',
        email: '',
        password: '',
        role: 'user',
        telepon: '',
        alamat: '',
        provinsi: '',
        kota: ''
      });
      setCities([]);
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = { ...formData };
      if (editingUser && !data.password) delete data.password;
      
      if (editingUser) {
        await api.put(`/admin/users/${editingUser.id}`, data);
      } else {
        await api.post('/admin/users', data);
      }
      setShowModal(false);
      fetchUsers();
    } catch (err) {
      alert(err.message || 'Gagal menyimpan user');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus user ini?')) return;
    try {
      await api.delete(`/admin/users/${id}`);
      fetchUsers();
    } catch (err) {
      alert(err.message || 'Gagal menghapus user');
    }
  };

  return (
    <AdminLayout>
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0"><i className="bi bi-people me-2"></i>Kelola User</h4>
          <button className="btn btn-primary shadow-sm" onClick={() => handleShowModal()}>
            <i className="bi bi-person-plus me-2"></i>Tambah User
          </button>
        </div>

        <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light text-muted small text-uppercase">
                <tr>
                  <th className="px-4">ID</th>
                  <th>Nama</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Lokasi</th>
                  <th>Terdaftar</th>
                  <th className="text-end px-4">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="7" className="text-center py-5"><div className="spinner-border text-primary"></div></td></tr>
                ) : users.length > 0 ? (
                  users.map(u => (
                    <tr key={u.id}>
                      <td className="px-4 text-muted small">{u.id}</td>
                      <td className="fw-bold">{u.nama}</td>
                      <td>{u.email}</td>
                      <td>
                        <span className={`badge rounded-pill px-3 ${
                          u.role === 'admin' ? 'bg-danger-subtle text-danger' : 
                          u.role === 'kurir' ? 'bg-success-subtle text-success' :
                          'bg-primary-subtle text-primary'
                        }`}>
                          {u.role}
                        </span>
                      </td>
                      <td className="small text-muted">{u.kota ? `${u.kota}, ${u.provinsi}` : '-'}</td>
                      <td className="small text-muted">{new Date(u.createdAt).toLocaleDateString('id-ID')}</td>
                      <td className="text-end px-4">
                        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleShowModal(u)}>
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(u.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="7" className="text-center py-4 text-muted">Belum ada user</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-lg modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg">
                <form onSubmit={handleSubmit}>
                  <div className="modal-header bg-primary text-white border-0">
                    <h5 className="modal-title fw-bold">
                      {editingUser ? 'Edit User' : 'Tambah User Baru'}
                    </h5>
                    <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                  </div>
                  <div className="modal-body p-4">
                    <div className="row g-3">
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-muted">Nama Lengkap</label>
                        <input type="text" className="form-control" value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value})} required />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-muted">Email</label>
                        <input type="email" className="form-control" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-muted">Password {editingUser && <small className="text-muted">(kosongkan jika tidak diubah)</small>}</label>
                        <input type="password" className="form-control" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} required={!editingUser} />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-muted">Role</label>
                        <select className="form-select" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})}>
                          <option value="user">User</option>
                          <option value="kurir">Kurir</option>
                          <option value="admin">Admin</option>
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-muted">Telepon</label>
                        <input type="text" className="form-control" value={formData.telepon} onChange={e => setFormData({...formData, telepon: e.target.value})} />
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-semibold small text-muted">Alamat</label>
                        <textarea className="form-control" rows="2" value={formData.alamat} onChange={e => setFormData({...formData, alamat: e.target.value})}></textarea>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-muted">Provinsi</label>
                        <select 
                          className="form-select" 
                          value={formData.provinsi} 
                          onChange={e => {
                            setFormData(prev => ({ ...prev, provinsi: e.target.value, kota: '' }));
                            fetchCities(e.target.value);
                          }}
                        >
                          <option value="">Pilih Provinsi</option>
                          {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                        </select>
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-muted">Kota</label>
                        <select 
                          className="form-select" 
                          value={formData.kota} 
                          onChange={e => setFormData({...formData, kota: e.target.value})}
                          disabled={!formData.provinsi}
                        >
                          <option value="">Pilih Kota</option>
                          {cities.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                    </div>
                  </div>
                  <div className="modal-footer border-0 p-4 pt-0">
                    <button type="button" className="btn btn-light" onClick={() => setShowModal(false)}>Batal</button>
                    <button type="submit" className="btn btn-primary px-4">Simpan Perubahan</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminUsers;

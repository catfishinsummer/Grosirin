import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({
    nama_kategori: '',
    deskripsi: '',
    icon: 'bi-box'
  });

  const fetchCategories = async () => {
    try {
      const res = await api.get('/categories');
      setCategories(res.categories || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleShowModal = (category = null) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        nama_kategori: category.nama_kategori,
        deskripsi: category.deskripsi || '',
        icon: category.icon || 'bi-box'
      });
    } else {
      setEditingCategory(null);
      setFormData({
        nama_kategori: '',
        deskripsi: '',
        icon: 'bi-box'
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCategory) {
        await api.put(`/categories/${editingCategory.id}`, formData);
      } else {
        await api.post('/categories', formData);
      }
      setShowModal(false);
      fetchCategories();
    } catch (err) {
      alert(err.message || 'Gagal menyimpan kategori');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus kategori ini?')) return;
    try {
      await api.delete(`/categories/${id}`);
      fetchCategories();
    } catch (err) {
      alert(err.message || 'Gagal menghapus kategori');
    }
  };

  return (
    <AdminLayout>
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0"><i className="bi bi-tags me-2"></i>Kelola Kategori</h4>
          <button className="btn btn-primary shadow-sm" onClick={() => handleShowModal()}>
            <i className="bi bi-plus-lg me-2"></i>Tambah Kategori
          </button>
        </div>

        <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light text-muted small text-uppercase">
                <tr>
                  <th className="px-4">ID</th>
                  <th>Nama Kategori</th>
                  <th>Deskripsi</th>
                  <th>Jumlah Produk</th>
                  <th className="text-end px-4">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="5" className="text-center py-5"><div className="spinner-border text-primary"></div></td></tr>
                ) : categories.length > 0 ? (
                  categories.map(c => (
                    <tr key={c.id}>
                      <td className="px-4 text-muted small">{c.id}</td>
                      <td>
                        <div className="d-flex align-items-center">
                          <div className="bg-primary-subtle text-primary p-2 rounded-2 me-3">
                            <i className={`bi ${c.icon || 'bi-box'}`}></i>
                          </div>
                          <span className="fw-bold">{c.nama_kategori}</span>
                        </div>
                      </td>
                      <td className="text-muted small">{c.deskripsi || '-'}</td>
                      <td><span className="badge bg-light text-dark border">{c.jumlah_produk || 0} Produk</span></td>
                      <td className="text-end px-4">
                        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleShowModal(c)}>
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(c.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5" className="text-center py-4 text-muted">Belum ada kategori</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal */}
        {showModal && (
          <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg">
                <form onSubmit={handleSubmit}>
                  <div className="modal-header bg-primary text-white border-0">
                    <h5 className="modal-title fw-bold">
                      {editingCategory ? 'Edit Kategori' : 'Tambah Kategori Baru'}
                    </h5>
                    <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                  </div>
                  <div className="modal-body p-4">
                    <div className="mb-3">
                      <label className="form-label fw-semibold small text-muted">Nama Kategori</label>
                      <input 
                        type="text" 
                        className="form-control" 
                        value={formData.nama_kategori} 
                        onChange={e => setFormData({...formData, nama_kategori: e.target.value})} 
                        required 
                      />
                    </div>
                    <div className="mb-3">
                      <label className="form-label fw-semibold small text-muted">Deskripsi</label>
                      <textarea 
                        className="form-control" 
                        rows="3" 
                        value={formData.deskripsi} 
                        onChange={e => setFormData({...formData, deskripsi: e.target.value})}
                      ></textarea>
                    </div>
                    <div className="mb-0">
                      <label className="form-label fw-semibold small text-muted">Icon (Bootstrap Icons class)</label>
                      <div className="input-group">
                        <span className="input-group-text bg-white"><i className={`bi ${formData.icon}`}></i></span>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={formData.icon} 
                          onChange={e => setFormData({...formData, icon: e.target.value})} 
                          placeholder="bi-box, bi-tag, bi-heart..." 
                        />
                      </div>
                      <div className="form-text small">Gunakan class icon dari Bootstrap Icons.</div>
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

export default AdminCategories;

import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    nama_produk: '',
    categoryId: '',
    deskripsi: '',
    harga: '',
    stok: '',
    satuan: 'pcs',
    min_order: 1,
    gambar: ''
  });

  const [imageFile, setImageFile] = useState(null);

  const fetchData = async () => {
    try {
      const [prodRes, catRes] = await Promise.all([
        api.get('/products?limit=100'),
        api.get('/categories')
      ]);
      setProducts(prodRes.products || []);
      setCategories(catRes.categories || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleShowModal = (product = null) => {
    setImageFile(null);
    if (product) {
      setEditingProduct(product);
      setFormData({
        nama_produk: product.nama_produk,
        categoryId: product.categoryId,
        deskripsi: product.deskripsi || '',
        harga: product.harga,
        stok: product.stok,
        satuan: product.satuan,
        min_order: product.min_order,
        gambar: product.gambar || ''
      });
    } else {
      setEditingProduct(null);
      setFormData({
        nama_produk: '',
        categoryId: categories[0]?.id || '',
        deskripsi: '',
        harga: '',
        stok: '',
        satuan: 'pcs',
        min_order: 1,
        gambar: ''
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (key !== 'gambar') data.append(key, formData[key]);
      });
      
      if (imageFile) {
        data.append('gambar', imageFile);
      } else {
        data.append('gambar', formData.gambar);
      }

      const config = {
        headers: { 'Content-Type': 'multipart/form-data' }
      };

      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, data, config);
      } else {
        await api.post('/products', data, config);
      }
      setShowModal(false);
      fetchData();
    } catch (err) {
      alert(err.message || 'Gagal menyimpan produk');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Yakin ingin menghapus produk ini?')) return;
    try {
      await api.delete(`/products/${id}`);
      fetchData();
    } catch (err) {
      alert(err.message || 'Gagal menghapus produk');
    }
  };

  const formatRupiah = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  return (
    <AdminLayout>
      <div className="container-fluid">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="fw-bold mb-0"><i className="bi bi-box-seam me-2"></i>Kelola Produk</h4>
          <button className="btn btn-primary shadow-sm" onClick={() => handleShowModal()}>
            <i className="bi bi-plus-lg me-2"></i>Tambah Produk
          </button>
        </div>

        <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light text-muted small text-uppercase">
                <tr>
                  <th className="px-4">ID</th>
                  <th>Produk</th>
                  <th>Kategori</th>
                  <th>Harga</th>
                  <th>Stok</th>
                  <th>Satuan</th>
                  <th className="text-end px-4">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="7" className="text-center py-5"><div className="spinner-border text-primary"></div></td></tr>
                ) : products.length > 0 ? (
                  products.map(p => (
                    <tr key={p.id}>
                      <td className="px-4 text-muted small">{p.id}</td>
                      <td>
                        <div className="fw-bold">{p.nama_produk}</div>
                        <div className="text-muted small truncate-text" style={{maxWidth: '200px'}}>{p.deskripsi}</div>
                      </td>
                      <td><span className="badge bg-light text-dark">{p.category?.nama_kategori || '-'}</span></td>
                      <td className="fw-bold text-primary">{formatRupiah(p.harga)}</td>
                      <td><span className={p.stok < 10 ? 'text-danger fw-bold' : ''}>{p.stok}</span></td>
                      <td>{p.satuan}</td>
                      <td className="text-end px-4">
                        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleShowModal(p)}>
                          <i className="bi bi-pencil"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="7" className="text-center py-4 text-muted">Belum ada produk</td></tr>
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
                      {editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}
                    </h5>
                    <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
                  </div>
                  <div className="modal-body p-4">
                    <div className="row g-3">
                      <div className="col-md-8">
                        <label className="form-label fw-semibold small text-muted">Nama Produk</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={formData.nama_produk} 
                          onChange={e => setFormData({...formData, nama_produk: e.target.value})} 
                          required 
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label fw-semibold small text-muted">Kategori</label>
                        <select 
                          className="form-select" 
                          value={formData.categoryId} 
                          onChange={e => setFormData({...formData, categoryId: e.target.value})} 
                          required
                        >
                          <option value="">Pilih Kategori</option>
                          {categories.map(c => <option key={c.id} value={c.id}>{c.nama_kategori}</option>)}
                        </select>
                      </div>
                      <div className="col-12">
                        <label className="form-label fw-semibold small text-muted">Deskripsi</label>
                        <textarea 
                          className="form-control" 
                          rows="3" 
                          value={formData.deskripsi} 
                          onChange={e => setFormData({...formData, deskripsi: e.target.value})}
                        ></textarea>
                      </div>
                      <div className="col-md-4">
                        <label className="form-label fw-semibold small text-muted">Harga (Rp)</label>
                        <input 
                          type="number" 
                          className="form-control" 
                          value={formData.harga} 
                          onChange={e => setFormData({...formData, harga: e.target.value})} 
                          required 
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label fw-semibold small text-muted">Stok</label>
                        <input 
                          type="number" 
                          className="form-control" 
                          value={formData.stok} 
                          onChange={e => setFormData({...formData, stok: e.target.value})} 
                          required 
                        />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label fw-semibold small text-muted">Satuan</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          value={formData.satuan} 
                          onChange={e => setFormData({...formData, satuan: e.target.value})} 
                          placeholder="pcs, dus, kg..." 
                          required 
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-muted">Min. Order</label>
                        <input 
                          type="number" 
                          className="form-control" 
                          value={formData.min_order} 
                          onChange={e => setFormData({...formData, min_order: e.target.value})} 
                          min="1" 
                          required 
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold small text-muted">Gambar Produk</label>
                        <input 
                          type="file" 
                          className="form-control" 
                          onChange={e => setImageFile(e.target.files[0])} 
                          accept="image/*"
                        />
                        {formData.gambar && !imageFile && (
                          <div className="mt-2 small text-muted">
                            Current: <a href={`${api.defaults.baseURL.replace('/api', '')}${formData.gambar}`} target="_blank" rel="noreferrer">View Image</a>
                          </div>
                        )}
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

export default AdminProducts;

import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/admin/orders');
      setOrders(res.orders || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleUpdateStatus = async (id, status) => {
    try {
      await api.put(`/admin/orders/${id}/status`, { status_pesanan: status });
      fetchOrders();
    } catch (err) {
      alert(err.message || 'Gagal update status');
    }
  };

  const openDeleteModal = (id) => {
    setOrderToDelete(id);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    if (!orderToDelete) return;
    setDeleting(true);
    try {
      await api.delete(`/admin/orders/${orderToDelete}`);
      setShowDeleteModal(false);
      fetchOrders();
    } catch (err) {
      alert(err.message || 'Gagal menghapus pesanan');
    } finally {
      setDeleting(false);
    }
  };

  const formatRupiah = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  return (
    <AdminLayout>
      <div className="container-fluid">
        <h4 className="fw-bold mb-4"><i className="bi bi-clipboard-data me-2"></i>Semua Pesanan</h4>

        <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light text-muted small text-uppercase">
                <tr>
                  <th className="px-4">No</th>
                  <th>Customer</th>
                  <th>Tanggal</th>
                  <th>Item</th>
                  <th>Total</th>
                  <th>Status Bayar</th>
                  <th>Status Pesanan</th>
                  <th className="text-end px-4">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan="8" className="text-center py-5"><div className="spinner-border text-primary"></div></td></tr>
                ) : orders.length > 0 ? (
                  orders.map(o => (
                    <tr key={o.id}>
                      <td className="px-4 fw-bold">#{o.id}</td>
                      <td>
                        <div className="fw-bold">{o.user?.nama || '-'}</div>
                        <div className="text-muted small">{o.user?.email}</div>
                      </td>
                      <td className="small text-muted">{new Date(o.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                      <td>
                        <span className="badge bg-light text-dark border">{o.items?.length || 0} Item</span>
                      </td>
                      <td className="fw-bold text-primary">{formatRupiah(o.total_harga)}</td>
                      <td>
                        <span className={`badge ${
                          o.status_pembayaran === 'success' ? 'bg-success-subtle text-success' : 
                          o.status_pembayaran === 'pending' ? 'bg-warning-subtle text-warning' : 
                          'bg-danger-subtle text-danger'
                        } rounded-pill px-3`}>
                          {o.status_pembayaran}
                        </span>
                      </td>
                      <td>
                        <select 
                          className={`form-select form-select-sm fw-semibold ${
                            o.status_pesanan === 'selesai' ? 'text-success' : 
                            o.status_pesanan === 'dibatalkan' ? 'text-danger' : 
                            'text-primary'
                          }`}
                          value={o.status_pesanan}
                          onChange={(e) => handleUpdateStatus(o.id, e.target.value)}
                        >
                          <option value="menunggu">Menunggu</option>
                          <option value="diproses">Diproses</option>
                          <option value="dikirim">Dikirim</option>
                          <option value="selesai">Selesai</option>
                          <option value="dibatalkan">Dibatalkan</option>
                        </select>
                      </td>
                      <td className="text-end px-4">
                        <button className="btn btn-sm btn-outline-danger" onClick={() => openDeleteModal(o.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="8" className="text-center py-4 text-muted">Belum ada pesanan</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Custom Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal-overlay d-flex align-items-center justify-content-center" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050, backdropFilter: 'blur(5px)' }}>
          <div className="bg-white rounded-5 p-4 shadow-lg text-center animate-bounce-in" style={{ maxWidth: '400px', width: '90%' }}>
            <div className="bg-danger-subtle text-danger rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
              <i className="bi bi-trash3" style={{ fontSize: '3rem' }}></i>
            </div>
            <h4 className="fw-bold mb-2">Hapus Pesanan?</h4>
            <p className="text-muted mb-4 small">Apakah Anda yakin ingin menghapus pesanan <strong>#{orderToDelete}</strong>? Stok akan dikembalikan otomatis ke inventaris.</p>
            <div className="d-flex gap-2">
              <button className="btn btn-light rounded-4 flex-fill py-2 fw-bold" onClick={() => setShowDeleteModal(false)} disabled={deleting}>
                Batal
              </button>
              <button className="btn btn-danger rounded-4 flex-fill py-2 fw-bold" onClick={confirmDelete} disabled={deleting}>
                {deleting ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-trash me-2"></i>}
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .animate-bounce-in {
          animation: bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }
        @keyframes bounceIn {
          0% { transform: scale(0.3); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </AdminLayout>
  );
};

export default AdminOrders;

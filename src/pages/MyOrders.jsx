import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import api from '../api';

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await api.get('/orders');
        setOrders(res.orders || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  const formatRupiah = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  return (
    <DashboardLayout>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold mb-0">Pesanan Saya</h4>
        <span className="badge bg-primary-light text-primary rounded-pill px-3 py-2 border border-primary border-opacity-10">{orders.length} Total</span>
      </div>

      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0">
          <thead className="small text-muted text-uppercase">
            <tr>
              <th>ID</th>
              <th>Tanggal</th>
              <th>Produk</th>
              <th>Total</th>
              <th>Status Bayar</th>
              <th>Status Pesanan</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan="6" className="text-center py-5"><div className="spinner-border text-primary"></div></td></tr>
            ) : orders.length > 0 ? (
              orders.map(o => (
                <tr key={o.id}>
                  <td className="fw-bold text-primary">#{o.id}</td>
                  <td className="small text-muted">{new Date(o.createdAt).toLocaleDateString('id-ID')}</td>
                  <td>
                    <div className="small text-muted">{o.items?.length || 0} Item</div>
                  </td>
                  <td className="fw-bold">{formatRupiah(o.total_harga)}</td>
                  <td>
                    <span className={`badge rounded-pill px-3 ${
                      o.status_pembayaran === 'success' ? 'bg-success-subtle text-success' : 
                      o.status_pembayaran === 'pending' ? 'bg-warning-subtle text-warning' : 
                      'bg-danger-subtle text-danger'
                    }`}>
                      {o.status_pembayaran}
                    </span>
                  </td>
                  <td>
                    <span className={`badge rounded-pill px-3 ${
                      o.status_pesanan === 'selesai' ? 'bg-info-subtle text-info' : 
                      o.status_pesanan === 'dibatalkan' ? 'bg-secondary-subtle text-secondary' : 
                      'bg-primary-subtle text-primary'
                    }`}>
                      {o.status_pesanan}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr><td colSpan="6" className="text-center py-5 text-muted">Belum ada pesanan</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </DashboardLayout>
  );
};

export default MyOrders;

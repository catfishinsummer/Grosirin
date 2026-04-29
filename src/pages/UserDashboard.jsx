import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const UserDashboard = () => {
  const { user, isAdmin, isKurir } = useAuth();
  const [stats, setStats] = useState({ totalOrders: 0, pendingOrders: 0, totalSpent: 0 });
  const [recentOrders, setRecentOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAdmin || isKurir) {
      setLoading(false);
      return;
    }
    const fetchDashboardData = async () => {
      try {
        const res = await api.get('/orders');
        const orders = res.orders || [];
        setRecentOrders(orders.slice(0, 5));
        
        const totalSpent = orders.reduce((acc, curr) => acc + parseFloat(curr.total_harga), 0);
        const pending = orders.filter(o => o.status_pembayaran === 'pending').length;
        
        setStats({
          totalOrders: orders.length,
          pendingOrders: pending,
          totalSpent: totalSpent
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, [isAdmin, isKurir]);

  const formatRupiah = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  return (
    <DashboardLayout>
      <div className="mb-4">
        <h4 className="fw-bold mb-1">Selamat Datang, {user?.nama}! 👋</h4>
        <p className="text-muted small">
          {isAdmin ? 'Anda masuk sebagai Administrator. Kelola sistem melalui panel admin.' : 
           isKurir ? 'Anda masuk sebagai Kurir. Kelola pengiriman melalui panel kurir.' : 
           'Kelola pesanan dan profil Anda dengan mudah di sini.'}
        </p>
      </div>

      {(!isAdmin && !isKurir) && (
        <>
          <div className="row g-3 mb-4">
            <div className="col-md-4">
              <div className="p-3 bg-primary-light rounded-4 border border-primary border-opacity-10">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                    <i className="bi bi-cart-check fs-4"></i>
                  </div>
                  <div>
                    <div className="h4 fw-bold mb-0 text-primary">{stats.totalOrders}</div>
                    <div className="small text-muted fw-semibold">Total Pesanan</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3 bg-warning-subtle rounded-4 border border-warning border-opacity-10">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                    <i className="bi bi-clock-history fs-4"></i>
                  </div>
                  <div>
                    <div className="h4 fw-bold mb-0 text-warning">{stats.pendingOrders}</div>
                    <div className="small text-muted fw-semibold">Menunggu Bayar</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-3 bg-success-subtle rounded-4 border border-success border-opacity-10">
                <div className="d-flex align-items-center gap-3">
                  <div className="bg-success text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                    <i className="bi bi-wallet2 fs-4"></i>
                  </div>
                  <div>
                    <div className="h4 fw-bold mb-0 text-success">{formatRupiah(stats.totalSpent)}</div>
                    <div className="small text-muted fw-semibold">Total Belanja</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="card border-0 bg-light rounded-4 p-4 overflow-hidden">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="fw-bold mb-0">Pesanan Terakhir</h5>
              <Link to="/my-orders" className="btn btn-link btn-sm text-primary text-decoration-none fw-bold">Lihat Semua</Link>
            </div>
            
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="small text-muted text-uppercase">
                  <tr>
                    <th>No. Pesanan</th>
                    <th>Tanggal</th>
                    <th>Total</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {loading ? (
                    <tr><td colSpan="4" className="text-center py-4"><div className="spinner-border spinner-border-sm text-primary"></div></td></tr>
                  ) : recentOrders.length > 0 ? (
                    recentOrders.map(o => (
                      <tr key={o.id}>
                        <td className="fw-bold text-primary">#{o.id}</td>
                        <td className="small text-muted">{new Date(o.createdAt).toLocaleDateString('id-ID')}</td>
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
                      </tr>
                    ))
                  ) : (
                    <tr><td colSpan="4" className="text-center py-4 text-muted small">Belum ada pesanan</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {(isAdmin || isKurir) && (
        <div className="text-center py-5">
          <div className="mb-4">
            <i className={`bi ${isAdmin ? 'bi-shield-lock' : 'bi-truck'} text-primary`} style={{ fontSize: '4rem' }}></i>
          </div>
          <h5 className="fw-bold">Akses Terbatas</h5>
          <p className="text-muted">Halaman ini dikhususkan untuk pelanggan. Sebagai {isAdmin ? 'Admin' : 'Kurir'}, silakan gunakan panel khusus Anda.</p>
          <Link to={isAdmin ? "/admin" : "/kurir"} className="btn btn-primary rounded-pill px-4 fw-bold shadow-sm">
            Buka Panel {isAdmin ? 'Admin' : 'Kurir'}
          </Link>
        </div>
      )}
    </DashboardLayout>
  );
};

export default UserDashboard;

import { useState, useEffect } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get('/admin/reports/dashboard');
        setData(res.dashboard);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const formatRupiah = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  if (loading) return <AdminLayout><div className="text-center py-5"><div className="spinner-border text-primary"></div></div></AdminLayout>;

  return (
    <AdminLayout>
      <div className="container-fluid">
        <h4 className="fw-bold mb-4"><i className="bi bi-speedometer2 me-2"></i>Dashboard Admin</h4>
        
        <div className="row g-3 mb-4">
          <div className="col-md-3">
            <div className="stat-card bg-1 text-white p-4 rounded-3 shadow-sm h-100">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="h4 fw-bold mb-1">{formatRupiah(data?.totalRevenue || 0)}</div>
                  <div className="small opacity-75">Total Pendapatan</div>
                </div>
                <i className="bi bi-currency-dollar fs-1 opacity-25"></i>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="stat-card bg-2 text-white p-4 rounded-3 shadow-sm h-100">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="h4 fw-bold mb-1">{data?.totalOrders || 0}</div>
                  <div className="small opacity-75">Total Pesanan</div>
                </div>
                <i className="bi bi-cart-check fs-1 opacity-25"></i>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="stat-card bg-3 text-white p-4 rounded-3 shadow-sm h-100">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="h4 fw-bold mb-1">{data?.totalProducts || 0}</div>
                  <div className="small opacity-75">Total Produk</div>
                </div>
                <i className="bi bi-box-seam fs-1 opacity-25"></i>
              </div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="stat-card bg-4 text-white p-4 rounded-3 shadow-sm h-100">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <div className="h4 fw-bold mb-1">{data?.pendingOrders || 0}</div>
                  <div className="small opacity-75">Pesanan Pending</div>
                </div>
                <i className="bi bi-clock fs-1 opacity-25"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
          <div className="card-header bg-white py-3">
            <h5 className="fw-bold mb-0">Pesanan Terbaru</h5>
          </div>
          <div className="table-responsive">
            <table className="table table-hover align-middle mb-0">
              <thead className="table-light text-muted small text-uppercase">
                <tr>
                  <th className="px-4">ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Tanggal</th>
                </tr>
              </thead>
              <tbody>
                {data?.recentOrders?.map(o => (
                  <tr key={o.id}>
                    <td className="px-4 fw-bold text-primary">#{o.id}</td>
                    <td>{o.user?.nama || '-'}</td>
                    <td className="fw-bold">{formatRupiah(o.total_harga)}</td>
                    <td>
                      <span className={`badge ${
                        o.status_pembayaran === 'success' ? 'bg-success-subtle text-success' : 
                        o.status_pembayaran === 'pending' ? 'bg-warning-subtle text-warning' : 
                        'bg-danger-subtle text-danger'
                      } rounded-pill px-3`}>
                        {o.status_pembayaran}
                      </span>
                    </td>
                    <td className="text-muted small">{new Date(o.createdAt).toLocaleDateString('id-ID')}</td>
                  </tr>
                ))}
                {(!data?.recentOrders || data.recentOrders.length === 0) && (
                  <tr><td colSpan="5" className="text-center py-4 text-muted">Belum ada pesanan terbaru</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;

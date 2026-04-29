import { useState, useEffect, useCallback } from 'react';
import AdminLayout from '../../components/AdminLayout';
import api from '../../api';

const AdminReports = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [startDate, setStartDate] = useState(
    new Date(new Date().setDate(new Date().getDate() - 30)).toISOString().split('T')[0]
  );
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  const fetchReport = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(`/admin/reports/revenue?start_date=${startDate}&end_date=${endDate}`);
      setReport(res.report);
    } catch (err) {
      alert(err.message || 'Gagal memuat laporan');
    } finally {
      setLoading(false);
    }
  }, [startDate, endDate]);

  useEffect(() => {
    fetchReport();
  }, [fetchReport]);

  const formatRupiah = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  // Handle stored procedure result format
  const summary = Array.isArray(report) ? report[0] : (report?.summary || report);
  const daily = Array.isArray(report) ? (report[1] || []) : (report?.daily || []);

  const totalRevenue = summary?.total_pendapatan || summary?.total_revenue || 0;
  const totalOrders = summary?.jumlah_transaksi || summary?.total_transaksi || 0;

  return (
    <AdminLayout>
      <div className="container-fluid">
        <h4 className="fw-bold mb-4"><i className="bi bi-graph-up me-2"></i>Laporan Penjualan</h4>

        <div className="card border-0 shadow-sm rounded-3 p-4 mb-4">
          <div className="row g-3 align-items-end">
            <div className="col-md-4">
              <label className="form-label fw-semibold small text-muted">Dari Tanggal</label>
              <input
                type="date"
                className="form-control"
                value={startDate}
                onChange={e => setStartDate(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <label className="form-label fw-semibold small text-muted">Sampai Tanggal</label>
              <input
                type="date"
                className="form-control"
                value={endDate}
                onChange={e => setEndDate(e.target.value)}
              />
            </div>
            <div className="col-md-4">
              <button
                className="btn btn-primary w-100 shadow-sm"
                onClick={fetchReport}
                disabled={loading}
              >
                {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-funnel me-2"></i>}
                Tampilkan Laporan
              </button>
            </div>
          </div>
        </div>

        {report && (
          <>
            <div className="row g-3 mb-4">
              <div className="col-md-6">
                <div className="stat-card bg-primary text-white p-4 rounded-3 shadow-sm">
                  <div className="small opacity-75 mb-1">Total Pendapatan</div>
                  <div className="h2 fw-bold mb-0">{formatRupiah(totalRevenue)}</div>
                </div>
              </div>
              <div className="col-md-6">
                <div className="stat-card bg-success text-white p-4 rounded-3 shadow-sm">
                  <div className="small opacity-75 mb-1">Total Transaksi</div>
                  <div className="h2 fw-bold mb-0">{totalOrders} Pesanan</div>
                </div>
              </div>
            </div>

            <div className="card border-0 shadow-sm rounded-3 overflow-hidden">
              <div className="card-header bg-white py-3">
                <h5 className="fw-bold mb-0">Rincian Harian</h5>
              </div>
              <div className="table-responsive">
                <table className="table table-hover align-middle mb-0">
                  <thead className="table-light text-muted small text-uppercase">
                    <tr>
                      <th className="px-4">Tanggal</th>
                      <th>Jumlah Pesanan</th>
                      <th className="text-end px-4">Pendapatan</th>
                    </tr>
                  </thead>
                  <tbody>
                    {daily.length > 0 ? (
                      daily.map((d, i) => (
                        <tr key={i}>
                          <td className="px-4 text-muted">{d.tanggal}</td>
                          <td>{d.jumlah_pesanan} Transaksi</td>
                          <td className="text-end px-4 fw-bold text-primary">{formatRupiah(d.pendapatan_harian)}</td>
                        </tr>
                      ))
                    ) : (
                      <tr><td colSpan="3" className="text-center py-4 text-muted">Tidak ada data untuk periode ini</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>


          </>
        )}
      </div>
    </AdminLayout>
  );
};

export default AdminReports;

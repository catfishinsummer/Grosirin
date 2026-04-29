import { useState, useEffect } from 'react';
import api from '../../api';
import DashboardLayout from '../../components/DashboardLayout';

const KurirDashboard = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Modal states
  const [showConfirm, setShowConfirm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const response = await api.get('/kurir/orders');
      if (response.success) {
        setOrders(response.orders);
      }
    } catch (err) {
      setError(err.message || 'Gagal mengambil data pesanan');
    } finally {
      setLoading(false);
    }
  };

  const openConfirm = (id) => {
    setSelectedOrderId(id);
    setShowConfirm(true);
  };

  const handleAcc = async () => {
    if (!selectedOrderId) return;
    
    try {
      setProcessing(true);
      const response = await api.put(`/kurir/orders/${selectedOrderId}/acc`);
      if (response.success) {
        setShowConfirm(false);
        setShowSuccess(true);
        fetchOrders();
        // Auto hide success after 3 seconds
        setTimeout(() => setShowSuccess(false), 3000);
      }
    } catch (err) {
      alert(err.message || 'Gagal menyelesaikan pesanan');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="position-relative">
        <div className="mb-4">
          <h4 className="fw-bold mb-1">Kurir Dashboard</h4>
          <div className="d-flex align-items-center gap-2">
            <span className="badge bg-primary px-2 py-1 rounded-pill small" style={{ fontSize: '0.7rem' }}>Status: Menunggu Antaran / Dikirim</span>
            <p className="text-muted mb-0 small">Kelola pesanan yang sedang Anda antar.</p>
          </div>
        </div>

        {error && (
          <div className="alert alert-danger border-0 shadow-sm rounded-4 d-flex align-items-center gap-3">
            <i className="bi bi-exclamation-octagon fs-4"></i>
            <div className="small">{error}</div>
          </div>
        )}
        
        {loading ? (
          <div className="text-center py-5">
            <div className="spinner-grow text-primary" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-5 bg-light rounded-4 border border-dashed">
            <i className="bi bi-truck text-muted mb-3" style={{ fontSize: '3rem' }}></i>
            <h5 className="text-muted fw-bold">Semua pengiriman selesai!</h5>
            <p className="text-muted small">Tidak ada pesanan yang perlu dikirim saat ini.</p>
          </div>
        ) : (
          <div className="row g-3">
            {orders.map((order) => (
              <div key={order.id} className="col-md-12">
                <div className="card border-0 shadow-sm hover-translate-y" style={{ borderRadius: '16px', transition: 'all 0.3s ease' }}>
                  <div className="card-body p-3">
                    <div className="row align-items-center">
                      <div className="col-auto">
                        <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '48px', height: '48px' }}>
                          <i className="bi bi-box-seam fs-4"></i>
                        </div>
                      </div>
                      <div className="col">
                        <div className="d-flex justify-content-between">
                          <h6 className="fw-bold mb-0 text-primary">#{order.id}</h6>
                          <span className="text-muted small">
                            {new Date(order.createdAt).toLocaleDateString('id-ID')}
                          </span>
                        </div>
                        <div className="fw-bold text-dark mt-1">{order.nama_penerima}</div>
                        <div className="text-muted small d-flex align-items-center gap-2 mt-1">
                          <i className="bi bi-geo-alt text-danger"></i>
                          <span className="text-truncate" style={{ maxWidth: '200px' }}>{order.alamat_pengiriman}, {order.kota}</span>
                        </div>
                      </div>
                      <div className="col-auto border-start ps-3">
                        <div className="small text-muted mb-0">Total Tagihan</div>
                        <div className="fw-bold text-dark">
                          Rp {parseFloat(order.total_harga).toLocaleString('id-ID')}
                        </div>
                      </div>
                      <div className="col-auto ps-3">
                        <button 
                          onClick={() => openConfirm(order.id)} 
                          className="btn btn-primary px-3 py-2 rounded-pill fw-bold shadow-sm d-flex align-items-center gap-2"
                        >
                          <i className="bi bi-check2-circle"></i>
                          ACC
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Custom Confirmation Modal */}
        {showConfirm && (
          <div className="modal-overlay d-flex align-items-center justify-content-center" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050, backdropFilter: 'blur(5px)' }}>
            <div className="bg-white rounded-5 p-4 shadow-lg text-center animate-bounce-in" style={{ maxWidth: '400px', width: '90%' }}>
              <div className="bg-warning-subtle text-warning rounded-circle d-inline-flex align-items-center justify-content-center mb-4" style={{ width: '80px', height: '80px' }}>
                <i className="bi bi-question-circle" style={{ fontSize: '3rem' }}></i>
              </div>
              <h4 className="fw-bold mb-2">Konfirmasi Sampai</h4>
              <p className="text-muted mb-4 small">Apakah Anda yakin pesanan <strong>#{selectedOrderId}</strong> telah sampai ke tangan pelanggan?</p>
              <div className="d-flex gap-2">
                <button className="btn btn-light rounded-4 flex-fill py-2 fw-bold" onClick={() => setShowConfirm(false)} disabled={processing}>
                  Batal
                </button>
                <button className="btn btn-primary rounded-4 flex-fill py-2 fw-bold" onClick={handleAcc} disabled={processing}>
                  {processing ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-check2-circle me-2"></i>}
                  Ya, Sampai
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Success Notification */}
        {showSuccess && (
          <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ zIndex: 2000, backgroundColor: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(10px)' }}>
            <div className="text-center animate-success-pop">
              <div className="success-checkmark mb-4">
                <div className="check-icon">
                  <span className="icon-line line-tip"></span>
                  <span className="icon-line line-long"></span>
                  <div className="icon-circle"></div>
                  <div className="icon-fix"></div>
                </div>
              </div>
              <h2 className="fw-bold text-dark mb-2">Berhasil!</h2>
              <p className="text-muted">Pesanan berhasil diselesaikan!</p>
              <button className="btn btn-primary mt-4 px-5 py-2 rounded-pill fw-bold shadow" onClick={() => setShowSuccess(false)}>
                Lanjutkan
              </button>
            </div>
          </div>
        )}

        <style>{`
          .hover-translate-y:hover {
            transform: translateY(-5px);
          }
          .animate-bounce-in {
            animation: bounceIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
          }
          @keyframes bounceIn {
            0% { transform: scale(0.3); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }
          .animate-success-pop {
            animation: popUp 0.4s ease-out;
          }
          @keyframes popUp {
            0% { transform: scale(0.8); opacity: 0; }
            100% { transform: scale(1); opacity: 1; }
          }

          /* Success Checkmark Animation */
          .success-checkmark {
            width: 80px;
            height: 115px;
            margin: 0 auto;
          }
          .check-icon {
            width: 80px;
            height: 80px;
            position: relative;
            border-radius: 50%;
            box-sizing: content-box;
            border: 4px solid #4CAF50;
          }
          .icon-line {
            height: 5px;
            background-color: #4CAF50;
            display: block;
            border-radius: 2px;
            position: absolute;
            z-index: 10;
          }
          .line-tip {
            top: 46px;
            left: 14px;
            width: 25px;
            transform: rotate(45deg);
            animation: icon-line-tip 0.75s;
          }
          .line-long {
            top: 38px;
            right: 8px;
            width: 47px;
            transform: rotate(-45deg);
            animation: icon-line-long 0.75s;
          }
          @keyframes icon-line-tip {
            0% { width: 0; left: 1px; top: 19px; }
            100% { width: 25px; left: 14px; top: 46px; }
          }
          @keyframes icon-line-long {
            0% { width: 0; right: 46px; top: 54px; }
            100% { width: 47px; right: 8px; top: 38px; }
          }
        `}</style>
      </div>
    </DashboardLayout>
  );
};

export default KurirDashboard;

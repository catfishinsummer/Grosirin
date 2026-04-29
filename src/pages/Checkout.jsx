import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Checkout = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nama_penerima: '',
    telepon_penerima: '',
    alamat_pengiriman: '',
    provinsi: '',
    kota: '',
    catatan: '',
    metode_pembayaran: 'transfer_bank'
  });

  const [vaNumber, setVaNumber] = useState(null);

  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [redirecting, setRedirecting] = useState(false);

  useEffect(() => {
    if (user) {
      setForm(prev => ({
        ...prev,
        nama_penerima: user.nama || '',
        telepon_penerima: user.telepon || '',
        alamat_pengiriman: user.alamat || '',
        provinsi: user.provinsi || '',
        kota: user.kota || ''
      }));
    }
  }, [user]);

  useEffect(() => {
    if (cart.length === 0) navigate('/products');
  }, [cart.length, navigate]);

  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const data = await api.get('/regions/provinces');
        setProvinces(data.provinces || []);
      } catch (err) { console.error(err); }
    };
    fetchProvinces();
  }, []);

  useEffect(() => {
    if (!form.provinsi) {
      setCities([]);
      return;
    }
    const fetchCities = async () => {
      try {
        const data = await api.get(`/regions/cities/${form.provinsi}`);
        setCities(data.cities || []);
      } catch (err) { console.error(err); }
    };
    fetchCities();
  }, [form.provinsi]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const orderData = {
        ...form,
        items: cart.map(item => ({ productId: item.id, jumlah: item.quantity })),
        total_harga: totalPrice
      };
      const res = await api.post('/orders', orderData);

      clearCart();

      if (form.metode_pembayaran === 'midtrans_bni_va') {
        const payRes = await api.post(`/orders/${res.order.id}/pay-bni`);
        if (payRes.payment_info && payRes.payment_info.redirect_url) {
          setRedirecting(true);
          setTimeout(() => {
            window.location.href = payRes.payment_info.redirect_url;
          }, 2000);
        } else {
          alert('Pesanan dibuat, tetapi gagal memuat halaman pembayaran.');
          navigate('/my-orders');
        }
      } else {
        alert('Pesanan berhasil dibuat!');
        navigate('/my-orders');
      }

    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const formatRupiah = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  return (
    <div className="container py-5">
      <h3 className="fw-bold mb-4">Checkout Pesanan</h3>
      <form onSubmit={handleSubmit}>
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm p-4 rounded-4">
              <h5 className="fw-bold mb-4">Informasi Pengiriman</h5>
              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Nama Penerima *</label>
                  <input
                    type="text" className="form-control"
                    value={form.nama_penerima}
                    onChange={e => setForm({ ...form, nama_penerima: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Telepon Penerima *</label>
                  <input
                    type="text" className="form-control"
                    value={form.telepon_penerima}
                    onChange={e => setForm({ ...form, telepon_penerima: e.target.value })}
                    required
                  />
                </div>
                <div className="col-12">
                  <label className="form-label small fw-bold">Alamat Lengkap *</label>
                  <textarea
                    className="form-control" rows="3"
                    value={form.alamat_pengiriman}
                    onChange={e => setForm({ ...form, alamat_pengiriman: e.target.value })}
                    required
                  ></textarea>
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Provinsi *</label>
                  <select
                    className="form-select"
                    value={form.provinsi}
                    onChange={e => setForm({ ...form, provinsi: e.target.value, kota: '' })}
                    required
                  >
                    <option value="">Pilih Provinsi</option>
                    {provinces.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-bold">Kota *</label>
                  <select
                    className="form-select"
                    value={form.kota}
                    onChange={e => setForm({ ...form, kota: e.target.value })}
                    required
                    disabled={!form.provinsi}
                  >
                    <option value="">Pilih Kota</option>
                    {cities.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="col-12">
                  <label className="form-label small fw-bold">Catatan Pesanan</label>
                  <textarea
                    className="form-control" rows="2"
                    value={form.catatan}
                    onChange={e => setForm({ ...form, catatan: e.target.value })}
                  ></textarea>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card border-0 shadow-sm p-4 rounded-4 sticky-top" style={{ top: '80px' }}>
              <h5 className="fw-bold mb-4">Total Pembayaran</h5>
              <div className="d-flex justify-content-between mb-4">
                <span className="text-muted">Total Tagihan</span>
                <span className="h4 fw-bold text-primary mb-0">{formatRupiah(totalPrice)}</span>
              </div>
              <div className="mb-4">
                <label className="form-label small fw-bold">Metode Pembayaran</label>
                <div className="form-check p-3 border rounded-3 mb-2 bg-light cursor-pointer" onClick={() => setForm({ ...form, metode_pembayaran: 'transfer_bank' })}>
                  <input className="form-check-input" type="radio" name="payment" id="payBank" checked={form.metode_pembayaran === 'transfer_bank'} readOnly />
                  <label className="form-check-label d-flex align-items-center cursor-pointer" htmlFor="payBank">
                    <i className="bi bi-bank me-2"></i> Transfer Bank Manual
                  </label>
                </div>
                <div className="form-check p-3 border rounded-3 mb-2 bg-light cursor-pointer" onClick={() => setForm({...form, metode_pembayaran: 'midtrans_bni_va'})}>
                  <input className="form-check-input" type="radio" name="payment" id="payBniVa" checked={form.metode_pembayaran === 'midtrans_bni_va'} readOnly />
                  <label className="form-check-label d-flex align-items-center cursor-pointer" htmlFor="payBniVa">
                    <i className="bi bi-credit-card-2-front me-2"></i> Pembayaran Online (Midtrans)
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                className="btn btn-primary w-100 py-3 rounded-pill fw-bold"
                disabled={loading}
              >
                {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-check-all me-2"></i>}
                Buat Pesanan & Bayar
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Custom Redirect Modal */}
      {redirecting && (
        <div className="modal-overlay d-flex align-items-center justify-content-center" style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(255,255,255,0.85)', zIndex: 1050, backdropFilter: 'blur(10px)' }}>
          <div className="text-center animate-redirect-pop">
            <div className="mb-4 position-relative d-inline-block">
              <div className="spinner-border text-primary shadow-sm" style={{ width: '5rem', height: '5rem', borderWidth: '0.3em' }} role="status"></div>
              <i className="bi bi-shield-lock-fill text-primary position-absolute top-50 start-50 translate-middle fs-2"></i>
            </div>
            <h3 className="fw-bold text-dark mb-2">Mengarahkan ke Midtrans</h3>
            <p className="text-muted fw-medium mb-0">Harap tunggu, Anda sedang dibawa ke halaman pembayaran aman...</p>
          </div>
        </div>
      )}

      <style>{`
        .animate-redirect-pop {
          animation: redirectPop 0.5s ease-out forwards;
        }
        @keyframes redirectPop {
          0% { transform: scale(0.9) translateY(20px); opacity: 0; }
          100% { transform: scale(1) translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default Checkout;

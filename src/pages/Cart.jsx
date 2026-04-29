import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const formatRupiah = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  if (cart.length === 0) {
    return (
      <div className="container py-5 text-center">
        <i className="bi bi-cart-x display-1 text-muted opacity-25"></i>
        <h4 className="fw-bold mt-4">Keranjang Kosong</h4>
        <p className="text-muted">Yuk belanja grosir sekarang dan penuhi stok warungmu!</p>
        <Link to="/products" className="btn btn-primary px-5 rounded-pill fw-bold">Mulai Belanja</Link>
      </div>
    );
  }

  return (
    <div className="container py-5">
      <h3 className="fw-bold mb-4">Keranjang Belanja</h3>
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden">
            <div className="table-responsive">
              <table className="table align-middle mb-0">
                <thead className="table-light small text-uppercase">
                  <tr>
                    <th className="px-4">Produk</th>
                    <th>Harga</th>
                    <th>Jumlah</th>
                    <th>Subtotal</th>
                    <th className="px-4"></th>
                  </tr>
                </thead>
                <tbody>
                  {cart.map(item => (
                    <tr key={item.id}>
                      <td className="px-4">
                        <div className="d-flex align-items-center py-2">
                          <img 
                            src={item.gambar || 'https://via.placeholder.com/60x60'} 
                            className="rounded-3 me-3" 
                            style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                            alt={item.nama_produk}
                          />
                          <div>
                            <div className="fw-bold text-dark">{item.nama_produk}</div>
                            <div className="text-muted small">{item.satuan}</div>
                          </div>
                        </div>
                      </td>
                      <td className="text-muted">{formatRupiah(item.harga)}</td>
                      <td>
                        <div className="input-group input-group-sm" style={{ width: '100px' }}>
                          <button 
                            className="btn btn-outline-secondary border-0 bg-light" 
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            <i className="bi bi-dash"></i>
                          </button>
                          <input 
                            type="text" 
                            className="form-control border-0 bg-light text-center fw-bold" 
                            value={item.quantity} 
                            readOnly 
                          />
                          <button 
                            className="btn btn-outline-secondary border-0 bg-light" 
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            <i className="bi bi-plus"></i>
                          </button>
                        </div>
                      </td>
                      <td className="fw-bold text-primary">{formatRupiah(item.harga * item.quantity)}</td>
                      <td className="px-4 text-end">
                        <button className="btn btn-sm btn-outline-danger border-0" onClick={() => removeFromCart(item.id)}>
                          <i className="bi bi-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card border-0 shadow-sm rounded-4 p-4 sticky-top" style={{ top: '80px' }}>
            <h5 className="fw-bold mb-4">Ringkasan Belanja</h5>
            <div className="d-flex justify-content-between mb-2">
              <span className="text-muted">Total Barang</span>
              <span className="fw-bold">{totalItems} Item</span>
            </div>
            <div className="d-flex justify-content-between mb-4">
              <span className="text-muted">Total Harga</span>
              <span className="h5 fw-bold text-primary mb-0">{formatRupiah(totalPrice)}</span>
            </div>
            <hr className="mb-4" />
            <button 
              className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-sm"
              onClick={() => navigate(user ? '/checkout' : '/login')}
            >
              Lanjut ke Pembayaran <i className="bi bi-arrow-right ms-2"></i>
            </button>
            <Link to="/products" className="btn btn-link w-100 text-muted small text-decoration-none mt-2">
              <i className="bi bi-arrow-left me-2"></i>Kembali Belanja
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

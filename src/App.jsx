import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Products from './pages/Products';
import Login from './pages/Login';
import Register from './pages/Register';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import AdminDashboard from './pages/admin/Dashboard';
import AdminProducts from './pages/admin/Products';
import AdminCategories from './pages/admin/Categories';
import AdminOrders from './pages/admin/Orders';
import AdminUsers from './pages/admin/Users';
import AdminReports from './pages/admin/Reports';
import UserDashboard from './pages/UserDashboard';
import MyOrders from './pages/MyOrders';
import Profile from './pages/Profile';
import KurirDashboard from './pages/kurir/Dashboard';
import TentangKami from './pages/TentangKami';
import CaraBelanja from './pages/CaraBelanja';
import SyaratKetentuan from './pages/SyaratKetentuan';
import KebijakanPrivasi from './pages/KebijakanPrivasi';
import Chat from './pages/Chat';
import AdminChat from './pages/admin/Chat';
import { useAuth } from './context/AuthContext';

const PrivateRoute = ({ children, adminOnly = false, kurirOnly = false, userOnly = false }) => {
  const { user, isAdmin, isKurir } = useAuth();
  if (!user) return <Navigate to="/login" />;
  if (adminOnly && !isAdmin) return <Navigate to="/dashboard" />;
  if (kurirOnly && !isKurir) return <Navigate to="/dashboard" />;
  if (userOnly && (isAdmin || isKurir)) return <Navigate to="/dashboard" />;
  return children;
};

function App() {
  const { isAdmin, isKurir } = useAuth();
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <main className="min-vh-100">
          <Routes>
            <Route path="/" element={
              <PrivateRoute userOnly>
                <Home />
              </PrivateRoute>
            } />
            <Route path="/products" element={
              <PrivateRoute userOnly>
                <Products />
              </PrivateRoute>
            } />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cart" element={
              <PrivateRoute userOnly>
                <Cart />
              </PrivateRoute>
            } />
            <Route path="/checkout" element={
              <PrivateRoute userOnly>
                <Checkout />
              </PrivateRoute>
            } />
            <Route path="/dashboard" element={
              <PrivateRoute>
                <UserDashboard />
              </PrivateRoute>
            } />
            <Route path="/my-orders" element={
              <PrivateRoute userOnly>
                <MyOrders />
              </PrivateRoute>
            } />
            <Route path="/profile" element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            } />
            <Route path="/chat" element={
              <PrivateRoute userOnly>
                <Chat />
              </PrivateRoute>
            } />
            
            {/* Admin Routes */}
            <Route path="/admin" element={
              <PrivateRoute adminOnly>
                <AdminDashboard />
              </PrivateRoute>
            } />
            <Route path="/admin/products" element={
              <PrivateRoute adminOnly>
                <AdminProducts />
              </PrivateRoute>
            } />
            <Route path="/admin/categories" element={
              <PrivateRoute adminOnly>
                <AdminCategories />
              </PrivateRoute>
            } />
            <Route path="/admin/orders" element={
              <PrivateRoute adminOnly>
                <AdminOrders />
              </PrivateRoute>
            } />
            <Route path="/admin/users" element={
              <PrivateRoute adminOnly>
                <AdminUsers />
              </PrivateRoute>
            } />
            <Route path="/admin/reports" element={
              <PrivateRoute adminOnly>
                <AdminReports />
              </PrivateRoute>
            } />
            <Route path="/admin/chat" element={
              <PrivateRoute adminOnly>
                <AdminChat />
              </PrivateRoute>
            } />
            
            {/* Kurir Routes */}
            <Route path="/kurir" element={
              <PrivateRoute kurirOnly>
                <KurirDashboard />
              </PrivateRoute>
            } />

            {/* Info Pages - public */}
            <Route path="/tentang-kami" element={<TentangKami />} />
            <Route path="/cara-belanja" element={<CaraBelanja />} />
            <Route path="/syarat-ketentuan" element={<SyaratKetentuan />} />
            <Route path="/kebijakan-privasi" element={<KebijakanPrivasi />} />
          </Routes>
        </main>
        <footer className="text-white pt-5 pb-4 mt-5" style={{ background: 'var(--dark)' }}>
          <div className="container">
            <div className="row g-4">
              <div className="col-lg-4 col-md-6">
                <div className="d-flex align-items-center mb-3">
                  <i className="bi bi-shop me-2 fs-3" style={{ color: 'var(--accent)' }}></i>
                  <h4 className="fw-bold mb-0">Grosirin</h4>
                </div>
                <p className="small" style={{ color: 'var(--gray-400)' }}>
                  Solusi belanja grosir terbaik untuk warung Anda. Kualitas terjamin, harga bersaing, dan pengiriman cepat langsung ke depan pintu Anda.
                </p>
                <div className="d-flex gap-2 mt-4">
                  <a href="https://www.instagram.com/catfishinautumn" target="_blank" rel="noopener noreferrer" className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px', background: 'var(--primary)' }}>
                    <i className="bi bi-instagram"></i>
                  </a>
                  <a href="https://www.linkedin.com/in/nurul-musthofa-ab8307381" target="_blank" rel="noopener noreferrer" className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px', background: 'var(--primary)' }}>
                    <i className="bi bi-linkedin"></i>
                  </a>
                  <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="btn btn-sm rounded-circle d-flex align-items-center justify-content-center" style={{ width: '36px', height: '36px', background: 'var(--primary)' }}>
                    <i className="bi bi-whatsapp"></i>
                  </a>
                </div>
              </div>
              {!isAdmin && !isKurir && (
                <div className="col-lg-2 col-md-6">
                  <h6 className="fw-bold mb-3" style={{ color: 'var(--accent)' }}>Belanja</h6>
                  <ul className="list-unstyled small">
                    <li className="mb-2"><Link to="/products" className="text-decoration-none" style={{ color: 'var(--gray-400)' }}>Semua Produk</Link></li>
                    <li className="mb-2"><Link to="/products?category=Sembako" className="text-decoration-none" style={{ color: 'var(--gray-400)' }}>Sembako</Link></li>
                    <li className="mb-2"><Link to="/products?category=Minuman" className="text-decoration-none" style={{ color: 'var(--gray-400)' }}>Minuman</Link></li>
                    <li className="mb-2"><Link to="/products?category=Makanan+Ringan" className="text-decoration-none" style={{ color: 'var(--gray-400)' }}>Snack</Link></li>
                  </ul>
                </div>
              )}
              <div className="col-lg-2 col-md-6">
                <h6 className="fw-bold mb-3" style={{ color: 'var(--accent)' }}>Bantuan</h6>
                <ul className="list-unstyled small">
                  <li className="mb-2"><Link to="/tentang-kami" className="text-decoration-none" style={{ color: 'var(--gray-400)' }}>Tentang Kami</Link></li>
                  <li className="mb-2"><Link to="/cara-belanja" className="text-decoration-none" style={{ color: 'var(--gray-400)' }}>Cara Belanja</Link></li>
                  <li className="mb-2"><Link to="/syarat-ketentuan" className="text-decoration-none" style={{ color: 'var(--gray-400)' }}>Syarat &amp; Ketentuan</Link></li>
                  <li className="mb-2"><Link to="/kebijakan-privasi" className="text-decoration-none" style={{ color: 'var(--gray-400)' }}>Kebijakan Privasi</Link></li>
                </ul>
              </div>
              <div className="col-lg-4 col-md-6">
                <h6 className="fw-bold mb-3" style={{ color: 'var(--accent)' }}>Hubungi Kami</h6>
                <div className="small">
                  <div className="d-flex align-items-center mb-2">
                    <i className="bi bi-geo-alt me-2" style={{ color: 'var(--accent)' }}></i>
                    <span style={{ color: 'var(--gray-400)' }}>Jalan Puri Aneka Jaya, Depok, Jawa Barat</span>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <i className="bi bi-telephone me-2" style={{ color: 'var(--accent)' }}></i>
                    <span style={{ color: 'var(--gray-400)' }}>+62 812-3456-7890</span>
                  </div>
                  <div className="d-flex align-items-center mb-2">
                    <i className="bi bi-envelope me-2" style={{ color: 'var(--accent)' }}></i>
                    <span style={{ color: 'var(--gray-400)' }}>tnurulmus8@gmail.com</span>
                  </div>
                </div>
              </div>
            </div>
            <hr className="my-4" style={{ borderColor: 'var(--gray-600)' }} />
            <div className="text-center small" style={{ color: 'var(--gray-500)' }}>
              <p className="mb-0">&copy; 2026 Grosirin. Sertifikasi LSP Junior Web Developer - BNSP</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;

import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import api from '../api';

const Navbar = () => {
  const { user, logout, isAdmin, isKurir } = useAuth();
  const { totalItems } = useCart();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-gradient-primary sticky-top shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to={isAdmin ? "/admin" : isKurir ? "/kurir" : "/"}>
          <i className="bi bi-shop me-2 fs-4"></i>
          <span>Grosirin</span>
        </Link>
        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto gap-1">
            {!isAdmin && !isKurir && (
              <li className="nav-item"><Link className="nav-link text-white fw-medium" to="/"><i className="bi bi-house me-1"></i>Beranda</Link></li>
            )}
            {!isAdmin && !isKurir && (
              <li className="nav-item"><Link className="nav-link text-white fw-medium" to="/products"><i className="bi bi-box-seam me-1"></i>Produk</Link></li>
            )}
            {user && (
              <>
                <li className="nav-item"><Link className="nav-link text-white fw-medium" to="/dashboard"><i className="bi bi-grid-1x2 me-1"></i>Dashboard</Link></li>
                {!isAdmin && !isKurir && (
                  <li className="nav-item"><Link className="nav-link text-white fw-medium" to="/my-orders"><i className="bi bi-receipt me-1"></i>Pesanan Saya</Link></li>
                )}
              </>
            )}
          </ul>
          
          <div className="d-flex align-items-center gap-2">
            {!user ? (
              <div className="d-flex gap-2">
                <Link className="btn btn-link text-white text-decoration-none px-3" to="/login">Masuk</Link>
                <Link className="btn bg-white text-primary fw-bold px-4 rounded-pill shadow-sm" to="/register">Daftar</Link>
              </div>
            ) : (
              <div className="d-flex align-items-center gap-3">
                {!isAdmin && !isKurir && (
                  <Link to="/cart" className="btn btn-primary-light position-relative rounded-circle d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                    <i className="bi bi-cart3 text-primary"></i>
                    {totalItems > 0 && (
                      <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger border border-white">
                        {totalItems}
                      </span>
                    )}
                  </Link>
                )}
                <div className="dropdown">
                  <button className="btn bg-white rounded-pill px-3 py-2 d-flex align-items-center gap-2 shadow-sm border-0" data-bs-toggle="dropdown">
                    {user?.foto ? (
                      <img 
                        src={`${api.defaults.baseURL.replace('/api', '')}${user.foto}`} 
                        className="rounded-circle" 
                        style={{ width: '28px', height: '28px', objectFit: 'cover' }}
                        alt="Profile"
                      />
                    ) : (
                      <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '28px', height: '28px', fontSize: '0.8rem' }}>
                        <i className="bi bi-person"></i>
                      </div>
                    )}
                    <span className="fw-semibold small text-dark d-none d-md-inline">{user.nama}</span>
                    <i className="bi bi-chevron-down small text-muted"></i>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0 mt-2 p-2 rounded-3">
                    <li><Link className="dropdown-item rounded-2 py-2" to="/dashboard"><i className="bi bi-grid-1x2 me-2"></i>Dashboard</Link></li>
                    <li><Link className="dropdown-item rounded-2 py-2" to="/profile"><i className="bi bi-person me-2"></i>Profil</Link></li>
                    {!isAdmin && !isKurir && (
                      <li><Link className="dropdown-item rounded-2 py-2" to="/my-orders"><i className="bi bi-receipt me-2"></i>Pesanan Saya</Link></li>
                    )}
                    {isAdmin && (
                      <>
                        <li><hr className="dropdown-divider opacity-50" /></li>
                        <li className="px-2 py-1 small text-muted fw-bold text-uppercase" style={{ fontSize: '0.65rem' }}>Admin Panel</li>
                        <li><Link className="dropdown-item rounded-2 py-2 text-primary" to="/admin"><i className="bi bi-speedometer2 me-2"></i>Admin Panel</Link></li>
                      </>
                    )}
                    {isKurir && (
                      <>
                        <li><hr className="dropdown-divider opacity-50" /></li>
                        <li className="px-2 py-1 small text-muted fw-bold text-uppercase" style={{ fontSize: '0.65rem' }}>Kurir Panel</li>
                        <li><Link className="dropdown-item rounded-2 py-2 text-primary" to="/kurir"><i className="bi bi-truck me-2"></i>Kurir Panel</Link></li>
                      </>
                    )}
                    <li><hr className="dropdown-divider opacity-50" /></li>
                    <li><button className="dropdown-item rounded-2 py-2 text-danger" onClick={logout}><i className="bi bi-box-arrow-right me-2"></i>Keluar</button></li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

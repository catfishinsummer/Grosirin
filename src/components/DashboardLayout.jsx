import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const DashboardLayout = ({ children }) => {
  const { user, logout, isAdmin, isKurir } = useAuth();
  const initials = (user?.nama || 'U').split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
  const fotoUrl = user?.foto 
    ? `${api.defaults.baseURL.replace('/api', '')}${user.foto}` 
    : null;

  const baseMenu = [
    { to: '/dashboard', icon: 'bi-grid-1x2', label: 'Dashboard', end: true },
  ];

  const userMenu = [
    { to: '/products', icon: 'bi-shop', label: 'Belanja Produk' },
    { to: '/my-orders', icon: 'bi-receipt', label: 'Pesanan Saya' },
    { to: '/chat', icon: 'bi-chat-dots', label: 'Chat Admin' },
  ];

  const adminMenu = [
    { to: '/admin', icon: 'bi-speedometer2', label: 'Admin Panel' },
  ];

  const kurirMenu = [
    { to: '/kurir', icon: 'bi-truck', label: 'Kurir Panel' },
  ];

  const profileMenu = [
    { to: '/profile', icon: 'bi-person-gear', label: 'Pengaturan Profil' },
  ];

  const menu = [
    ...baseMenu,
    ...(isAdmin ? adminMenu : isKurir ? kurirMenu : userMenu),
    ...profileMenu,
  ];

  return (
    <div className="container py-4">
      <div className="row g-4">
        {/* Sidebar */}
        <div className="col-lg-3">
          <div className="card border-0 shadow-sm rounded-4 overflow-hidden sticky-top" style={{ top: '100px', zIndex: 10 }}>
            <div className="p-4 bg-primary text-white text-center">
              {fotoUrl ? (
                <img 
                  src={fotoUrl} 
                  className="rounded-circle mb-3 shadow border border-3 border-white" 
                  style={{ width: '64px', height: '64px', objectFit: 'cover' }}
                  alt="Profile"
                />
              ) : (
                <div className="bg-white text-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3 shadow" style={{ width: '64px', height: '64px', fontSize: '1.5rem', fontWeight: 'bold' }}>
                  {initials}
                </div>
              )}
              <h6 className="fw-bold mb-1">{user?.nama}</h6>
              <p className="small mb-0 opacity-75">{user?.email}</p>
            </div>
            <div className="list-group list-group-flush p-2">
              {menu.map(m => (
                <NavLink 
                  key={m.to} 
                  to={m.to} 
                  end={m.end}
                  className={({ isActive }) => `list-group-item list-group-item-action border-0 rounded-3 mb-1 d-flex align-items-center gap-3 py-3 ${isActive ? 'active bg-primary text-white shadow-sm' : 'text-muted'}`}
                >
                  <i className={`bi ${m.icon} fs-5`}></i>
                  <span className="fw-semibold">{m.label}</span>
                </NavLink>
              ))}
              <button 
                onClick={logout}
                className="list-group-item list-group-item-action border-0 rounded-3 mt-3 d-flex align-items-center gap-3 py-3 text-danger"
              >
                <i className="bi bi-box-arrow-right fs-5"></i>
                <span className="fw-semibold">Keluar</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="col-lg-9">
          <div className="card border-0 shadow-sm rounded-4 p-4 min-vh-50">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;

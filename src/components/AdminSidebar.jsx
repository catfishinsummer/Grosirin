import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';

const AdminSidebar = () => {
  const { user, logout } = useAuth();
  const initials = (user?.nama || 'A').split(' ').map(w => w[0]).join('').substring(0, 2).toUpperCase();
  const fotoUrl = user?.foto 
    ? `${api.defaults.baseURL.replace('/api', '')}${user.foto}` 
    : null;

  const menu = [
    { to: '/admin', icon: 'bi-speedometer2', label: 'Dashboard', end: true },
    { to: '/admin/products', icon: 'bi-box-seam', label: 'Kelola Produk' },
    { to: '/admin/categories', icon: 'bi-tags', label: 'Kelola Kategori' },
    { to: '/admin/orders', icon: 'bi-clipboard-data', label: 'Pesanan' },
    { to: '/admin/users', icon: 'bi-people', label: 'Kelola User' },
    { to: '/admin/chat', icon: 'bi-chat-dots', label: 'Chat Pelanggan' },
    { to: '/admin/reports', icon: 'bi-graph-up', label: 'Laporan' }
  ];

  return (
    <aside className="admin-sidebar shadow-sm">
      <div className="sidebar-header">
        <h6 className="text-uppercase fw-bold text-muted small mb-0">Menu Admin</h6>
      </div>
      <nav className="sidebar-nav">
        <ul className="nav-list">
          {menu.map(m => (
            <li key={m.to} className="nav-item">
              <NavLink 
                to={m.to} 
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                end={m.end}
              >
                <i className={`bi ${m.icon}`}></i>
                <span>{m.label}</span>
              </NavLink>
            </li>
          ))}
          <li className="nav-item mt-4">
            <button className="nav-link text-danger border-0 bg-transparent w-100 text-start" onClick={logout}>
              <i className="bi bi-power"></i>
              <span>Keluar</span>
            </button>
          </li>
        </ul>
      </nav>
      <div className="sidebar-footer">
        <div className="sidebar-profile">
          {fotoUrl ? (
            <img 
              src={fotoUrl} 
              className="rounded-circle shadow-sm" 
              style={{ width: '40px', height: '40px', objectFit: 'cover' }}
              alt="Avatar"
            />
          ) : (
            <div className="profile-avatar">{initials}</div>
          )}
          <div className="profile-info">
            <div className="profile-name">{user?.nama || 'Admin'}</div>
            <div className="profile-role">{user?.role || 'admin'}</div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;

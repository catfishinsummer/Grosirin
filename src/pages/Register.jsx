import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [form, setForm] = useState({
    nama: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) return setError('Password tidak cocok');
    
    setError('');
    setSuccessMsg('');
    setLoading(true);
    try {
      await api.post('/register', {
        nama: form.nama,
        email: form.email,
        password: form.password
      });
      setSuccessMsg('Registrasi berhasil! Mengalihkan ke halaman masuk...');
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    setError('');
    setLoading(true);
    try {
      const data = await api.post('/google-login', { credential: credentialResponse.credential });
      login(data.user, data.token);
      navigate(data.user.role === 'admin' ? '/admin' : '/');
    } catch (err) {
      setError(err.message || 'Gagal daftar dengan Google');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError('Google Daftar gagal. Silakan coba lagi.');
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-lg border-0 p-4">
            <div className="text-center mb-4">
              <i className="bi bi-person-plus display-4 text-primary"></i>
              <h2 className="fw-bold mt-2">Daftar Akun Warung</h2>
              <p className="text-muted small">Gabung dengan komunitas Grosirin</p>
            </div>
            
            {error && <div className="alert alert-danger small"><i className="bi bi-exclamation-triangle me-2"></i>{error}</div>}
            {successMsg && <div className="alert alert-success small fw-bold"><i className="bi bi-check-circle-fill me-2"></i>{successMsg}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold small">Nama Lengkap</label>
                <input 
                  type="text" className="form-control bg-light border-0" required
                  value={form.nama} onChange={e => setForm({...form, nama: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold small">Email</label>
                <input 
                  type="email" className="form-control bg-light border-0" required
                  value={form.email} onChange={e => setForm({...form, email: e.target.value})}
                />
              </div>
              <div className="mb-3">
                <label className="form-label fw-semibold small">Password</label>
                <input 
                  type="password" className="form-control bg-light border-0" required
                  value={form.password} onChange={e => setForm({...form, password: e.target.value})}
                />
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold small">Konfirmasi Password</label>
                <input 
                  type="password" className="form-control bg-light border-0" required
                  value={form.confirmPassword} onChange={e => setForm({...form, confirmPassword: e.target.value})}
                />
              </div>
              <button 
                type="submit" className="btn btn-primary w-100 py-2 fw-bold shadow-sm"
                disabled={loading}
              >
                {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-person-check me-2"></i>}
                Daftar Sekarang
              </button>
            </form>

            <div className="d-flex align-items-center my-4">
              <div className="flex-grow-1 border-bottom"></div>
              <span className="px-3 text-muted small">atau daftar dengan</span>
              <div className="flex-grow-1 border-bottom"></div>
            </div>

            <div className="d-flex justify-content-center">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                useOneTap
              />
            </div>

            
            <div className="text-center mt-4">
              <p className="small text-muted mb-0">Sudah punya akun? <Link to="/login" className="fw-bold text-primary text-decoration-none">Masuk di sini</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;

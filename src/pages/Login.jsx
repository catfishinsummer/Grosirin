import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { GoogleLogin } from '@react-oauth/google';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = await api.post('/login', { email, password });
      login(data.user, data.token);
      navigate(data.user.role === 'admin' ? '/admin' : '/');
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
      setError(err.message || 'Gagal login dengan Google');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError('Google Login gagal. Silakan coba lagi.');
  };


  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow-lg border-0 p-4">
            <div className="text-center mb-4">
              <i className="bi bi-person-circle display-4 text-primary"></i>
              <h2 className="fw-bold mt-2">Masuk ke Grosirin</h2>
              <p className="text-muted small">Kelola warung Anda dengan mudah</p>
            </div>
            
            {error && <div className="alert alert-danger small"><i className="bi bi-exclamation-triangle me-2"></i>{error}</div>}

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label fw-semibold small">Email</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><i className="bi bi-envelope text-muted"></i></span>
                  <input 
                    type="email" 
                    className="form-control bg-light border-0" 
                    placeholder="email@contoh.com" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required 
                  />
                </div>
              </div>
              <div className="mb-4">
                <label className="form-label fw-semibold small">Password</label>
                <div className="input-group">
                  <span className="input-group-text bg-light border-0"><i className="bi bi-lock text-muted"></i></span>
                  <input 
                    type="password" 
                    className="form-control bg-light border-0" 
                    placeholder="Minimal 6 karakter" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required 
                  />
                </div>
              </div>
              <button 
                type="submit" 
                className="btn btn-primary w-100 py-2 fw-bold shadow-sm" 
                disabled={loading}
              >
                {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-box-arrow-in-right me-2"></i>}
                Masuk Sekarang
              </button>
            </form>

            <div className="d-flex align-items-center my-4">
              <div className="flex-grow-1 border-bottom"></div>
              <span className="px-3 text-muted small">atau masuk dengan</span>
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
              <p className="small text-muted mb-0">Belum punya akun? <Link to="/register" className="fw-bold text-primary text-decoration-none">Daftar Warung</Link></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

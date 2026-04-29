import { useState, useEffect } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import api from '../api';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [formData, setFormData] = useState({
    nama: user?.nama || '',
    email: user?.email || '',
    telepon: user?.telepon || '',
    alamat: user?.alamat || '',
    provinsi: user?.provinsi || '',
    kota: user?.kota || ''
  });
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchProvinces = async () => {
      try {
        const res = await api.get('/regions/provinces');
        setProvinces(res.provinces || []);
      } catch (err) { console.error(err); }
    };
    fetchProvinces();
  }, []);

  useEffect(() => {
    if (!user?.provinsi) return;
    const fetchCities = async () => {
      try {
        const res = await api.get(`/regions/cities/${user.provinsi}`);
        setCities(res.cities || []);
      } catch (err) { console.error(err); }
    };
    fetchCities();
  }, [user?.provinsi]);

  const [imageFile, setImageFile] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccessMsg('');
    setErrorMsg('');
    try {
      const data = new FormData();
      Object.keys(formData).forEach(key => {
        if (formData[key] !== undefined) data.append(key, formData[key]);
      });
      
      if (imageFile) {
        data.append('foto', imageFile);
      }

      const config = {
        headers: { 'Content-Type': 'multipart/form-data' }
      };

      const res = await api.put('/profile', data, config);
      updateUser(res.user);
      setSuccessMsg('Profil berhasil diperbarui!');
    } catch (err) {
      setErrorMsg(err.message || 'Gagal memperbarui profil');
    } finally {
      setLoading(false);
    }
  };

  const fotoUrl = imageFile
    ? URL.createObjectURL(imageFile)
    : user?.foto 
      ? `${api.defaults.baseURL.replace('/api', '')}${user.foto}` 
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.nama || 'U')}&background=random`;

  return (
    <DashboardLayout>
      <div className="d-flex align-items-center gap-4 mb-4">
        <div className="position-relative">
          <img 
            src={fotoUrl} 
            className="rounded-circle shadow-sm border border-4 border-white" 
            style={{ width: '100px', height: '100px', objectFit: 'cover' }}
            alt="Profile"
          />
          <label className="position-absolute bottom-0 end-0 bg-primary text-white rounded-circle p-2 shadow-sm cursor-pointer" style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <i className="bi bi-camera-fill small"></i>
            <input type="file" className="d-none" onChange={e => setImageFile(e.target.files[0])} accept="image/*" />
          </label>
        </div>
        <div>
          <h4 className="fw-bold mb-1">Pengaturan Profil</h4>
          <p className="text-muted small mb-0">Klik ikon kamera untuk mengubah foto profil Anda.</p>
          {imageFile && <div className="badge bg-info mt-2">File terpilih: {imageFile.name}</div>}
        </div>
      </div>
      
      {successMsg && <div className="alert alert-success small fw-bold mb-4"><i className="bi bi-check-circle-fill me-2"></i>{successMsg}</div>}
      {errorMsg && <div className="alert alert-danger small fw-bold mb-4"><i className="bi bi-exclamation-triangle-fill me-2"></i>{errorMsg}</div>}

      <form onSubmit={handleSubmit}>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label small fw-bold text-muted">Nama Lengkap</label>
            <input 
              type="text" className="form-control" 
              value={formData.nama} onChange={e => setFormData({...formData, nama: e.target.value})} 
              required 
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-bold text-muted">Email</label>
            <input 
              type="email" className="form-control" 
              value={formData.email} disabled 
            />
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-bold text-muted">Nomor Telepon</label>
            <input 
              type="text" className="form-control" 
              value={formData.telepon} onChange={e => setFormData({...formData, telepon: e.target.value})} 
            />
          </div>
          <div className="col-12">
            <label className="form-label small fw-bold text-muted">Alamat Lengkap</label>
            <textarea 
              className="form-control" rows="2" 
              value={formData.alamat} onChange={e => setFormData({...formData, alamat: e.target.value})}
            ></textarea>
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-bold text-muted">Provinsi</label>
            <select 
              className="form-select" 
              value={formData.provinsi} 
              onChange={e => {
                setFormData(prev => ({ ...prev, provinsi: e.target.value, kota: '' }));
                const fetchCities = async () => {
                  try {
                    const res = await api.get(`/regions/cities/${e.target.value}`);
                    setCities(res.cities || []);
                  } catch (err) { console.error(err); }
                };
                if (e.target.value) fetchCities();
              }}
            >
              <option value="">Pilih Provinsi</option>
              {provinces.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>
          <div className="col-md-6">
            <label className="form-label small fw-bold text-muted">Kota</label>
            <select 
              className="form-select" 
              value={formData.kota} 
              onChange={e => setFormData({...formData, kota: e.target.value})}
              disabled={!formData.provinsi}
            >
              <option value="">Pilih Kota</option>
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="col-12 mt-4">
            <button type="submit" className="btn btn-primary px-5 rounded-pill shadow-sm fw-bold" disabled={loading}>
              {loading ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-check-circle me-2"></i>}
              Simpan Perubahan
            </button>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
};

export default Profile;

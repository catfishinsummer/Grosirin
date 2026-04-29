import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

const Home = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await api.get('/categories');
        setCategories(data.categories || []);
      } catch (err) {
        console.error('Failed to fetch categories', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section text-white py-5 mb-5 bg-gradient-primary">
        <div className="container py-lg-5">
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-3">Belanja Grosir Lebih Mudah di Grosirin</h1>
              <p className="lead mb-4">Solusi stok warung hemat, lengkap, dan terpercaya. Kirim langsung ke alamat Anda.</p>
              <Link to="/products" className="btn btn-warning btn-lg px-4 fw-bold shadow">
                Mulai Belanja <i className="bi bi-arrow-right ms-2"></i>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mb-5">
        <h3 className="fw-bold mb-4">Kategori Pilihan</h3>
        {loading ? (
          <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
        ) : (
          <div className="row g-4">
            {categories.map(cat => (
              <div key={cat.id} className="col-6 col-md-3 col-lg-2">
                <Link to={`/products?category=${cat.id}`} className="card h-100 text-center p-3 text-decoration-none text-dark hover-shadow transition">
                  <div className="category-icon mb-2">
                    <i className={`bi ${cat.icon || 'bi-box'} fs-1 text-primary`}></i>
                  </div>
                  <div className="fw-bold small">{cat.nama_kategori}</div>
                </Link>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;

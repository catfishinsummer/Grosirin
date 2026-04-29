import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import api from '../api';
import { useCart } from '../context/CartContext';
import Pagination from '../components/Pagination';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('');
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalProducts, setTotalProducts] = useState(0);
  const itemsPerPage = 12;
  const { addToCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const fetchProducts = async (page = 1, categoryId = '') => {
    setLoading(true);
    try {
      const [pRes, cRes] = await Promise.all([
        api.get(`/products?page=${page}&limit=${itemsPerPage}${categoryId ? `&categoryId=${categoryId}` : ''}`),
        api.get('/categories')
      ]);
      setProducts(pRes.products || []);
      setTotalProducts(pRes.pagination?.total || 0);
      setCategories(cRes.categories || []);
      setActiveCategory(categoryId);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const catId = params.get('category') || '';
    fetchProducts(currentPage, catId);
  }, [location.search, currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCategoryChange = (id) => {
    setCurrentPage(1);
    if (id) {
      navigate(`/products?category=${id}`);
    } else {
      navigate('/products');
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = search === '' || p.nama_produk.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && p.is_active !== false;
  });

  const formatRupiah = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR' }).format(val);

  return (
    <div className="container py-4">
      <div className="row g-4">
        {/* Sidebar Filters */}
        <div className="col-lg-3">
          <div className="card border-0 shadow-sm p-4 sticky-top" style={{ top: '100px', zIndex: 10 }}>
            <h5 className="fw-bold mb-4">Filter Produk</h5>
            
            <div className="mb-4">
              <label className="form-label small fw-bold text-muted text-uppercase">Cari</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-0"><i className="bi bi-search"></i></span>
                <input 
                  type="text" 
                  className="form-control bg-light border-0" 
                  placeholder="Nama produk..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="form-label small fw-bold text-muted text-uppercase">Kategori</label>
              <div className="d-grid gap-2">
                <button 
                  className={`btn text-start ${activeCategory === '' ? 'btn-primary shadow-sm' : 'btn-outline-secondary border-0'}`}
                  onClick={() => handleCategoryChange('')}
                >
                  <i className="bi bi-grid me-2"></i>Semua Kategori
                </button>
                {categories.map(cat => (
                  <button 
                    key={cat.id} 
                    className={`btn text-start ${activeCategory == cat.id ? 'btn-primary shadow-sm' : 'btn-outline-secondary border-0'}`}
                    onClick={() => handleCategoryChange(cat.id)}
                  >
                    <i className={`bi ${cat.icon || 'bi-tag'} me-2`}></i>{cat.nama_kategori}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="col-lg-9">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h4 className="fw-bold mb-0">Semua Produk</h4>
            <span className="text-muted small">{filteredProducts.length} produk ditemukan</span>
          </div>

          {loading ? (
            <div className="text-center py-5"><div className="spinner-border text-primary"></div></div>
          ) : (
            <div className="row g-3">
              {filteredProducts.map(p => (
                <div key={p.id} className="col-md-4">
                  <div className="card h-100 border-0 shadow-sm product-card transition">
                    <div className="position-relative">
                      <img 
                        src={p.gambar || 'https://via.placeholder.com/300x200?text=Produk+Grosir'} 
                        className="card-img-top p-3 rounded-4" 
                        alt={p.nama_produk} 
                        style={{ height: '200px', objectFit: 'cover' }}
                        onError={(e) => {
                          e.target.onerror = null; 
                          e.target.src = 'https://via.placeholder.com/300x200?text=Gambar+Tidak+Tersedia';
                        }}
                      />
                      <span className="position-absolute top-0 end-0 m-3 badge bg-primary-subtle text-primary rounded-pill px-3">
                        {p.category?.nama_kategori}
                      </span>
                    </div>
                    <div className="card-body pt-0 px-4 pb-4">
                      <h6 className="fw-bold text-dark mb-1">{p.nama_produk}</h6>
                      <p className="text-muted small mb-3">{p.deskripsi ? (p.deskripsi.substring(0, 50) + '...') : '-'}</p>
                      <div className="d-flex justify-content-between align-items-center mt-auto">
                        <div className="h6 fw-bold text-primary mb-0">{formatRupiah(p.harga)}</div>
                        <div className="text-muted small">{p.satuan}</div>
                      </div>
                      <div className="d-flex gap-2 mt-3">
                        <button 
                          className="btn btn-outline-primary flex-grow-1 rounded-pill fw-bold btn-sm py-2"
                          onClick={() => addToCart(p)}
                        >
                          <i className="bi bi-cart-plus me-1"></i>+ Keranjang
                        </button>
                        <button 
                          className="btn btn-primary flex-grow-1 rounded-pill fw-bold btn-sm py-2"
                          onClick={() => {
                            addToCart(p);
                            navigate('/checkout');
                          }}
                        >
                          Beli Sekarang
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {filteredProducts.length === 0 && (
                <div className="col-12 text-center py-5">
                  <i className="bi bi-search display-1 text-muted opacity-25"></i>
                  <h5 className="mt-3 text-muted">Produk tidak ditemukan</h5>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;

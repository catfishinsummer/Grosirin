import { Link } from 'react-router-dom';

const TentangKami = () => {
  const team = [
    { nama: 'Nurul Musthofa', role: 'Full Stack Developer', icon: 'bi-code-slash', color: '#6366f1' },
    { nama: 'Tim Grosirin', role: 'Product Designer', icon: 'bi-palette', color: '#f59e0b' },
    { nama: 'Tim Grosirin', role: 'Backend Engineer', icon: 'bi-server', color: '#10b981' },
  ];

  const nilai = [
    { icon: 'bi-shield-check', judul: 'Terpercaya', deskripsi: 'Produk asli bergaransi dengan standar kualitas ketat dari mitra terpilih.', color: '#6366f1' },
    { icon: 'bi-lightning-charge', judul: 'Cepat & Efisien', deskripsi: 'Proses pemesanan mudah dan pengiriman cepat ke seluruh wilayah.', color: '#f59e0b' },
    { icon: 'bi-heart', judul: 'Berorientasi Pelanggan', deskripsi: 'Kepuasan Anda adalah prioritas utama kami di setiap langkah.', color: '#ef4444' },
    { icon: 'bi-graph-up-arrow', judul: 'Inovatif', deskripsi: 'Terus berkembang dengan teknologi terkini untuk pengalaman terbaik.', color: '#10b981' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="py-5 text-white" style={{ background: 'linear-gradient(135deg, var(--primary) 0%, #1e40af 100%)' }}>
        <div className="container py-4">
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/" className="text-white-50 text-decoration-none">Beranda</Link></li>
              <li className="breadcrumb-item active text-white">Tentang Kami</li>
            </ol>
          </nav>
          <div className="row align-items-center">
            <div className="col-lg-7">
              <span className="badge bg-white text-primary px-3 py-2 rounded-pill mb-3 fw-semibold">🏪 Grosirin</span>
              <h1 className="display-5 fw-bold mb-3">Tentang Kami</h1>
              <p className="lead opacity-90 mb-0">
                Platform belanja grosir digital yang menghubungkan pemilik warung dengan produk berkualitas tinggi — lebih mudah, lebih hemat, lebih cepat.
              </p>
            </div>
            <div className="col-lg-5 text-center d-none d-lg-block">
              <i className="bi bi-shop" style={{ fontSize: '8rem', opacity: 0.2 }}></i>
            </div>
          </div>
        </div>
      </section>

      {/* Tentang */}
      <section className="py-5 container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <span className="badge text-primary px-3 py-2 rounded-pill mb-3 fw-semibold small" style={{ background: 'rgba(99,102,241,0.1)' }}>Cerita Kami</span>
            <h2 className="fw-bold mb-4">Kami Hadir untuk Kemudahan Warung Indonesia</h2>
            <p className="text-muted mb-3">
              Grosirin lahir dari pemahaman mendalam bahwa pemilik warung kecil seringkali kesulitan mendapatkan stok barang yang lengkap dengan harga yang bersaing. Kami hadir sebagai jembatan antara produsen, distributor, dan para pemilik warung di seluruh Indonesia.
            </p>
            <p className="text-muted mb-4">
              Didirikan pada tahun 2026, Grosirin merupakan proyek sertifikasi LSP Junior Web Developer BNSP yang dirancang untuk memberikan solusi nyata bagi UMKM di Indonesia. Dengan teknologi modern, kami mempermudah proses pengadaan barang dagangan sehari-hari.
            </p>
            <div className="d-flex gap-4">
              <div className="text-center">
                <div className="h3 fw-bold text-primary mb-0">500+</div>
                <div className="small text-muted">Produk Tersedia</div>
              </div>
              <div className="text-center">
                <div className="h3 fw-bold text-primary mb-0">1K+</div>
                <div className="small text-muted">Pelanggan Aktif</div>
              </div>
              <div className="text-center">
                <div className="h3 fw-bold text-primary mb-0">50+</div>
                <div className="small text-muted">Kategori Produk</div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="row g-3">
              {nilai.map((item, i) => (
                <div key={i} className="col-6">
                  <div className="card border-0 shadow-sm rounded-4 p-4 h-100" style={{ transition: 'transform 0.3s' }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                    <div className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '52px', height: '52px', background: `${item.color}20` }}>
                      <i className={`bi ${item.icon} fs-4`} style={{ color: item.color }}></i>
                    </div>
                    <h6 className="fw-bold mb-2">{item.judul}</h6>
                    <p className="small text-muted mb-0">{item.deskripsi}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Misi & Visi */}
      <section className="py-5" style={{ background: '#f8f9ff' }}>
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card border-0 rounded-5 p-4 h-100 shadow-sm" style={{ borderLeft: '4px solid var(--primary) !important' }}>
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '56px', height: '56px' }}>
                    <i className="bi bi-eye fs-4"></i>
                  </div>
                  <h4 className="fw-bold mb-0">Visi Kami</h4>
                </div>
                <p className="text-muted mb-0">
                  Menjadi platform grosir digital #1 di Indonesia yang memberdayakan jutaan UMKM dan warung tradisional dengan teknologi yang inklusif, andal, dan terjangkau.
                </p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card border-0 rounded-5 p-4 h-100 shadow-sm">
                <div className="d-flex align-items-center gap-3 mb-4">
                  <div className="bg-warning text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '56px', height: '56px' }}>
                    <i className="bi bi-rocket-takeoff fs-4"></i>
                  </div>
                  <h4 className="fw-bold mb-0">Misi Kami</h4>
                </div>
                <ul className="text-muted mb-0 ps-3">
                  <li className="mb-2">Menyediakan produk berkualitas tinggi dengan harga grosir kompetitif</li>
                  <li className="mb-2">Memberikan layanan pengiriman yang cepat dan dapat diandalkan</li>
                  <li className="mb-2">Membangun ekosistem perdagangan yang transparan dan adil</li>
                  <li>Memberdayakan UMKM lewat teknologi yang mudah digunakan</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-5 text-center" style={{ background: 'linear-gradient(135deg, #1e40af 0%, var(--primary) 100%)' }}>
        <div className="container py-3">
          <h3 className="fw-bold text-white mb-3">Siap Bergabung Bersama Kami?</h3>
          <p className="text-white opacity-75 mb-4">Mulai belanja grosir dengan mudah dan hemat bersama ribuan pelanggan Grosirin.</p>
          <Link to="/register" className="btn btn-warning btn-lg px-5 fw-bold rounded-pill shadow">
            Daftar Sekarang <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default TentangKami;

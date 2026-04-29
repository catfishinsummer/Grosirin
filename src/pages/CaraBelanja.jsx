import { Link } from 'react-router-dom';

const CaraBelanja = () => {
  const steps = [
    { no: '01', icon: 'bi-person-plus', judul: 'Daftar Akun', deskripsi: 'Buat akun gratis hanya dalam 1 menit. Isi data diri, email, dan kata sandi. Verifikasi selesai, akun langsung aktif!', color: '#6366f1', tips: 'Pastikan email aktif untuk notifikasi pesanan.' },
    { no: '02', icon: 'bi-search', judul: 'Cari & Pilih Produk', deskripsi: 'Jelajahi ribuan produk dari berbagai kategori. Gunakan filter atau pencarian untuk menemukan produk yang Anda butuhkan.', color: '#f59e0b', tips: 'Cek stok dan harga sebelum menambah ke keranjang.' },
    { no: '03', icon: 'bi-cart-plus', judul: 'Tambah ke Keranjang', deskripsi: 'Klik "Tambah ke Keranjang" dan tentukan jumlah yang Anda inginkan. Berbelanja dari berbagai kategori sekaligus.', color: '#10b981', tips: 'Belanja lebih banyak untuk harga grosir terbaik.' },
    { no: '04', icon: 'bi-geo-alt', judul: 'Isi Alamat Pengiriman', deskripsi: 'Masukkan alamat tujuan pengiriman dengan lengkap: nama penerima, nomor telepon, alamat, kota, dan provinsi.', color: '#ef4444', tips: 'Pastikan nomor telepon aktif agar kurir bisa menghubungi.' },
    { no: '05', icon: 'bi-credit-card', judul: 'Lakukan Pembayaran', deskripsi: 'Setelah pembayaran dikonfirmasi, pesanan Anda akan segera diproses oleh tim kami.', color: '#8b5cf6', tips: 'Simpan bukti pembayaran sebagai referensi.' },
    { no: '06', icon: 'bi-truck', judul: 'Pesanan Dikirim', deskripsi: 'Kurir kami akan mengantarkan pesanan ke alamat Anda. Lacak status pengiriman melalui "Pesanan Saya".', color: '#06b6d4', tips: 'Konfirmasi penerimaan setelah barang sampai.' },
  ];

  const faq = [
    { tanya: 'Apakah ada minimal pembelian?', jawab: 'Tidak ada minimal pembelian khusus. Namun semakin banyak Anda berbelanja, semakin hemat harga yang Anda dapatkan.' },
    { tanya: 'Berapa lama pengiriman?', jawab: 'Estimasi 1-3 hari kerja Jabodetabek, dan 3-7 hari kerja untuk luar Jabodetabek.' },
    { tanya: 'Bagaimana jika barang rusak saat tiba?', jawab: 'Hubungi kami dalam 24 jam setelah penerimaan dengan foto bukti. Kami proses penggantian atau refund.' },
    { tanya: 'Bisakah saya mengubah alamat setelah memesan?', jawab: 'Perubahan alamat hanya bisa dilakukan sebelum pesanan diproses. Segera hubungi CS kami jika ada perubahan.' },
  ];

  return (
    <div>
      <section className="py-5 text-white" style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)' }}>
        <div className="container py-4">
          <nav aria-label="breadcrumb" className="mb-4">
            <ol className="breadcrumb">
              <li className="breadcrumb-item"><Link to="/" className="text-white-50 text-decoration-none">Beranda</Link></li>
              <li className="breadcrumb-item active text-white">Cara Belanja</li>
            </ol>
          </nav>
          <div className="col-lg-7">
            <span className="badge bg-white text-warning px-3 py-2 rounded-pill mb-3 fw-semibold">🛒 Panduan Belanja</span>
            <h1 className="display-5 fw-bold mb-3">Cara Belanja di Grosirin</h1>
            <p className="lead opacity-90 mb-0">Mudah, cepat, dan terpercaya. Ikuti 6 langkah sederhana ini untuk mendapatkan produk grosir berkualitas langsung di depan pintu Anda.</p>
          </div>
        </div>
      </section>

      <section className="py-5 container">
        <div className="text-center mb-5">
          <h2 className="fw-bold mb-2">6 Langkah Mudah Berbelanja</h2>
          <p className="text-muted">Proses belanja yang dirancang untuk kemudahan Anda</p>
        </div>
        <div className="row g-4">
          {steps.map((step, i) => (
            <div key={i} className="col-md-6 col-lg-4">
              <div className="card border-0 shadow-sm rounded-4 p-4 h-100" style={{ transition: 'transform 0.3s' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-8px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="rounded-circle d-flex align-items-center justify-content-center fw-bold" style={{ width: '48px', height: '48px', background: `${step.color}20`, color: step.color, fontSize: '0.9rem', flexShrink: 0 }}>{step.no}</div>
                  <div className="d-flex align-items-center gap-2">
                    <i className={`bi ${step.icon}`} style={{ color: step.color, fontSize: '1.2rem' }}></i>
                    <h6 className="fw-bold mb-0">{step.judul}</h6>
                  </div>
                </div>
                <p className="text-muted small mb-3">{step.deskripsi}</p>
                <div className="rounded-3 px-3 py-2 small d-flex align-items-center gap-2" style={{ background: `${step.color}10` }}>
                  <i className="bi bi-lightbulb" style={{ color: step.color }}></i>
                  <span style={{ color: step.color }}>{step.tips}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-5" style={{ background: '#f8f9ff' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold mb-2">Pertanyaan yang Sering Diajukan</h2>
            <p className="text-muted">Temukan jawaban untuk pertanyaan umum seputar belanja di Grosirin</p>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="accordion accordion-flush" id="faqAccordion">
                {faq.map((item, i) => (
                  <div key={i} className="accordion-item border-0 shadow-sm rounded-4 mb-3 overflow-hidden">
                    <h2 className="accordion-header">
                      <button className={`accordion-button fw-semibold ${i !== 0 ? 'collapsed' : ''}`} type="button" data-bs-toggle="collapse" data-bs-target={`#faq${i}`} style={{ background: 'white', borderRadius: '16px' }}>
                        <i className="bi bi-question-circle text-warning me-2"></i>{item.tanya}
                      </button>
                    </h2>
                    <div id={`faq${i}`} className={`accordion-collapse collapse ${i === 0 ? 'show' : ''}`} data-bs-parent="#faqAccordion">
                      <div className="accordion-body text-muted pt-0">{item.jawab}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-5 text-center" style={{ background: 'linear-gradient(135deg, #d97706 0%, #f59e0b 100%)' }}>
        <div className="container py-3">
          <h3 className="fw-bold text-white mb-3">Yuk, Mulai Belanja Sekarang!</h3>
          <p className="text-white opacity-75 mb-4">Ribuan produk siap diantar ke warung Anda.</p>
          <Link to="/products" className="btn btn-lg px-5 fw-bold rounded-pill shadow" style={{ background: 'white', color: '#d97706' }}>
            Lihat Produk <i className="bi bi-arrow-right ms-2"></i>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CaraBelanja;
